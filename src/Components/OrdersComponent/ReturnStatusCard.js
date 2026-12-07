import React from "react";

const ReturnStatusCard = ({ item }) => {
    const RETURN_STATUS_CONFIG = {
        0: {
            label: "Pending",
            className: "badge-warning",
            msg: "Your return request is under review.",
            border: "#ffc107"
        },
        1: {
            label: "Accepted",
            className: "badge-primary",
            msg: "Return request accepted.",
            border: "#0d6efd"
        },
        2: {
            label: "Received",
            className: "badge-info",
            msg: "Item received by warehouse.",
            border: "#0dcaf0"
        },
        3: {
            label: "Refunded",
            className: "badge-success",
            msg: "Refund processed successfully.",
            border: "#198754"
        },
        4: {
            label: "Rejected",
            className: "badge-danger",
            msg: "Return request rejected.",
            border: "#dc3545"
        }
    };

    const status = RETURN_STATUS_CONFIG[item?.business_return_status];
    if (!status) return null;

    const styles = {
        card: {
            background: "#ffffff",
            border: "1px solid #e5e7eb",
            borderLeft: `4px solid ${status.border}`,
            padding: "10px 18px",
            margin: "8px 0",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
            fontSize: "14px"
        },
        header: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "8px"
        },
        label: {
            fontWeight: 600,
            color: "#111827"
        },
        text: {
            margin: "2px 0",
            color: "#374151"
        },
        msg: {
            marginTop: "6px",
            color: "#6b7280",
            fontSize: "13px"
        }
    };

    return (
        <tr>
            <td colSpan={5} style={{ padding: 0 }}>
                <div style={styles.card}>
                    <div style={styles.header}>
                        <span style={styles.label}>Return Status</span>
                        <span className={`badge ${status.className}`}>
                            {status.label}
                        </span>
                    </div>

                    <p style={styles.text}>
                        <strong>Qty:</strong> {item.business_return_qty}
                    </p>

                    <p style={styles.text}>
                        <strong>Reason:</strong>{" "}
                        {item.business_return_reason || "N/A"}
                    </p>

                    <p style={styles.msg}>
                        {status.msg}
                    </p>
                </div>
            </td>
        </tr>
    );
};

export default ReturnStatusCard;
