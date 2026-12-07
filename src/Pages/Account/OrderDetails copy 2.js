import { useState, useEffect, useContext } from "react";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";
import { ConfigContext } from "../../Context/ConfigContext";
import AccountSiderBar from "./AccountSideBar";
import { useTranslation } from 'react-i18next';
import { toast } from "react-toastify";
import QRCode from 'qrcode';
import { OverlayLoader } from "../../Components/Shimmers";
import CancelStatusCard from "../../Components/OrdersComponent/CancelStatusCard";
import MultiItemActionModal from "../../Components/OrdersComponent/MultiItemActionModal";

const OrderDetails = () => {

  const { token, lang, apiB2BURL, setModalZIndex } = useContext(ConfigContext);
  const { order_uid } = useParams();
  const { t } = useTranslation();
  const dir = localStorage.getItem('dir');

  // ── Data states ──
  const [orderInfo, setOrderInfo] = useState([]);
  const [address, setAddress] = useState([]);
  const [details, setDetails] = useState([]);
  const [items, setItems] = useState([]);
  const [returnData, setReturnData] = useState([]);
  const [cancelData, setCancelData] = useState([]);
  const [loading, setLoading] = useState(true);

  // ── QR code ──
  const [qrCodeURL, setQrCodeURL] = useState('');

  // ── Selection states ──
  const [selectedReturnItems, setSelectedReturnItems] = useState([]);
  const [selectedCancelItems, setSelectedCancelItems] = useState([]);

  // ── Action modal ──
  const [showActionModal, setShowActionModal] = useState(false);

  // ── Return modal (single item) ──
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnItem, setReturnItem] = useState(null);
  const [returnQuantity, setReturnQuantity] = useState('');
  const [returnReason, setReturnReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // ── History toggles ──
  const [openReturnHistory, setOpenReturnHistory] = useState({});
  const [openCancelHistory, setOpenCancelHistory] = useState({});

  // ── QR code on mount ──
  useEffect(() => {
    QRCode.toDataURL('https://ghayar.com')
      .then(url => setQrCodeURL(url))
      .catch(err => console.error(err));
  }, []);

  // ── Fetch order on mount ──
  useEffect(() => {
    OrderInfo();
  }, []);

  // ────────────────────────────────────────────────
  // FETCH ORDER INFO
  // ────────────────────────────────────────────────
  const OrderInfo = async () => {
    try {
      setLoading(true);
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json",
      };
      const response = await axios({
        method: 'get',
        url: `${apiB2BURL}/Customer/Orders/GetOrdersDetails`,
        headers,
        params: { lang, secret_order_id: order_uid, business_id, business_user_id },
      });
      setOrderInfo(response.data.data);
      setDetails(response.data.data);
      setItems(response.data.items);
      setAddress(response.data.address);
      setReturnData(response.data.return_data || []);
      setCancelData(response.data.cancel_data || []);
    } catch (error) {
      console.log("OrderInfo error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ────────────────────────────────────────────────
  // HELPERS
  // ────────────────────────────────────────────────
  const getItemReturns = (itemId) =>
    returnData?.filter(
      (ret) => Number(ret.business_return_order_item_id) === Number(itemId)
    ) || [];

  const getItemCancels = (itemId) =>
    cancelData?.filter(
      (cancel) => Number(cancel.business_order_item_id) === Number(itemId)
    ) || [];

  const getTotalCancelledQty = (itemId) =>
    getItemCancels(itemId)
      .filter((cancel) => Number(cancel.business_order_cancel_status) === 1)
      .reduce(
        (sum, cancel) =>
          sum + Number(cancel.business_order_cancel_item_qty || 0),
        0
      );

  const getTotalReturnedQtyModal = (itemId) =>
    getItemReturns(itemId)
      .filter((ret) => Number(ret.business_return_status) !== 4)
      .reduce((sum, ret) => sum + Number(ret.business_return_qty || 0), 0);

  const getTotalReturnedQty = (itemId) =>
    getItemReturns(itemId)
      .filter((ret) => Number(ret.business_return_status) === 3)
      .reduce((sum, ret) => sum + Number(ret.business_return_qty || 0), 0);

  const toggleReturnHistory = (itemId) =>
    setOpenReturnHistory((prev) => ({ ...prev, [itemId]: !prev[itemId] }));

  const toggleCancelHistory = (itemId) =>
    setOpenCancelHistory((prev) => ({ ...prev, [itemId]: !prev[itemId] }));

  // ────────────────────────────────────────────────
  // SELECTION HANDLERS
  // ────────────────────────────────────────────────
  // const handleSelectReturnItem = (item) => {
  //   setSelectedReturnItems((prev) => {
  //     const exists = prev.find((i) => i.item_id === item.item_id);
  //     return exists ? prev.filter((i) => i.item_id !== item.item_id) : [...prev, item];
  //   });
  // };

  // const handleSelectCancelItem = (item) => {
  //   setSelectedCancelItems((prev) => {
  //     const exists = prev.find((i) => i.item_id === item.item_id);
  //     return exists ? prev.filter((i) => i.item_id !== item.item_id) : [...prev, item];
  //   });
  // };


  // ────────────────────────────────────────────────
  // SELECTION HANDLERS
  // ────────────────────────────────────────────────

  const handleSelectReturnItem = (item) => {

    const totalReturnedQty =
      getTotalReturnedQtyModal(item.item_id);

    const availableReturnQty =
      Number(item.item_qty) - Number(totalReturnedQty);

    // already fully returned
    if (availableReturnQty <= 0) {
      toast.error("No return quantity available");
      return;
    }

    const updatedItem = {
      ...item,
      available_qty: availableReturnQty,
    };

    setSelectedReturnItems((prev) => {
      const exists = prev.find(
        (i) => i.item_id === item.item_id
      );

      return exists
        ? prev.filter((i) => i.item_id !== item.item_id)
        : [...prev, updatedItem];
    });
  };

  const handleSelectCancelItem = (item) => {

    const totalCancelledQty =
      getTotalCancelledQty(item.item_id);

    const availableCancelQty =
      Number(item.item_qty) - Number(totalCancelledQty);

    // already fully cancelled
    if (availableCancelQty <= 0) {
      toast.error("No cancel quantity available");
      return;
    }

    const updatedItem = {
      ...item,
      available_qty: availableCancelQty,
    };

    setSelectedCancelItems((prev) => {
      const exists = prev.find(
        (i) => i.item_id === item.item_id
      );

      return exists
        ? prev.filter((i) => i.item_id !== item.item_id)
        : [...prev, updatedItem];
    });
  };

  // ────────────────────────────────────────────────
  // SINGLE ITEM RETURN MODAL
  // ────────────────────────────────────────────────
  const openReturnModal = (item) => {
    const totalReturnedQty = getTotalReturnedQtyModal(item.item_id);
    const maxReturnableQty = Number(item.item_qty) - totalReturnedQty;
    if (maxReturnableQty <= 0) {
      toast.error("You have already requested return for full quantity.");
      return;
    }
    setReturnItem({ ...item, maxReturnableQty });
    setReturnQuantity(1);
    setReturnReason('');
    setShowReturnModal(true);
  };

  const closeReturnModal = () => setShowReturnModal(false);

  const increaseQty = () => {
    if (!returnItem) return;
    const alreadyReturned = getTotalReturnedQty(returnItem.item_id);
    const maxAllowed = Number(returnItem.item_qty) - alreadyReturned;
    if (parseInt(returnQuantity) < maxAllowed) {
      setReturnQuantity(String(parseInt(returnQuantity) + 1));
    }
  };

  const decreaseQty = () => {
    if (parseInt(returnQuantity) > 1) {
      setReturnQuantity(String(parseInt(returnQuantity) - 1));
    }
  };

  const handleRequestReturn = async () => {
    try {
      if (!returnQuantity || parseInt(returnQuantity) < 1) {
        toast.error("Please enter a valid return quantity.");
        return;
      }
      if (!returnReason || returnReason.trim() === "") {
        toast.error("Please provide a reason for return.");
        return;
      }
      if (parseInt(returnQuantity) > returnItem.maxReturnableQty) {
        toast.error(`Maximum returnable quantity is ${returnItem.maxReturnableQty}.`);
        return;
      }
      setSubmitting(true);
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json",
      };
      const payload = {
        order_id: orderInfo?.business_order_id,
        business_id: orderInfo.business_id,
        order_item_id: returnItem.item_id,
        return_quantity: returnQuantity,
        return_reason: returnReason,
        business_return_item_store_id: orderInfo?.business_order_item_store_id,
      };
      const response = await axios({
        method: 'post',
        url: `${apiB2BURL}/Customer/Orders/ReturnRequest`,
        headers,
        data: payload,
        params: payload,
      });
      if (response.data.success) {
        OrderInfo();
        toast.success("Return request submitted successfully.");
        closeReturnModal();
      } else {
        toast.error("Failed to submit return request.");
      }
    } catch (error) {
      console.error("Error requesting return:", error);
      toast.error("Error requesting return.");
    } finally {
      setSubmitting(false);
    }
  };

  // ────────────────────────────────────────────────
  // MAIL INVOICE
  // ────────────────────────────────────────────────
  const handleMailInvoice = async () => {
    try {
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json",
      };
      const response = await axios({
        method: 'post',
        url: `${apiB2BURL}/Customer/Orders/SendMailOrder?order_id=${orderInfo.business_order_id}`,
        headers,
        params: { lang },
      });
      if (response.data.success) {
        toast.success("Invoice has been sent to your email successfully.");
      } else {
        toast.error("Failed to send invoice. Please try again.");
      }
    } catch (error) {
      console.error("Error sending invoice:", error);
      toast.error(t("error_sending_invoice"));
    }
  };

  // ────────────────────────────────────────────────
  // RENDER
  // ────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{ height: "70vh" }}>
        <OverlayLoader />
      </div>
    );
  }

  const orderStatus = Number(orderInfo?.business_order_status);
  const isPending = orderStatus === 0;

  return (
    <>
      <main>
        {/* ── Breadcrumb ── */}
        <div className="page-header">
          <div className="container d-flex flex-column align-items-center">
            <nav aria-label="breadcrumb" className="breadcrumb-nav">
              <div className="container">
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

        <div className="container account-container custom-account-container" dir={dir}>
          <div className="row justify-content-center">
            <AccountSiderBar />

            <div className="col-lg-9 order-lg-last order-1 tab-content">
              <div className="tab-pane fade show active" id="address" role="tabpanel">
                <div className="order-content">

                  {/* ── Title row ── */}
                  <div className="row">
                    <div className="col-md-7">
                      <h3 className="account-sub-title d-none d-md-block">
                        <i className="sicon-social-dropbox align-middle mr-3" />
                        {t("order_number", { value: ": " + order_uid })}
                      </h3>
                    </div>
                    <div className="col-md-5 align-bottom d-flex justify-content-right">
                      {orderStatus === 6 ? (
                        <div style={{ paddingTop: '10px', color: '#dc3545', fontWeight: '600', fontSize: '14px' }}>
                          <i className="fa fa-ban mr-1"></i> This order has been fully cancelled
                        </div>
                      ) : orderStatus === 7 ? (
                        <div style={{ paddingTop: '10px', color: '#198754', fontWeight: '600', fontSize: '14px' }}>
                          <i className="fa fa-undo mr-1"></i> This order has been fully returned
                        </div>
                      ) : (
                        <div className="align-bottom d-flex justify-content-right" style={{ paddingTop: '10px' }}>
                          <NavLink to={`/MyAccount/Orders/Download/${order_uid}`}>
                            <span style={{ cursor: 'pointer' }} className="nav-link">
                              <i className="sicon-cloud-download"></i> {t("download_invoice")}
                            </span>
                          </NavLink>
                          <NavLink to={`/MyAccount/Orders/Print/${order_uid}`}>
                            <span style={{ cursor: 'pointer' }} className="nav-link">
                              <i className="sicon-printer"></i> {t("print_invoice")}
                            </span>
                          </NavLink>
                          <NavLink>
                            <span style={{ cursor: 'pointer' }} className="nav-link" onClick={handleMailInvoice}>
                              <i className="sicon-envelope"></i> {t("mail_invoice")}
                            </span>
                          </NavLink>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="order-table-container text-center">

                    {/* ── Order summary table ── */}
                    <div className="order-summary">
                      <table>
                        <tr>
                          {/* Shipping address */}
                          <td className="text-left align-top" style={{ width: "40%" }}>
                            <h5>{t("shipping_address")}</h5>
                            <b>{address.business_address_title}</b>
                            <p className="xw-50" style={{ fontFamily: "arial" }}>
                              <i>
                                {address.business_full_address} <br />
                                {address.business_city} <br />
                                {address.mobile_number_1} <br />
                                {address.contact_email} , <br />
                                TRN : {details.busienss_trn}
                              </i>
                            </p>
                            {details?.business_order_ref_client && (
                              <p>Ref Client : {details?.business_order_ref_client}</p>
                            )}
                          </td>

                          {/* Payment method + QR */}
                          <td
                            className="text-left align-top"
                            style={{ width: "30%", textTransform: 'uppercase', textAlign: 'center' }}
                          >
                            <h5>{t("payment_method")}</h5>
                            {details.business_order_payment_method === "cod" ? (
                              <b>Cash on Delivery</b>
                            ) : (
                              <b>{details.business_order_payment_method}</b>
                            )}
                            <img src={qrCodeURL} alt="QR Code" />
                          </td>

                          {/* Order summary amounts */}
                          <td className="text-left align-top" style={{ width: "40%" }}>
                            <div className="align-right">
                              <h5>{t("order_summary")}</h5>
                              <table>
                                <tr>
                                  <td>{t("Amount")}</td>
                                  <th>
                                    : {details.display_grand_total && (
                                      <span>
                                        {(
                                          Number(details.business_order_grand_total) +
                                          Number(details.business_order_total_saving ?? 0)
                                        ).toFixed(2)}
                                      </span>
                                    )} AED
                                  </th>
                                </tr>


                                {
                                  details?.business_order_shipping_total > 0 &&
                                  <tr>
                                    <td>{t("shipping_charges")}</td>
                                    <th> : 0.00</th>
                                  </tr>
                                }



                                {details.business_order_payment_method === 'cod' &&
                                  details.cod_applicable === 1 && details?.display_cod_charges > 0 && (
                                    <tr>
                                      <td>{t("shipping_charges")}</td>
                                      <th>: {details.display_cod_charges}</th>
                                    </tr>
                                  )}

                                {
                                  details?.business_order_total_saving > 0 &&
                                  <tr>
                                    <td>{t("Discount")}</td>
                                    <th>
                                      : {details.business_order_total_saving && (
                                        <span>
                                          {details.business_order_total_saving
                                            ? details.business_order_total_saving
                                            : '00.0'}
                                        </span>
                                      )} AED
                                    </th>
                                  </tr>
                                }

                                <tr>
                                  <td>{t("Taxable Amount")}</td>
                                  <th>: {details.display_excl_vat && <span>{details.display_excl_vat}</span>}</th>
                                </tr>
                                <tr>
                                  <td>{t("VAT 5%")}</td>
                                  <th>: {details.display_vat_amount && <span>{details.display_vat_amount}</span>}</th>
                                </tr>
                                <tr>
                                  <td>{t("grand_total")}</td>
                                  <th>: {details.display_grand_total}</th>
                                </tr>
                                {(details.business_order_payment_method === "cod" ||
                                  details.business_order_payment_method === "bank") &&
                                  details.business_balance_amount > 0 && (
                                    <tr>
                                      <td style={{ color: 'red', fontWeight: 'bold' }}>Due Amount</td>
                                      <td style={{ color: 'red', fontWeight: 'bold' }}>
                                        : {details.business_balance_amount} AED
                                      </td>
                                    </tr>
                                  )}
                              </table>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </div>

                    {/* ── Bulk action button ── */}
                    {/* <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        marginBottom: "15px",
                        justifyContent: "end",
                      }}
                    >
                      {isPending ? (
                        <button
                          className="btn btn-danger"
                          disabled={selectedCancelItems.length === 0}
                          onClick={() => setShowActionModal(true)}
                        >
                          <i className="fa fa-times mr-2"></i>
                          Cancel selected ({selectedCancelItems.length})
                        </button>
                      ) : (
                        <button
                          className="btn btn-primary"
                          disabled={selectedReturnItems.length === 0}
                          onClick={() => setShowActionModal(true)}
                        >
                          <i className="fa fa-undo mr-2"></i>
                          Return selected ({selectedReturnItems.length})
                        </button>
                      )}
                    </div> */}


                    {
                      (
                        isPending
                          ? items.some((item) => {
                            const totalCancelledQty =
                              getTotalCancelledQty(item.item_id);

                            return (
                              Number(item.item_qty) >
                              Number(totalCancelledQty)
                            );
                          })
                          : items.some((item) => {

                            const totalCancelledQty =
                              getTotalCancelledQty(item.item_id);

                            const totalReturnedQty =
                              getTotalReturnedQty(item.item_id);

                            return (
                              Number(item.item_qty) >
                              Number(totalCancelledQty) &&
                              Number(item.item_qty) >
                              Number(totalReturnedQty)
                            );
                          })
                      ) && (
                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            marginBottom: "15px",
                            justifyContent: "end",
                          }}
                        >

                          {isPending ? (
                            <button
                              className="btn btn-danger"
                              disabled={selectedCancelItems.length === 0}
                              onClick={() => {

                                setShowActionModal(true);
                                setModalZIndex(true);

                              }
                              }
                            >
                              <i className="fa fa-times mr-2"></i>
                              Cancel selected ({selectedCancelItems.length})
                            </button>
                          ) : (
                            <button
                              className="btn btn-primary"
                              disabled={selectedReturnItems.length === 0}
                              onClick={() => {
                                setShowActionModal(true);
                                setModalZIndex(true);
                              }}
                            >
                              <i className="fa fa-undo mr-2"></i>
                              Return selected ({selectedReturnItems.length})
                            </button>
                          )}
                        </div>
                      )
                    }

                    {/* ── Items table ── */}
                    <div className="order-summary">
                      <table className="table table-cart">
                        <thead>
                          <tr>
                            <th></th>
                            <th style={{ textAlign: "left" }}>{t(`product`)}</th>
                            <th className="qty-col">Brand Name</th>
                            <th className="price-col">{t(`price`)}</th>
                            <th className="qty-col">{t(`quantity`)}</th>
                            <th className="qty-col">{t(`VAT`)}</th>
                            <th className="text-right">{t(`sub_total`)}</th>
                          </tr>
                        </thead>

                        <tbody>
                          {items.map((item) => {
                            const itemReturns = getItemReturns(item.item_id);
                            const totalReturnedQty = getTotalReturnedQty(item.item_id);
                            const itemCancels = getItemCancels(item.item_id);
                            const totalCancelledQty = getTotalCancelledQty(item.item_id);

                            const isFullyCancelled =
                              Number(totalCancelledQty) >= Number(item.item_qty);

                            const isReturnApproved = itemReturns.some((r) =>
                              [1, 2, 3].includes(Number(r.business_return_status))
                            );

                            const isFullyReturned =
                              Number(item.item_qty) === Number(totalReturnedQty);

                            const rowOverlay =
                              isFullyReturned || isFullyCancelled;

                            const availableCancelQty = Number(item.item_qty) - Number(totalCancelledQty) - Number(totalReturnedQty);

                            // ── Badge / button logic ──
                            const rejectedCancelCount = itemCancels.filter(
                              (c) => Number(c.business_order_cancel_status) === 2
                            ).length;

                            const rejectedReturnsCount = itemReturns.filter(
                              (r) => Number(r.business_return_status) === 4
                            ).length;

                            const renderItemAction = () => {
                              const latestCancelRequest = [...itemCancels].sort(
                                (a, b) =>
                                  new Date(b.business_order_cancel_request_date) -
                                  new Date(a.business_order_cancel_request_date)
                              )[0];

                              const latestReturnRequest = [...itemReturns].sort(
                                (a, b) =>
                                  new Date(b.business_return_request_date) -
                                  new Date(a.business_return_request_date)
                              )[0];

                              // PENDING ORDER → show cancel badge/status
                              if (isPending) {
                                if (
                                  latestCancelRequest &&
                                  Number(latestCancelRequest.business_order_cancel_status) === 0
                                ) {
                                  return (
                                    <span className="badge badge-warning text-white"
                                      style={{ padding: "6px 12px", fontSize: "12px", borderRadius: "20px", marginTop: "8px", display: "inline-block" }}>
                                      Cancel requested
                                    </span>
                                  );
                                }
                                if (totalCancelledQty) return null;
                                if (rejectedCancelCount >= 2) {
                                  return (
                                    <span className="badge badge-danger"
                                      style={{ padding: "6px 12px", fontSize: "12px", borderRadius: "20px", marginTop: "8px", display: "inline-block" }}>
                                      Cancel request limit exceeded
                                    </span>
                                  );
                                }
                                return null;
                              }

                              // FULLY CANCELLED ORDER
                              if (orderStatus === 6) return null;

                              // RETURN SECTION
                              if (
                                latestReturnRequest &&
                                Number(latestReturnRequest.business_return_status) === 0
                              ) {
                                return (
                                  <span className="badge badge-warning text-white"
                                    style={{ padding: "6px 12px", fontSize: "12px", borderRadius: "20px", marginTop: "8px", display: "inline-block" }}>
                                    Return requested
                                  </span>
                                );
                              }
                              if (isReturnApproved) return null;

                              if (rejectedReturnsCount >= 2) {
                                return (
                                  <span className="badge badge-danger"
                                    style={{ padding: "6px 12px", fontSize: "12px", borderRadius: "20px", marginTop: "8px", display: "inline-block" }}>
                                    Return request limit exceeded
                                  </span>
                                );
                              }
                              return null;
                            };

                            return (
                              <>
                                <tr
                                  className={`product-row ${rowOverlay ? "return-overlay" : ""}`}
                                  key={item.item_id}
                                >
                                  {/* Checkbox */}
                                  {/* <td>
                                    {isPending ? (
                                      <input
                                        type="checkbox"
                                        checked={selectedCancelItems.some(
                                          (i) => i.item_id === item.item_id
                                        )}
                                        disabled={availableCancelQty <= 0 || isFullyCancelled}
                                        onChange={() =>
                                          handleSelectCancelItem({
                                            ...item,
                                            available_cancel_qty: availableCancelQty
                                          })
                                        }
                                        className="cursor-pointer"
                                        style={{ cursor: "pointer" }}
                                      />
                                    ) : (
                                      <input
                                        type="checkbox"
                                        checked={selectedReturnItems.some(
                                          (i) => i.item_id === item.item_id
                                        )}
                                        onChange={() => handleSelectReturnItem(item)}
                                        className="cursor-pointer"
                                        style={{ cursor: "pointer" }}
                                      />
                                    )}
                                  </td> */}


                                  <td>
                                    {isPending ? (
                                      <input
                                        type="checkbox"
                                        checked={selectedCancelItems.some(
                                          (i) => i.item_id === item.item_id
                                        )}
                                        disabled={
                                          availableCancelQty <= 0 ||
                                          isFullyCancelled ||
                                          rejectedCancelCount >= 2
                                        }
                                        onChange={() =>
                                          handleSelectCancelItem({
                                            ...item,
                                            available_cancel_qty: availableCancelQty
                                          })
                                        }
                                        className="cursor-pointer"
                                        style={{
                                          cursor:
                                            availableCancelQty <= 0 || isFullyCancelled
                                              ? "not-allowed"
                                              : "pointer"
                                        }}
                                      />
                                    ) : (
                                      <input
                                        type="checkbox"
                                        checked={selectedReturnItems.some(
                                          (i) => i.item_id === item.item_id
                                        )}
                                        disabled={
                                          isFullyCancelled ||
                                          isFullyReturned ||
                                          rejectedReturnsCount >= 2
                                        }
                                        onChange={() =>
                                          handleSelectReturnItem(item)
                                        }
                                        className="cursor-pointer"
                                        style={{
                                          cursor:
                                            isFullyCancelled || isFullyReturned
                                              ? "not-allowed"
                                              : "pointer"
                                        }}
                                      />
                                    )}
                                  </td>

                                  {/* Product col */}
                                  <td className="product-col text-left">
                                    <h5 className="product-title">
                                      {item.item_name}
                                      <br />
                                      {item.item_number}
                                      <br />
                                      {renderItemAction()}

                                      {/* ── Cancel history ── */}
                                      {itemCancels.length > 0 && (
                                        <div style={{ marginTop: "10px", border: "1px solid #fed7d7", background: "#fff5f5", borderRadius: "8px", padding: "8px" }}>
                                          <div
                                            onClick={() => toggleCancelHistory(item.item_id)}
                                            style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                                          >
                                            <span style={{ color: "#c53030", fontWeight: "600", fontSize: "13px" }}>
                                              <i className="fa fa-times-circle"></i> Cancel history
                                            </span>
                                            <i
                                              className={`fa ml-3 ${openCancelHistory[item.item_id] ? "fa-chevron-up" : "fa-chevron-down"}`}
                                              style={{ color: "#c53030" }}
                                            />
                                          </div>
                                          {openCancelHistory[item.item_id] && (
                                            <div style={{ marginTop: "10px" }}>
                                              {itemCancels.map((cancel, cIndex) => (
                                                <div key={cIndex}
                                                  style={{ background: "#fff", border: "1px solid #fed7d7", borderRadius: "6px", padding: "8px", marginBottom: "6px", fontSize: "12px", textAlign: "left" }}>
                                                  <div><b>Request #{cancel.business_order_cancel_id}</b></div>
                                                  <div><b>Cancel qty {cancel.business_order_cancel_item_qty}</b></div>
                                                  <div>Remark : {cancel.business_order_cancel_remark || "-"}</div>
                                                  <div>
                                                    Status :{" "}
                                                    {Number(cancel.business_order_cancel_status) === 0
                                                      ? "Pending"
                                                      : Number(cancel.business_order_cancel_status) === 1
                                                        ? "Accepted"
                                                        : Number(cancel.business_order_cancel_status) === 2
                                                          ? "Rejected"
                                                          : "-"}
                                                  </div>
                                                </div>
                                              ))}
                                            </div>
                                          )}
                                        </div>
                                      )}

                                      {/* ── Return history ── */}
                                      {itemReturns.length > 0 && (
                                        <div style={{ marginTop: "10px", border: "1px solid #fecaca", background: "#fef2f2", borderRadius: "8px", padding: "8px" }}>
                                          <div
                                            onClick={() => toggleReturnHistory(item.item_id)}
                                            style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                                          >
                                            <span style={{ color: "#b91c1c", fontWeight: "600", fontSize: "13px" }}>
                                              <i className="fa fa-undo"></i> Return history
                                            </span>
                                            <i
                                              className={`fa ml-3 ${openReturnHistory[item.item_id] ? "fa-chevron-up" : "fa-chevron-down"}`}
                                              style={{ color: "#b91c1c" }}
                                            />
                                          </div>
                                          {openReturnHistory[item.item_id] && (
                                            <div style={{ marginTop: "10px" }}>
                                              {itemReturns.map((ret, rIndex) => (
                                                <div key={rIndex}
                                                  style={{ background: "#fff", border: "1px solid #f3d1d1", borderRadius: "6px", padding: "8px", marginBottom: "6px", fontSize: "12px", textAlign: "left" }}>
                                                  <div><b>Request #{ret.business_return_id}</b></div>
                                                  <div>Qty : {ret.business_return_qty}</div>
                                                  <div>Reason : {ret.business_return_item_reason || "-"}</div>
                                                  <div>
                                                    Status :{" "}
                                                    {ret.business_return_status === 0 ? "Pending"
                                                      : ret.business_return_status === 1 ? "Accepted"
                                                        : ret.business_return_status === 2 ? "Received"
                                                          : ret.business_return_status === 3 ? "Refund"
                                                            : ret.business_return_status === 4 ? "Rejected"
                                                              : "-"}
                                                  </div>
                                                </div>
                                              ))}
                                            </div>
                                          )}
                                        </div>
                                      )}
                                    </h5>
                                  </td>

                                  <td>{item?.item_brand}</td>

                                  <td>{Number(item.item_price_excl_vat).toFixed(2)} AED</td>

                                  <td>
                                    <div className="product-single-qty">
                                      <div className="input-group bootstrap-touchspin bootstrap-touchspin-injected">
                                        <span className="input-group-btn input-group-prepend">
                                          {availableCancelQty}
                                        </span>
                                      </div>
                                    </div>
                                  </td>

                                  <td className="text-center">
                                    <span className="subtotal-price">
                                      {Number(item.item_vat_amount).toFixed(2)}
                                    </span>
                                  </td>

                                  <td className="text-right">
                                    <span className="subtotal-price">
                                      {parseFloat(item.item_sub_total).toFixed(2)} AED
                                    </span>
                                  </td>
                                </tr>

                                {item.business_order_cancel_id && (
                                  <CancelStatusCard item={item} />
                                )}
                              </>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main >

      {/* ── Multi-item action modal (cancel / return) ── */}
      {
        showActionModal && (
          <MultiItemActionModal
            mode={isPending ? "cancel" : "return"}
            items={isPending ? selectedCancelItems : selectedReturnItems}
            orderInfo={orderInfo}
            apiB2BURL={apiB2BURL}
            token={token}
            onClose={() => {
              setShowActionModal(false)
              setSelectedCancelItems([]);
              setSelectedReturnItems([]);
            }}
            onSuccess={() => {
              setSelectedCancelItems([]);
              setSelectedReturnItems([]);
              OrderInfo();
            }}
          />
        )
      }

      {/* ── Single-item return modal ── */}
      {
        showReturnModal && returnItem && (
          <div
            className="modal fade show"
            style={{ display: 'block' }}
            tabIndex="-1"
            role="dialog"
          >
            <div className="modal-dialog" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">{t("Return Request")}</h5>
                  <button type="button" className="close" onClick={closeReturnModal}>
                    <span>&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <div style={{ marginBottom: "1rem" }}>
                    <strong>{returnItem.item_name}</strong>
                    <p>Available Quantity: {returnItem.item_qty}</p>
                  </div>
                  <div className="form-group">
                    <label>{t("Return Quantity")}</label>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <button
                        className="btn btn-secondary"
                        onClick={decreaseQty}
                        disabled={submitting}
                        style={{ minWidth: "40px" }}
                      >
                        -
                      </button>
                      <input
                        type="text"
                        value={returnQuantity}
                        readOnly
                        style={{ textAlign: "center", width: "50px", margin: "0 10px", height: "40px", padding: "0", lineHeight: "40px" }}
                      />
                      <button
                        className="btn btn-secondary"
                        onClick={increaseQty}
                        disabled={submitting}
                        style={{ minWidth: "40px" }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>{t("Reason for Return")}</label>
                    <textarea
                      className="form-control"
                      value={returnReason}
                      onChange={(e) => setReturnReason(e.target.value)}
                      disabled={submitting}
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={submitting}
                    onClick={closeReturnModal}
                  >
                    {t("Cancel")}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={submitting}
                    onClick={handleRequestReturn}
                  >
                    {submitting ? (
                      <span><i className="fa fa-spinner fa-spin"></i> {t("Submitting...")}</span>
                    ) : t("Request for Return")}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      }
    </>
  );
};

export default OrderDetails;
