import { useState, useEffect, useContext } from "react";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";
import { ConfigContext } from "../../Context/ConfigContext";
import ReturnStatusCard from "../../Components/OrdersComponent/ReturnStatusCard";
import AccountSiderBar from "./AccountSideBar";
import { useTranslation } from 'react-i18next';
import { toast } from "react-toastify";
import QRCode from 'qrcode';
import 'jspdf-autotable';
import { OverlayLoader } from "../../Components/Shimmers";
import Swal from "sweetalert2";
import CancelStatusCard from "../../Components/OrdersComponent/CancelStatusCard";

const OrderDetails = () => {

  const { token, lang, apiB2BURL } = useContext(ConfigContext);
  const { order_uid } = useParams();
  const [orderInfo, setOrderInfo] = useState([]);
  const [address, setAddress] = useState([]);
  const [details, setDetails] = useState([]);
  const [items, setItems] = useState([]);
  const { t } = useTranslation();
  const dir = localStorage.getItem('dir');
  const [qrCodeURL, setQrCodeURL] = useState('');
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [returnItem, setReturnItem] = useState(null);
  const [returnQuantity, setReturnQuantity] = useState('');
  const [returnReason, setReturnReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [returnData, setReturnData] = useState([]);
  const [cancelData, setCancelData] = useState([]);
  const [openReturnHistory, setOpenReturnHistory] = useState({});
  const [openCancelHistory, setOpenCancelHistory] = useState({});

  const [loading, setLoading] = useState(true);

  // ─── BULK STATE ───────────────────────────────────────────────
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [bulkAction, setBulkAction] = useState('');
  const [bulkRemark, setBulkRemark] = useState('');
  const [bulkSubmitting, setBulkSubmitting] = useState(false);
  const [bulkQuantities, setBulkQuantities] = useState({});
  // ─────────────────────────────────────────────────────────────

  useEffect(() => {
    QRCode.toDataURL('https://ghayar.com')
      .then(url => { setQrCodeURL(url); })
      .catch(err => { console.error(err); });
  }, []);

  useEffect(() => {
    OrderInfo();
  }, []);

  const OrderInfo = async () => {
    try {
      setLoading(true);
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token: token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json"
      };
      var config = {
        method: 'get',
        url: `${apiB2BURL}/Customer/Orders/GetOrdersDetails?business_id=${business_id}&business_user_id=${business_user_id}`,
        headers: headers,
        params: { lang: lang, secret_order_id: order_uid }
      };
      const response = await axios(config);
      setOrderInfo(response.data.data);
      setDetails(response.data.data);
      setItems(response.data.items);
      setAddress(response.data.address);
      setReturnData(response.data.return_data || []);
      setCancelData(response.data.cancel_data || []);
    } catch (error) {
      console.log("error", error);
    } finally {
      setLoading(false);
    }
  };

  const getItemReturns = (itemId) => {
    return returnData?.filter(
      (ret) => Number(ret.business_return_order_item_id) === Number(itemId)
    ) || [];
  };

  const getItemCancels = (itemId) => {
    return cancelData?.filter(
      (cancel) => Number(cancel.business_order_item_id) === Number(itemId)
    ) || [];
  };

  const getTotalReturnedQtyModal = (itemId) => {
    return getItemReturns(itemId)
      .filter((ret) => Number(ret.business_return_status) !== 4)
      .reduce((sum, ret) => sum + Number(ret.business_return_qty || 0), 0);
  };

  const getTotalReturnedQty = (itemId) => {
    return getItemReturns(itemId).reduce(
      (sum, ret) => sum + Number(ret.business_return_qty || 0), 0
    );
  };

  const toggleReturnHistory = (itemId) => {
    setOpenReturnHistory((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const toggleCancelHistory = (itemId) => {
    setOpenCancelHistory((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const openReturnModal = (item) => {
    const totalReturnedQty = getTotalReturnedQtyModal(item.item_id);
    const orderedQty = Number(item.item_qty);
    const maxReturnableQty = orderedQty - totalReturnedQty;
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
      const maxAllowed = returnItem.maxReturnableQty;
      if (parseInt(returnQuantity) > maxAllowed) {
        toast.error(`Maximum returnable quantity is ${maxAllowed}.`);
        return;
      }
      setSubmitting(true);
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token: token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json"
      };
      const payload = {
        order_id: orderInfo?.business_order_id,
        business_id: orderInfo.business_id,
        order_item_id: returnItem.item_id,
        return_quantity: returnQuantity,
        return_reason: returnReason,
        business_return_item_store_id: orderInfo?.business_order_item_store_id
      };
      const config = {
        method: 'post',
        url: `${apiB2BURL}/Customer/Orders/ReturnRequest`,
        headers: headers,
        data: payload,
        params: payload
      };
      const response = await axios(config);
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

  const handleMailInvoice = async () => {
    try {
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token: token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json"
      };
      var config = {
        method: 'post',
        url: `${apiB2BURL}/Customer/Orders/SendMailOrder?order_id=${orderInfo.business_order_id}`,
        headers: headers,
        params: { lang: lang }
      };
      const response = await axios(config);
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

  const increaseQty = () => {
    if (!returnItem) return;
    const alreadyReturned = getTotalReturnedQty(returnItem.item_id);
    const orderedQty = Number(returnItem.item_qty);
    const maxAllowed = orderedQty - alreadyReturned;
    if (parseInt(returnQuantity) < maxAllowed) {
      setReturnQuantity(String(parseInt(returnQuantity) + 1));
    }
  };

  const decreaseQty = () => {
    if (parseInt(returnQuantity) > 1) {
      setReturnQuantity(String(parseInt(returnQuantity) - 1));
    }
  };

  const handleCancelItem = async (item) => {
    try {
      const { value: cancelRemark } = await Swal.fire({
        title: 'Cancel Order Item',
        width: 400,
        html: `
          <div style="text-align:left;width:100%;overflow:hidden;box-sizing:border-box;margin-top:10px;">
            <p style="margin-bottom:8px;word-break:break-word;"><b>Item :</b> ${item.item_name}</p>
            <p style="margin-bottom:12px;word-break:break-word;"><b>Part No :</b> ${item.item_number}</p>
            <textarea 
              id="cancelRemark"
              placeholder="Enter cancellation remark..."
              style="width:100%;min-height:100px;padding:10px;border:1px solid #dcdcdc;border-radius:8px;resize:none;box-sizing:border-box;margin:0;outline:none;font-size:14px;font-family:inherit;"
            ></textarea>
          </div>
        `,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Submit Cancel',
        cancelButtonText: 'Close',
        focusConfirm: false,
        preConfirm: () => {
          const remark = document.getElementById("cancelRemark").value;
          if (!remark || remark.trim() === "") {
            Swal.showValidationMessage("Please enter cancellation remark");
            return false;
          }
          return remark;
        }
      });

      if (!cancelRemark) return;

      Swal.fire({
        title: "Submitting...",
        text: "Please wait while cancelling item",
        allowOutsideClick: false,
        didOpen: () => { Swal.showLoading(); }
      });

      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token: token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json"
      };
      const payload = {
        business_order_id: orderInfo?.business_order_id,
        business_id: business_id,
        business_order_cancel_remark: cancelRemark,
        business_order_cancel_amount: item?.item_sub_total,
        business_order_item_id: item?.item_id,
        business_order_cancel_item_name: item?.item_name,
        business_order_cancel_item_number: item?.item_number,
        business_order_cancel_item_brand_name: item?.item_brand,
        business_order_cancel_item_sup_id: item?.business_order_item_sup_id,
        business_order_cancel_item_qty: item?.item_qty,
        business_order_cancel_item_price: item?.item_price,
        business_order_cancel_item_sub_total: item?.item_sub_total,
        business_order_cancel_item_store_id: item?.business_order_item_store_id,
        business_order_cancel_item_stock_oe: item?.stock_oe
      };
      const response = await axios.post(
        `${apiB2BURL}/Customer/Orders/CancelOrderItem`,
        payload,
        { headers }
      );

      Swal.close();
      if (response.data.success) {
        await Swal.fire({ icon: "success", title: "Cancelled!", text: "Order item cancelled successfully." });
        OrderInfo();
      } else {
        Swal.fire({ icon: "error", title: "Failed", text: response.data.message || "Failed to cancel item." });
      }
    } catch (error) {
      console.log("Cancel Item Error:", error);
      Swal.fire({ icon: "error", title: "Error", text: "Something went wrong while cancelling item." });
    }
  };

  const getEligibleReturnItems = () => {
    return items.filter(item => {
      const latestReturn = [...getItemReturns(item.item_id)]
        .sort((a, b) => new Date(b.business_return_request_date) - new Date(a.business_return_request_date))[0];
      const pendingReturn = latestReturn && Number(latestReturn.business_return_status) === 0;
      const rejectedTwice = getItemReturns(item.item_id).filter(r => Number(r.business_return_status) === 4).length >= 2;
      const fullyReturned = getTotalReturnedQtyModal(item.item_id) >= Number(item.item_qty);
      return !pendingReturn && !rejectedTwice && !fullyReturned;
    });
  };

  const getEligibleCancelItems = () => {
    return items.filter(item => {
      const latestCancel = [...getItemCancels(item.item_id)]
        .sort((a, b) => new Date(b.business_order_cancel_request_date) - new Date(a.business_order_cancel_request_date))[0];
      const pendingCancel = latestCancel && Number(latestCancel.business_order_cancel_status) === 0;
      const rejectedTwice = getItemCancels(item.item_id).filter(c => Number(c.business_order_cancel_status) === 2).length >= 2;
      return !pendingCancel && !rejectedTwice;
    });
  };

  const toggleItemSelect = (itemId) => {
    setSelectedItems(prev => {
      const updated = prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId];
      const eligible = bulkAction === 'return' ? getEligibleReturnItems() : getEligibleCancelItems();
      setSelectAll(updated.length === eligible.length && eligible.length > 0);
      return updated;
    });
  };

  const toggleSelectAll = (action) => {
    const eligible = action === 'return' ? getEligibleReturnItems() : getEligibleCancelItems();
    if (selectAll) {
      setSelectedItems([]);
      setSelectAll(false);
    } else {
      setSelectedItems(eligible.map(i => i.item_id));
      setSelectAll(true);
    }
  };

  const openBulkModal = (action) => {
    const eligible = action === 'return' ? getEligibleReturnItems() : getEligibleCancelItems();
    if (eligible.length === 0) {
      toast.info(`No eligible items for bulk ${action}.`);
      return;
    }
    setBulkAction(action);
    setBulkRemark('');
    setSelectedItems(eligible.map(i => i.item_id));
    setSelectAll(true);

    if (action === 'return') {
      const initialQuantities = {};
      eligible.forEach(item => {
        const totalReturnedQty = getTotalReturnedQtyModal(item.item_id);
        const maxReturnable = Number(item.item_qty) - totalReturnedQty;
        initialQuantities[item.item_id] = maxReturnable;
      });
      setBulkQuantities(initialQuantities);
    } else {
      setBulkQuantities({});
    }

    setShowBulkModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeBulkModal = () => {
    setShowBulkModal(false);
    setBulkRemark('');
    setSelectedItems([]);
    setSelectAll(false);
    setBulkAction('');
    setBulkQuantities({});
    document.body.style.overflow = '';
  };

  const updateBulkQuantity = (itemId, newQty, maxQty) => {
    let qty = parseInt(newQty);
    if (isNaN(qty)) qty = 1;
    if (qty < 1) qty = 1;
    if (qty > maxQty) qty = maxQty;
    setBulkQuantities(prev => ({ ...prev, [itemId]: qty }));
  };

  const increaseBulkQty = (itemId, maxQty) => {
    setBulkQuantities(prev => {
      const current = prev[itemId] || 1;
      const newVal = Math.min(current + 1, maxQty);
      return { ...prev, [itemId]: newVal };
    });
  };

  const decreaseBulkQty = (itemId) => {
    setBulkQuantities(prev => {
      const current = prev[itemId] || 1;
      const newVal = Math.max(current - 1, 1);
      return { ...prev, [itemId]: newVal };
    });
  };

  const handleBulkReturn = async () => {
    if (!bulkRemark.trim()) {
      toast.error("Please provide a common reason for return.");
      return;
    }
    if (selectedItems.length === 0) {
      toast.error("Please select at least one item.");
      return;
    }

    const selectedItemDetails = [];
    for (const item of items) {
      if (selectedItems.includes(item.item_id)) {
        const returnQty = bulkQuantities[item.item_id] || 1;
        const totalReturnedQty = getTotalReturnedQtyModal(item.item_id);
        const maxReturnable = Number(item.item_qty) - totalReturnedQty;

        if (returnQty <= 0) {
          toast.error(`Please enter a valid return quantity for ${item.item_name}.`);
          return;
        }
        if (returnQty > maxReturnable) {
          toast.error(`Maximum returnable quantity for ${item.item_name} is ${maxReturnable}.`);
          return;
        }

        selectedItemDetails.push({
          order_item_id: item.item_id,
          return_quantity: returnQty,
        });
      }
    }

    if (selectedItemDetails.length === 0) {
      toast.error("No items selected for return.");
      return;
    }

    setBulkSubmitting(true);
    try {
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json"
      };
      const payload = {
        order_id: orderInfo?.business_order_id,
        business_id: orderInfo?.business_id,
        return_reason: bulkRemark,
        items: selectedItemDetails,
      };
      const response = await axios.post(
        `${apiB2BURL}/Customer/Orders/BulkReturnRequest`,
        payload,
        { headers, params: { lang } }
      );
      if (response.data.success) {
        toast.success("Bulk return request submitted successfully.");
        OrderInfo();
        closeBulkModal();
      } else {
        toast.error(response.data.message || "Failed to submit bulk return.");
      }
    } catch (error) {
      console.error("Bulk return error:", error);
      toast.error("Error submitting bulk return request.");
    } finally {
      setBulkSubmitting(false);
    }
  };

  const handleBulkCancel = async () => {
    if (!bulkRemark.trim()) {
      toast.error("Please provide a common cancellation remark.");
      return;
    }
    if (selectedItems.length === 0) {
      toast.error("Please select at least one item.");
      return;
    }
    setBulkSubmitting(true);
    try {
      const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
      const headers = {
        token,
        businessid: String(business_id),
        businessuserid: String(business_user_id),
        Accept: "application/json",
        "Content-Type": "application/json"
      };
      const selectedItemDetails = items
        .filter(i => selectedItems.includes(i.item_id))
        .map(i => ({
          business_order_item_id: i.item_id,
          business_order_cancel_item_name: i.item_name,
          business_order_cancel_item_number: i.item_number,
          business_order_cancel_item_brand_name: i.item_brand,
          business_order_cancel_item_sup_id: i.business_order_item_sup_id,
          business_order_cancel_item_qty: i.item_qty,
          business_order_cancel_item_price: i.item_price,
          business_order_cancel_item_sub_total: i.item_sub_total,
          business_order_cancel_item_store_id: i.business_order_item_store_id,
          business_order_cancel_item_stock_oe: i.stock_oe,
        }));

      const payload = {
        business_order_id: orderInfo?.business_order_id,
        business_id,
        business_order_cancel_remark: bulkRemark,
        items: selectedItemDetails,
      };
      const response = await axios.post(
        `${apiB2BURL}/Customer/Orders/BulkCancelOrderItems`,
        payload,
        { headers }
      );
      if (response.data.success) {
        toast.success("Bulk cancel request submitted successfully.");
        OrderInfo();
        closeBulkModal();
      } else {
        toast.error(response.data.message || "Failed to submit bulk cancel.");
      }
    } catch (error) {
      console.error("Bulk cancel error:", error);
      toast.error("Error submitting bulk cancel request.");
    } finally {
      setBulkSubmitting(false);
    }
  };

  const isOrderFullyReturned =
    items.length > 0 &&
    items.every(item => Number(item.business_return_qty || 0) >= Number(item.item_qty));

  const isOrderActive =
    Number(orderInfo?.business_order_status) !== 6 &&
    Number(orderInfo?.business_order_status) !== 7;

  const isPendingOrder = Number(orderInfo?.business_order_status) === 0;

  return (
    <>
      {loading ? (
        <div style={{ height: "70vh" }}>
          <OverlayLoader />
        </div>
      ) : (
        <main>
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

                    <div className="row">
                      <div className="col-md-7">
                        <h3 className="account-sub-title d-none d-md-block">
                          <i className="sicon-social-dropbox align-middle mr-3" />
                          {t("order_number", { value: ":" + order_uid })}
                        </h3>
                      </div>
                      <div className="col-md-5 align-bottom d-flex justify-content-right">
                        {orderInfo?.business_order_status === 6 ? (
                          <div style={{ paddingTop: '10px', color: '#dc3545', fontWeight: '600', fontSize: '14px' }}>
                            <i className="fa fa-ban mr-1"></i> This order has been fully cancelled
                          </div>
                        ) : orderInfo?.business_order_status === 7 ? (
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
                      <div className="order-summary">
                        <table className="table">
                          <tbody>
                            <tr>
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
                              <td className="text-left align-top" style={{ width: "30%", textTransform: 'uppercase', textAlign: 'center' }}>
                                <h5>{t("payment_method")}</h5>
                                {details.business_order_payment_method === "cod" ? (
                                  <b>Cash on Delivery</b>
                                ) : (
                                  <b>{details.business_order_payment_method}</b>
                                )}
                                <img src={qrCodeURL} alt="QR Code" />
                              </td>
                              <td className="text-left align-top" style={{ width: "40%" }}>
                                <div className="align-right">
                                  <h5>{t("order_summary")}</h5>
                                  <table className="table">
                                    <tbody>
                                      <tr><td>{t("Amount")}</td><th>: {details.display_grand_total && (<span>{(Number(details.business_order_grand_total) + Number(details.business_order_total_saving ?? 0)).toFixed(2)}</span>)} AED</th></tr>
                                      <tr><td>{t("shipping_charges")}</td><th>: 0.00</th></tr>
                                      {details.business_order_payment_method === 'cod' && details.cod_applicable === 1 && (<tr><td>{t("shipping_charges")}</td><th>: {details.display_cod_charges}</th></tr>)}
                                      <tr><td>{t("Discount")}</td><th>: {details.business_order_total_saving && (<span>{details.business_order_total_saving || '00.0'}</span>)} AED</th></tr>
                                      <tr><td>{t("Taxable Amount")}</td><th>: {details.display_excl_vat && <span>{details.display_excl_vat}</span>}</th></tr>
                                      <tr><td>{t("VAT 5%")}</td><th>: {details.display_vat_amount && <span>{details.display_vat_amount}</span>}</th></tr>
                                      <tr><td>{t("grand_total")}</td><th>: {details.display_grand_total}</th></tr>
                                      {(details.business_order_payment_method === "cod" || details.business_order_payment_method === "bank") && details.business_balance_amount > 0 && (<tr><td style={{ color: 'red', fontWeight: 'bold' }}>Due Amount</td><td style={{ color: 'red', fontWeight: 'bold' }}>: {details.business_balance_amount} AED</td></tr>)}
                                    </tbody>
                                  </table>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {isOrderActive && items.length > 0 && (
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          padding: '10px 16px',
                          marginBottom: '10px',
                          flexWrap: 'wrap'
                        }}>
                          <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>
                            Bulk Actions:
                          </span>
                          {!isPendingOrder && (
                            <button
                              className="btn btn-primary btn-sm btn-rounded"
                              onClick={() => openBulkModal('return')}
                              style={{ fontSize: '12px', padding: '4px 12px' }}
                            >
                              <i className="fa fa-undo mr-1"></i> Bulk Return
                            </button>
                          )}
                          {isPendingOrder && (
                            <button
                              className="btn btn-danger btn-sm btn-rounded"
                              onClick={() => openBulkModal('cancel')}
                              style={{ fontSize: '12px', padding: '4px 12px' }}
                            >
                              <i className="fa fa-times mr-1"></i> Bulk Cancel
                            </button>
                          )}
                        </div>
                      )}

                      <div className="order-summary">
                        <table className="table table-cart">
                          <thead>
                            <tr>
                              {isOrderActive && <th style={{ width: '36px', textAlign: 'center' }}></th>}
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
                              const isChecked = selectedItems.includes(item.item_id);

                              return (
                                <>
                                  <tr className="product-row">
                                    {isOrderActive && (
                                      <td style={{ textAlign: 'center', verticalAlign: 'top', paddingTop: '16px' }}>
                                        <input
                                          type="checkbox"
                                          checked={isChecked}
                                          onChange={() => {
                                            setSelectedItems(prev =>
                                              prev.includes(item.item_id)
                                                ? prev.filter(id => id !== item.item_id)
                                                : [...prev, item.item_id]
                                            );
                                          }}
                                          style={{ width: '15px', height: '15px', cursor: 'pointer' }}
                                        />
                                      </td>
                                    )}
                                    <td className="product-col text-left">
                                      <h5 className="product-title">
                                        {item.item_name}
                                        <br />
                                        {item.item_number}
                                        <br />
                                        {(() => {
                                          const rejectedReturnsCount = itemReturns.filter((ret) => Number(ret.business_return_status) === 4).length;
                                          const hideReturnButton = rejectedReturnsCount >= 2;
                                          const latestReturnRequest = [...itemReturns]?.sort((a, b) => new Date(b.business_return_request_date) - new Date(a.business_return_request_date))?.[0];
                                          const rejectedCancelCount = itemCancels.filter((cancel) => Number(cancel.business_order_cancel_status) === 2).length;
                                          const hideCancelButton = rejectedCancelCount >= 2;
                                          const latestCancelRequest = [...itemCancels]?.sort((a, b) => new Date(b.business_order_cancel_request_date) - new Date(a.business_order_cancel_request_date))?.[0];

                                          if (Number(orderInfo?.business_order_status) === 0) {
                                            if (latestCancelRequest && Number(latestCancelRequest.business_order_cancel_status) === 0) {
                                              return <span className="badge badge-warning text-white" style={{ padding: "6px 12px", fontSize: "12px", borderRadius: "20px", marginTop: "8px", display: "inline-block" }}>Cancel Requested</span>;
                                            }
                                            if (hideCancelButton) {
                                              return <span className="badge badge-danger" style={{ padding: "6px 12px", fontSize: "12px", borderRadius: "20px", marginTop: "8px", display: "inline-block" }}>Cancel Rejected 2 Times</span>;
                                            }
                                            return (
                                              <button style={{ padding: "0.2em 0.5em", fontSize: "1.1rem", marginRight: "8px" }} className="btn btn-danger btn-icon-left btn-rounded btn-sm" onClick={() => handleCancelItem(item)}>
                                                <i className="fa fa-times"></i> {t("Cancel")}
                                              </button>
                                            );
                                          }

                                          if (Number(orderInfo?.business_order_status) === 6) return null;

                                          if (latestReturnRequest && Number(latestReturnRequest.business_return_status) === 0) {
                                            return <span className="badge badge-warning text-white" style={{ padding: "6px 12px", fontSize: "12px", borderRadius: "20px", marginTop: "8px", display: "inline-block" }}>Return Requested</span>;
                                          }
                                          if (hideReturnButton) {
                                            return <span className="badge badge-danger" style={{ padding: "6px 12px", fontSize: "12px", borderRadius: "20px", marginTop: "8px", display: "inline-block" }}>Return Rejected 2 Times</span>;
                                          }
                                          return (
                                            <button style={{ padding: "0.2em 0.5em", fontSize: "1.1rem" }} className="btn btn-primary btn-icon-left btn-rounded btn-sm" onClick={() => openReturnModal(item)}>
                                              <i className="fa fa-undo"></i> {t("Return")}
                                            </button>
                                          );
                                        })()}

                                        {itemCancels.length > 0 && (
                                          <div style={{ marginTop: "10px", border: "1px solid #fed7d7", background: "#fff5f5", borderRadius: "8px", padding: "8px" }}>
                                            <div onClick={() => toggleCancelHistory(item.item_id)} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                              <span style={{ color: "#c53030", fontWeight: "600", fontSize: "13px" }}><i className="fa fa-times-circle"></i> Cancel History</span>
                                              <i className={`fa ml-3 ${openCancelHistory[item.item_id] ? "fa-chevron-up" : "fa-chevron-down"}`} style={{ color: "#c53030" }}></i>
                                            </div>
                                            {openCancelHistory[item.item_id] && (
                                              <div style={{ marginTop: "10px" }}>
                                                {itemCancels.map((cancel, cIndex) => (
                                                  <div key={cIndex} style={{ background: "#fff", border: "1px solid #fed7d7", borderRadius: "6px", padding: "8px", marginBottom: "6px", fontSize: "12px", textAlign: "left" }}>
                                                    <div><b>Request #{cancel.business_order_cancel_id}</b></div>
                                                    <div>Remark : {cancel.business_order_cancel_remark || "-"}</div>
                                                    <div>Cancel Request : {Number(cancel.business_order_cancel_status) === 0 ? " Pending" : Number(cancel.business_order_cancel_status) === 1 ? " Accepted" : Number(cancel.business_order_cancel_status) === 2 ? " Rejected" : "-"}</div>
                                                  </div>
                                                ))}
                                              </div>
                                            )}
                                          </div>
                                        )}

                                        {totalReturnedQty > 0 && (
                                          <div style={{ marginTop: "10px", border: "1px solid #fecaca", background: "#fef2f2", borderRadius: "8px", padding: "8px" }}>
                                            <div onClick={() => toggleReturnHistory(item.item_id)} style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                              <span style={{ color: "#b91c1c", fontWeight: "600", fontSize: "13px" }}><i className="fa fa-undo"></i> Returned</span>
                                              <i className={`fa ml-3 ${openReturnHistory[item.item_id] ? "fa-chevron-up" : "fa-chevron-down"}`} style={{ color: "#b91c1c" }}></i>
                                            </div>
                                            {openReturnHistory[item.item_id] && (
                                              <div style={{ marginTop: "10px" }}>
                                                {itemReturns.map((ret, rIndex) => (
                                                  <div key={rIndex} style={{ background: "#fff", border: "1px solid #f3d1d1", borderRadius: "6px", padding: "8px", marginBottom: "6px", fontSize: "12px", textAlign: "left" }}>
                                                    <div><b>Request #{ret.business_return_id}</b></div>
                                                    <div>Qty : {ret.business_return_qty}</div>
                                                    <div>Reason : {ret.business_return_item_reason || "-"}</div>
                                                    <div>Return Request : {ret.business_return_status === 0 ? " Pending" : ret.business_return_status === 1 ? " Accepted" : ret.business_return_status === 2 ? " Received" : ret.business_return_status === 3 ? " Refund" : ret.business_return_status === 4 ? " Rejected" : "-"}</div>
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
                                    <td><div className="product-single-qty"><div className="input-group"><span className="input-group-btn input-group-prepend">{item.item_qty}</span></div></div></td>
                                    <td className="text-center"><span className="subtotal-price">{item.item_vat_amount.toFixed(2)}</span></td>
                                    <td className="text-right"><span className="subtotal-price">{parseFloat(item.item_sub_total).toFixed(2)} AED</span></td>
                                  </tr>
                                  {item.business_order_cancel_id && <CancelStatusCard item={item} />}
                                </>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      {isOrderFullyReturned && (
                        <div style={{ marginTop: "20px", background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "10px", padding: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
                          <div>
                            <h5 style={{ marginBottom: "6px", color: "#111827" }}>Order Fully Returned</h5>
                            <p style={{ margin: 0, color: "#6b7280", fontSize: "14px" }}>All items in this order have been successfully returned.</p>
                          </div>
                          <span className="badge badge-success" style={{ fontSize: "14px", padding: "8px 14px", borderRadius: "20px" }}>Completed</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Single Return Modal */}
          {showReturnModal && returnItem && (
            <div className="modal fade show" style={{ display: 'block', position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }} tabIndex="-1" onClick={(e) => { if (e.target === e.currentTarget) closeReturnModal(); }}>
              <div className="modal-dialog" style={{ margin: '1.75rem auto' }}>
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">{t("Return Request")}</h5>
                    <button type="button" className="close" onClick={closeReturnModal}><span>&times;</span></button>
                  </div>
                  <div className="modal-body">
                    <div style={{ marginBottom: "1rem" }}>
                      <strong>{returnItem.item_name}</strong>
                      <p>Available Quantity: {returnItem.item_qty}</p>
                    </div>
                    <div className="form-group">
                      <label>{t("Return Quantity")}</label>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <button className="btn btn-secondary" onClick={decreaseQty} disabled={submitting} style={{ minWidth: "40px" }}>-</button>
                        <input type="text" value={returnQuantity} readOnly style={{ textAlign: "center", width: "50px", margin: "0 10px", height: "40px", padding: "0", lineHeight: "40px" }} />
                        <button className="btn btn-secondary" onClick={increaseQty} disabled={submitting} style={{ minWidth: "40px" }}>+</button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>{t("Reason for Return")}</label>
                      <textarea className="form-control" value={returnReason} onChange={(e) => setReturnReason(e.target.value)} disabled={submitting} rows="3"></textarea>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" disabled={submitting} onClick={closeReturnModal}>{t("Cancel")}</button>
                    <button type="button" className="btn btn-primary" disabled={submitting} onClick={handleRequestReturn}>
                      {submitting ? <span><i className="fa fa-spinner fa-spin"></i> {t("Submitting...")}</span> : t("Request for Return")}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bulk Modal */}
          {showBulkModal && (
            <>
              <div className="modal-backdrop fade show" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1040 }}></div>
              <div className="modal fade show" style={{ display: 'block', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1050, overflowX: 'hidden', overflowY: 'auto' }} tabIndex="-1" onClick={(e) => { if (e.target === e.currentTarget) closeBulkModal(); }}>
                <div className="modal-dialog modal-lg" style={{ margin: '1.75rem auto' }}>
                  <div className="modal-content">
                    <div className="modal-header" style={{ background: bulkAction === 'return' ? '#eff6ff' : '#fff5f5', borderBottom: `2px solid ${bulkAction === 'return' ? '#93c5fd' : '#fca5a5'}` }}>
                      <h5 className="modal-title" style={{ color: bulkAction === 'return' ? '#1d4ed8' : '#dc2626', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <i className={`fa ${bulkAction === 'return' ? 'fa-undo' : 'fa-times-circle'}`}></i>
                        {bulkAction === 'return' ? 'Bulk Return Request' : 'Bulk Cancel Request'}
                      </h5>
                      <button type="button" className="close" onClick={closeBulkModal} disabled={bulkSubmitting}><span>&times;</span></button>
                    </div>
                    <div className="modal-body">
                      <div style={{ background: bulkAction === 'return' ? '#eff6ff' : '#fef2f2', border: `1px solid ${bulkAction === 'return' ? '#bfdbfe' : '#fecaca'}`, borderRadius: '8px', padding: '10px 14px', marginBottom: '16px', fontSize: '13px', color: bulkAction === 'return' ? '#1e40af' : '#991b1b', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <i className={`fa ${bulkAction === 'return' ? 'fa-info-circle' : 'fa-exclamation-triangle'}`}></i>
                        {bulkAction === 'return' ? `You are requesting a return for ${selectedItems.length} item(s). Enter quantity for each item below.` : `You are requesting cancellation for ${selectedItems.length} item(s). A single common remark will apply to all.`}
                      </div>
                      <div style={{ marginBottom: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <label style={{ fontWeight: '600', fontSize: '13px', color: '#374151', margin: 0 }}>Selected Items ({selectedItems.length})</label>
                          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '12px', color: '#6b7280' }}>
                            <input type="checkbox" checked={selectAll} onChange={() => toggleSelectAll(bulkAction)} style={{ width: '14px', height: '14px' }} />
                            Select / Deselect All
                          </label>
                        </div>
                        <div style={{ maxHeight: '280px', overflowY: 'auto', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
                          {items.map(item => {
                            const eligible = bulkAction === 'return' ? getEligibleReturnItems().find(i => i.item_id === item.item_id) : getEligibleCancelItems().find(i => i.item_id === item.item_id);
                            const isChecked = selectedItems.includes(item.item_id);
                            let maxReturnable = 0, totalReturnedQty = 0;
                            if (bulkAction === 'return' && eligible) {
                              totalReturnedQty = getTotalReturnedQtyModal(item.item_id);
                              maxReturnable = Number(item.item_qty) - totalReturnedQty;
                            }
                            return (
                              <div key={item.item_id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderBottom: '1px solid #f3f4f6', background: isChecked ? (bulkAction === 'return' ? '#eff6ff' : '#fef2f2') : 'transparent', opacity: eligible ? 1 : 0.45, cursor: eligible ? 'pointer' : 'not-allowed' }} onClick={() => eligible && toggleItemSelect(item.item_id)}>
                                <input type="checkbox" checked={isChecked} disabled={!eligible} onChange={() => eligible && toggleItemSelect(item.item_id)} style={{ width: '15px', height: '15px', cursor: eligible ? 'pointer' : 'not-allowed', flexShrink: 0 }} />
                                <div style={{ flex: 2, minWidth: 0 }}>
                                  <div style={{ fontWeight: '500', fontSize: '13px', color: '#111827' }}>{item.item_name}</div>
                                  <div style={{ fontSize: '11px', color: '#9ca3af' }}>{item.item_number} &nbsp;|&nbsp; Brand: {item.item_brand}</div>
                                  {bulkAction === 'return' && eligible && <div style={{ fontSize: '10px', color: '#6b7280', marginTop: '2px' }}>Ordered: {item.item_qty} | Already Returned: {totalReturnedQty} | Max Returnable: {maxReturnable}</div>}
                                </div>
                                {bulkAction === 'return' && eligible && isChecked && (
                                  <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={(e) => { e.stopPropagation(); decreaseBulkQty(item.item_id); }} disabled={bulkSubmitting} style={{ width: '28px', height: '28px', padding: '0', borderRadius: '4px' }}>-</button>
                                    <input type="number" value={bulkQuantities[item.item_id] || maxReturnable} onChange={(e) => { e.stopPropagation(); updateBulkQuantity(item.item_id, e.target.value, maxReturnable); }} onClick={(e) => e.stopPropagation()} disabled={bulkSubmitting} style={{ width: '55px', textAlign: 'center', height: '28px', borderRadius: '4px', border: '1px solid #ccc', padding: '0 4px' }} />
                                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={(e) => { e.stopPropagation(); increaseBulkQty(item.item_id, maxReturnable); }} disabled={bulkSubmitting} style={{ width: '28px', height: '28px', padding: '0', borderRadius: '4px' }}>+</button>
                                  </div>
                                )}
                                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>Qty: {item.item_qty}</div>
                                  <div style={{ fontSize: '11px', color: '#6b7280' }}>{parseFloat(item.item_sub_total).toFixed(2)} AED</div>
                                </div>
                                {!eligible && <span style={{ fontSize: '10px', background: '#fee2e2', color: '#991b1b', padding: '2px 6px', borderRadius: '10px', whiteSpace: 'nowrap', flexShrink: 0 }}>Not eligible</span>}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      <div className="form-group">
                        <label style={{ fontWeight: '600', fontSize: '13px', color: '#374151' }}>{bulkAction === 'return' ? 'Common Reason for Return' : 'Common Cancellation Remark'} <span style={{ color: '#ef4444' }}>*</span></label>
                        <textarea className="form-control" rows={3} value={bulkRemark} onChange={(e) => setBulkRemark(e.target.value)} disabled={bulkSubmitting} placeholder={bulkAction === 'return' ? 'Enter return reason — this will apply to all selected items...' : 'Enter cancellation remark — this will apply to all selected items...'} style={{ fontSize: '13px', resize: 'vertical' }} />
                        <small style={{ color: '#6b7280', fontSize: '11px' }}>This remark will be applied to all {selectedItems.length} selected item(s).</small>
                      </div>
                    </div>
                    <div className="modal-footer" style={{ background: '#f9fafb', borderTop: '1px solid #e5e7eb' }}>
                      <span style={{ marginRight: 'auto', fontSize: '12px', background: bulkAction === 'return' ? '#dbeafe' : '#fee2e2', color: bulkAction === 'return' ? '#1e40af' : '#991b1b', padding: '4px 10px', borderRadius: '20px', fontWeight: '500' }}>{selectedItems.length} item(s) selected</span>
                      <button type="button" className="btn btn-secondary" disabled={bulkSubmitting} onClick={closeBulkModal}>Close</button>
                      <button type="button" className={`btn ${bulkAction === 'return' ? 'btn-primary' : 'btn-danger'}`} disabled={bulkSubmitting || selectedItems.length === 0} onClick={bulkAction === 'return' ? handleBulkReturn : handleBulkCancel}>
                        {bulkSubmitting ? <span><i className="fa fa-spinner fa-spin mr-1"></i> Submitting...</span> : bulkAction === 'return' ? <span><i className="fa fa-undo mr-1"></i> Submit Bulk Return</span> : <span><i className="fa fa-times mr-1"></i> Submit Bulk Cancel</span>}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

        </main>
      )}
    </>
  );
};

export default OrderDetails;