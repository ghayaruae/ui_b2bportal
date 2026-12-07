// import { useContext, useEffect, useMemo, useState } from "react";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import { Link, useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import "./UpcomingRedeemOffer.css";

// import { FaGift } from "react-icons/fa";

// import { axiosGet, axiosPost } from "../../../Apis/axiosMethods";
// import { ConfigContext } from "../../../Context/ConfigContext";

// const UPCOMING_POINTS_PERCENTAGE = 30;

// const responsive = {
//     desktop: {
//         breakpoint: { max: 3000, min: 1024 },
//         items: 5,
//     },
//     tablet: {
//         breakpoint: { max: 1024, min: 464 },
//         items: 3,
//     },
//     mobile: {
//         breakpoint: { max: 464, min: 0 },
//         items: 2,
//     },
// };

// const UpcomingRedeemOffer = () => {
//     const { business_id, business_user_id } = useContext(ConfigContext);
//     const navigate = useNavigate();

//     const [offers, setOffers] = useState([]);
//     const [businessInfo, setBusinessInfo] = useState({});
//     const [loading, setLoading] = useState(true);

//     // Fetch offers and business information
//     useEffect(() => {
//         let mounted = true;

//         const loadData = async () => {
//             setLoading(true);

//             try {
//                 const [offerResponse, businessResponse] = await Promise.all([
//                     axiosGet("/Users/GetOfferList"),
//                     business_id
//                         ? axiosGet("/Users/GetBusinessInfo", { business_id })
//                         : Promise.resolve(null),
//                 ]);

//                 if (!mounted) return;

//                 if (offerResponse?.data?.success) {
//                     const activeOffers = (
//                         offerResponse?.data?.data || []
//                     ).filter(
//                         (offer) =>
//                             Number(offer.business_redeem_offer_delete) !== 1
//                     );

//                     setOffers(activeOffers);
//                 } else {
//                     setOffers([]);
//                 }

//                 if (businessResponse?.data?.success) {
//                     setBusinessInfo(
//                         businessResponse?.data?.data?.[0] || {}
//                     );
//                 } else {
//                     setBusinessInfo({});
//                 }
//             } catch (error) {
//                 console.error("Get redeem offers error:", error);

//                 if (mounted) {
//                     setOffers([]);
//                     setBusinessInfo({});
//                 }
//             } finally {
//                 if (mounted) {
//                     setLoading(false);
//                 }
//             }
//         };

//         loadData();

//         return () => {
//             mounted = false;
//         };
//     }, [business_id]);

//     const currentPoints = Math.max(
//         Number(businessInfo?.business_reward_points_balance) || 0,
//         0
//     );

//     const maxUpcomingPoints = Math.floor(
//         currentPoints * (1 + UPCOMING_POINTS_PERCENTAGE / 100)
//     );

//     // Filter and sort upcoming offers
//     const upcomingOffers = useMemo(() => {
//         return offers
//             .filter((offer) => {
//                 const requiredPoints = Number(
//                     offer.business_redeem_offer_points
//                 );

//                 return (
//                     Number.isFinite(requiredPoints) &&
//                     requiredPoints > currentPoints &&
//                     requiredPoints <= maxUpcomingPoints
//                 );
//             })
//             .sort(
//                 (a, b) =>
//                     Number(a.business_redeem_offer_points) -
//                     Number(b.business_redeem_offer_points)
//             );
//     }, [offers, currentPoints, maxUpcomingPoints]);

//     // Preload upcoming reward images
//     useEffect(() => {
//         const imageUrls = [
//             ...new Set(
//                 upcomingOffers
//                     .map((offer) =>
//                         offer.business_redeem_offer_image_url?.trim()
//                     )
//                     .filter(Boolean)
//             ),
//         ];

//         const preloadedImages = imageUrls.map((imageUrl) => {
//             const image = new Image();

//             image.decoding = "async";
//             image.src = imageUrl;

//             return image;
//         });

//         return () => {
//             preloadedImages.forEach((image) => {
//                 image.onload = null;
//                 image.onerror = null;
//             });
//         };
//     }, [upcomingOffers]);

//     const formatNumber = (value) => {
//         return Number(value || 0).toLocaleString("en-US");
//     };

//     const getCategoryClass = (category) => {
//         switch (category) {
//             case "Gift Cards":
//                 return "bg-gift-cards";
//             case "Travel and Experiences":
//                 return "bg-travel";
//             case "Home Essentials":
//                 return "bg-home-essentials";
//             case "Fashion Accessories":
//                 return "bg-fashion";
//             case "Gaming":
//                 return "bg-gaming";
//             case "Tech and Electronics":
//                 return "bg-tech";
//             default:
//                 return "bg-secondary";
//         }
//     };

//     // Navigate to redeem points page
//     const handleRedeemNavigation = () => {
//         navigate("/MyAccount/RedeemPoints");
//     };

//     // Redeem request
//     const sendRequest = async (business_redeem_offer_id) => {
//         try {
//             const res = await axiosPost("/Users/RedeemRequest", {
//                 business_id,
//                 business_user_id,
//                 business_redeem_offer_id,
//             });

//             if (res?.data?.success) {
//                 Swal.fire(
//                     "🎉 Success",
//                     `You redeemed ${res.data.points} points`,
//                     "success"
//                 );
//             } else {
//                 Swal.fire(
//                     "Warning",
//                     res?.data?.message || "Something went wrong",
//                     "warning"
//                 );
//             }
//         } catch (error) {
//             console.error("Redeem request error:", error);

//             Swal.fire(
//                 "Error",
//                 "Unable to process your request. Please try again.",
//                 "error"
//             );
//         }
//     };

//     if (loading) {
//         return null;
//     }

//     if (
//         Number(businessInfo?.business_reward_points_balance) > 0 &&
//         !upcomingOffers.length
//     ) {
//         return (
//             <div className="container-fluid upcoming-redeem-container">
//                 <div className="upcoming-redeem-empty">
//                     <div className="upcoming-empty-icon">
//                         <FaGift />
//                     </div>

//                     <div>
//                         <span className="upcoming-empty-label">
//                             REWARDS
//                         </span>

//                         <h5>No Upcoming Offers Yet</h5>

//                         <p>
//                             Your current points are{" "}
//                             <strong>
//                                 {formatNumber(currentPoints)}
//                             </strong>
//                             . Keep earning points to unlock more rewards.
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <>
//             {Number(businessInfo?.business_reward_points_balance) > 0 && (
//                 <div className="container-fluid upcoming-redeem-container">
//                     <section className="upcoming-redeem-section">
//                         <div className="upcoming-redeem-header">
//                             <span className="upcoming-redeem-header-label">
//                                 REWARDS
//                             </span>

//                             <h3
//                                 className="upcoming-redeem-header-title"
//                                 onClick={handleRedeemNavigation}
//                                 style={{ cursor: "pointer" }}
//                             >
//                                 Upcoming Rewards
//                             </h3>
//                         </div>

//                         <div className="upcoming-redeem-carousel-wrapper">
//                             <Carousel
//                                 responsive={responsive}
//                                 autoPlay
//                                 autoPlaySpeed={2500}
//                                 infinite={upcomingOffers.length > 5}
//                                 pauseOnHover
//                                 swipeable
//                                 draggable
//                                 keyBoardControl
//                                 removeArrowOnDeviceType={["tablet", "mobile"]}
//                             >
//                                 {upcomingOffers.map((item, index) => {
//                                     const requiredPoints = Number(
//                                         item?.business_redeem_offer_points || 0
//                                     );

//                                     const pointsNeeded = Math.max(
//                                         requiredPoints - currentPoints,
//                                         0
//                                     );

//                                     const detailUrl = `/MyAccount/RedeemPointsDetails/${item?.business_redeem_offer_id}`;

//                                     return (
//                                         <div
//                                             key={
//                                                 item?.business_redeem_offer_id ||
//                                                 index
//                                             }
//                                             className="offer-card"
//                                         >
//                                             <div
//                                                 className={`position-absolute top-0 end-0 px-3 py-1 text-white fw-semibold ${getCategoryClass(
//                                                     item?.business_redeem_offers_category_name
//                                                 )}`}
//                                                 style={{
//                                                     borderRightBottomRadius: "20px",
//                                                     borderBottomLeftRadius: "0px",
//                                                     fontSize: "13px",
//                                                 }}
//                                             >
//                                                 {item?.business_redeem_offers_category_name || "-"}
//                                             </div>

//                                             <Link
//                                                 to={detailUrl}
//                                             >
//                                                 <div className="offer-image mt-2">
//                                                     <img
//                                                         src={item?.business_redeem_offer_image_url}
//                                                         alt={
//                                                             item?.business_redeem_offer_title ||
//                                                             "Redeem offer"
//                                                         }
//                                                         loading={
//                                                             index < 2
//                                                                 ? "eager"
//                                                                 : "lazy"
//                                                         }
//                                                         decoding="async"
//                                                         width="180"
//                                                         height="180"
//                                                         onError={(e) => {
//                                                             e.currentTarget.src =
//                                                                 "https://placehold.co/150x150";
//                                                         }}
//                                                     />
//                                                 </div>
//                                             </Link>

//                                             <Link
//                                                 to={detailUrl}
//                                             >
//                                                 <h6
//                                                     className="offer-title"
//                                                     title={
//                                                         item?.business_redeem_offer_title
//                                                     }
//                                                 >
//                                                     {item?.business_redeem_offer_title}
//                                                 </h6>
//                                             </Link>

//                                             <p className="offer-desc">
//                                                 {item?.business_redeem_offer_description}
//                                             </p>

//                                             <div className="d-flex justify-content-between align-items-center w-100 mt-auto">
//                                                 <span className="font-weight-bold text-dark">
//                                                     {formatNumber(requiredPoints)}{" "}
//                                                     <small>Pts</small>
//                                                 </span>

//                                                 <span
//                                                     className="blinking-text text-primary"
//                                                     style={{
//                                                         fontWeight: "bold",
//                                                     }}
//                                                 >
//                                                     Need {formatNumber(pointsNeeded)} more Pts
//                                                 </span>
//                                             </div>
//                                         </div>
//                                     );
//                                 })}
//                             </Carousel>
//                         </div>
//                     </section>
//                 </div>
//             )}
//         </>
//     );
// };

// export default UpcomingRedeemOffer;


import { useContext, useEffect, useMemo, useState } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./UpcomingRedeemOffer.css";

import { FaGift } from "react-icons/fa";

import { axiosGet, axiosPost } from "../../../Apis/axiosMethods";
import { ConfigContext } from "../../../Context/ConfigContext";

const UPCOMING_POINTS_PERCENTAGE = 30;
const CARD_WIDTH = 250;

const getResponsive = (width) => {
    const desktopItems = Math.max(
        1,
        Math.floor(width / CARD_WIDTH)
    );

    const tabletItems = Math.max(
        1,
        Math.floor(width / 240)
    );

    return {
        desktop: {
            breakpoint: {
                max: 10000,
                min: 1024,
            },
            items: Math.min(desktopItems, 10),
        },
        tablet: {
            breakpoint: {
                max: 1024,
                min: 464,
            },
            items: Math.min(tabletItems, 4),
        },
        mobile: {
            breakpoint: {
                max: 464,
                min: 0,
            },
            items: 1,
        },
    };
};

const UpcomingRedeemOffer = () => {
    const { business_id, business_user_id } = useContext(ConfigContext);
    const navigate = useNavigate();

    const [offers, setOffers] = useState([]);
    const [businessInfo, setBusinessInfo] = useState({});
    const [loading, setLoading] = useState(true);
    const [screenWidth, setScreenWidth] = useState(
        window.innerWidth
    );

    // Responsive screen width
    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const responsive = useMemo(
        () => getResponsive(screenWidth),
        [screenWidth]
    );

    // Fetch offers and business information
    useEffect(() => {
        let mounted = true;

        const loadData = async () => {
            setLoading(true);

            try {
                const [offerResponse, businessResponse] =
                    await Promise.all([
                        axiosGet("/Users/GetOfferList"),
                        business_id
                            ? axiosGet("/Users/GetBusinessInfo", {
                                business_id,
                            })
                            : Promise.resolve(null),
                    ]);

                if (!mounted) return;

                if (offerResponse?.data?.success) {
                    const activeOffers = (
                        offerResponse?.data?.data || []
                    ).filter(
                        (offer) =>
                            Number(
                                offer.business_redeem_offer_delete
                            ) !== 1
                    );

                    setOffers(activeOffers);
                } else {
                    setOffers([]);
                }

                if (businessResponse?.data?.success) {
                    setBusinessInfo(
                        businessResponse?.data?.data?.[0] || {}
                    );
                } else {
                    setBusinessInfo({});
                }
            } catch (error) {
                console.error(
                    "Get redeem offers error:",
                    error
                );

                if (mounted) {
                    setOffers([]);
                    setBusinessInfo({});
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        loadData();

        return () => {
            mounted = false;
        };
    }, [business_id]);

    const currentPoints = Math.max(
        Number(
            businessInfo?.business_reward_points_balance
        ) || 0,
        0
    );

    const maxUpcomingPoints = Math.floor(
        currentPoints *
        (1 + UPCOMING_POINTS_PERCENTAGE / 100)
    );

    // Filter and sort upcoming offers
    const upcomingOffers = useMemo(() => {
        return offers
            .filter((offer) => {
                const requiredPoints = Number(
                    offer.business_redeem_offer_points
                );

                return (
                    Number.isFinite(requiredPoints) &&
                    requiredPoints > currentPoints &&
                    requiredPoints <= maxUpcomingPoints
                );
            })
            .sort(
                (a, b) =>
                    Number(
                        a.business_redeem_offer_points
                    ) -
                    Number(
                        b.business_redeem_offer_points
                    )
            );
    }, [
        offers,
        currentPoints,
        maxUpcomingPoints,
    ]);

    // Preload upcoming reward images
    useEffect(() => {
        const imageUrls = [
            ...new Set(
                upcomingOffers
                    .map((offer) =>
                        offer.business_redeem_offer_image_url?.trim()
                    )
                    .filter(Boolean)
            ),
        ];

        const preloadedImages = imageUrls.map(
            (imageUrl) => {
                const image = new Image();

                image.decoding = "async";
                image.src = imageUrl;

                return image;
            }
        );

        return () => {
            preloadedImages.forEach((image) => {
                image.onload = null;
                image.onerror = null;
            });
        };
    }, [upcomingOffers]);

    const formatNumber = (value) => {
        return Number(value || 0).toLocaleString("en-US");
    };

    const getCategoryClass = (category) => {
        switch (category) {
            case "Gift Cards":
                return "bg-gift-cards";

            case "Travel and Experiences":
                return "bg-travel";

            case "Home Essentials":
                return "bg-home-essentials";

            case "Fashion Accessories":
                return "bg-fashion";

            case "Gaming":
                return "bg-gaming";

            case "Tech and Electronics":
                return "bg-tech";

            default:
                return "bg-secondary";
        }
    };

    // Navigate to redeem points page
    const handleRedeemNavigation = () => {
        navigate("/MyAccount/RedeemPoints");
    };

    // Redeem request
    const sendRequest = async (
        business_redeem_offer_id
    ) => {
        try {
            const res = await axiosPost(
                "/Users/RedeemRequest",
                {
                    business_id,
                    business_user_id,
                    business_redeem_offer_id,
                }
            );

            if (res?.data?.success) {
                Swal.fire(
                    "🎉 Success",
                    `You redeemed ${res.data.points} points`,
                    "success"
                );
            } else {
                Swal.fire(
                    "Warning",
                    res?.data?.message ||
                    "Something went wrong",
                    "warning"
                );
            }
        } catch (error) {
            console.error(
                "Redeem request error:",
                error
            );

            Swal.fire(
                "Error",
                "Unable to process your request. Please try again.",
                "error"
            );
        }
    };

    if (loading) {
        return null;
    }

    if (
        Number(
            businessInfo?.business_reward_points_balance
        ) > 0 &&
        !upcomingOffers.length
    ) {
        return (
            <div className="container-fluid upcoming-redeem-container">
                <div className="upcoming-redeem-empty">
                    <div className="upcoming-empty-icon">
                        <FaGift />
                    </div>

                    <div>
                        <span className="upcoming-empty-label">
                            REWARDS
                        </span>

                        <h5>No Upcoming Offers Yet</h5>

                        <p>
                            Your current points are{" "}
                            <strong>
                                {formatNumber(currentPoints)}
                            </strong>
                            . Keep earning points to unlock
                            more rewards.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            {Number(
                businessInfo?.business_reward_points_balance
            ) > 0 && (
                    <div className="container-fluid upcoming-redeem-container">
                        <section className="upcoming-redeem-section">
                            <div className="upcoming-redeem-header">
                                <span className="upcoming-redeem-header-label">
                                    REWARDS
                                </span>

                                <h3
                                    className="upcoming-redeem-header-title"
                                    onClick={handleRedeemNavigation}
                                    style={{
                                        cursor: "pointer",
                                    }}
                                >
                                    Upcoming Rewards
                                </h3>
                            </div>

                            <div className="upcoming-redeem-carousel-wrapper">
                                <Carousel
                                    responsive={responsive}
                                    autoPlay
                                    autoPlaySpeed={2500}
                                    infinite={
                                        upcomingOffers.length >
                                        responsive.desktop.items
                                    }
                                    pauseOnHover
                                    swipeable
                                    draggable
                                    keyBoardControl
                                    removeArrowOnDeviceType={[
                                        "tablet",
                                        "mobile",
                                    ]}
                                    partialVisible={false}
                                >
                                    {upcomingOffers.map(
                                        (item, index) => {
                                            const requiredPoints =
                                                Number(
                                                    item?.business_redeem_offer_points ||
                                                    0
                                                );

                                            const pointsNeeded =
                                                Math.max(
                                                    requiredPoints -
                                                    currentPoints,
                                                    0
                                                );

                                            const detailUrl = `/MyAccount/RedeemPointsDetails/${item?.business_redeem_offer_id}`;

                                            return (
                                                <div
                                                    key={
                                                        item?.business_redeem_offer_id ||
                                                        index
                                                    }
                                                    className="offer-card"
                                                >
                                                    <div
                                                        className={`position-absolute top-0 end-0 px-3 py-1 text-white fw-semibold ${getCategoryClass(
                                                            item?.business_redeem_offers_category_name
                                                        )}`}
                                                        style={{
                                                            borderRightBottomRadius:
                                                                "20px",
                                                            borderBottomLeftRadius:
                                                                "0px",
                                                            fontSize:
                                                                "13px",
                                                        }}
                                                    >
                                                        {item?.business_redeem_offers_category_name ||
                                                            "-"}
                                                    </div>

                                                    <Link
                                                        to={detailUrl}
                                                    >
                                                        <div className="offer-image mt-2">
                                                            <img
                                                                src={
                                                                    item?.business_redeem_offer_image_url
                                                                }
                                                                alt={
                                                                    item?.business_redeem_offer_title ||
                                                                    "Redeem offer"
                                                                }
                                                                loading={
                                                                    index < 2
                                                                        ? "eager"
                                                                        : "lazy"
                                                                }
                                                                decoding="async"
                                                                width="180"
                                                                height="180"
                                                                onError={(
                                                                    e
                                                                ) => {
                                                                    e.currentTarget.src =
                                                                        "https://placehold.co/150x150";
                                                                }}
                                                            />
                                                        </div>
                                                    </Link>

                                                    <Link
                                                        to={detailUrl}
                                                    >
                                                        <h6
                                                            className="offer-title"
                                                            title={
                                                                item?.business_redeem_offer_title
                                                            }
                                                        >
                                                            {
                                                                item?.business_redeem_offer_title
                                                            }
                                                        </h6>
                                                    </Link>

                                                    <p className="offer-desc">
                                                        {
                                                            item?.business_redeem_offer_description
                                                        }
                                                    </p>

                                                    <div className="d-flex justify-content-between align-items-center w-100 mt-auto">
                                                        <span className="font-weight-bold text-dark">
                                                            {formatNumber(
                                                                requiredPoints
                                                            )}{" "}
                                                            <small>
                                                                Pts
                                                            </small>
                                                        </span>

                                                        <span
                                                            className="blinking-text text-primary"
                                                            style={{
                                                                fontWeight:
                                                                    "bold",
                                                            }}
                                                        >
                                                            Need{" "}
                                                            {formatNumber(
                                                                pointsNeeded
                                                            )}{" "}
                                                            more Pts
                                                        </span>
                                                    </div>
                                                </div>
                                            );
                                        }
                                    )}
                                </Carousel>
                            </div>
                        </section>
                    </div>
                )}
        </>
    );
};

export default UpcomingRedeemOffer;
