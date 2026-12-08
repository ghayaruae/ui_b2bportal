
import React, { useContext, useEffect } from "react";
import UniCarSearch from "../Pages/Cars/UniCarSearch";
import { ConfigContext } from "../Context/ConfigContext";

const MyCarSelection = ({ show, onClose }) => {

    const { vehicleType } = useContext(ConfigContext);
 
    useEffect(() => {
        if (show) {
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [show]);

    if (!show) return null;

    return (
        <div
            className="modal fade show"
            onClick={onClose}
            style={{
                display: "block",
                position: "fixed",
                inset: 0,
                zIndex: 1055,
                backgroundColor: "rgba(0, 0, 0, 0.65)",
            }}
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
            aria-labelledby="myCarSelectionTitle"
        >
            <div
                className="modal-dialog modal-dialog-centered"
                role="document"
                onClick={(e) => e.stopPropagation()}
                style={{
                    maxWidth: "550px",
                    width: "calc(100% - 30px)",
                    margin: "50px auto",
                }}
            >
                <div className="modal-content">

                    {/* HEADER */}
                    <div className="modal-header">
                        <h5
                            className="modal-title"
                            id="myCarSelectionTitle"
                        >
                            Select Your {Number(vehicleType)=== 1 ? "Truck" : "Car"}
                        </h5>

                        <button
                            type="button"
                            className="close"
                            onClick={onClose}
                            aria-label="Close"
                        >
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>

                    {/* BODY */}
                    <div className="modal-body">
                        <UniCarSearch />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default MyCarSelection;
