import React, { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const RedeemOfferDetailImages = ({ gallery = [] }) => {
    const sliderRef = useRef(null);
    const [selectedImg, setSelectedImg] = useState(0);

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        afterChange: (current) => setSelectedImg(current),
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
    };

    const handleMediaClick = (index) => {
        setSelectedImg(index);
        sliderRef.current?.slickGoTo(index);
    };

    function SampleNextArrow({ className, style, onClick }) {
        return (
            <div
                className={className}
                style={{
                    ...style,
                    display: "block",
                    background: "#000",
                    borderRadius: "50%",
                    right: "10px",
                }}
                onClick={onClick}
            />
        );
    }

    function SamplePrevArrow({ className, style, onClick }) {
        return (
            <div
                className={className}
                style={{
                    ...style,
                    display: "block",
                    background: "#000",
                    borderRadius: "50%",
                    left: "10px",
                    zIndex: 2,
                }}
                onClick={onClick}
            />
        );
    }

    const ZoomableImage = ({ src }) => {
        const [scale, setScale] = useState(1);
        const [origin, setOrigin] = useState("50% 50%");

        const handleMouseMove = (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            setOrigin(`${x}% ${y}%`);
        };

        return (
            <div
                style={{
                    height: "300px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    overflow: "hidden",
                    cursor: "zoom-in",
                }}
                onMouseEnter={() => setScale(2)}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setScale(1)}
            >
                <img
                    src={src}
                    alt="offer"
                    style={{
                        height: "100%",
                        width: "auto",
                        objectFit: "contain",
                        transform: `scale(${scale})`,
                        transformOrigin: origin,
                        transition: "transform 0.15s ease",
                    }}
                />
            </div>
        );
    };

    return (
        <>
            {/* ================= MAIN SLIDER ================= */}
            <Slider ref={sliderRef} {...settings}>
                {gallery.map((item, index) => (
                    <ZoomableImage
                        key={index}
                        src={item.business_redeem_offers_image_url}
                    />
                ))}
            </Slider>

            {/* ================= THUMBNAILS ================= */}
            <div
                style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "15px",
                    overflowX: "auto",
                }}
            >
                {gallery.map((img, index) => (
                    <div
                        key={index}
                        onClick={() => handleMediaClick(index)}
                        style={{
                            width: "90px",
                            height: "90px",
                            border:
                                selectedImg === index
                                    ? "2px solid #ff8b40"
                                    : "1px solid #ccc",
                            borderRadius: "6px",
                            cursor: "pointer",
                            flexShrink: 0,
                            padding: "4px",
                            background: "#fff",
                        }}
                    >
                        <img
                            src={img.business_redeem_offers_image_url}
                            alt="thumb"
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain",
                            }}
                        />
                    </div>
                ))}
            </div>
        </>
    );
};

export default RedeemOfferDetailImages;
