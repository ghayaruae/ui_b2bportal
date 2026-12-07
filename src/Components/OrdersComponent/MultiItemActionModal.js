// import { useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// const MultiItemActionModal = ({
//     mode,           // "cancel" | "return"
//     items,          // selectedCancelItems or selectedReturnItems
//     orderInfo,
//     apiB2BURL,
//     token,
//     onClose,
//     onSuccess,
// }) => {
//     const isCancel = mode === "cancel";

//     // qty state: { [item_id]: number }
//     const [qtys, setQtys] = useState(() => {
//         const init = {};
//         items.forEach((item) => { init[item.item_id] = 1; });
//         return init;
//     });

//     const [remark, setRemark] = useState("");
//     const [submitting, setSubmitting] = useState(false);

//     const changeQty = (itemId, delta, max) => {
//         setQtys((prev) => ({
//             ...prev,
//             [itemId]: Math.max(1, Math.min(max, (prev[itemId] || 1) + delta)),
//         }));
//     };

//     const handleSubmit = async () => {
//         if (!remark.trim()) {
//             toast.error(isCancel ? "Please enter cancellation remark" : "Please enter return reason");
//             return;
//         }

//         setSubmitting(true);
//         try {
//             const business_id = localStorage.getItem("business_id");
//             const business_user_id = localStorage.getItem("business_user_id");
//             const headers = {
//                 token,
//                 businessid: String(business_id),
//                 businessuserid: String(business_user_id),
//                 Accept: "application/json",
//                 "Content-Type": "application/json",
//             };

//             if (isCancel) {
//                 const payload = {
//                     business_order_id: orderInfo?.business_order_id,
//                     business_id,
//                     business_order_cancel_remark: remark,
//                     items: items.map((item) => ({
//                         business_order_item_id: item.item_id,
//                         business_order_cancel_item_name: item.item_name,
//                         business_order_cancel_item_number: item.item_number,
//                         business_order_cancel_item_brand_name: item.item_brand,
//                         business_order_cancel_item_sup_id: item.business_order_item_sup_id,
//                         business_order_cancel_item_qty: qtys[item.item_id],
//                         business_order_cancel_item_price: item.item_price,
//                         business_order_cancel_item_sub_total: item.item_price * qtys[item.item_id],
//                         business_order_cancel_item_store_id: item.business_order_item_store_id,
//                         business_order_cancel_item_stock_oe: item.stock_oe,
//                     })),
//                 };
//                 await axios.post(`${apiB2BURL}/Customer/Orders/RequestCancelOrderItems`, payload, { headers });
//                 toast.success("Cancel request submitted successfully");

//             } else {
//                 const payload = {
//                     order_id: orderInfo?.business_order_id,
//                     business_id: orderInfo?.business_id,
//                     return_reason: remark,
//                     items: items.map((item) => ({
//                         order_item_id: item.item_id,
//                         return_quantity: qtys[item.item_id],
//                         business_return_item_store_id: item.business_order_item_store_id,
//                     })),
//                 };
//                 await axios.post(`${apiB2BURL}/Customer/Orders/ReturnRequestMultiple`, payload, { headers });
//                 toast.success("Return request submitted successfully");
//             }

//             onSuccess();
//             onClose();
//         } catch (err) {
//             console.error(err);
//             toast.error("Something went wrong. Please try again.");
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     return (
//         <div
//             className="modal fade show"
//             style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
//             tabIndex="-1"
//         >
//             <div className="modal-dialog modal-lg" role="document">
//                 <div className="modal-content">

//                     <div className="modal-header">
//                         <h5 className="modal-title">
//                             {isCancel ? "Cancel Items" : "Return Items"}
//                         </h5>
//                         <button className="close" onClick={onClose}>
//                             <span>&times;</span>
//                         </button>
//                     </div>

//                     <div className="modal-body">
//                         {/* Items table with qty selector */}
//                         <table className="table table-sm" style={{ marginBottom: "1.25rem" }}>
//                             <thead>
//                                 <tr>
//                                     <th style={{ textAlign: "left" }}>Item</th>
//                                     <th>Part no</th>
//                                     <th>Ordered qty</th>
//                                     <th>{isCancel ? "Cancel qty" : "Return qty"}</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {items.map((item) => {
//                                     const maxQty = isCancel
//                                         ? (item.available_cancel_qty || item.item_qty)
//                                         : (item.max_returnable_qty || item.item_qty);
//                                     return (
//                                         <tr key={item.item_id}>
//                                             <td style={{ textAlign: "left" }}>{item.item_name}</td>
//                                             <td>{item.item_number}</td>
//                                             <td style={{ textAlign: "center" }}>{item.item_qty}</td>
//                                             <td>
//                                                 <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
//                                                     <button
//                                                         className="btn btn-sm btn-outline-secondary"
//                                                         onClick={() => changeQty(item.item_id, -1, item.item_qty)}
//                                                         disabled={submitting || qtys[item.item_id] <= 1}
//                                                     >−</button>
//                                                     <span style={{ minWidth: "24px", textAlign: "center", fontWeight: "500" }}>
//                                                         {qtys[item.item_id]}
//                                                     </span>
//                                                     <button
//                                                         className="btn btn-sm btn-outline-secondary"
//                                                         onClick={() => changeQty(item.item_id, 1, item.item_qty)}
//                                                         disabled={submitting || qtys[item.item_id] >= item.item_qty}
//                                                     >+</button>
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     )
//                                 })}
//                             </tbody>
//                         </table>

//                         {/* Single remark for all items */}
//                         <div className="form-group">
//                             <label>
//                                 {isCancel ? "Cancellation remark" : "Return reason"}
//                                 <span style={{ color: "red" }}> *</span>
//                             </label>
//                             <textarea
//                                 className="form-control"
//                                 rows={3}
//                                 placeholder={isCancel ? "Enter cancellation remark..." : "Enter return reason..."}
//                                 value={remark}
//                                 onChange={(e) => setRemark(e.target.value)}
//                                 disabled={submitting}
//                             />
//                         </div>
//                     </div>

//                     <div className="modal-footer">
//                         <button className="btn btn-secondary" onClick={onClose} disabled={submitting}>
//                             Close
//                         </button>
//                         <button
//                             className={`btn ${isCancel ? "btn-danger" : "btn-primary"}`}
//                             onClick={handleSubmit}
//                             disabled={submitting}
//                         >
//                             {submitting ? (
//                                 <span><i className="fa fa-spinner fa-spin" /> Submitting...</span>
//                             ) : (
//                                 isCancel ? "Submit cancel" : "Submit return"
//                             )}
//                         </button>
//                     </div>

//                 </div>
//             </div>
//         </div>
//     );
// };

// export default MultiItemActionModal;

import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const MultiItemActionModal = ({
    mode, // "cancel" | "return"
    items,
    orderInfo,
    apiB2BURL,
    token,
    onClose,
    onSuccess,
}) => {

    const isCancel = mode === "cancel";

    // ────────────────────────────────────────────────
    // QTY STATE
    // ────────────────────────────────────────────────
    const [qtys, setQtys] = useState(() => {

        const init = {};

        items.forEach((item) => {

            const maxQty = isCancel
                ? Number(item.available_cancel_qty || item.available_qty || item.item_qty)
                : Number(item.max_returnable_qty || item.available_qty || item.item_qty);

            init[item.item_id] = maxQty > 0 ? 1 : 0;
        });

        return init;
    });

    const [remark, setRemark] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // ────────────────────────────────────────────────
    // CHANGE QTY
    // ────────────────────────────────────────────────
    const changeQty = (itemId, delta, max) => {

        setQtys((prev) => ({

            ...prev,

            [itemId]: Math.max(
                1,
                Math.min(
                    max,
                    (prev[itemId] || 1) + delta
                )
            ),
        }));
    };

    // ────────────────────────────────────────────────
    // SUBMIT
    // ────────────────────────────────────────────────
    const handleSubmit = async () => {

        if (!remark.trim()) {

            toast.error(
                isCancel
                    ? "Please enter cancellation remark"
                    : "Please enter return reason"
            );

            return;
        }

        setSubmitting(true);

        try {

            const business_id =
                localStorage.getItem("business_id");

            const business_user_id =
                localStorage.getItem("business_user_id");

            const headers = {
                token,
                businessid: String(business_id),
                businessuserid: String(business_user_id),
                Accept: "application/json",
                "Content-Type": "application/json",
            };

            // ────────────────────────────────────────────────
            // CANCEL
            // ────────────────────────────────────────────────
            if (isCancel) {

                const payload = {

                    business_order_id:
                        orderInfo?.business_order_id,

                    business_id,

                    business_order_cancel_remark:
                        remark,

                    items: items.map((item) => ({

                        business_order_item_id:
                            item.item_id,

                        business_order_cancel_item_name:
                            item.item_name,

                        business_order_cancel_item_number:
                            item.item_number,

                        business_order_cancel_item_brand_name:
                            item.item_brand,

                        business_order_cancel_item_sup_id:
                            item.business_order_item_sup_id,

                        business_order_cancel_item_qty:
                            Number(qtys[item.item_id]),

                        business_order_cancel_item_price:
                            item.item_price,

                        business_order_cancel_item_sub_total:
                            Number(item.item_price) *
                            Number(qtys[item.item_id]),

                        business_order_cancel_item_store_id:
                            item.business_order_item_store_id,

                        business_order_cancel_item_stock_oe:
                            item.stock_oe,
                    })),
                };

                await axios.post(
                    `${apiB2BURL}/Customer/Orders/RequestCancelOrderItems`,
                    payload,
                    { headers }
                );

                toast.success(
                    "Cancel request submitted successfully"
                );

            }

            // ────────────────────────────────────────────────
            // RETURN
            // ────────────────────────────────────────────────
            else {

                const payload = {

                    order_id:
                        orderInfo?.business_order_id,

                    business_id:
                        orderInfo?.business_id,

                    return_reason:
                        remark,

                    items: items.map((item) => ({

                        order_item_id:
                            item.item_id,

                        return_quantity:
                            Number(qtys[item.item_id]),

                        business_return_item_store_id:
                            item.business_order_item_store_id,
                    })),
                };

                await axios.post(
                    `${apiB2BURL}/Customer/Orders/ReturnRequestOrderItems`,
                    payload,
                    { headers }
                );

                toast.success(
                    "Return request submitted successfully"
                );
            }

            onSuccess();
            onClose();

        } catch (err) {

            console.error(err);

            toast.error(
                "Something went wrong. Please try again."
            );

        } finally {

            setSubmitting(false);
        }
    };

    // ────────────────────────────────────────────────
    // RENDER
    // ────────────────────────────────────────────────
    return (

        <div
            className="modal fade show"
            style={{
                display: "block",
                backgroundColor: "rgba(0,0,0,0.5)",
                zIndex: 999999
            }}
            tabIndex="-1"
        >

            <div
                className="modal-dialog modal-lg"
                role="document"
            >

                <div className="modal-content">

                    {/* HEADER */}
                    <div className="modal-header">

                        <h5 className="modal-title">

                            {isCancel
                                ? "Cancel Items"
                                : "Return Items"}

                        </h5>

                        <button
                            className="close"
                            onClick={onClose}
                        >
                            <span>&times;</span>
                        </button>

                    </div>

                    {/* BODY */}
                    <div className="modal-body">

                        {/* ITEMS TABLE */}
                        <table
                            className="table table-sm"
                            style={{
                                marginBottom: "1.25rem"
                            }}
                        >

                            <thead>

                                <tr>

                                    <th
                                        style={{
                                            textAlign: "left"
                                        }}
                                    >
                                        Item
                                    </th>

                                    <th>
                                        Part no
                                    </th>

                                    <th>
                                        Ordered qty
                                    </th>

                                    <th>
                                        Available qty
                                    </th>

                                    <th>
                                        {isCancel
                                            ? "Cancel qty"
                                            : "Return qty"}
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {items.map((item) => {

                                    const maxQty = isCancel
                                        ? Number(
                                            item.available_cancel_qty ||
                                            item.available_qty ||
                                            item.item_qty
                                        )
                                        : Number(
                                            item.max_returnable_qty ||
                                            item.available_qty ||
                                            item.item_qty
                                        );

                                    return (

                                        <tr key={item.item_id}>

                                            {/* ITEM NAME */}
                                            <td
                                                style={{
                                                    textAlign: "left"
                                                }}
                                            >
                                                {item.item_name}
                                            </td>

                                            {/* PART NUMBER */}
                                            <td>
                                                {item.item_number}
                                            </td>

                                            {/* ORDERED QTY */}
                                            <td
                                                style={{
                                                    textAlign: "center"
                                                }}
                                            >
                                                {item.item_qty}
                                            </td>

                                            {/* AVAILABLE QTY */}
                                            <td
                                                style={{
                                                    textAlign: "center",
                                                    fontWeight: "600",
                                                    color: "#198754"
                                                }}
                                            >
                                                {maxQty}
                                            </td>

                                            {/* CHANGE QTY */}
                                            <td>

                                                <div
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        gap: "6px"
                                                    }}
                                                >

                                                    {/* MINUS */}
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() =>
                                                            changeQty(
                                                                item.item_id,
                                                                -1,
                                                                maxQty
                                                            )
                                                        }
                                                        disabled={
                                                            submitting ||
                                                            qtys[item.item_id] <= 1
                                                        }
                                                    >
                                                        −
                                                    </button>

                                                    {/* VALUE */}
                                                    <span
                                                        style={{
                                                            minWidth: "24px",
                                                            textAlign: "center",
                                                            fontWeight: "500"
                                                        }}
                                                    >
                                                        {
                                                            qtys[item.item_id]
                                                        }
                                                    </span>

                                                    {/* PLUS */}
                                                    <button
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() =>
                                                            changeQty(
                                                                item.item_id,
                                                                1,
                                                                maxQty
                                                            )
                                                        }
                                                        disabled={
                                                            submitting ||
                                                            qtys[item.item_id] >= maxQty
                                                        }
                                                    >
                                                        +
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>
                                    );
                                })}

                            </tbody>

                        </table>

                        {/* REMARK */}
                        <div className="form-group">

                            <label>

                                {isCancel
                                    ? "Cancellation remark"
                                    : "Return reason"}

                                <span
                                    style={{
                                        color: "red"
                                    }}
                                >
                                    {" "}*
                                </span>

                            </label>

                            <textarea
                                className="form-control"
                                rows={3}
                                placeholder={
                                    isCancel
                                        ? "Enter cancellation remark..."
                                        : "Enter return reason..."
                                }
                                value={remark}
                                onChange={(e) =>
                                    setRemark(e.target.value)
                                }
                                disabled={submitting}
                            />

                        </div>

                    </div>

                    {/* FOOTER */}
                    <div className="modal-footer">

                        <button
                            className="btn btn-secondary"
                            onClick={onClose}
                            disabled={submitting}
                        >
                            Close
                        </button>

                        <button
                            className={`btn ${isCancel
                                ? "btn-danger"
                                : "btn-primary"
                                }`}
                            onClick={handleSubmit}
                            disabled={submitting}
                        >

                            {submitting ? (

                                <span>
                                    <i className="fa fa-spinner fa-spin" />
                                    {" "}
                                    Submitting...
                                </span>

                            ) : (

                                isCancel
                                    ? "Submit cancel"
                                    : "Submit return"
                            )}

                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default MultiItemActionModal;