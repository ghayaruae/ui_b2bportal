// import { useContext, useEffect, useMemo, useState } from "react";
// import { ConfigContext } from "../../Context/ConfigContext";
// import { NavLink, useNavigate } from "react-router-dom";
// import { ClearCart } from "../../Helper/MyCart";
// import "../../styles/ShopByBrands.css";
// import { axiosGet } from "../../Apis/axiosMethods";
// import Select from "react-select";

// const CARD_WIDTH = 160;
// const INITIAL_ROWS = 3;

// const ShopByBrands = () => {
//   const [suppliers, setSuppliers] = useState([]);
//   const [oilCount, setOilCount] = useState(0);
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   const [showAll, setShowAll] = useState(false);

//   const { vehicleType } = useContext(ConfigContext);
//   const [selectedBrand, setSelectedBrand] = useState(null);

//   const navigate = useNavigate();
//   const dir = localStorage.getItem("dir");

//   useEffect(() => {
//     const handleResize = () => {
//       setScreenWidth(window.innerWidth);
//     };

//     window.addEventListener("resize", handleResize);

//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const responsiveLimit = useMemo(() => {
//     const containerPadding = screenWidth <= 768 ? 20 : 40;

//     const cardsPerRow = Math.max(
//       1,
//       Math.floor((screenWidth - containerPadding) / CARD_WIDTH)
//     );

//     return cardsPerRow * INITIAL_ROWS;
//   }, [screenWidth]);

//   const getBrandsWithStaticLogo = useMemo(() => {
//     const filteredSuppliers = suppliers.filter(
//       (sup) => Number(sup.total_parts) > 0
//     );

//     if (Number(vehicleType) !== 0) {
//       return filteredSuppliers;
//     }

//     const staticBrand = {
//       sup_id: "static-oil",
//       sup_brand: "Vortoil",
//       sup_logo_name: "vortoil.png",
//       sup_total_available_parts: 0,
//       sup_warranty: null,
//       isStatic: true,
//     };

//     if (filteredSuppliers.length >= 16) {
//       const result = [...filteredSuppliers];
//       result.splice(15, 0, staticBrand);
//       return result;
//     }

//     return [...filteredSuppliers, staticBrand];
//   }, [suppliers, vehicleType]);

//   const filteredBrands = useMemo(() => {
//     if (!selectedBrand) {
//       return getBrandsWithStaticLogo;
//     }

//     return getBrandsWithStaticLogo.filter(
//       (sup) => String(sup.sup_id) === selectedBrand.value
//     );
//   }, [getBrandsWithStaticLogo, selectedBrand]);

//   useEffect(() => {
//     const fetchSuppliers = async () => {
//       try {
//         const response = await axiosGet(
//           `/Dashboard/GetSupplierBrands`,
//           {
//             status: 1,
//             popular: 1,
//             lang: "en",
//             pc_id: localStorage.getItem("pc_id"),
//             vehicleType: Number(vehicleType) || 0,
//           }
//         );

//         if (response?.data?.success === false) {
//           LogoutHandle();
//           return;
//         }

//         const data = Array.isArray(response?.data?.data) ? response.data.data : [];

//         setSuppliers(data);
//         setOilCount(Number(response?.data?.vortoil_count) || 0);
//       } catch (error) {
//         if (
//           error?.name !== "CanceledError" &&
//           error?.code !== "ERR_CANCELED"
//         ) {
//           console.error("Error loading supplier brands:", error);
//         }
//       }
//     };

//     fetchSuppliers();
//   }, [vehicleType]);

//   const brandOptions = useMemo(() =>
//     getBrandsWithStaticLogo.map((sup) => ({
//       value: String(sup.sup_id),
//       label: sup.sup_brand,
//     })),
//     [getBrandsWithStaticLogo]);

//   const LogoutHandle = () => {
//     localStorage.clear();
//     ClearCart();
//     window.location = "/Login";
//   };

//   const handleBrandClick = (sup) => {
//     if (sup.isStatic) {
//       navigate("/Spare-Parts/Oil");
//       return;
//     }

//     navigate(
//       `/Spare-Parts/PartsByBrand/${sup.sup_id}-${encodeURIComponent(
//         sup.sup_brand
//       )}`
//     );
//   };

//   if (!getBrandsWithStaticLogo.length) {
//     return null;
//   }

//   const totalBrands = getBrandsWithStaticLogo.length;
//   const visibleLimit = showAll ? totalBrands : responsiveLimit;
//   const visibleBrands = getBrandsWithStaticLogo.slice(0, visibleLimit);

//   return (
//     <section className="blog-section pb-0">
//       <div className="container-fluid">

//         <div className="shop-brands-header" style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: 'center',
//         }}>
//           <h3 className="brand-title ml-5">
//             <span>GHAYAR AUTO PARTS STORE:</span> SHOP BY BRANDS
//           </h3>

//           <Select
//             className="shop-brands-select"
//             options={brandOptions}
//             value={selectedBrand}
//             onChange={setSelectedBrand}
//             isClearable
//             isSearchable
//             placeholder="Search Brand..."
//             noOptionsMessage={() => "No brands found"}
//             styles={{
//               menuPortal: (base) => ({
//                 ...base,
//                 zIndex: 99999,
//               }),
//               menu: (base) => ({
//                 ...base,
//                 zIndex: 99999,
//               }),
//             }}
//           />
//         </div>

//         <div className="brand-grid">
//           {visibleBrands.map((sup, index) => {
//             const shouldLoadImmediately = index < 8;

//             return (
//               <div
//                 key={
//                   sup.isStatic
//                     ? "static-oil"
//                     : `supplier-${sup.sup_id || index}`
//                 }
//                 className="brand-grid-item"
//                 onClick={() => handleBrandClick(sup)}
//               >
//                 <div className="brand-card">
//                   {sup.isStatic ? (
//                     <>
//                       <div className="brand-image-container">
//                         <img
//                           className="brand-image"
//                           src="/assets/images/oil/vortoil.png"
//                           alt="Vortoil"
//                           loading={
//                             shouldLoadImmediately ? "eager" : "lazy"
//                           }
//                           decoding="async"
//                         />
//                       </div>

//                       {oilCount > 0 && (
//                         <PartsOverlay count={oilCount} />
//                       )}
//                     </>
//                   ) : (
//                     <>
//                       {sup.sup_warranty && (
//                         <img
//                           src={`/assets/images/resize/${GetWarrantyImage(
//                             sup.sup_warranty
//                           )}`}
//                           alt="Warranty"
//                           loading={
//                             shouldLoadImmediately ? "eager" : "lazy"
//                           }
//                           decoding="async"
//                           className={
//                             Number(sup.sup_id) === 358
//                               ? "warranty-badge-left"
//                               : "warranty-badge"
//                           }
//                         />
//                       )}

//                       {Number(sup.sup_id) === 475 && (
//                         <img
//                           src="/assets/images/banners/british_flag.gif"
//                           alt="British flag"
//                           loading="lazy"
//                           decoding="async"
//                           className="supplier-special-badge"
//                         />
//                       )}

//                       {[358, 4595, 10069].includes(Number(sup.sup_id)) && (
//                         <img
//                           src="/assets/images/resize/german_flag.gif"
//                           alt="German flag"
//                           loading="lazy"
//                           decoding="async"
//                           className="supplier-special-badge"
//                         />
//                       )}

//                       {Number(sup.total_parts) > 0 && (
//                         <PartsOverlay count={sup.total_parts} />
//                       )}

//                       <ImageWithFallback
//                         src={sup.sup_logo_url}
//                         alt={sup.sup_brand}
//                         fallbackText={sup.sup_brand}
//                         eager={shouldLoadImmediately}
//                       />
//                     </>
//                   )}
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {totalBrands > responsiveLimit && (
//           <div
//             className="brand-show-more-wrapper"
//             style={{
//               direction: dir === "rtl" ? "ltr" : undefined,
//             }}
//           >
//             <NavLink
//               to="#"
//               className="show-more-btn"
//               onClick={(e) => {
//                 e.preventDefault();
//                 setShowAll((prev) => !prev);
//               }}
//             >
//               {showAll ? "Show Less" : "Show More"}
//             </NavLink>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// };

// const PartsOverlay = ({ count }) => (
//   <div className="parts-overlay d-flex gap-1 justify-content-center align-items-center">
//     <div className="parts-count">{count}</div>

//     <div className="parts-label">
//       Available Parts
//     </div>
//   </div>
// );

// const GetWarrantyImage = (warranty) => {
//   switch (warranty) {
//     case "1 Year":
//       return "1_warrenty.gif";

//     case "6 Months":
//       return "6_mth_warrenty_small.gif";

//     case "3 Years":
//       return "3_years_warranty.png";

//     default:
//       return "1_warrenty.png";
//   }
// };

// const ImageWithFallback = ({
//   src,
//   alt,
//   fallbackText,
//   eager,
// }) => {
//   const [imgError, setImgError] = useState(false);

//   if (imgError || !src) {
//     return (
//       <div className="brand-image-container">
//         <div className="fallback-text">{fallbackText}</div>
//       </div>
//     );
//   }

//   return (
//     <div className="brand-image-container">
//       <img
//         className="brand-image"
//         src={src}
//         alt={alt}
//         loading={eager ? "eager" : "lazy"}
//         decoding="async"
//         onError={() => setImgError(true)}
//       />
//     </div>
//   );
// };

// export default ShopByBrands;



import { useContext, useEffect, useMemo, useState, useCallback } from "react";
import { ConfigContext } from "../../Context/ConfigContext";
import { NavLink, useNavigate } from "react-router-dom";
import { ClearCart } from "../../Helper/MyCart";
import "../../styles/ShopByBrands.css";
import { axiosGet } from "../../Apis/axiosMethods";
import Select from "react-select";

const CARD_WIDTH = 160;
const INITIAL_ROWS = 3;

const ShopByBrands = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [oilCount, setOilCount] = useState(0);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [showAll, setShowAll] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState(null);

  const { vehicleType } = useContext(ConfigContext);
  const navigate = useNavigate();

  const dir = localStorage.getItem("dir");

  // Logout Handler
  const LogoutHandle = useCallback(() => {
    localStorage.clear();
    ClearCart();
    window.location.href = "/Login";
  }, []);

  // Screen Resize
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Responsive Brand Limit
  const responsiveLimit = useMemo(() => {
    const containerPadding = screenWidth <= 768 ? 20 : 40;

    const cardsPerRow = Math.max(
      1,
      Math.floor((screenWidth - containerPadding) / CARD_WIDTH)
    );

    return cardsPerRow * INITIAL_ROWS;
  }, [screenWidth]);

  // Fetch Suppliers
  useEffect(() => {
    let isMounted = true;

    const fetchSuppliers = async () => {
      try {
        const response = await axiosGet(
          "/Dashboard/GetSupplierBrands",
          {
            status: 1,
            popular: 1,
            lang: "en",
            pc_id: localStorage.getItem("pc_id"),
            vehicleType: Number(vehicleType) || 0,
          }
        );

        if (response?.data?.success === false) {
          LogoutHandle();
          return;
        }

        const data = Array.isArray(response?.data?.data)
          ? response.data.data
          : [];

        if (isMounted) {
          setSuppliers(data);
          setOilCount(
            Number(response?.data?.vortoil_count) || 0
          );
        }
      } catch (error) {
        if (
          error?.name !== "CanceledError" &&
          error?.code !== "ERR_CANCELED"
        ) {
          console.error(
            "Error loading supplier brands:",
            error
          );
        }
      }
    };

    fetchSuppliers();

    return () => {
      isMounted = false;
    };
  }, [vehicleType, LogoutHandle]);

  // Brands With Available Parts
  const getBrandsWithStaticLogo = useMemo(() => {
    const filteredSuppliers = suppliers.filter(
      (sup) => Number(sup.total_parts) > 0
    );

    if (Number(vehicleType) !== 0) {
      return filteredSuppliers;
    }

    const staticBrand = {
      sup_id: "static-oil",
      sup_brand: "Vortoil",
      sup_logo_name: "vortoil.png",
      sup_total_available_parts: 0,
      sup_warranty: null,
      isStatic: true,
    };

    const result = [...filteredSuppliers];

    if (result.length >= 16) {
      result.splice(15, 0, staticBrand);
    } else {
      result.push(staticBrand);
    }

    return result;
  }, [suppliers, vehicleType]);

  // Brand Dropdown Options
  const brandOptions = useMemo(() => {
    return getBrandsWithStaticLogo.map((sup) => ({
      value: String(sup.sup_id),
      label: sup.sup_brand,
    }));
  }, [getBrandsWithStaticLogo]);

  // Filter Brands
  const filteredBrands = useMemo(() => {
    if (!selectedBrand) {
      return getBrandsWithStaticLogo;
    }

    return getBrandsWithStaticLogo.filter(
      (sup) =>
        String(sup.sup_id) === String(selectedBrand.value)
    );
  }, [getBrandsWithStaticLogo, selectedBrand]);

  // Reset Show More When Filter Changes
  useEffect(() => {
    setShowAll(false);
  }, [selectedBrand, vehicleType]);

  // Navigate Brand
  const handleBrandClick = useCallback((sup) => {
    if (sup.isStatic) {
      navigate("/Spare-Parts/Oil");
      return;
    }

    navigate(
      `/Spare-Parts/PartsByBrand/${sup.sup_id}-${encodeURIComponent(
        sup.sup_brand
      )}`
    );
  }, [navigate]);

  if (!getBrandsWithStaticLogo.length) {
    return null;
  }

  const totalBrands = filteredBrands.length;

  const visibleLimit = showAll
    ? totalBrands
    : responsiveLimit;

  const visibleBrands = filteredBrands.slice(0, visibleLimit);

  return (
    <section className="blog-section pb-0">
      <div className="container-fluid">

        <h3 className="brand-title ml-5">
          <span>GHAYAR AUTO PARTS STORE:</span>{" "}
          SHOP BY BRANDS
        </h3>

        <Select
          className="ml-5 mb-2"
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

        {/* Brand Grid */}
        <div className="brand-grid">

          {visibleBrands.map((sup, index) => {
            const shouldLoadImmediately = index < 8;

            return (
              <div
                key={
                  sup.isStatic
                    ? "static-oil"
                    : `supplier-${sup.sup_id || index}`
                }
                className="brand-grid-item"
                onClick={() => handleBrandClick(sup)}
              >
                <div className="brand-card">

                  {sup.isStatic ? (
                    <>
                      <div className="brand-image-container">
                        <img
                          className="brand-image"
                          src="/assets/images/oil/vortoil.png"
                          alt="Vortoil"
                          loading={
                            shouldLoadImmediately
                              ? "eager"
                              : "lazy"
                          }
                          decoding="async"
                        />
                      </div>

                      {oilCount > 0 && (
                        <PartsOverlay count={oilCount} />
                      )}
                    </>
                  ) : (
                    <>
                      {sup.sup_warranty && (
                        <img
                          src={`/assets/images/resize/${GetWarrantyImage(
                            sup.sup_warranty
                          )}`}
                          alt="Warranty"
                          loading={
                            shouldLoadImmediately
                              ? "eager"
                              : "lazy"
                          }
                          decoding="async"
                          className={
                            Number(sup.sup_id) === 358
                              ? "warranty-badge-left"
                              : "warranty-badge"
                          }
                        />
                      )}

                      {Number(sup.sup_id) === 475 && (
                        <img
                          src="/assets/images/banners/british_flag.gif"
                          alt="British flag"
                          loading="lazy"
                          decoding="async"
                          className="supplier-special-badge"
                        />
                      )}

                      {[358, 4595, 10069].includes(
                        Number(sup.sup_id)
                      ) && (
                          <img
                            src="/assets/images/resize/german_flag.gif"
                            alt="German flag"
                            loading="lazy"
                            decoding="async"
                            className="supplier-special-badge"
                          />
                        )}

                      {Number(sup.total_parts) > 0 && (
                        <PartsOverlay
                          count={sup.total_parts}
                        />
                      )}

                      <ImageWithFallback
                        src={sup.sup_logo_url}
                        alt={sup.sup_brand}
                        fallbackText={sup.sup_brand}
                        eager={shouldLoadImmediately}
                      />
                    </>
                  )}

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
    </section>
  );
};

// Parts Overlay
const PartsOverlay = ({ count }) => (
  <div className="parts-overlay d-flex gap-1 justify-content-center align-items-center">
    <div className="parts-count">{count}</div>

    <div className="parts-label">
      Available Parts
    </div>
  </div>
);

// Warranty Image
const GetWarrantyImage = (warranty) => {
  switch (warranty) {
    case "1 Year":
      return "1_warrenty.gif";

    case "6 Months":
      return "6_mth_warrenty_small.gif";

    case "3 Years":
      return "3_years_warranty.png";

    default:
      return "1_warrenty.png";
  }
};

// Image Fallback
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

  if (imgError || !src) {
    return (
      <div className="brand-image-container">
        <div className="fallback-text">
          {fallbackText}
        </div>
      </div>
    );
  }

  return (
    <div className="brand-image-container">
      <img
        className="brand-image"
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onError={() => setImgError(true)}
      />
    </div>
  );
};

export default ShopByBrands;
