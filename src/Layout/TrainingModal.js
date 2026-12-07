
import React, { useEffect } from "react";
import Config from "../appConfig";

const TrainingModal = ({ show, onClose }) => {
    useEffect(() => {
        if (!show) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [show]);

    if (!show) return null;

    const videoUrl =
        Config.country === "ksa"
            ? "https://www.youtube.com/embed/GqzTseUQrHc?autoplay=1"
            : "https://www.youtube.com/embed/K2WF6Qsn_q8?autoplay=1";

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
            aria-labelledby="trainingModalTitle"
        >
            <div
                className="modal-dialog modal-dialog-centered modal-lg"
                role="document"
                onClick={(e) => e.stopPropagation()}
                style={{
                    width: "calc(100% - 30px)",
                    maxWidth: "800px",
                    margin: "50px auto",
                }}
            >
                <div className="modal-content">

                    {/* HEADER */}
                    <div className="modal-header">
                        <h5
                            className="modal-title"
                            id="trainingModalTitle"
                        >
                            Training Video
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

                    {/* VIDEO */}
                    <div className="modal-body p-0">
                        <div className="embed-responsive embed-responsive-16by9">
                            <iframe
                                src={videoUrl}
                                title="Training Video"
                                allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default TrainingModal;
