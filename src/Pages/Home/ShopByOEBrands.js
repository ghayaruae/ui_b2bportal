// import { useContext, useEffect, useState } from "react";
// import { ConfigContext } from "../../Context/ConfigContext";
// import { NavLink, useNavigate } from "react-router-dom";
// import "../../styles/ShopOEByBrands.css";
// import { axiosGet } from "../../Apis/axiosMethods";

// const ShopByOEBrands = () => {
//     const [suppliers, setSuppliers] = useState([]);
//     const [suppliersLimit, setSuppliersLimit] = useState(24);

//     const { gdcURL, vehicleType } = useContext(ConfigContext);

//     const [loading, setLoading] = useState(true);
//     const [pc_id] = useState(localStorage.getItem("pc_id"));
//     const [car_info] = useState(
//         localStorage.getItem("car_info")
//             ? JSON.parse(localStorage.getItem("car_info"))
//             : []
//     );

//     const dir = localStorage.getItem("dir");
//     const navigate = useNavigate();

//     const fetchSuppliers = async () => {
//         try {
//             setLoading(true);

//             const response = await axiosGet(`/Parts/${pc_id
//                 ? "GetGenuinePartsWithCarAvailableCounts"
//                 : "GetGenuinePartsWithoutCarAvailableCounts"}`,
//                 {
//                     pc_id,
//                     brand: car_info[0]?.MFA_BRAND,
//                     vehicleType
//                 }
//             );

//             if (response?.data?.success) {
//                 setSuppliers(response.data.data);
//             }
//         } catch (error) {
//             console.log("Error loading supplier brands:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchSuppliers();
//     }, [car_info, vehicleType]);

//     const handleBrandClick = (brand) => {
//         navigate(`/Spare-Parts/PartsByOEBrand/${encodeURIComponent(brand)}`);
//     };

//     return (
//         <section className="blog-section pb-0">
//             {suppliers?.length > 0 && (
//                 <div className="container-fluid">
//                     <div className="oe-header">
//                         <h3 className="oe-brand-title">
//                             GHAYAR AUTO PARTS STORE: SHOP BY GENUINE BRANDS
//                         </h3>
//                     </div>

//                     <div className="row brand-grid">
//                         {suppliers.slice(0, suppliersLimit).map((sup, index) => (
//                             sup?.stock_brand_name && (
//                                 <span key={`supplier-${index}`}>
//                                     <div
//                                         className="oe-brand-card"
//                                         onClick={() =>
//                                             handleBrandClick(sup.stock_brand_name)
//                                         }
//                                     >
//                                         <div className="parts-overlay d-flex gap-1 justify-content-center align-items-center">
//                                             <div
//                                                 style={{
//                                                     background: "#cc000b",
//                                                     borderRadius: "50%",
//                                                     color: "#FFF",
//                                                     width: "40px",
//                                                     height: "40px",
//                                                     display: "flex",
//                                                     alignItems: "center",
//                                                     justifyContent: "center",
//                                                     fontSize: "12px",
//                                                     fontWeight: "bold"
//                                                 }}
//                                             >
//                                                 {sup.available_parts}
//                                             </div>

//                                             <div
//                                                 style={{
//                                                     background: "#cc000b",
//                                                     padding: "5px 10px",
//                                                     borderRadius: "5px",
//                                                     color: "#FFF",
//                                                     marginLeft: "5px"
//                                                 }}
//                                             >
//                                                 Available Parts
//                                             </div>
//                                         </div>

//                                         <ImageWithFallback
//                                             src={`${gdcURL}/make_logo/${sup?.MFA_ID}.png`}
//                                             alt={sup?.stock_brand_name}
//                                             fallbackText={sup?.stock_brand_name}
//                                         />
//                                     </div>
//                                 </span>
//                             )
//                         ))}
//                     </div>

//                     {suppliers.length > 24 && (
//                         <center
//                             style={{
//                                 direction: dir === "rtl" ? "ltr" : ""
//                             }}
//                         >
//                             <NavLink
//                                 to="#"
//                                 className="show-more-btn"
//                                 onClick={(e) => {
//                                     e.preventDefault();
//                                     setSuppliersLimit(
//                                         suppliersLimit === 24
//                                             ? suppliers.length
//                                             : 24
//                                     );
//                                 }}
//                             >
//                                 {suppliersLimit === 24
//                                     ? "View All Brands"
//                                     : "Show Less"}
//                             </NavLink>
//                         </center>
//                     )}
//                 </div>
//             )}
//         </section>
//     );
// };

// const ImageWithFallback = ({ src, alt, fallbackText }) => {
//     const [imgError, setImgError] = useState(false);

//     return (
//         <div className="oe-brand-image-container">
//             {imgError ? (
//                 <div className="fallback-text">{fallbackText}</div>
//             ) : (
//                 <img
//                     className="oe-brand-image"
//                     src={src}
//                     alt={alt}
//                     onError={() => setImgError(true)}
//                 />
//             )}
//         </div>
//     );
// };

// export default ShopByOEBrands;



// import { useContext, useEffect, useMemo, useState } from "react";
// import { ConfigContext } from "../../Context/ConfigContext";
// import { NavLink, useNavigate } from "react-router-dom";
// import "../../styles/ShopOEByBrands.css";
// import { axiosGet } from "../../Apis/axiosMethods";

// const CARD_WIDTH = 180;
// const INITIAL_ROWS = 3;

// const getInitialBrandLimit = (width) => {
//     const columns = Math.max(
//         1,
//         Math.floor(width / CARD_WIDTH)
//     );

//     return columns * INITIAL_ROWS;
// };

// const ShopByOEBrands = () => {
//     const [suppliers, setSuppliers] = useState([]);
//     const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//     const [showAll, setShowAll] = useState(false);

//     const { gdcURL, vehicleType } = useContext(ConfigContext);

//     const [loading, setLoading] = useState(true);
//     const [pc_id] = useState(localStorage.getItem("pc_id"));

//     const [car_info] = useState(localStorage.getItem("car_info")? JSON.parse(localStorage.getItem("car_info")): []);

//     const dir = localStorage.getItem("dir");
//     const navigate = useNavigate();

//     // Responsive screen width
//     useEffect(() => {
//         const handleResize = () => {
//             setScreenWidth(window.innerWidth);
//         };

//         window.addEventListener("resize", handleResize);

//         return () => {
//             window.removeEventListener("resize", handleResize);
//         };
//     }, []);

//     // Dynamic initial brand count
//     const suppliersLimit = useMemo(() => {
//         return getInitialBrandLimit(screenWidth);
//     }, [screenWidth]);

//     const fetchSuppliers = async () => {
//         try {
//             setLoading(true);

//             const response = await axiosGet(
//                 `/Parts/${pc_id
//                     ? "GetGenuinePartsWithCarAvailableCounts"
//                     : "GetGenuinePartsWithoutCarAvailableCounts"
//                 }`,
//                 {
//                     pc_id,
//                     brand: car_info[0]?.MFA_BRAND,
//                     vehicleType,
//                 }
//             );

//             if (response?.data?.success) {
//                 setSuppliers(response.data.data || []);
//             } else {
//                 setSuppliers([]);
//             }
//         } catch (error) {
//             console.error(
//                 "Error loading supplier brands:",
//                 error
//             );
//             setSuppliers([]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchSuppliers();
//     }, [vehicleType]);

//     // Reset View All on viewport changes
//     useEffect(() => {
//         setShowAll(false);
//     }, [screenWidth]);

//     const handleBrandClick = (brand) => {
//         navigate(
//             `/Spare-Parts/PartsByOEBrand/${encodeURIComponent(
//                 brand
//             )}`
//         );
//     };

//     const visibleSuppliers = showAll
//         ? suppliers
//         : suppliers.slice(0, suppliersLimit);

//     if (loading) {
//         return null;
//     }

//     return (
//         <section className="blog-section pb-0">
//             {suppliers.length > 0 && (
//                 <div className="container-fluid">
//                     <div className="oe-header">
//                         <h3 className="oe-brand-title">
//                             GHAYAR AUTO PARTS STORE: SHOP BY GENUINE BRANDS
//                         </h3>
//                     </div>

//                     <div className="row brand-grid">
//                         {visibleSuppliers.map((sup, index) =>
//                             sup?.stock_brand_name ? (
//                                 <span
//                                     key={
//                                         sup?.MFA_ID ||
//                                         `supplier-${index}`
//                                     }
//                                 >
//                                     <div
//                                         className="oe-brand-card"
//                                         onClick={() =>
//                                             handleBrandClick(
//                                                 sup.stock_brand_name
//                                             )
//                                         }
//                                     >
//                                         <div className="parts-overlay d-flex gap-1 justify-content-center align-items-center">
//                                             <div
//                                                 style={{
//                                                     background: "#cc000b",
//                                                     borderRadius: "50%",
//                                                     color: "#FFF",
//                                                     width: "40px",
//                                                     height: "40px",
//                                                     display: "flex",
//                                                     alignItems: "center",
//                                                     justifyContent: "center",
//                                                     fontSize: "12px",
//                                                     fontWeight: "bold",
//                                                 }}
//                                             >
//                                                 {sup.available_parts}
//                                             </div>

//                                             <div
//                                                 style={{
//                                                     background: "#cc000b",
//                                                     padding: "5px 10px",
//                                                     borderRadius: "5px",
//                                                     color: "#FFF",
//                                                     marginLeft: "5px",
//                                                 }}
//                                             >
//                                                 Available Parts
//                                             </div>
//                                         </div>

//                                         <ImageWithFallback
//                                             src={`${sup?.logo_url}`}
//                                             alt={sup?.stock_brand_name}
//                                             fallbackText={
//                                                 sup?.stock_brand_name
//                                             }
//                                         />
//                                     </div>
//                                 </span>
//                             ) : null
//                         )}
//                     </div>

//                     {suppliers.length > suppliersLimit && (
//                         <center
//                             style={{
//                                 direction:
//                                     dir === "rtl" ? "ltr" : "",
//                             }}
//                         >
//                             <NavLink
//                                 to="#"
//                                 className="show-more-btn"
//                                 onClick={(e) => {
//                                     e.preventDefault();
//                                     setShowAll((prev) => !prev);
//                                 }}
//                             >
//                                 {showAll
//                                     ? "Show Less"
//                                     : "View All Brands"}
//                             </NavLink>
//                         </center>
//                     )}
//                 </div>
//             )}
//         </section>
//     );
// };

// const ImageWithFallback = ({
//     src,
//     alt,
//     fallbackText,
// }) => {
//     const [imgError, setImgError] = useState(false);

//     useEffect(() => {
//         setImgError(false);
//     }, [src]);

//     return (
//         <div className="oe-brand-image-container">
//             {imgError ? (
//                 <div className="fallback-text">
//                     {fallbackText}
//                 </div>
//             ) : (
//                 <img
//                     className="oe-brand-image"
//                     src={src}
//                     alt={alt}
//                     loading="lazy"
//                     decoding="async"
//                     onError={() => setImgError(true)}
//                 />
//             )}
//         </div>
//     );
// };

// export default ShopByOEBrands;




import { useContext, useEffect, useMemo, useState } from "react";
import { ConfigContext } from "../../Context/ConfigContext";
import { NavLink, useNavigate } from "react-router-dom";
import "../../styles/ShopOEByBrands.css";
import { axiosGet } from "../../Apis/axiosMethods";

const CARD_WIDTH = 160;
const INITIAL_ROWS = 3;

const ShopByOEBrands = () => {
    const [suppliers, setSuppliers] = useState([]);
    const [screenWidth, setScreenWidth] = useState(window.innerWidth);
    const [showAll, setShowAll] = useState(false);

    const { vehicleType } = useContext(ConfigContext);

    const [loading, setLoading] = useState(true);

    const [pc_id] = useState(localStorage.getItem("pc_id"));

    const [car_info] = useState(
        localStorage.getItem("car_info")
            ? JSON.parse(localStorage.getItem("car_info"))
            : []
    );

    const dir = localStorage.getItem("dir");
    const navigate = useNavigate();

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

    // Same responsive limit as ShopByBrands
    const responsiveLimit = useMemo(() => {
        const containerPadding = screenWidth <= 768 ? 20 : 40;

        const cardsPerRow = Math.max(
            1,
            Math.floor(
                (screenWidth - containerPadding) / CARD_WIDTH
            )
        );

        return cardsPerRow * INITIAL_ROWS;
    }, [screenWidth]);

    // Fetch OE brands
    const fetchSuppliers = async () => {
        try {
            setLoading(true);

            const response = await axiosGet(
                `/Parts/${
                    pc_id
                        ? "GetGenuinePartsWithCarAvailableCounts"
                        : "GetGenuinePartsWithoutCarAvailableCounts"
                }`,
                {
                    pc_id,
                    brand: car_info[0]?.MFA_BRAND,
                    vehicleType,
                }
            );

            if (response?.data?.success) {
                setSuppliers(response.data.data || []);
            } else {
                setSuppliers([]);
            }
        } catch (error) {
            console.error(
                "Error loading supplier brands:",
                error
            );

            setSuppliers([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSuppliers();
    }, [vehicleType]);

    // Reset Show More on viewport changes
    useEffect(() => {
        setShowAll(false);
    }, [screenWidth]);

    // Brand navigation
    const handleBrandClick = (brand) => {
        navigate(
            `/Spare-Parts/PartsByOEBrand/${encodeURIComponent(
                brand
            )}`
        );
    };

    // Filter valid brands
    const filteredSuppliers = useMemo(() => {
        return suppliers.filter(
            (sup) => sup?.stock_brand_name
        );
    }, [suppliers]);

    const totalBrands = filteredSuppliers.length;

    // Visible brands
    const visibleLimit = showAll
        ? totalBrands
        : responsiveLimit;

    const visibleSuppliers = filteredSuppliers.slice(
        0,
        visibleLimit
    );

    if (loading || !totalBrands) {
        return null;
    }

    return (
        <section className="blog-section pb-0">
            <div className="container-fluid">

                <div className="oe-header">
                    <h3 className="oe-brand-title ml-5">
                        GHAYAR AUTO PARTS STORE: SHOP BY GENUINE BRANDS
                    </h3>
                </div>

                <div className="brand-grid">

                    {visibleSuppliers.map((sup, index) => {

                        const shouldLoadImmediately = index < 8;

                        return (
                            <div
                                key={
                                    sup?.MFA_ID ||
                                    `supplier-${index}`
                                }
                                className="brand-grid-item"
                                onClick={() =>
                                    handleBrandClick(
                                        sup.stock_brand_name
                                    )
                                }
                            >
                                <div className="oe-brand-card">

                                    <div className="parts-overlay d-flex gap-1 justify-content-center align-items-center">

                                        <div
                                            style={{
                                                background: "#cc000b",
                                                borderRadius: "50%",
                                                color: "#FFF",
                                                width: "40px",
                                                height: "40px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "12px",
                                                fontWeight: "bold",
                                            }}
                                        >
                                            {sup.available_parts}
                                        </div>

                                        <div
                                            style={{
                                                background: "#cc000b",
                                                padding: "5px 10px",
                                                borderRadius: "5px",
                                                color: "#FFF",
                                                marginLeft: "5px",
                                            }}
                                        >
                                            Available Parts
                                        </div>

                                    </div>

                                    <ImageWithFallback
                                        src={sup?.logo_url}
                                        alt={sup?.stock_brand_name}
                                        fallbackText={
                                            sup?.stock_brand_name
                                        }
                                        eager={shouldLoadImmediately}
                                    />

                                </div>
                            </div>
                        );
                    })}

                </div>

                {totalBrands > responsiveLimit && (
                    <div
                        className="brand-show-more-wrapper"
                        style={{
                            direction:
                                dir === "rtl" ? "ltr" : undefined,
                        }}
                    >
                        <NavLink
                            to="#"
                            className="show-more-btn"
                            onClick={(e) => {
                                e.preventDefault();

                                setShowAll((prev) => !prev);
                            }}
                        >
                            {showAll
                                ? "Show Less"
                                : "Show More"}
                        </NavLink>
                    </div>
                )}

            </div>
        </section>
    );
};

const ImageWithFallback = ({
    src,
    alt,
    fallbackText,
    eager,
}) => {
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        setImgError(false);
    }, [src]);

    return (
        <div className="oe-brand-image-container">

            {imgError || !src ? (
                <div className="fallback-text">
                    {fallbackText}
                </div>
            ) : (
                <img
                    className="oe-brand-image"
                    src={src}
                    alt={alt}
                    loading={eager ? "eager" : "lazy"}
                    decoding="async"
                    onError={() => setImgError(true)}
                />
            )}

        </div>
    );
};

export default ShopByOEBrands;
