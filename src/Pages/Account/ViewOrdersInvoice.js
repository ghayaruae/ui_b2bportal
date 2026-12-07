import React, { useState, useEffect, useContext } from "react";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";
import { ConfigContext } from "../../Context/ConfigContext";
import AccountSiderBar from "./AccountSideBar";
import { useTranslation } from 'react-i18next';
import { toast } from "react-toastify";
import QRCode from 'qrcode';
import { jsPDF } from "jspdf";
import 'jspdf-autotable';
import ViewInvoice from "../../Components/Invoice/ViewInvoice";
import * as htmlToImage from 'html-to-image';
import { OverlayLoader } from "../../Components/Shimmers";
import { axiosGet } from "../../Apis/axiosMethods";

const ViewOrdersInvoice = () => {

    const { currency } = useContext(ConfigContext);
    const { order_id, invoice_id, invoice_no } = useParams();
    const [orderInfo, setOrderInfo] = useState([]);
    const [address, setAddress] = useState([]);
    const [details, setDetails] = useState([]);
    const [returnData, setReturnData] = useState([]);
    const [cancelData, setCancelData] = useState([]);
    const [items, setItems] = useState([]);
    const { t } = useTranslation();
    const dir = localStorage.getItem('dir');
    const [qrCodeURL, setQrCodeURL] = useState('');

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        QRCode.toDataURL('https://ghayar.com')
            .then(url => {
                setQrCodeURL(url);
            })
            .catch(err => {
                console.error(err)
            })

    }, [])

    useEffect(() => {
        OrderInfo();
    }, [])

    const OrderInfo = async () => {
        try {
            setLoading(true);

            const response = await axiosGet(`/Orders/GetCurrencyConversionViewInvoiceOrdersDetails`, {
                business_order_id: order_id,
                invoice_id,
                currency
            })

            if (response?.data?.success) {

                setOrderInfo(response?.data?.data)
                setDetails(response?.data?.data);
                setItems(response?.data?.items);
                setAddress(response?.data?.address);
                setReturnData(response?.data?.return_data || []);
                setCancelData(response?.data?.cancel_data || []);

            }
        } catch (error) {
            console.log("error", error);
        } finally {
            setLoading(false)
        }
    };

    const waitForImages = async (element) => {
        const images = Array.from(element.querySelectorAll("img"));

        await Promise.all(
            images.map((img) => {
                return new Promise((resolve) => {
                    if (img.complete && img.naturalWidth > 0) {
                        resolve();
                        return;
                    }

                    img.onload = resolve;
                    img.onerror = resolve;
                });
            })
        );
    };

    const downloadInvoice = async () => {
        try {
            const invoiceElement = document.getElementById("myInvoice");

            if (!invoiceElement) {
                toast.error("Invoice not found.");
                return;
            }

            // Wait for all invoice images
            await waitForImages(invoiceElement);

            // Small delay so browser finishes rendering
            await new Promise((resolve) => setTimeout(resolve, 300));

            const dataUrl = await htmlToImage.toPng(invoiceElement, {
                quality: 1,
                pixelRatio: 2,
                cacheBust: true,
                backgroundColor: "#ffffff",
                imagePlaceholder:
                    "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=",
                style: {
                    backgroundColor: "#ffffff",
                },
            });

            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: "a4",
                compress: true,
            });

            const pageWidth = 210;
            const pageHeight = 297;

            const margin = 5;
            const contentWidth = pageWidth - margin * 2;
            const contentHeight = pageHeight - margin * 2;

            const imgProps = pdf.getImageProperties(dataUrl);

            const imageRatio = imgProps.height / imgProps.width;

            const finalWidth = contentWidth;
            const finalHeight = finalWidth * imageRatio;

            // If invoice fits on one page
            if (finalHeight <= contentHeight) {
                pdf.addImage(
                    dataUrl,
                    "PNG",
                    margin,
                    margin,
                    finalWidth,
                    finalHeight,
                    undefined,
                    "FAST"
                );
            } else {
                // Multi-page invoice
                const pageCanvas = document.createElement("canvas");
                const pageContext = pageCanvas.getContext("2d");

                const sourceImage = new Image();

                await new Promise((resolve, reject) => {
                    sourceImage.onload = resolve;
                    sourceImage.onerror = reject;
                    sourceImage.src = dataUrl;
                });

                const sourceWidth = sourceImage.naturalWidth;
                const sourceHeight = sourceImage.naturalHeight;

                // Pixels corresponding to one A4 content page
                const pageSourceHeight =
                    (contentHeight / finalHeight) * sourceHeight;

                let sourceY = 0;
                let pageNumber = 0;

                while (sourceY < sourceHeight) {
                    const currentSourceHeight = Math.min(
                        pageSourceHeight,
                        sourceHeight - sourceY
                    );

                    pageCanvas.width = sourceWidth;
                    pageCanvas.height = currentSourceHeight;

                    pageContext.clearRect(
                        0,
                        0,
                        pageCanvas.width,
                        pageCanvas.height
                    );

                    pageContext.fillStyle = "#ffffff";
                    pageContext.fillRect(
                        0,
                        0,
                        pageCanvas.width,
                        pageCanvas.height
                    );

                    pageContext.drawImage(
                        sourceImage,
                        0,
                        sourceY,
                        sourceWidth,
                        currentSourceHeight,
                        0,
                        0,
                        sourceWidth,
                        currentSourceHeight
                    );

                    const pageImage = pageCanvas.toDataURL(
                        "image/png",
                        1
                    );

                    const currentPageHeight =
                        (currentSourceHeight / sourceWidth) *
                        finalWidth;

                    if (pageNumber > 0) {
                        pdf.addPage();
                    }

                    pdf.addImage(
                        pageImage,
                        "PNG",
                        margin,
                        margin,
                        finalWidth,
                        currentPageHeight,
                        undefined,
                        "FAST"
                    );

                    sourceY += currentSourceHeight;
                    pageNumber++;
                }
            }

            pdf.save(`Invoice-${invoice_no || order_id}.pdf`);

            toast.success("Invoice downloaded successfully.");
        } catch (error) {
            console.error("Invoice PDF Error:", error);
            toast.error("Error generating invoice. Please try again.");
        }
    };

    const printInvoice = () => {
        const invoiceElement = document.getElementById('myInvoice');
        const computedStyle = window.getComputedStyle(invoiceElement);
        const actualWidth = invoiceElement.offsetWidth;
        const actualHeight = invoiceElement.offsetHeight;

        const options = {
            scale: 2,
            height: actualHeight,
            style: {
                transform: 'scale(1)',
                transformOrigin: 'top left',
                padding: computedStyle.padding,
                backgroundColor: 'white',

            },
            quality: 1.0,
            cacheBust: true
        };

        htmlToImage.toPng(invoiceElement, options)
            .then(async (dataUrl) => {
                const pdf = new jsPDF({
                    orientation: 'p',
                    unit: 'pt',
                    format: 'a4',
                    compress: true
                });

                const imgProps = pdf.getImageProperties(dataUrl);
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

                pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');

                const title = `Invoice-${invoice_no}`;
                const printWindow = window.open(pdf.output('bloburl'), '_blank');
                if (printWindow) {
                    printWindow.document.title = title;
                    printWindow.print();
                }
            })
            .catch(error => {
                console.error('Error generating invoice:', error);
                toast.error('Error generating invoice. Please try again.');
            });
    };

    return (
        <>
            {
                loading ?
                    <div style={{ height: "70vh" }}>
                        <OverlayLoader />
                    </div>
                    :
                    <main style={{ marginTop: "-10px" }}>
                        <div className="page-header">
                            <div className="container-fluid d-flex flex-column align-items-center">
                                <nav aria-label="breadcrumb" className="breadcrumb-nav">
                                    <div className="container-fluid">
                                        <ol className="breadcrumb" dir={dir}>
                                            <li className="breadcrumb-item">
                                                <NavLink to={"/"}>{t("home")}</NavLink>
                                            </li>
                                            <li className="breadcrumb-item">
                                                <NavLink to={`/MyAccount`}>{t("my_account")}</NavLink>
                                            </li>
                                            <li className="breadcrumb-item">
                                                <NavLink to={`/MyAccount/Orders`}>{t("orders")}</NavLink>
                                            </li>
                                            <li className="breadcrumb-item active" aria-current="page">
                                                {t("order_details")}
                                            </li>
                                        </ol>
                                    </div>
                                </nav>
                                <h1>{t("order_details")}</h1>
                            </div>
                        </div>
                        <div className="container-fluid account-container custom-account-container" dir={dir}>
                            <div className="row justify-content-center">
                                <AccountSiderBar />
                                <div className="col-12 col-lg-9 order-lg-last order-1 tab-content">
                                    <div
                                        className="tab-pane fade show active"
                                        id="address"
                                        role="tabpanel">
                                        <div className="order-content">
                                            <div className="row">
                                                <div className="col-md-6">
                                                    <h3 className="account-sub-title d-none d-md-block">
                                                        <i className="sicon-social-dropbox align-middle mr-3" />

                                                        {t("order_number", { value: ":" + order_id })}
                                                    </h3>
                                                </div>

                                                <div className="col-md-6 align-bottom d-flex flex-wrap justify-content-md-end">
                                                    <div className="align-bottom d-flex flex-wrap justify-content-md-end" style={{ paddingTop: '10px' }}>
                                                        <span style={{ cursor: 'pointer' }} className={`nav-link`} onClick={downloadInvoice}><i className="sicon-cloud-download"></i> {t("download_invoice")}</span>
                                                        <span style={{ cursor: 'pointer' }} className={`nav-link`} onClick={printInvoice}><i className="sicon-printer"></i> {t("print_invoice")}</span>
                                                        {/* <span style={{ cursor: 'pointer' }} className={`nav-link`} onClick={handleMailInvoice}><i className="sicon-envelope"></i> {t("mail_invoice")}</span> */}
                                                    </div>
                                                </div>

                                            </div>

                                            <div className="table-responsive">
                                            <div id="myInvoice">
                                                <ViewInvoice
                                                    order_uid={order_id}
                                                    order={details}
                                                    items={items}
                                                    address={address}
                                                    returnData={returnData}
                                                    cancelData={cancelData}
                                                    invoice_no={invoice_no}
                                                />
                                            </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
            }
        </>
    );

}

export default ViewOrdersInvoice;
