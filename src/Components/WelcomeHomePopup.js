import { useCallback, useEffect, useRef, useState } from "react";
import { HiXMark } from "react-icons/hi2";
import "./WelcomeHomePopup.css";
import { axiosGet, axiosPost } from "../Apis/axiosMethods";

const WelcomeHomePopup = ({ active }) => {
    const popupRef = useRef(null);
    const timerRef = useRef(null);
    const isUpdatingRef = useRef(false);
    const isMountedRef = useRef(false);
    const popupRefData = useRef(null);

    const [popup, setPopup] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    // Clear existing timer
    const clearPopupTimer = useCallback(() => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    // Get business popup from API
    const getBusinessPopup = useCallback(async () => {
        if (!isMountedRef.current) return;

        try {
            const businessId = Number(localStorage.getItem("business_id"));

            if (!Number.isInteger(businessId) || businessId <= 0) {
                setPopup(null);
                setIsVisible(false);
                return;
            }

            console.log("[POPUP] API Called:", {
                businessId,
                is_home: true,
                time: new Date().toLocaleString()
            });

            const response = await axiosGet("/Users/GetBusinessPopupByBusiness",
                {
                    business_id: businessId,
                    is_home: true
                }
            );

            if (!isMountedRef.current) return;

            if (
                !response.data?.success ||
                !response.data?.data
            ) {
                setPopup(null);
                setIsVisible(false);
                popupRefData.current = null;
                clearPopupTimer();
                return;
            }

            const popupData = response.data.data;

            popupRefData.current = popupData;
            setPopup(popupData);

            // Show popup when backend allows
            if (popupData.business_popup_can_show === true) {
                clearPopupTimer();
                setIsVisible(true);

                return;
            }

            setIsVisible(false);

            // Schedule next popup according to backend timing
            const nextShowAt =
                popupData.business_popup_next_show_at;

            if (!nextShowAt) {
                clearPopupTimer();
                return;
            }

            const remainingTime =
                new Date(nextShowAt).getTime() - Date.now();

            clearPopupTimer();

            const delay = Math.max(1000, remainingTime);

            timerRef.current = setTimeout(() => {
                if (isMountedRef.current) {
                    getBusinessPopup();
                }
            }, delay);

        } catch (error) {
            console.error("[POPUP] Get API Error:", error);
        }
    }, [clearPopupTimer]);

    // Home page enter / leave / reload
    useEffect(() => {
        if (!active) {
            isMountedRef.current = false;

            clearPopupTimer();

            setPopup(null);
            setIsVisible(false);

            popupRefData.current = null;

            return;
        }

        isMountedRef.current = true;
        getBusinessPopup();

        return () => {
            isMountedRef.current = false;
            clearPopupTimer();
        };

    }, [active, getBusinessPopup, clearPopupTimer]);

    // Schedule next popup after view update
    const scheduleNextCheck = useCallback((currentPopup) => {
        const minutes = Number(
            currentPopup?.business_popup_time_duration
        );

        if (!Number.isFinite(minutes) || minutes <= 0) {
            return;
        }

        clearPopupTimer();

        const delay = minutes * 60 * 1000;

        timerRef.current = setTimeout(() => {
            if (isMountedRef.current) {
                getBusinessPopup();
            }
        }, delay);

    }, [clearPopupTimer, getBusinessPopup]);

    // Update popup view count
    const handlePopupViewUpdate = async () => {
        const currentPopup = popupRefData.current;

        if (isUpdatingRef.current || !currentPopup) return;

        isUpdatingRef.current = true;

        try {
            const businessId = Number(
                localStorage.getItem("business_id")
            );

            const response = await axiosPost("/Users/UpdateBusinessPopupViewByBusiness", {
                business_id: businessId,
                business_popup_id: currentPopup.business_popup_id
            }
            );

            if (response.data?.success) {
                scheduleNextCheck(currentPopup);
            }

        } catch (error) {
            console.error(
                "[POPUP] View Update Error:",
                error
            );
        } finally {
            isUpdatingRef.current = false;
        }
    };

    // Close popup
    const handleClose = async () => {
        if (!isVisible) return;

        setIsVisible(false);

        await handlePopupViewUpdate();
    };

    // Banner click
    const handleBannerClick = async () => {
        if (!isVisible) return;

        const link = popup?.business_popup_link;

        setIsVisible(false);

        await handlePopupViewUpdate();

        if (link) {
            window.location.href = link;
        }
    };

    // Outside click and scroll lock
    useEffect(() => {
        if (!active || !isVisible) return;

        const handleClickOutside = (event) => {
            if (
                popupRef.current &&
                !popupRef.current.contains(event.target)
            ) {
                handleClose();
            }
        };

        const previousBodyOverflow = document.body.style.overflow;
        const previousHtmlOverflow = document.documentElement.style.overflow;
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.body.style.overflow = previousBodyOverflow;
            document.documentElement.style.overflow = previousHtmlOverflow;
            document.removeEventListener("mousedown", handleClickOutside);
        };

    }, [active, isVisible]);

    if (!active || !isVisible || !popup?.business_popup_image_url) {
        return null;
    }

    return (
        <div className="welcome-home-popup-overlay">
            <div
                ref={popupRef}
                className="welcome-home-popup-box"
            >
                <button
                    type="button"
                    className="welcome-home-popup-close-btn"
                    onClick={handleClose}
                >
                    <HiXMark
                        style={{
                            width: "25px",
                            height: "25px",
                            strokeWidth: 1
                        }}
                    />
                </button>

                <img
                    src={popup.business_popup_image_url}
                    alt="Welcome Banner"
                    className="welcome-home-popup-image"
                    onClick={handleBannerClick}
                    style={{
                        cursor: popup.business_popup_link
                            ? "pointer"
                            : "default"
                    }}
                />
            </div>
        </div>
    );
};

export default WelcomeHomePopup;
