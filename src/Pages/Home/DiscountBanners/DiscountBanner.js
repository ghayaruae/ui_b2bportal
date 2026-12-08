import { useContext, useRef, useState } from 'react';
import "./DiscountBanner.css";
import { ConfigContext } from '../../../Context/ConfigContext';

const DiscountBanner = () => {

    const { vehicleType } = useContext(ConfigContext);

    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);

    const hoverTimer = useRef(null);

    // ================= HIDE BANNER =================
    const hideBanner = () => {
        setHidden(true);
    };

    // ================= OPEN PANEL =================
    const openPanel = () => {

        hoverTimer.current = setTimeout(() => {
            setOpen(true);
        }, 200);
    };

    // ================= CLOSE PANEL =================
    const closePanel = () => {

        clearTimeout(hoverTimer.current);
        setOpen(false);
    };

    const handleImageClick = (e) => {
        window.location.href = `/Spare-Parts/PartsByBrand/${Number(vehicleType) === 1 ? "4595-STELLOX" : "10069-ABSEL"}`
        hideBanner();
    }

    // ================= HANDLE GIF CLICK =================
    const handleButtonClick = (e) => {

        const rect = e.target.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const width = rect.width;
        const height = rect.height;

        // 👉 RIGHT CENTER CLICK = HIDE
        if (
            x > width * 0.65 &&
            y > height * 0.30 &&
            y < height * 0.70
        ) {
            hideBanner();
            return;
        }

        // 👉 OTHERWISE OPEN PANEL
        openPanel();
    };

    // ================= HIDE COMPONENT =================
    if (hidden) return null;

    return (
        <>
            {open && (
                <div
                    className="side-overlay"
                    onClick={closePanel}
                />
            )}

            <div
                className={`side-unit ${open ? "open" : ""}`}
                onMouseLeave={closePanel}
            >

                {/* LEFT PANEL */}
                <div className="side-panel">

                    <img
                        src={`/assets/images/banners/${Number(vehicleType) === 1 ? "truck_banner.png" : "absel.png"}`}
                        alt="discount"
                        onClick={handleImageClick}
                        className="social-banner-img"
                        style={{ cursor: "pointer" }}
                    />

                </div>

                {/* RIGHT GIF BUTTON */}
                <div
                    className="side-btn"
                    onMouseEnter={openPanel}
                >

                    <img
                        src="/assets/images/banners/button_img.gif"
                        alt="discount"
                        onClick={handleButtonClick}
                        style={{ cursor: "pointer" }}
                    />

                </div>

            </div>
        </>
    )
}

export default DiscountBanner;