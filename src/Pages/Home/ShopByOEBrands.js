// import { useContext, useEffect, useMemo, useState } from "react";
// import { ConfigContext } from "../../Context/ConfigContext";
// import { NavLink, useNavigate } from "react-router-dom";
// import "../../styles/ShopOEByBrands.css";
// import { axiosGet } from "../../Apis/axiosMethods";

// const CARD_WIDTH = 160;
// const INITIAL_ROWS = 3;

// const ShopByOEBrands = () => {
//     const [suppliers, setSuppliers] = useState([]);
//     const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//     const [showAll, setShowAll] = useState(false);

//     const { vehicleType } = useContext(ConfigContext);

//     const [loading, setLoading] = useState(true);

//     const [pc_id] = useState(localStorage.getItem("pc_id"));

//     const [car_info] = useState(
//         localStorage.getItem("car_info")
//             ? JSON.parse(localStorage.getItem("car_info"))
//             : []
//     );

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

//     // Same responsive limit as ShopByBrands
//     const responsiveLimit = useMemo(() => {
//         const containerPadding = screenWidth <= 768 ? 20 : 40;

//         const cardsPerRow = Math.max(
//             1,
//             Math.floor(
//                 (screenWidth - containerPadding) / CARD_WIDTH
//             )
//         );

//         return cardsPerRow * INITIAL_ROWS;
//     }, [screenWidth]);

//     // Fetch OE brands
//     const fetchSuppliers = async () => {
//         try {
//             setLoading(true);

//             const response = await axiosGet(
//                 `/Parts/${
//                     pc_id
//                         ? "GetGenuinePartsWithCarAvailableCounts"
//                         : "GetGenuinePartsWithoutCarAvailableCounts"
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

//     // Reset Show More on viewport changes
//     useEffect(() => {
//         setShowAll(false);
//     }, [screenWidth]);

//     // Brand navigation
//     const handleBrandClick = (brand) => {
//         navigate(
//             `/Spare-Parts/PartsByOEBrand/${encodeURIComponent(
//                 brand
//             )}`
//         );
//     };

//     // Filter valid brands
//     const filteredSuppliers = useMemo(() => {
//         return suppliers.filter(
//             (sup) => sup?.stock_brand_name
//         );
//     }, [suppliers]);

//     const totalBrands = filteredSuppliers.length;

//     // Visible brands
//     const visibleLimit = showAll
//         ? totalBrands
//         : responsiveLimit;

//     const visibleSuppliers = filteredSuppliers.slice(
//         0,
//         visibleLimit
//     );

//     if (loading || !totalBrands) {
//         return null;
//     }

//     return (
//         <div className="pb-0">
//             <div className="container-fluid">

//                 <div className="oe-header">
//                     <h3 className="oe-brand-title ml-5">
//                         GHAYAR AUTO PARTS STORE: SHOP BY GENUINE BRANDS
//                     </h3>
//                 </div>

//                 <div className="brand-grid">

//                     {visibleSuppliers.map((sup, index) => {

//                         const shouldLoadImmediately = index < 8;

//                         return (
//                             <div
//                                 key={
//                                     sup?.MFA_ID ||
//                                     `supplier-${index}`
//                                 }
//                                 className="brand-grid-item"
//                                 onClick={() =>
//                                     handleBrandClick(
//                                         sup.stock_brand_name
//                                     )
//                                 }
//                             >
//                                 <div className="oe-brand-card">

//                                     <div className="parts-overlay d-flex gap-1 justify-content-center align-items-center">

//                                         <div
//                                             style={{
//                                                 background: "#cc000b",
//                                                 borderRadius: "50%",
//                                                 color: "#FFF",
//                                                 width: "40px",
//                                                 height: "40px",
//                                                 display: "flex",
//                                                 alignItems: "center",
//                                                 justifyContent: "center",
//                                                 fontSize: "12px",
//                                                 fontWeight: "bold",
//                                             }}
//                                         >
//                                             {sup.available_parts}
//                                         </div>

//                                         <div
//                                             style={{
//                                                 background: "#cc000b",
//                                                 padding: "5px 10px",
//                                                 borderRadius: "5px",
//                                                 color: "#FFF",
//                                                 marginLeft: "5px",
//                                             }}
//                                         >
//                                             Available Parts
//                                         </div>

//                                     </div>

//                                     <ImageWithFallback
//                                         src={sup?.logo_url}
//                                         alt={sup?.stock_brand_name}
//                                         fallbackText={
//                                             sup?.stock_brand_name
//                                         }
//                                         eager={shouldLoadImmediately}
//                                     />

//                                 </div>
//                             </div>
//                         );
//                     })}

//                 </div>

//                 {totalBrands > responsiveLimit && (
//                     <div
//                         className="brand-show-more-wrapper"
//                         style={{
//                             direction:
//                                 dir === "rtl" ? "ltr" : undefined,
//                         }}
//                     >
//                         <NavLink
//                             to="#"
//                             className="show-more-btn"
//                             onClick={(e) => {
//                                 e.preventDefault();

//                                 setShowAll((prev) => !prev);
//                             }}
//                         >
//                             {showAll
//                                 ? "Show Less"
//                                 : "Show More"}
//                         </NavLink>
//                     </div>
//                 )}

//             </div>
//         </div>
//     );
// };

// const ImageWithFallback = ({
//     src,
//     alt,
//     fallbackText,
//     eager,
// }) => {
//     const [imgError, setImgError] = useState(false);

//     useEffect(() => {
//         setImgError(false);
//     }, [src]);

//     return (
//         <div className="oe-brand-image-container">

//             {imgError || !src ? (
//                 <div className="fallback-text">
//                     {fallbackText}
//                 </div>
//             ) : (
//                 <img
//                     className="oe-brand-image"
//                     src={src}
//                     alt={alt}
//                     loading={eager ? "eager" : "lazy"}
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
import Select from "react-select";

const CARD_WIDTH = 160;
const INITIAL_ROWS = 3;

const ShopByOEBrands = () => {
    const [suppliers, setSuppliers] = useState([]);
    const [screenWidth, setScreenWidth] = useState(window.innerWidth);
    const [showAll, setShowAll] = useState(false);
    const [loading, setLoading] = useState(true);
    const [selectedBrand, setSelectedBrand] = useState(null);

    const { vehicleType } = useContext(ConfigContext);

    const [pc_id] = useState(localStorage.getItem("pc_id"));

    const [car_info] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("car_info") || "[]");
        } catch {
            return [];
        }
    });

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

    // Responsive limit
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
    useEffect(() => {
        let isMounted = true;

        const fetchSuppliers = async () => {
            try {
                setLoading(true);

                const response = await axiosGet(
                    `/Parts/${pc_id
                        ? "GetGenuinePartsWithCarAvailableCounts"
                        : "GetGenuinePartsWithoutCarAvailableCounts"
                    }`,
                    {
                        pc_id,
                        brand: car_info[0]?.MFA_BRAND,
                        vehicleType,
                    }
                );

                if (!isMounted) return;

                if (response?.data?.success) {
                    setSuppliers(
                        Array.isArray(response.data.data)
                            ? response.data.data
                            : []
                    );
                } else {
                    setSuppliers([]);
                }
            } catch (error) {
                if (!isMounted) return;

                console.error(
                    "Error loading supplier brands:",
                    error
                );

                setSuppliers([]);
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchSuppliers();

        return () => {
            isMounted = false;
        };
    }, [vehicleType, pc_id, car_info]);

    // Reset Show More
    useEffect(() => {
        setShowAll(false);
    }, [screenWidth, selectedBrand, vehicleType]);

    // Filter valid brands
    const filteredSuppliers = useMemo(() => {
        return suppliers.filter(
            (sup) =>
                sup?.stock_brand_name &&
                String(sup.stock_brand_name).trim()
        );
    }, [suppliers]);

    // Brand dropdown options
    const brandOptions = useMemo(() => {
        const uniqueBrands = new Map();

        filteredSuppliers.forEach((sup) => {
            const brand = String(sup.stock_brand_name).trim();

            if (!uniqueBrands.has(brand.toLowerCase())) {
                uniqueBrands.set(brand.toLowerCase(), {
                    value: brand,
                    label: brand,
                });
            }
        });

        return Array.from(uniqueBrands.values()).sort(
            (a, b) => a.label.localeCompare(b.label)
        );
    }, [filteredSuppliers]);

    // Selected brand filtering
    const visibleFilteredSuppliers = useMemo(() => {
        if (!selectedBrand) {
            return filteredSuppliers;
        }

        return filteredSuppliers.filter(
            (sup) =>
                String(sup.stock_brand_name).toLowerCase() ===
                String(selectedBrand.value).toLowerCase()
        );
    }, [filteredSuppliers, selectedBrand]);

    // Total brands
    const totalBrands = visibleFilteredSuppliers.length;

    // Visible brands
    const visibleLimit = showAll
        ? totalBrands
        : responsiveLimit;

    const visibleSuppliers = visibleFilteredSuppliers.slice(
        0,
        visibleLimit
    );

    // Brand navigation
    const handleBrandClick = (brand) => {
        navigate(
            `/Spare-Parts/PartsByOEBrand/${encodeURIComponent(brand)}`
        );
    };

    if (loading || !filteredSuppliers.length) {
        return null;
    }

    return (
        <div className="pb-0">
            <div className="container-fluid">

                {/* Header */}
                <div className="oe-header">
                    <h3 className="oe-brand-title ml-5">
                        GHAYAR AUTO PARTS STORE: SHOP BY GENUINE BRANDS
                    </h3>

                    {/* Brand Search */}
                    <Select
                        className="ml-5"
                        classNamePrefix="shop-brands"
                        options={brandOptions}
                        value={selectedBrand}
                        onChange={setSelectedBrand}
                        isClearable
                        isSearchable
                        placeholder="Search Brand..."
                        noOptionsMessage={() => "No brands found"}
                        menuPortalTarget={document.body}
                        styles={{
                            container: (base) => ({
                                ...base,
                                width: "350px",
                                minWidth: "200px",
                                zIndex: 9999,
                            }),

                            menuPortal: (base) => ({
                                ...base,
                                zIndex: 999999,
                            }),

                            menu: (base) => ({
                                ...base,
                                zIndex: 999999,
                            }),

                            control: (base) => ({
                                ...base,
                                minHeight: "42px",
                            }),
                        }}
                    />
                </div>

                {/* Brand Grid */}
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

                                    {/* Available Parts */}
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

                                    {/* Brand Image */}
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

                {/* Show More / Show Less */}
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
                            {showAll ? "Show Less" : "Show More"}
                        </NavLink>
                    </div>
                )}

            </div>
        </div>
    );
};

// Image With Fallback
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
