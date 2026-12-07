import React, { useContext, useEffect, useRef, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "../../styles/RedeemPoints.css";
import { useNavigate } from "react-router-dom";
import { axiosGet } from "../../Apis/axiosMethods";
import { ConfigContext } from "../../Context/ConfigContext";
import { AddToCartNotifier } from "../../Components/CartComponents";
import { CartsContext } from "../../Context/CartsContext";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const BatteriesSlider = () => {

    const navigate = useNavigate();
    const [battery, setBattery] = useState([]);
    const limit = 10;

    const { t } = useTranslation();

    const { apiURL, business_type, currency, setIsCartDropdownOpen } = useContext(ConfigContext);
    const { AddToCart, GetCartItemQty } = useContext(CartsContext);

    const [addToCartLoading, setAddToCartLoading] = useState(false);
    const isAddingRef = useRef(false);


    const fetchBatteries = async () => {
        try {

            const response = await axiosGet("/Parts/GetDepartmentPartsByBatteries", {
                limit,
                page: 1,
                type: business_type,
                currency
            });

            if (response?.data?.success) {
                setBattery(response?.data?.data)
            }

        } catch (error) {
            console.log(error)
        }
    }


    const handleAddToCart = async (part, url) => {
        if (isAddingRef.current) return;

        isAddingRef.current = true;
        setAddToCartLoading(true);

        try {
            const prev_qty = Number(await GetCartItemQty(part?.ART_SEARCH_NUMBER));

            const stock = Number(part?.VD_QTY);
            const addQty = Number(1);

            if (stock >= prev_qty + addQty) {
                const img = part?.MEDIA_SOURCE ? part?.MEDIA_SOURCE : `${apiURL}/public/placeholder_category.jpeg`

                const item = {
                    ART_ID: part?.ART_ID,
                    ART_ARTICLE_NR: part?.ART_SEARCH_NUMBER,
                    PRODUCT_GROUP_EN: part?.PRODUCT_GROUP,
                    stock_price_mrp: part?.VD_PRICE_MRP,
                    VD_BB_PRICE: part?.VD_BB_PRICE,
                    VD_BG_PRICE: part?.VD_BG_PRICE,
                    ART_SUP_ID: part?.ART_SUP_ID || 0,
                    ART_SUP_BRAND: part?.ART_SUP_BRAND,
                    inventory_store_id: part?.inventory_store_id,
                    stock_oe: part?.stock_oe || 0,
                    VD_QTY: stock,
                    stock_delivery_days: part?.stock_delivery_days,
                };

                await AddToCart(item, addQty, img, url);

                setIsCartDropdownOpen(true);
                window.scrollTo(0, 0);

            } else {

                toast.success(
                    <AddToCartNotifier
                        item_name={t("sorry_we_have_only", {
                            value: stock,
                        })}
                        item_img={part?.MEDIA_SOURCE}
                    />
                );

            }

        } finally {
            setAddToCartLoading(false);
            isAddingRef.current = false;
        }
    };


    useEffect(() => {
        fetchBatteries();
    }, [])

    const responsive = {
        ultrawide: {
            breakpoint: {
                max: 10000,
                min: 1600,
            },
            items: 7,
        },
        desktop: {
            breakpoint: {
                max: 1599,
                min: 1024,
            },
            items: 5,
        },

        tablet: {
            breakpoint: {
                max: 1024,
                min: 464,
            },
            items: 3,
        },

        mobile: {
            breakpoint: {
                max: 464,
                min: 0,
            },
            items: 2,
        },
    };

    return (
        <>
            {
                battery?.length > 0 &&
                <div className="container-fluid mt-5 mb-4">

                    {/* ================= HEADER ================= */}
                    <div className="d-flex flex-wrap justify-content-between align-items-center mb-2" style={{ gap: "8px" }}>
                        <h3 className="brand-title mb-0">
                            <span>GHAYAR AUTO PARTS STORE:</span> SHOP BY BRANDS
                        </h3>

                        <span
                            className="text-primary text-uppercase"
                            style={{ fontWeight: "bold", cursor: "pointer", }}
                            onClick={() => {
                                navigate("/Spare-Parts/Batteries")
                                window.scrollTo({ top: 0, behavior: "smooth" })
                            }
                            }
                        >
                            See All
                        </span>
                    </div>

                    {/* ================= SLIDER ================= */}

                    <Carousel
                        responsive={responsive}
                        autoPlay={true}
                        autoPlaySpeed={2500}
                        infinite={true}
                        pauseOnHover={true}
                        swipeable={true}
                        draggable={true}
                        keyBoardControl={true}
                        removeArrowOnDeviceType={["tablet", "mobile"]}
                    >
                        {battery?.map((item) => {

                            const part_slug =
                                item?.ART_PRODUCT_NAME
                                    ?.toString()
                                    .trim()
                                    .replace(/,/g, "")
                                    .replace(/\s+/g, "-")
                                    .toLowerCase() +
                                "-" +
                                item?.ART_SEARCH_NUMBER?.toString().toLowerCase() +
                                "-" +
                                item?.ART_SUP_ID?.toString().toLowerCase();

                            const url = `/Spare-Parts/Details/${part_slug}`

                            return (
                                <div
                                    key={item.id}
                                    className="battery-card"
                                >

                                    {/* ================= BRAND ================= */}

                                    <div className="battery-brand text-uppercase">
                                        {item.ART_SUP_BRAND}
                                    </div>


                                    {/* ================= IMAGE ================= */}

                                    <div className="battery-image-wrapper"
                                        onClick={url}
                                    >

                                        <img
                                            src={item?.MEDIA_SOURCE ? item?.MEDIA_SOURCE : `${apiURL}/public/placeholder_category.jpeg`}
                                            alt={item.part_name}
                                            className="battery-image"
                                            onError={(e) => {
                                                e.currentTarget.src = `${apiURL}/public/placeholder_category.jpeg`;
                                            }}
                                            onClick={url}
                                        />

                                    </div>


                                    {/* ================= TITLE ================= */}

                                    <h6
                                        className="battery-title"
                                        title={item.PRODUCT_GROUP}
                                    >
                                        {item?.PRODUCT_GROUP}
                                    </h6>

                                    <h6>{item?.ART_SEARCH_NUMBER}</h6>

                                    {/* ================= FOOTER ================= */}

                                    <div className="battery-footer">
                                        <div>

                                            <div className="battery-price">
                                                {item.display_price}
                                            </div>

                                            <span style={{ fontSize: "8px" }}>Offer Price excl. 5.0% VAT</span>

                                        </div>

                                        <button
                                            type="button"
                                            className="btn btn-dark btn-sm battery-buy-btn"
                                            onClick={() => handleAddToCart(item, url)}
                                            disabled={addToCartLoading}
                                        >
                                            <i className="icon-shopping-cart mr-2"></i> Buy
                                        </button>
                                    </div>


                                </div>
                            )
                        })}
                    </Carousel>


                    {/* ================= STYLES ================= */}

                    <style>{`

                /* =========================================
                   CARD
                ========================================= */

                .battery-card {
                    position: relative;

                    height: 350px;

                    margin: 10px;
                    padding: 16px;

                    display: flex;
                    flex-direction: column;

                    box-shadow:
                        0 8px 20px rgba(0, 0, 0, 0.08);

                    transition:
                        transform 0.3s ease,
                        box-shadow 0.3s ease;

                    overflow: hidden;
                    cursor: pointer;
                }

                .battery-card:hover {
                    transform: translateY(-5px);

                    box-shadow:
                        0 12px 25px rgba(0, 0, 0, 0.12);
                }


                /* =========================================
                   BRAND BADGE
                ========================================= */

                .battery-brand {
                    position: absolute;

                    top: 0;
                    left: 0;

                    padding: 7px 15px;

                    background: #cc000b;

                    color: #ffffff;

                    font-size: 12px;
                    font-weight: 600;

                    z-index: 2;
                }


                /* =========================================
                   IMAGE WRAPPER
                ========================================= */

                .battery-image-wrapper {
                    width: 100%;

                    height: 200px;

                    display: flex;

                    align-items: center;
                    justify-content: center;

                    margin-top: 0;
                    margin-bottom: 5px;

                    overflow: hidden;
                }


                /* =========================================
                   BATTERY IMAGE
                ========================================= */

                .battery-image {
                    width: 100%;
                    height: 100%;

                    max-width: 100%;
                    max-height: 100%;

                    object-fit: contain;

                    transform: scale(1.25);

                    transition:
                        transform 0.3s ease;
                }

                .battery-card:hover .battery-image {
                    transform: scale(1.30);
                }


                /* =========================================
                   TITLE
                ========================================= */

                .battery-title {
                    margin: 5px 0 8px;

                    color: #222222;

                    font-size: 14px;
                    font-weight: 700;

                    line-height: 18px;

                    white-space: nowrap;

                    overflow: hidden;

                    text-overflow: ellipsis;
                }


                /* =========================================
                   DETAILS
                ========================================= */

                .battery-details {
                    width: 100%;

                    margin-bottom: 8px;
                }

                .battery-detail-row {
                    display: flex;

                    align-items: center;

                    justify-content: space-between;

                    padding: 4px 0;

                    font-size: 11px;

                    border-bottom:
                        1px solid #f1f1f1;
                }

                .battery-detail-row span {
                    color: #777777;
                }

                .battery-detail-row strong {
                    color: #333333;

                    font-weight: 600;
                }


                /* =========================================
                   FOOTER
                ========================================= */

                .battery-footer {
                    width: 100%;

                    display: flex;

                    align-items: center;

                    justify-content: space-between;

                    margin-top: auto;
                }


                /* =========================================
                   PRICE
                ========================================= */

                .battery-price {
                    color: #000000;
                    font-size: 16px;
                    font-weight: 700;
                }


                /* =========================================
                   BUY BUTTON
                ========================================= */

                .battery-buy-btn {
                    padding: 8px;
                    font-size: 12px;
                    font-weight: 600;
                    transition: transform 0.25s ease;
                }

                .battery-buy-btn:hover {
                    transform: scale(1.05);
                }


                /* =========================================
                   TABLET
                ========================================= */

                @media (max-width: 1024px) {

                    .battery-card {
                        height: 410px;
                    }

                    .battery-image-wrapper {
                        height: 220px;
                    }

                    .battery-image {
                        transform: scale(1.20);
                    }

                    .battery-card:hover .battery-image {
                        transform: scale(1.25);
                    }
                }


                /* =========================================
                   MOBILE
                ========================================= */

                @media (max-width: 464px) {

                    .battery-card {
                        height: 390px;

                        margin: 7px;

                        padding: 12px;
                    }

                    .battery-image-wrapper {
                        height: 185px;

                        margin-top: 0;

                        margin-bottom: 5px;
                    }

                    .battery-image {
                        transform: scale(1.18);
                    }

                    .battery-card:hover .battery-image {
                        transform: scale(1.23);
                    }

                    .battery-brand {
                        padding: 5px 11px;

                        font-size: 10px;
                    }

                    .battery-title {
                        font-size: 13px;

                        margin-bottom: 6px;
                    }

                    .battery-detail-row {
                        padding: 3px 0;

                        font-size: 10px;
                    }

                    .battery-price {
                        font-size: 14px;
                    }

                    .battery-buy-btn {
                        padding: 5px 10px;

                        font-size: 10px;
                    }
                }

            `}</style>

                </div>
            }
        </>
    );
};

export default BatteriesSlider;