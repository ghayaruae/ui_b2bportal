// import { useContext, useEffect, useRef, useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";

// import SearchBar from "../Components/SearchBar/SearchBar";
// import Config from "../appConfig";
// import "../styles/Header.css";

// import { ConfigContext } from "../Context/ConfigContext";
// import { CartsContext } from "../Context/CartsContext";

// import MyGarage from "./MyGarage";
// import MyCarSelection from "./MyCarSelection";
// import TrainingModal from "./TrainingModal";
// import { axiosGet } from "../Apis/axiosMethods";

// /* =========================================
//    VEHICLE IMAGE BUTTONS (Car / Truck)
// ========================================= */
// const VEHICLE_BTN_IMAGES = {
//   car: {
//     active: "/assets/images/buttons_car_and_truck/car button_red.png",
//     inactive: "/assets/images/buttons_car_and_truck/car button_white.png",
//   },
//   truck: {
//     active: "/assets/images/buttons_car_and_truck/truck button_red.png",
//     inactive: "/assets/images/buttons_car_and_truck/truck button_white.png",
//   },
// };

// /* =========================================
//    VEHICLE TOGGLE (image based)
// ========================================= */
// const VehicleToggle = ({ vehicleType, onChange }) => {
//   const isTruck = Number(vehicleType) === 1;

//   return (
//     <div className="ghx-vehicle-toggle">
//       <button
//         type="button"
//         className="ghx-vehicle-img-btn"
//         style={{ animationDelay: '3s' }}
//         onClick={() => onChange(0)}
//         aria-label="Car"
//         aria-pressed={!isTruck}
//       >
//         <img
//           src={
//             isTruck
//               ? VEHICLE_BTN_IMAGES.car.inactive
//               : VEHICLE_BTN_IMAGES.car.active
//           }
//           alt="Car"
//           draggable="false"
//         />
//       </button>

//       <button
//         type="button"
//         className="ghx-vehicle-img-btn"
//         onClick={() => onChange(1)}
//         aria-label="Truck"
//         aria-pressed={isTruck}
//       >
//         <img
//           src={
//             isTruck
//               ? VEHICLE_BTN_IMAGES.truck.active
//               : VEHICLE_BTN_IMAGES.truck.inactive
//           }
//           alt="Truck"
//           draggable="false"
//         />
//       </button>
//     </div>
//   );
// };

// const Header = ({ openDrawer, isMobile }) => {
//   const dir = localStorage.getItem("dir");
//   const pc_id = localStorage.getItem("pc_id");

//   const navigate = useNavigate();
//   const { t } = useTranslation();

//   const { cartItems, sub_total_display } = useContext(CartsContext);

//   const {
//     fetchDepartmentCategories,
//     isCartDropdownOpen,
//     setIsCartDropdownOpen,
//     vehicleType,
//     setVehicleType,
//   } = useContext(ConfigContext);

//   const [marqueeRows, setMarqueeRows] = useState([]);

//   const [showCarModal, setShowCarModal] = useState(false);
//   const [showTrainingModal, setShowTrainingModal] = useState(false);

//   const isTruck = Number(vehicleType) === 1;

//   const vehicleLabel = isTruck ? "My Trucks" : "My Cars";
//   const vehicleSubtitle = isTruck ? "Add your truck" : "Add your car";
//   const vehicleIcon = isTruck ? "fas fa-truck" : "fas fa-car";

//   /* =========================================
//      MOBILE SIDEBAR STATE
//   ========================================= */
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const openSidebar = () => setIsSidebarOpen(true);
//   const closeSidebar = () => setIsSidebarOpen(false);

//   const [showGarageDropdown, setShowGarageDropdown] = useState(false);
//   const garageRef = useRef(null);

//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (garageRef.current && !garageRef.current.contains(event.target)) {
//         setShowGarageDropdown(false);
//       }
//     };

//     document.addEventListener("mousedown", handleOutsideClick);

//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//     };
//   }, []);

//   /* =========================================
//      COUNTRY WISE LOGO
//   ========================================= */
//   const logo = Config.country === "uae"
//     ? "/assets/images/Logo/Ghayar.png"
//     : Config.country === "ksa"
//       ? "/assets/images/Logo/ghayar_alemtiyaz.png"
//       : "/assets/images/Logo/car7_transparent_powered_by.png";

//   /* =========================================
//      LOGO HEIGHT + BAR HEIGHT (per country)
//   ========================================= */
//   const logoHeight = Config.country === "ksa" ? 100 : 63;
//   const logoBarMinHeight = logoHeight + 10;

//   /* =========================================
//      CHANGE VEHICLE TYPE  (UNCHANGED LOGIC)
//   ========================================= */
//   const handleChangeVehicle = (vehicle) => {
//     const selectedVehicle = Number(vehicle) === 1 ? 1 : 0;

//     setVehicleType(selectedVehicle);
//     window.location.reload();
//   };

//   const navigationItems = [
//     {
//       icon: "fas fa-oil-can",
//       label: "OIL & LUBES",
//       route: "/Spare-Parts/OilsLubes",
//     },
//     {
//       icon: "fas fa-car-battery",
//       label: "BATTERIES",
//       route: "/Spare-Parts/Batteries",
//     },
//     {
//       icon: "fas fa-wind",
//       label: "WIPERS",
//       route: "/Spare-Parts/Wipers",
//     },
//     {
//       icon: "fas fa-tags",
//       label: "SPECIAL OFFERS",
//       route: "/Spare-Parts/SpecialOffers",
//     },
//     {
//       icon: "far fa-heart",
//       label: "FAVOURITES",
//       route: "/MyAccount/Favourites",
//     },
//     {
//       icon: "far fa-clipboard",
//       label: "TRACK MY ORDER",
//       route: "/MyAccount/Orders",
//     },
//   ];

//   const filteredNavigationItems = navigationItems.filter(
//     (item) =>
//       !(
//         isTruck &&
//         ["OIL & LUBES", "BATTERIES"].includes(item.label)
//       )
//   );

//   /* =========================================
//      HANDLE NAVIGATION
//   ========================================= */
//   const handleNavigation = (item) => {
//     if (item.onClick) {
//       item.onClick();
//       return;
//     }

//     if (item.route) {
//       navigate(item.route);
//     }
//   };

//   /* Sidebar navigation = close drawer first, then navigate */
//   const handleSidebarNavigation = (item) => {
//     closeSidebar();
//     handleNavigation(item);
//   };

//   /* =========================================
//      FETCH CATEGORIES
//   ========================================= */
//   useEffect(() => {
//     fetchDepartmentCategories({ pc_id, vehicleType }).catch(() => { });
//   }, [pc_id, vehicleType]);

//   /* =========================================
//      LOCK BODY SCROLL WHILE SIDEBAR IS OPEN
//   ========================================= */
//   useEffect(() => {
//     if (!isSidebarOpen) return;

//     const originalOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     return () => {
//       document.body.style.overflow = originalOverflow;
//     };
//   }, [isSidebarOpen]);

//   /* =========================================
//      CLOSE SIDEBAR ON ESC
//   ========================================= */
//   useEffect(() => {
//     if (!isSidebarOpen) return;

//     const handleKeyDown = (e) => {
//       if (e.key === "Escape") closeSidebar();
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [isSidebarOpen]);

//   const MarqueeData = async () => {
//     try {

//       const response = await axiosGet("/Dashboard/GetHeaderMarquee", { vehicleType });

//       if (response?.data?.success) {
//         setMarqueeRows(response?.data?.data);
//       }

//     } catch (error) {
//       console.log("error", error)
//     }
//   }

//   useEffect(() => {
//     MarqueeData()
//   }, [])

//   return (
//     <>
//       <header
//         className="container-fluid ghx-header prevent-select"
//         dir={dir}
//         style={{
//           textAlign: dir === "rtl" ? "right" : "unset",
//         }}
//       >
//         {/* =========================================
//             MOBILE TOP BAR
//         ========================================= */}
//         <div className="ghx-mobile-bar">
//           <button
//             type="button"
//             className="ghx-hamburger"
//             onClick={openSidebar}
//             aria-label="Open menu"
//             aria-expanded={isSidebarOpen}
//           >
//             <i className="fas fa-bars"></i>
//           </button>

//           <div
//             className="ghx-mobile-cart"
//             onClick={() => navigate("/basket")}
//             role="button"
//             tabIndex={0}
//             aria-label="Cart"
//             onKeyDown={(e) => {
//               if (e.key === "Enter" || e.key === " ") {
//                 e.preventDefault();
//                 navigate("/basket");
//               }
//             }}
//           >
//             <i className="fas fa-shopping-cart"></i>
//             <span>{cartItems?.length || 0}</span>
//           </div>
//         </div>

//         {/* =========================================
//             MARQUEE
//         ========================================= */}
//         {marqueeRows?.length > 0 && (
//           <div className="header-top gh-marquee-header">
//             <div className="container-fluid" dir="ltr">
//               <div className="header-left w-100">
//                 <div className="gh-marquee-wrapper">
//                   <div className="gh-marquee-content">
//                     {[...Array(2)].map((_, i) => (
//                       <div className="gh-marquee-track" key={i}>
//                         <span className="gh-marquee-title">
//                           <span className="gh-marquee-star">✦</span>
//                           Special Discounts on Spare Parts
//                         </span>

//                         {/* {marqueeRows.map((sup, index) => {
//                           return (
//                             <span
//                               key={`${i}-${index}`}
//                               className="gh-marquee-item"
//                             >
//                               <NavLink
//                                 to={`${sup?.business_header_marquee_link}`}
//                               >
//                                 <span className="gh-marquee-brand">
//                                   {sup?.business_header_marquee_data}
//                                 </span>

//                                 <span className="gh-marquee-discount">
//                                   {sup?.business_brand_discount}% OFF
//                                 </span>
//                               </NavLink>
//                             </span>
//                           );
//                         })} */}

//                         {marqueeRows.map((sup, index) => {
//                           const marqueeText = sup?.business_header_marquee_data || "";

//                           const priceMatch = marqueeText.match(/(\d+(?:\.\d{1,2})?\s*AED)\s*$/i);
//                           const brandText = priceMatch ? marqueeText.replace(priceMatch[0], "").trim() : marqueeText;

//                           return (
//                             <span
//                               key={`${i}-${index}`}
//                               className="gh-marquee-item"
//                             >
//                               <NavLink to={`${sup?.business_header_marquee_link || "#"}`}>
//                                 <span className="gh-marquee-brand">
//                                   {brandText}
//                                 </span>

//                                 <span className="gh-marquee-discount">
//                                   {priceMatch ? priceMatch[1] : `${sup?.business_brand_discount || 0}% OFF`}
//                                 </span>
//                               </NavLink>
//                             </span>
//                           );
//                         })}

//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* =========================================
//             LOGO BAR
//         ========================================= */}
//         <div
//           className="ghx-logo-bar"
//           style={{ minHeight: `${logoBarMinHeight}px` }}
//         >
//           <img
//             className="ghx-logo-centered"
//             src={logo}
//             style={{ height: `${logoHeight}px`, marginBottom: "-10px" }}
//             onClick={() => (window.location.href = "/")}
//             alt="Ghayar Logo"
//           />
//         </div>

//         {/* =========================================
//             DESKTOP SEARCH + USER OPTIONS ROW
//         ========================================= */}
//         <div className="ghx-top-wrapper">
//           <div className="ghx-top-content">

//             {/* LEFT - VEHICLE SELECTION */}
//             <div className="ghx-brand">
//               <VehicleToggle
//                 vehicleType={vehicleType}
//                 onChange={handleChangeVehicle}
//               />
//             </div>

//             {/* CENTER - SEARCH BAR */}
//             <div className="ghx-search-section">
//               <div className="ghx-search-wrapper">
//                 <SearchBar />
//               </div>
//             </div>

//             {/* RIGHT - USER OPTIONS */}
//             <div className="ghx-user-options">

//               {/* MY CREDIT INFO */}
//               <div className="ghx-user-option">
//                 <i className="fas fa-wallet"></i>
//                 <div
//                   className="ghx-user-details"
//                   onClick={() => navigate("/MyAccount/CreditStatement")}
//                 >
//                   <strong>My Credit Info</strong>
//                   <small>Check Credit Balance
//                     <i className="fas fa-chevron-down"></i>
//                   </small>
//                 </div>
//               </div>

//               <div className="ghx-user-option" ref={garageRef}>
//                 <i className={vehicleIcon}></i>
//                 <div
//                   className="ghx-user-details"
//                   id="dropdownMenuButton"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     setShowGarageDropdown(prev => !prev);
//                   }}
//                   aria-expanded={showGarageDropdown}
//                 >
//                   <strong>{vehicleLabel}</strong>
//                   <small>
//                     {vehicleSubtitle}
//                     <i className="fas fa-chevron-down"></i>
//                   </small>
//                   <MyGarage
//                     showDropdown={showGarageDropdown}
//                     setShowGarageDropdown={setShowGarageDropdown}
//                   />
//                 </div>
//               </div>

//               {/* MY ACCOUNT */}
//               <div className="ghx-user-option">
//                 <i className="far fa-user"></i>
//                 <div
//                   className="ghx-user-details"
//                   onClick={() => navigate("/MyAccount")}
//                 >
//                   <strong>My Account</strong>
//                   <small>
//                     Login / Register
//                     <i className="fas fa-chevron-down"></i>
//                   </small>
//                 </div>
//               </div>

//               {/* CART */}
//               <div
//                 className="ghx-user-option ghx-cart-option"
//                 onMouseEnter={() => setIsCartDropdownOpen(true)}
//                 onMouseLeave={() => setIsCartDropdownOpen(false)}
//                 onClick={() => navigate("/basket")}
//               >
//                 <div className="ghx-cart-icon">
//                   <i className="fas fa-shopping-cart"></i>
//                   <span>{cartItems?.length || 0}</span>
//                 </div>

//                 <div className="ghx-user-details">
//                   <strong>Cart</strong>
//                 </div>

//                 {isCartDropdownOpen && (
//                   <div
//                     className="dropdown-content"
//                     style={{
//                       position: "absolute",
//                       background: "#fff",
//                       top: "30px",
//                       border: "1px solid #ccc",
//                       zIndex: 100000000000,
//                       width: "min(400px, calc(100vw - 24px))",
//                       padding: "20px",
//                       right: dir !== "rtl" ? 0 : "auto",
//                       left: dir === "rtl" ? 0 : "auto",
//                     }}
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     {!cartItems || cartItems.length === 0 ? (
//                       <div
//                         onClick={() => navigate("/basket")}
//                         style={{ textAlign: "center" }}
//                       >
//                         <h4 style={{ color: "#666" }}>
//                           Your basket is empty
//                         </h4>
//                       </div>
//                     ) : (
//                       cartItems.map((item, index) => (
//                         <table
//                           key={item.item_id || index}
//                           style={{ width: "100%" }}
//                         >
//                           <tbody>
//                             <tr>
//                               <td
//                                 style={{ width: "70px", minWidth: "70px" }}
//                                 rowSpan={2}
//                               >
//                                 <img
//                                   src={item.item_img_url}
//                                   style={{ width: "70px", minWidth: "70px" }}
//                                   alt={item.item_title}
//                                 />
//                               </td>

//                               <td className="pl-2 pr-2" style={{ color: "#000" }}>
//                                 <b>{item.item_title}</b>
//                               </td>

//                               {item.part_available === false && (
//                                 <td>
//                                   <span
//                                     className="badge"
//                                     style={{
//                                       padding: "10px",
//                                       fontSize: "13px",
//                                       background: "#ffdddd",
//                                       color: "#d60000",
//                                       borderRadius: "8px",
//                                       fontWeight: "700",
//                                       border: "1px dashed #ffb3b3",
//                                     }}
//                                   >
//                                     Out of stock
//                                   </span>
//                                 </td>
//                               )}
//                             </tr>

//                             <tr>
//                               <td
//                                 className="pl-2 pr-2"
//                                 style={{ color: "#999", width: "200px" }}
//                               >
//                                 {t("qty")} x {item.item_qty}
//                               </td>
//                               <td>{item.display_price}</td>
//                             </tr>
//                           </tbody>
//                         </table>
//                       ))
//                     )}

//                     <hr className="mt-2" style={{ margin: "unset" }} />

//                     {cartItems?.length > 0 && (
//                       <table className="table table-totals mb-0">
//                         <tbody>
//                           <tr style={{ border: "none" }}>
//                             <td style={{ textAlign: dir === "rtl" ? "right" : "left" }}>
//                               {t("sub_total")}
//                             </td>
//                             <td
//                               className="custom-dark"
//                               style={{ textAlign: dir !== "rtl" ? "right" : "left" }}
//                             >
//                               <span>{sub_total_display}</span>
//                               <br />
//                               <small>
//                                 Offer price excl. 5.0% VAT, Free delivery
//                               </small>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>
//                     )}

//                     {cartItems?.length > 0 && (
//                       <div className="checkout-methods">
//                         <span
//                           onClick={() => navigate("/basket")}
//                           className="btn btn-block btn-dark"
//                         >
//                           {t("proceed_to_checkout")}
//                           <i className="fa fa-arrow-right" />
//                         </span>
//                         <br />
//                         <center>
//                           <span
//                             onClick={() => navigate("/basket")}
//                             className="mt-5"
//                             style={{ fontSize: "22px", color: "#003e94", cursor: "pointer" }}
//                           >
//                             {t("go_to_basket")}
//                           </span>
//                         </center>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* =========================================
//             DESKTOP BOTTOM NAVIGATION
//         ========================================= */}
//         <div className="ghx-navigation">
//           <div className="container-fluid">
//             <div className="ghx-navigation-content">
//               {filteredNavigationItems.map((item) => {
//                 const isSpecialOffer = item.label === "SPECIAL OFFERS";
//                 return (
//                   <>
//                     <div
//                       key={item.label}
//                       className={`ghx-navigation-item ${isSpecialOffer ? "ghx-special-offer-item" : ""
//                         }`}
//                       onClick={() => handleNavigation(item)}
//                       role="button"
//                       tabIndex={0}
//                       onKeyDown={(e) => {
//                         if (e.key === "Enter" || e.key === " ") {
//                           e.preventDefault();
//                           handleNavigation(item);
//                         }
//                       }}
//                     >
//                       {isSpecialOffer ? (
//                         <>
//                           <div className="ghx-special-offer-wrapper" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
//                             <div
//                               style={{
//                                 display: "flex",
//                                 flexDirection: "column",
//                                 alignItems: 'center',
//                                 marginLeft: "20px"
//                               }}>
//                               <i className={item.icon}></i>
//                               <span style={{ marginTop: "2px" }}>{item.label}</span>
//                             </div>

//                             {/* Right side: GIF */}
//                             <div className="">
//                               <img
//                                 src="/assets/images/resize/hand.gif"
//                                 alt=""
//                               />
//                             </div>
//                           </div>
//                         </>
//                       ) : (
//                         <>
//                           <i className={item.icon}></i>
//                           <span>{item.label}</span>
//                         </>
//                       )}
//                     </div>


//                   </>
//                 );
//               })}

//               {/* REDEEM POINTS */}
//               <div
//                 className="ghx-navigation-action"
//                 onClick={() => navigate("/MyAccount/RedeemPoints")}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     navigate("/MyAccount/RedeemPoints");
//                   }
//                 }}
//               >
//                 <i className="fas fa-gift"></i>
//                 <span>REDEEM POINTS</span>
//               </div>

//               {/* TRAIN YOURSELF */}
//               <div
//                 className="ghx-navigation-action ghx-training-action"
//                 onClick={() => setShowTrainingModal(true)}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     setShowTrainingModal(true);
//                   }
//                 }}
//               >
//                 <i className="fas fa-graduation-cap"></i>
//                 <span>TRAIN YOURSELF</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* =========================================
//             MOBILE SIDEBAR DRAWER
//         ========================================= */}
//         {isSidebarOpen && (
//           <div
//             className="ghx-sidebar-overlay"
//             onClick={closeSidebar}
//             role="presentation"
//           >
//             <aside
//               className="ghx-sidebar"
//               dir={dir || "ltr"}
//               onClick={(e) => e.stopPropagation()}
//               role="dialog"
//               aria-modal="true"
//               aria-label="Mobile menu"
//             >
//               {/* DRAWER HEADER */}
//               <div className="ghx-sidebar-head">
//                 <img
//                   src={logo}
//                   alt="Ghayar Logo"
//                   onClick={() => {
//                     closeSidebar();
//                     navigate("/");
//                   }}
//                 />
//                 <button
//                   type="button"
//                   className="ghx-sidebar-close"
//                   onClick={closeSidebar}
//                   aria-label="Close menu"
//                 >
//                   <i className="fas fa-times"></i>
//                 </button>
//               </div>

//               {/* DRAWER BODY */}
//               <div className="ghx-sidebar-body">
//                 {/* SEARCH & MOBILE VEHICLE TOGGLE */}
//                 <div className="ghx-sidebar-search">
//                   <SearchBar />
//                   <VehicleToggle
//                     vehicleType={vehicleType}
//                     onChange={(vehicle) => {
//                       closeSidebar();
//                       handleChangeVehicle(vehicle);
//                     }}
//                   />
//                 </div>

//                 {/* MY CARS + MY ACCOUNT */}
//                 <div className="ghx-sidebar-group">
//                   <div
//                     className="ghx-sidebar-item"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       setShowCarModal(true);
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         setShowCarModal(true);
//                       }
//                     }}
//                   >
//                     <i className="fas fa-car"></i>
//                     <span className="ghx-sidebar-text">
//                       <strong>My Cars</strong>
//                       <small>Add your car</small>
//                     </span>
//                     <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
//                   </div>

//                   <div
//                     className="ghx-sidebar-item"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       navigate("/MyAccount");
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         navigate("/MyAccount");
//                       }
//                     }}
//                   >
//                     <i className="far fa-user"></i>
//                     <span className="ghx-sidebar-text">
//                       <strong>My Credit Info</strong>
//                       <small>Check Credit Balance</small>
//                     </span>
//                     <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
//                   </div>

//                   <div
//                     className="ghx-sidebar-item"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       navigate("/MyAccount");
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         navigate("/MyAccount");
//                       }
//                     }}
//                   >
//                     <i className="far fa-user"></i>
//                     <span className="ghx-sidebar-text">
//                       <strong>My Account</strong>
//                       <small>Login / Register</small>
//                     </span>
//                     <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
//                   </div>
//                 </div>

//                 {/* NAVIGATION ITEMS */}
//                 <div className="ghx-sidebar-group">
//                   {filteredNavigationItems.map((item) => {
//                     return (
//                       <div
//                         key={item.label}
//                         className="ghx-sidebar-item"
//                         role="button"
//                         tabIndex={0}
//                         onClick={() => handleSidebarNavigation(item)}
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter" || e.key === " ") {
//                             e.preventDefault();
//                             handleSidebarNavigation(item);
//                           }
//                         }}
//                       >
//                         <i className={item.icon}></i>
//                         <span className="ghx-sidebar-text">
//                           <strong>{item.label}</strong>
//                         </span>
//                         <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
//                       </div>
//                     );
//                   })}
//                 </div>

//                 {/* ACTIONS */}
//                 <div className="ghx-sidebar-group ghx-sidebar-actions">
//                   <div
//                     className="ghx-sidebar-action"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       navigate("/MyAccount/RedeemPoints");
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         navigate("/MyAccount/RedeemPoints");
//                       }
//                     }}
//                   >
//                     <i className="fas fa-gift"></i>
//                     <span>REDEEM POINTS</span>
//                   </div>

//                   <div
//                     className="ghx-sidebar-action ghx-sidebar-action-outline"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       setShowTrainingModal(true);
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         setShowTrainingModal(true);
//                       }
//                     }}
//                   >
//                     <i className="fas fa-graduation-cap"></i>
//                     <span>TRAIN YOURSELF</span>
//                   </div>
//                 </div>
//               </div>
//             </aside>
//           </div>
//         )}

//         {/* =========================================
//             MODALS
//         ========================================= */}
//         <MyCarSelection
//           show={showCarModal}
//           onClose={() => setShowCarModal(false)}
//         />
//         <TrainingModal
//           show={showTrainingModal}
//           onClose={() => setShowTrainingModal(false)}
//         />
//       </header>
//     </>
//   );
// };

// export default Header;


// import { useContext, useEffect, useRef, useState } from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";

// import SearchBar from "../Components/SearchBar/SearchBar";
// import Config from "../appConfig";
// import "../styles/Header.css";

// import { ConfigContext } from "../Context/ConfigContext";
// import { CartsContext } from "../Context/CartsContext";

// import MyGarage from "./MyGarage";
// import MyCarSelection from "./MyCarSelection";
// import TrainingModal from "./TrainingModal";
// import { axiosGet } from "../Apis/axiosMethods";

// /* =========================================
//    MULTIPLE PART SEARCH ROUTE
//    (change to your actual route)
// ========================================= */
// const MULTI_PART_SEARCH_ROUTE = "/Spare-Parts/MultiPartSearch";

// /* =========================================
//    VEHICLE IMAGE BUTTONS (Car / Truck)
// ========================================= */
// const VEHICLE_BTN_IMAGES = {
//   car: {
//     active: "/assets/images/buttons_car_and_truck/car button_red.png",
//     inactive: "/assets/images/buttons_car_and_truck/car button_white.png",
//   },
//   truck: {
//     active: "/assets/images/buttons_car_and_truck/truck button_red.png",
//     inactive: "/assets/images/buttons_car_and_truck/truck button_white.png",
//   },
// };

// /* =========================================
//    VEHICLE TOGGLE (image based)
// ========================================= */
// const VehicleToggle = ({ vehicleType, onChange }) => {
//   const isTruck = Number(vehicleType) === 1;

//   return (
//     <div className="ghx-vehicle-toggle">
//       <button
//         type="button"
//         className="ghx-vehicle-img-btn"
//         style={{ animationDelay: '3s' }}
//         onClick={() => onChange(0)}
//         aria-label="Car"
//         aria-pressed={!isTruck}
//       >
//         <img
//           src={
//             isTruck
//               ? VEHICLE_BTN_IMAGES.car.inactive
//               : VEHICLE_BTN_IMAGES.car.active
//           }
//           alt="Car"
//           draggable="false"
//         />
//       </button>

//       <button
//         type="button"
//         className="ghx-vehicle-img-btn"
//         onClick={() => onChange(1)}
//         aria-label="Truck"
//         aria-pressed={isTruck}
//       >
//         <img
//           src={
//             isTruck
//               ? VEHICLE_BTN_IMAGES.truck.active
//               : VEHICLE_BTN_IMAGES.truck.inactive
//           }
//           alt="Truck"
//           draggable="false"
//         />
//       </button>
//     </div>
//   );
// };

// /* =========================================
//    SEARCH BAR + MULTIPLE PART SEARCH BUTTON
// ========================================= */
// const SearchWithMultiPart = ({ onMultiPartClick, stacked = false }) => (
//   <div
//     className={`ghx-search-row ${stacked ? "ghx-search-row--stacked" : ""}`}
//   >
//     <div className="ghx-search-main">
//       <SearchBar />
//     </div>

//     <button
//       type="button"
//       className="ghx-multipart-btn"
//       onClick={onMultiPartClick}
//       aria-label="Multiple Part Search"
//     >
//       <i className="fas fa-layer-group"></i>
//       <span>Multiple Part Search</span>
//     </button>
//   </div>
// );

// const Header = ({ openDrawer, isMobile }) => {
//   const dir = localStorage.getItem("dir");
//   const pc_id = localStorage.getItem("pc_id");

//   const navigate = useNavigate();
//   const { t } = useTranslation();

//   const { cartItems, sub_total_display } = useContext(CartsContext);

//   const {
//     fetchDepartmentCategories,
//     isCartDropdownOpen,
//     setIsCartDropdownOpen,
//     vehicleType,
//     setVehicleType,
//   } = useContext(ConfigContext);

//   const [marqueeRows, setMarqueeRows] = useState([]);

//   const [showCarModal, setShowCarModal] = useState(false);
//   const [showTrainingModal, setShowTrainingModal] = useState(false);

//   const isTruck = Number(vehicleType) === 1;

//   const vehicleLabel = isTruck ? "My Trucks" : "My Cars";
//   const vehicleSubtitle = isTruck ? "Add your truck" : "Add your car";
//   const vehicleIcon = isTruck ? "fas fa-truck" : "fas fa-car";

//   /* =========================================
//      MOBILE SIDEBAR STATE
//   ========================================= */
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const openSidebar = () => setIsSidebarOpen(true);
//   const closeSidebar = () => setIsSidebarOpen(false);

//   const [showGarageDropdown, setShowGarageDropdown] = useState(false);
//   const garageRef = useRef(null);

//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (garageRef.current && !garageRef.current.contains(event.target)) {
//         setShowGarageDropdown(false);
//       }
//     };

//     document.addEventListener("mousedown", handleOutsideClick);

//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//     };
//   }, []);

//   /* =========================================
//      COUNTRY WISE LOGO
//   ========================================= */
//   const logo = Config.country === "uae"
//     ? "/assets/images/Logo/Ghayar.png"
//     : Config.country === "ksa"
//       ? "/assets/images/Logo/ghayar_alemtiyaz.png"
//       : "/assets/images/Logo/car7_transparent_powered_by.png";

//   /* =========================================
//      LOGO HEIGHT + BAR HEIGHT (per country)
//   ========================================= */
//   const logoHeight = Config.country === "ksa" ? 100 : 63;
//   const logoBarMinHeight = logoHeight + 10;

//   /* =========================================
//      CHANGE VEHICLE TYPE  (UNCHANGED LOGIC)
//   ========================================= */
//   const handleChangeVehicle = (vehicle) => {
//     const selectedVehicle = Number(vehicle) === 1 ? 1 : 0;

//     setVehicleType(selectedVehicle);
//     window.location.reload();
//   };

//   /* =========================================
//      MULTIPLE PART SEARCH
//   ========================================= */
//   const handleMultiPartSearch = () => {
//     navigate(MULTI_PART_SEARCH_ROUTE);
//   };

//   const navigationItems = [
//     {
//       icon: "fas fa-oil-can",
//       label: "OIL & LUBES",
//       route: "/Spare-Parts/OilsLubes",
//     },
//     {
//       icon: "fas fa-car-battery",
//       label: "BATTERIES",
//       route: "/Spare-Parts/Batteries",
//     },
//     {
//       icon: "fas fa-wind",
//       label: "WIPERS",
//       route: "/Spare-Parts/Wipers",
//     },
//     {
//       icon: "fas fa-tags",
//       label: "SPECIAL OFFERS",
//       route: "/Spare-Parts/SpecialOffers",
//     },
//     {
//       icon: "far fa-heart",
//       label: "FAVOURITES",
//       route: "/MyAccount/Favourites",
//     },
//     {
//       icon: "far fa-clipboard",
//       label: "TRACK MY ORDER",
//       route: "/MyAccount/Orders",
//     },
//   ];

//   const filteredNavigationItems = navigationItems.filter(
//     (item) =>
//       !(
//         isTruck &&
//         ["OIL & LUBES", "BATTERIES"].includes(item.label)
//       )
//   );

//   /* =========================================
//      HANDLE NAVIGATION
//   ========================================= */
//   const handleNavigation = (item) => {
//     if (item.onClick) {
//       item.onClick();
//       return;
//     }

//     if (item.route) {
//       navigate(item.route);
//     }
//   };

//   /* Sidebar navigation = close drawer first, then navigate */
//   const handleSidebarNavigation = (item) => {
//     closeSidebar();
//     handleNavigation(item);
//   };

//   /* =========================================
//      FETCH CATEGORIES
//   ========================================= */
//   useEffect(() => {
//     fetchDepartmentCategories({ pc_id, vehicleType }).catch(() => { });
//   }, [pc_id, vehicleType]);

//   /* =========================================
//      LOCK BODY SCROLL WHILE SIDEBAR IS OPEN
//   ========================================= */
//   useEffect(() => {
//     if (!isSidebarOpen) return;

//     const originalOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     return () => {
//       document.body.style.overflow = originalOverflow;
//     };
//   }, [isSidebarOpen]);

//   /* =========================================
//      CLOSE SIDEBAR ON ESC
//   ========================================= */
//   useEffect(() => {
//     if (!isSidebarOpen) return;

//     const handleKeyDown = (e) => {
//       if (e.key === "Escape") closeSidebar();
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [isSidebarOpen]);

//   const MarqueeData = async () => {
//     try {

//       const response = await axiosGet("/Dashboard/GetHeaderMarquee", { vehicleType });

//       if (response?.data?.success) {
//         setMarqueeRows(response?.data?.data);
//       }

//     } catch (error) {
//       console.log("error", error)
//     }
//   }

//   useEffect(() => {
//     MarqueeData()
//   }, [])

//   return (
//     <>
//       <header
//         className="container-fluid ghx-header prevent-select"
//         dir={dir}
//         style={{
//           textAlign: dir === "rtl" ? "right" : "unset",
//         }}
//       >
//         {/* =========================================
//             MOBILE TOP BAR
//         ========================================= */}
//         <div className="ghx-mobile-bar">
//           <button
//             type="button"
//             className="ghx-hamburger"
//             onClick={openSidebar}
//             aria-label="Open menu"
//             aria-expanded={isSidebarOpen}
//           >
//             <i className="fas fa-bars"></i>
//           </button>

//           <div
//             className="ghx-mobile-cart"
//             onClick={() => navigate("/basket")}
//             role="button"
//             tabIndex={0}
//             aria-label="Cart"
//             onKeyDown={(e) => {
//               if (e.key === "Enter" || e.key === " ") {
//                 e.preventDefault();
//                 navigate("/basket");
//               }
//             }}
//           >
//             <i className="fas fa-shopping-cart"></i>
//             <span>{cartItems?.length || 0}</span>
//           </div>
//         </div>

//         {/* =========================================
//             MARQUEE
//         ========================================= */}
//         {marqueeRows?.length > 0 && (
//           <div className="header-top gh-marquee-header">
//             <div className="container-fluid" dir="ltr">
//               <div className="header-left w-100">
//                 <div className="gh-marquee-wrapper">
//                   <div className="gh-marquee-content">
//                     {[...Array(2)].map((_, i) => (
//                       <div className="gh-marquee-track" key={i}>
//                         <span className="gh-marquee-title">
//                           <span className="gh-marquee-star">✦</span>
//                           Special Discounts on Spare Parts
//                         </span>

//                         {marqueeRows.map((sup, index) => {
//                           const marqueeText = sup?.business_header_marquee_data || "";

//                           const priceMatch = marqueeText.match(/(\d+(?:\.\d{1,2})?\s*AED)\s*$/i);
//                           const brandText = priceMatch ? marqueeText.replace(priceMatch[0], "").trim() : marqueeText;

//                           return (
//                             <span
//                               key={`${i}-${index}`}
//                               className="gh-marquee-item"
//                             >
//                               <NavLink to={`${sup?.business_header_marquee_link || "#"}`}>
//                                 <span className="gh-marquee-brand">
//                                   {brandText}
//                                 </span>

//                                 <span className="gh-marquee-discount">
//                                   {priceMatch ? priceMatch[1] : `${sup?.business_brand_discount || 0}% OFF`}
//                                 </span>
//                               </NavLink>
//                             </span>
//                           );
//                         })}

//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* =========================================
//             LOGO BAR
//         ========================================= */}
//         <div
//           className="ghx-logo-bar"
//           style={{ minHeight: `${logoBarMinHeight}px` }}
//         >
//           <img
//             className="ghx-logo-centered"
//             src={logo}
//             style={{ height: `${logoHeight}px`, marginBottom: "-10px" }}
//             onClick={() => (window.location.href = "/")}
//             alt="Ghayar Logo"
//           />
//         </div>

//         {/* =========================================
//             DESKTOP SEARCH + USER OPTIONS ROW
//         ========================================= */}
//         <div className="ghx-top-wrapper">
//           <div className="ghx-top-content">

//             {/* LEFT - VEHICLE SELECTION */}
//             <div className="ghx-brand">
//               <VehicleToggle
//                 vehicleType={vehicleType}
//                 onChange={handleChangeVehicle}
//               />
//             </div>

//             {/* CENTER - SEARCH BAR + MULTIPLE PART SEARCH */}
//             <div className="ghx-search-section">
//               <div className="ghx-search-wrapper">
//                 <SearchWithMultiPart
//                   onMultiPartClick={handleMultiPartSearch}
//                 />
//               </div>
//             </div>

//             {/* RIGHT - USER OPTIONS */}
//             <div className="ghx-user-options">

//               {/* MY CREDIT INFO */}
//               <div className="ghx-user-option">
//                 <i className="fas fa-wallet"></i>
//                 <div
//                   className="ghx-user-details"
//                   onClick={() => navigate("/MyAccount/CreditStatement")}
//                 >
//                   <strong>My Credit Info</strong>
//                   <small>Check Credit Balance
//                     <i className="fas fa-chevron-down"></i>
//                   </small>
//                 </div>
//               </div>

//               <div className="ghx-user-option" ref={garageRef}>
//                 <i className={vehicleIcon}></i>
//                 <div
//                   className="ghx-user-details"
//                   id="dropdownMenuButton"
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     setShowGarageDropdown(prev => !prev);
//                   }}
//                   aria-expanded={showGarageDropdown}
//                 >
//                   <strong>{vehicleLabel}</strong>
//                   <small>
//                     {vehicleSubtitle}
//                     <i className="fas fa-chevron-down"></i>
//                   </small>
//                   <MyGarage
//                     showDropdown={showGarageDropdown}
//                     setShowGarageDropdown={setShowGarageDropdown}
//                   />
//                 </div>
//               </div>

//               {/* MY ACCOUNT */}
//               <div className="ghx-user-option">
//                 <i className="far fa-user"></i>
//                 <div
//                   className="ghx-user-details"
//                   onClick={() => navigate("/MyAccount")}
//                 >
//                   <strong>My Account</strong>
//                   <small>
//                     Login / Register
//                     <i className="fas fa-chevron-down"></i>
//                   </small>
//                 </div>
//               </div>

//               {/* CART */}
//               <div
//                 className="ghx-user-option ghx-cart-option"
//                 onMouseEnter={() => setIsCartDropdownOpen(true)}
//                 onMouseLeave={() => setIsCartDropdownOpen(false)}
//                 onClick={() => navigate("/basket")}
//               >
//                 <div className="ghx-cart-icon">
//                   <i className="fas fa-shopping-cart"></i>
//                   <span>{cartItems?.length || 0}</span>
//                 </div>

//                 <div className="ghx-user-details">
//                   <strong>Cart</strong>
//                 </div>

//                 {isCartDropdownOpen && (
//                   <div
//                     className="dropdown-content"
//                     style={{
//                       position: "absolute",
//                       background: "#fff",
//                       top: "30px",
//                       border: "1px solid #ccc",
//                       zIndex: 100000000000,
//                       width: "min(400px, calc(100vw - 24px))",
//                       padding: "20px",
//                       right: dir !== "rtl" ? 0 : "auto",
//                       left: dir === "rtl" ? 0 : "auto",
//                     }}
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     {!cartItems || cartItems.length === 0 ? (
//                       <div
//                         onClick={() => navigate("/basket")}
//                         style={{ textAlign: "center" }}
//                       >
//                         <h4 style={{ color: "#666" }}>
//                           Your basket is empty
//                         </h4>
//                       </div>
//                     ) : (
//                       cartItems.map((item, index) => (
//                         <table
//                           key={item.item_id || index}
//                           style={{ width: "100%" }}
//                         >
//                           <tbody>
//                             <tr>
//                               <td
//                                 style={{ width: "70px", minWidth: "70px" }}
//                                 rowSpan={2}
//                               >
//                                 <img
//                                   src={item.item_img_url}
//                                   style={{ width: "70px", minWidth: "70px" }}
//                                   alt={item.item_title}
//                                 />
//                               </td>

//                               <td className="pl-2 pr-2" style={{ color: "#000" }}>
//                                 <b>{item.item_title}</b>
//                               </td>

//                               {item.part_available === false && (
//                                 <td>
//                                   <span
//                                     className="badge"
//                                     style={{
//                                       padding: "10px",
//                                       fontSize: "13px",
//                                       background: "#ffdddd",
//                                       color: "#d60000",
//                                       borderRadius: "8px",
//                                       fontWeight: "700",
//                                       border: "1px dashed #ffb3b3",
//                                     }}
//                                   >
//                                     Out of stock
//                                   </span>
//                                 </td>
//                               )}
//                             </tr>

//                             <tr>
//                               <td
//                                 className="pl-2 pr-2"
//                                 style={{ color: "#999", width: "200px" }}
//                               >
//                                 {t("qty")} x {item.item_qty}
//                               </td>
//                               <td>{item.display_price}</td>
//                             </tr>
//                           </tbody>
//                         </table>
//                       ))
//                     )}

//                     <hr className="mt-2" style={{ margin: "unset" }} />

//                     {cartItems?.length > 0 && (
//                       <table className="table table-totals mb-0">
//                         <tbody>
//                           <tr style={{ border: "none" }}>
//                             <td style={{ textAlign: dir === "rtl" ? "right" : "left" }}>
//                               {t("sub_total")}
//                             </td>
//                             <td
//                               className="custom-dark"
//                               style={{ textAlign: dir !== "rtl" ? "right" : "left" }}
//                             >
//                               <span>{sub_total_display}</span>
//                               <br />
//                               <small>
//                                 Offer price excl. 5.0% VAT, Free delivery
//                               </small>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>
//                     )}

//                     {cartItems?.length > 0 && (
//                       <div className="checkout-methods">
//                         <span
//                           onClick={() => navigate("/basket")}
//                           className="btn btn-block btn-dark"
//                         >
//                           {t("proceed_to_checkout")}
//                           <i className="fa fa-arrow-right" />
//                         </span>
//                         <br />
//                         <center>
//                           <span
//                             onClick={() => navigate("/basket")}
//                             className="mt-5"
//                             style={{ fontSize: "22px", color: "#003e94", cursor: "pointer" }}
//                           >
//                             {t("go_to_basket")}
//                           </span>
//                         </center>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* =========================================
//             DESKTOP BOTTOM NAVIGATION
//         ========================================= */}
//         <div className="ghx-navigation">
//           <div className="container-fluid">
//             <div className="ghx-navigation-content">
//               {filteredNavigationItems.map((item) => {
//                 const isSpecialOffer = item.label === "SPECIAL OFFERS";
//                 return (
//                   <>
//                     <div
//                       key={item.label}
//                       className={`ghx-navigation-item ${isSpecialOffer ? "ghx-special-offer-item" : ""
//                         }`}
//                       onClick={() => handleNavigation(item)}
//                       role="button"
//                       tabIndex={0}
//                       onKeyDown={(e) => {
//                         if (e.key === "Enter" || e.key === " ") {
//                           e.preventDefault();
//                           handleNavigation(item);
//                         }
//                       }}
//                     >
//                       {isSpecialOffer ? (
//                         <>
//                           <div className="ghx-special-offer-wrapper" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
//                             <div
//                               style={{
//                                 display: "flex",
//                                 flexDirection: "column",
//                                 alignItems: 'center',
//                                 marginLeft: "20px"
//                               }}>
//                               <i className={item.icon}></i>
//                               <span style={{ marginTop: "2px" }}>{item.label}</span>
//                             </div>

//                             {/* Right side: GIF */}
//                             <div className="">
//                               <img
//                                 src="/assets/images/resize/hand.gif"
//                                 alt=""
//                               />
//                             </div>
//                           </div>
//                         </>
//                       ) : (
//                         <>
//                           <i className={item.icon}></i>
//                           <span>{item.label}</span>
//                         </>
//                       )}
//                     </div>


//                   </>
//                 );
//               })}

//               {/* REDEEM POINTS */}
//               <div
//                 className="ghx-navigation-action"
//                 onClick={() => navigate("/MyAccount/RedeemPoints")}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     navigate("/MyAccount/RedeemPoints");
//                   }
//                 }}
//               >
//                 <i className="fas fa-gift"></i>
//                 <span>REDEEM POINTS</span>
//               </div>

//               {/* TRAIN YOURSELF */}
//               <div
//                 className="ghx-navigation-action ghx-training-action"
//                 onClick={() => setShowTrainingModal(true)}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     setShowTrainingModal(true);
//                   }
//                 }}
//               >
//                 <i className="fas fa-graduation-cap"></i>
//                 <span>TRAIN YOURSELF</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* =========================================
//             MOBILE SIDEBAR DRAWER
//         ========================================= */}
//         {isSidebarOpen && (
//           <div
//             className="ghx-sidebar-overlay"
//             onClick={closeSidebar}
//             role="presentation"
//           >
//             <aside
//               className="ghx-sidebar"
//               dir={dir || "ltr"}
//               onClick={(e) => e.stopPropagation()}
//               role="dialog"
//               aria-modal="true"
//               aria-label="Mobile menu"
//             >
//               {/* DRAWER HEADER */}
//               <div className="ghx-sidebar-head">
//                 <img
//                   src={logo}
//                   alt="Ghayar Logo"
//                   onClick={() => {
//                     closeSidebar();
//                     navigate("/");
//                   }}
//                 />
//                 <button
//                   type="button"
//                   className="ghx-sidebar-close"
//                   onClick={closeSidebar}
//                   aria-label="Close menu"
//                 >
//                   <i className="fas fa-times"></i>
//                 </button>
//               </div>

//               {/* DRAWER BODY */}
//               <div className="ghx-sidebar-body">
//                 {/* SEARCH, MULTIPLE PART SEARCH & MOBILE VEHICLE TOGGLE */}
//                 <div className="ghx-sidebar-search">
//                   <SearchWithMultiPart
//                     stacked
//                     onMultiPartClick={() => {
//                       closeSidebar();
//                       handleMultiPartSearch();
//                     }}
//                   />
//                   <VehicleToggle
//                     vehicleType={vehicleType}
//                     onChange={(vehicle) => {
//                       closeSidebar();
//                       handleChangeVehicle(vehicle);
//                     }}
//                   />
//                 </div>

//                 {/* MY CARS + MY ACCOUNT */}
//                 <div className="ghx-sidebar-group">
//                   <div
//                     className="ghx-sidebar-item"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       setShowCarModal(true);
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         setShowCarModal(true);
//                       }
//                     }}
//                   >
//                     <i className="fas fa-car"></i>
//                     <span className="ghx-sidebar-text">
//                       <strong>My Cars</strong>
//                       <small>Add your car</small>
//                     </span>
//                     <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
//                   </div>

//                   <div
//                     className="ghx-sidebar-item"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       navigate("/MyAccount");
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         navigate("/MyAccount");
//                       }
//                     }}
//                   >
//                     <i className="far fa-user"></i>
//                     <span className="ghx-sidebar-text">
//                       <strong>My Credit Info</strong>
//                       <small>Check Credit Balance</small>
//                     </span>
//                     <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
//                   </div>

//                   <div
//                     className="ghx-sidebar-item"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       navigate("/MyAccount");
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         navigate("/MyAccount");
//                       }
//                     }}
//                   >
//                     <i className="far fa-user"></i>
//                     <span className="ghx-sidebar-text">
//                       <strong>My Account</strong>
//                       <small>Login / Register</small>
//                     </span>
//                     <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
//                   </div>
//                 </div>

//                 {/* NAVIGATION ITEMS */}
//                 <div className="ghx-sidebar-group">
//                   {filteredNavigationItems.map((item) => {
//                     return (
//                       <div
//                         key={item.label}
//                         className="ghx-sidebar-item"
//                         role="button"
//                         tabIndex={0}
//                         onClick={() => handleSidebarNavigation(item)}
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter" || e.key === " ") {
//                             e.preventDefault();
//                             handleSidebarNavigation(item);
//                           }
//                         }}
//                       >
//                         <i className={item.icon}></i>
//                         <span className="ghx-sidebar-text">
//                           <strong>{item.label}</strong>
//                         </span>
//                         <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
//                       </div>
//                     );
//                   })}
//                 </div>

//                 {/* ACTIONS */}
//                 <div className="ghx-sidebar-group ghx-sidebar-actions">
//                   <div
//                     className="ghx-sidebar-action"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       navigate("/MyAccount/RedeemPoints");
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         navigate("/MyAccount/RedeemPoints");
//                       }
//                     }}
//                   >
//                     <i className="fas fa-gift"></i>
//                     <span>REDEEM POINTS</span>
//                   </div>

//                   <div
//                     className="ghx-sidebar-action ghx-sidebar-action-outline"
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => {
//                       closeSidebar();
//                       setShowTrainingModal(true);
//                     }}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         closeSidebar();
//                         setShowTrainingModal(true);
//                       }
//                     }}
//                   >
//                     <i className="fas fa-graduation-cap"></i>
//                     <span>TRAIN YOURSELF</span>
//                   </div>
//                 </div>
//               </div>
//             </aside>
//           </div>
//         )}

//         {/* =========================================
//             MODALS
//         ========================================= */}
//         <MyCarSelection
//           show={showCarModal}
//           onClose={() => setShowCarModal(false)}
//         />
//         <TrainingModal
//           show={showTrainingModal}
//           onClose={() => setShowTrainingModal(false)}
//         />
//       </header>
//     </>
//   );
// };

// export default Header;












import React, { useContext, useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import SearchBar from "../Components/SearchBar/SearchBar";
import Config from "../appConfig";
import "../styles/Header.css";

import { ConfigContext } from "../Context/ConfigContext";
import { CartsContext } from "../Context/CartsContext";

import MyGarage from "./MyGarage";
import MyCarSelection from "./MyCarSelection";
import TrainingModal from "./TrainingModal";
import { axiosGet } from "../Apis/axiosMethods";

/* =========================================
   MULTIPLE PART SEARCH ROUTE
   (change to your actual route)
========================================= */
const MULTI_PART_SEARCH_ROUTE = "/Spare-Parts/MultiPartSearch";

/* =========================================
   VEHICLE IMAGE BUTTONS (Car / Truck)
========================================= */
const VEHICLE_BTN_IMAGES = {
  car: {
    active: "/assets/images/buttons_car_and_truck/car button_red.png",
    inactive: "/assets/images/buttons_car_and_truck/car button_white.png",
  },
  truck: {
    active: "/assets/images/buttons_car_and_truck/truck button_red.png",
    inactive: "/assets/images/buttons_car_and_truck/truck button_white.png",
  },
};

/* =========================================
   VEHICLE TOGGLE (image based)
========================================= */
const VehicleToggle = ({ vehicleType, onChange }) => {
  const isTruck = Number(vehicleType) === 1;

  return (
    <div className="ghx-vehicle-toggle">
      <button
        type="button"
        className="ghx-vehicle-img-btn"
        style={{ animationDelay: '3s' }}
        onClick={() => onChange(0)}
        aria-label="Car"
        aria-pressed={!isTruck}
      >
        <img
          src={
            isTruck
              ? VEHICLE_BTN_IMAGES.car.inactive
              : VEHICLE_BTN_IMAGES.car.active
          }
          alt="Car"
          draggable="false"
        />
      </button>

      <button
        type="button"
        className="ghx-vehicle-img-btn"
        onClick={() => onChange(1)}
        aria-label="Truck"
        aria-pressed={isTruck}
      >
        <img
          src={
            isTruck
              ? VEHICLE_BTN_IMAGES.truck.active
              : VEHICLE_BTN_IMAGES.truck.inactive
          }
          alt="Truck"
          draggable="false"
        />
      </button>
    </div>
  );
};

/* =========================================
   SEARCH BAR + MULTIPLE PART SEARCH BUTTON
========================================= */
const SearchWithMultiPart = ({ onMultiPartClick, stacked = false }) => (
  <div
    className={`ghx-search-row ${stacked ? "ghx-search-row--stacked" : ""}`}
  >
    <div className="ghx-search-main">
      <SearchBar />
    </div>

    <button
      type="button"
      className="ghx-multipart-btn"
      onClick={onMultiPartClick}
      aria-label="Multiple Part Search"
    >
      <i className="fas fa-layer-group"></i>
      <span>Multiple Part Search</span>
    </button>
  </div>
);

const Header = ({ openDrawer, isMobile }) => {
  const dir = localStorage.getItem("dir");
  const pc_id = localStorage.getItem("pc_id");

  const navigate = useNavigate();
  const { t } = useTranslation();

  const { cartItems, sub_total_display } = useContext(CartsContext);

  const {
    fetchDepartmentCategories,
    isCartDropdownOpen,
    setIsCartDropdownOpen,
    vehicleType,
    setVehicleType,
  } = useContext(ConfigContext);

  const [marqueeRows, setMarqueeRows] = useState([]);

  const [showCarModal, setShowCarModal] = useState(false);
  const [showTrainingModal, setShowTrainingModal] = useState(false);

  const isTruck = Number(vehicleType) === 1;

  const vehicleLabel = isTruck ? "My Trucks" : "My Cars";
  const vehicleSubtitle = isTruck ? "Add your truck" : "Add your car";
  const vehicleIcon = isTruck ? "fas fa-truck" : "fas fa-car";

  /* =========================================
     MOBILE SIDEBAR STATE
  ========================================= */
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);

  const [showGarageDropdown, setShowGarageDropdown] = useState(false);
  const garageRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (garageRef.current && !garageRef.current.contains(event.target)) {
        setShowGarageDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  /* =========================================
     COUNTRY WISE LOGO
  ========================================= */
  const logo = Config.country === "uae"
    ? "/assets/images/Logo/Ghayar.png"
    : Config.country === "ksa"
      ? "/assets/images/Logo/ghayar_alemtiyaz.png"
      : "/assets/images/Logo/car7_transparent_powered_by.png";

  /* =========================================
     LOGO HEIGHT + BAR HEIGHT (per country)
  ========================================= */
  const logoHeight = Config.country === "ksa" ? 100 : 63;
  const logoBarMinHeight = logoHeight + 10;

  /* =========================================
     CHANGE VEHICLE TYPE  (UNCHANGED LOGIC)
  ========================================= */
  const handleChangeVehicle = (vehicle) => {
    const selectedVehicle = Number(vehicle) === 1 ? 1 : 0;

    setVehicleType(selectedVehicle);
    window.location.reload();
  };

  /* =========================================
     MULTIPLE PART SEARCH
  ========================================= */
  const handleMultiPartSearch = () => {
    navigate(MULTI_PART_SEARCH_ROUTE);
  };

  const navigationItems = [
    {
      icon: "fas fa-oil-can",
      label: "OIL & LUBES",
      route: "/Spare-Parts/OilsLubes",
    },
    {
      icon: "fas fa-car-battery",
      label: "BATTERIES",
      route: "/Spare-Parts/Batteries",
    },
    {
      icon: "fas fa-wind",
      label: "WIPERS",
      route: "/Spare-Parts/Wipers",
    },
    {
      icon: "fas fa-tags",
      label: "SPECIAL OFFERS",
      route: "/Spare-Parts/SpecialOffers",
    },
    {
      icon: "far fa-heart",
      label: "FAVOURITES",
      route: "/MyAccount/Favourites",
    },
    {
      icon: "far fa-clipboard",
      label: "TRACK MY ORDER",
      route: "/MyAccount/Orders",
    },
  ];

  const filteredNavigationItems = navigationItems.filter(
    (item) =>
      !(
        isTruck &&
        ["OIL & LUBES", "BATTERIES"].includes(item.label)
      )
  );

  /* =========================================
     HANDLE NAVIGATION
  ========================================= */
  const handleNavigation = (item) => {
    if (item.onClick) {
      item.onClick();
      return;
    }

    if (item.route) {
      navigate(item.route);
    }
  };

  /* Sidebar navigation = close drawer first, then navigate */
  const handleSidebarNavigation = (item) => {
    closeSidebar();
    handleNavigation(item);
  };

  /* =========================================
     FETCH CATEGORIES
  ========================================= */
  useEffect(() => {
    fetchDepartmentCategories({ pc_id, vehicleType }).catch(() => { });
  }, [pc_id, vehicleType]);

  /* =========================================
     LOCK BODY SCROLL WHILE SIDEBAR IS OPEN
  ========================================= */
  useEffect(() => {
    if (!isSidebarOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isSidebarOpen]);

  /* =========================================
     CLOSE SIDEBAR ON ESC
  ========================================= */
  useEffect(() => {
    if (!isSidebarOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeSidebar();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSidebarOpen]);

  const MarqueeData = async () => {
    try {

      const response = await axiosGet("/Dashboard/GetHeaderMarquee", { vehicleType });

      if (response?.data?.success) {
        setMarqueeRows(response?.data?.data);
      }

    } catch (error) {
      console.log("error", error)
    }
  }

  useEffect(() => {
    MarqueeData()
  }, [])

  return (
    <>
      <header
        className="container-fluid ghx-header prevent-select"
        dir={dir}
        style={{
          textAlign: dir === "rtl" ? "right" : "unset",
        }}
      >
        {/* =========================================
            MOBILE TOP BAR
        ========================================= */}
        <div className="ghx-mobile-bar">
          <button
            type="button"
            className="ghx-hamburger"
            onClick={openSidebar}
            aria-label="Open menu"
            aria-expanded={isSidebarOpen}
          >
            <i className="fas fa-bars"></i>
          </button>

          <div
            className="ghx-mobile-cart"
            onClick={() => navigate("/basket")}
            role="button"
            tabIndex={0}
            aria-label="Cart"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                navigate("/basket");
              }
            }}
          >
            <i className="fas fa-shopping-cart"></i>
            <span>{cartItems?.length || 0}</span>
          </div>
        </div>

        {/* =========================================
            MARQUEE
        ========================================= */}
        {marqueeRows?.length > 0 && (
          <div className="header-top gh-marquee-header">
            <div className="container-fluid" dir="ltr">
              <div className="header-left w-100">
                <div className="gh-marquee-wrapper">
                  <div className="gh-marquee-content">
                    {[...Array(2)].map((_, i) => (
                      <div className="gh-marquee-track" key={i}>
                        <span className="gh-marquee-title">
                          <span className="gh-marquee-star">✦</span>
                          Special Discounts on Spare Parts
                        </span>

                        {marqueeRows.map((sup, index) => {
                          const marqueeText = sup?.business_header_marquee_data || "";

                          const priceMatch = marqueeText.match(/(\d+(?:\.\d{1,2})?\s*AED)\s*$/i);
                          const brandText = priceMatch ? marqueeText.replace(priceMatch[0], "").trim() : marqueeText;

                          return (
                            <span
                              key={`${i}-${index}`}
                              className="gh-marquee-item"
                            >
                              <NavLink to={`${sup?.business_header_marquee_link || "#"}`}>
                                <span className="gh-marquee-brand">
                                  {brandText}
                                </span>

                                <span className="gh-marquee-discount">
                                  {priceMatch ? priceMatch[1] : `${sup?.business_brand_discount || 0}% OFF`}
                                </span>
                              </NavLink>
                            </span>
                          );
                        })}

                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================
            LOGO BAR
        ========================================= */}
        <div
          className="ghx-logo-bar"
          style={{ minHeight: `${logoBarMinHeight}px` }}
        >
          <img
            className="ghx-logo-centered"
            src={logo}
            style={{ height: `${logoHeight}px`, marginBottom: "-10px" }}
            onClick={() => (window.location.href = "/")}
            alt="Ghayar Logo"
          />
        </div>

        {/* =========================================
            DESKTOP SEARCH + USER OPTIONS ROW
        ========================================= */}
        <div className="ghx-top-wrapper">
          <div className="ghx-top-content">

            {/* LEFT - VEHICLE SELECTION */}
            <div className="ghx-brand">
              <VehicleToggle
                vehicleType={vehicleType}
                onChange={handleChangeVehicle}
              />
            </div>

            {/* CENTER - SEARCH BAR + MULTIPLE PART SEARCH */}
            <div className="ghx-search-section">
              <div className="ghx-search-wrapper">
                <SearchWithMultiPart
                  onMultiPartClick={handleMultiPartSearch}
                />
              </div>
            </div>

            {/* RIGHT - USER OPTIONS */}
            <div className="ghx-user-options">

              {/* MY CREDIT INFO */}
              <div className="ghx-user-option">
                <i className="fas fa-wallet"></i>
                <div
                  className="ghx-user-details"
                  onClick={() => navigate("/MyAccount/CreditStatement")}
                >
                  <strong>My Credit Info</strong>
                  <small>Check Credit Balance
                    <i className="fas fa-chevron-down"></i>
                  </small>
                </div>
              </div>

              <div className="ghx-user-option" ref={garageRef}>
                <i className={vehicleIcon}></i>
                <div
                  className="ghx-user-details"
                  id="dropdownMenuButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowGarageDropdown(prev => !prev);
                  }}
                  aria-expanded={showGarageDropdown}
                >
                  <strong>{vehicleLabel}</strong>
                  <small>
                    {vehicleSubtitle}
                    <i className="fas fa-chevron-down"></i>
                  </small>
                  <MyGarage
                    showDropdown={showGarageDropdown}
                    setShowGarageDropdown={setShowGarageDropdown}
                  />
                </div>
              </div>

              {/* MY ACCOUNT */}
              <div className="ghx-user-option">
                <i className="far fa-user"></i>
                <div
                  className="ghx-user-details"
                  onClick={() => navigate("/MyAccount")}
                >
                  <strong>My Account</strong>
                  <small>
                    Login / Register
                    <i className="fas fa-chevron-down"></i>
                  </small>
                </div>
              </div>

              {/* CART */}
              <div
                className="ghx-user-option ghx-cart-option"
                onMouseEnter={() => setIsCartDropdownOpen(true)}
                onMouseLeave={() => setIsCartDropdownOpen(false)}
                onClick={() => navigate("/basket")}
              >
                <div className="ghx-cart-icon">
                  <i className="fas fa-shopping-cart"></i>
                  <span>{cartItems?.length || 0}</span>
                </div>

                <div className="ghx-user-details">
                  <strong>Cart</strong>
                </div>

                {isCartDropdownOpen && (
                  <div
                    className="dropdown-content"
                    style={{
                      position: "absolute",
                      background: "#fff",
                      top: "30px",
                      border: "1px solid #ccc",
                      zIndex: 100000000000,
                      width: "min(400px, calc(100vw - 24px))",
                      padding: "20px",
                      right: dir !== "rtl" ? 0 : "auto",
                      left: dir === "rtl" ? 0 : "auto",
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {!cartItems || cartItems.length === 0 ? (
                      <div
                        onClick={() => navigate("/basket")}
                        style={{ textAlign: "center" }}
                      >
                        <h4 style={{ color: "#666" }}>
                          Your basket is empty
                        </h4>
                      </div>
                    ) : (
                      cartItems.map((item, index) => (
                        <table
                          key={item.item_id || index}
                          style={{ width: "100%" }}
                        >
                          <tbody>
                            <tr>
                              <td
                                style={{ width: "70px", minWidth: "70px" }}
                                rowSpan={2}
                              >
                                <img
                                  src={item.item_img_url}
                                  style={{ width: "70px", minWidth: "70px" }}
                                  alt={item.item_title}
                                />
                              </td>

                              <td className="pl-2 pr-2" style={{ color: "#000" }}>
                                <b>{item.item_title}</b>
                              </td>

                              {item.part_available === false && (
                                <td>
                                  <span
                                    className="badge"
                                    style={{
                                      padding: "10px",
                                      fontSize: "13px",
                                      background: "#ffdddd",
                                      color: "#d60000",
                                      borderRadius: "8px",
                                      fontWeight: "700",
                                      border: "1px dashed #ffb3b3",
                                    }}
                                  >
                                    Out of stock
                                  </span>
                                </td>
                              )}
                            </tr>

                            <tr>
                              <td
                                className="pl-2 pr-2"
                                style={{ color: "#999", width: "200px" }}
                              >
                                {t("qty")} x {item.item_qty}
                              </td>
                              <td>{item.display_price}</td>
                            </tr>
                          </tbody>
                        </table>
                      ))
                    )}

                    <hr className="mt-2" style={{ margin: "unset" }} />

                    {cartItems?.length > 0 && (
                      <table className="table table-totals mb-0">
                        <tbody>
                          <tr style={{ border: "none" }}>
                            <td style={{ textAlign: dir === "rtl" ? "right" : "left" }}>
                              {t("sub_total")}
                            </td>
                            <td
                              className="custom-dark"
                              style={{ textAlign: dir !== "rtl" ? "right" : "left" }}
                            >
                              <span>{sub_total_display}</span>
                              <br />
                              <small>
                                Offer price excl. 5.0% VAT, Free delivery
                              </small>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    )}

                    {cartItems?.length > 0 && (
                      <div className="checkout-methods">
                        <span
                          onClick={() => navigate("/basket")}
                          className="btn btn-block btn-dark"
                        >
                          {t("proceed_to_checkout")}
                          <i className="fa fa-arrow-right" />
                        </span>
                        <br />
                        <center>
                          <span
                            onClick={() => navigate("/basket")}
                            className="mt-5"
                            style={{ fontSize: "22px", color: "#003e94", cursor: "pointer" }}
                          >
                            {t("go_to_basket")}
                          </span>
                        </center>
                      </div>
                    )}
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

        {/* =========================================
            DESKTOP BOTTOM NAVIGATION
        ========================================= */}
        <div className="ghx-navigation">
          <div className="container-fluid">
            <div className="ghx-navigation-content">
              {filteredNavigationItems.map((item) => {
                const isSpecialOffer = item.label === "SPECIAL OFFERS";
                return (
                  <React.Fragment key={item.label}>
                    <div
                      className={`ghx-navigation-item ${isSpecialOffer ? "ghx-special-offer-item" : ""
                        }`}
                      onClick={() => handleNavigation(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleNavigation(item);
                        }
                      }}
                    >
                      {isSpecialOffer ? (
                        <>
                          <div className="ghx-special-offer-wrapper" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: 'center',
                                marginLeft: "20px"
                              }}>
                              <i className={item.icon}></i>
                              <span style={{ marginTop: "2px" }}>{item.label}</span>
                            </div>

                            {/* Right side: GIF */}
                            <div className="">
                              <img
                                src="/assets/images/resize/hand.gif"
                                alt=""
                              />
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <i className={item.icon}></i>
                          <span>{item.label}</span>
                        </>
                      )}
                    </div>
                  </React.Fragment>
                );
              })}

              {/* REDEEM POINTS */}
              <div
                className="ghx-navigation-action"
                onClick={() => navigate("/MyAccount/RedeemPoints")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate("/MyAccount/RedeemPoints");
                  }
                }}
              >
                <i className="fas fa-gift"></i>
                <span>REDEEM POINTS</span>
              </div>

              {/* TRAIN YOURSELF */}
              <div
                className="ghx-navigation-action ghx-training-action"
                onClick={() => setShowTrainingModal(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setShowTrainingModal(true);
                  }
                }}
              >
                <i className="fas fa-graduation-cap"></i>
                <span>TRAIN YOURSELF</span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            MOBILE SIDEBAR DRAWER
        ========================================= */}
        {isSidebarOpen && (
          <div
            className="ghx-sidebar-overlay"
            onClick={closeSidebar}
            role="presentation"
          >
            <aside
              className="ghx-sidebar"
              dir={dir || "ltr"}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
            >
              {/* DRAWER HEADER */}
              <div className="ghx-sidebar-head">
                <img
                  src={logo}
                  alt="Ghayar Logo"
                  onClick={() => {
                    closeSidebar();
                    navigate("/");
                  }}
                />
                <button
                  type="button"
                  className="ghx-sidebar-close"
                  onClick={closeSidebar}
                  aria-label="Close menu"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>

              {/* DRAWER BODY */}
              <div className="ghx-sidebar-body">
                {/* SEARCH, MULTIPLE PART SEARCH & MOBILE VEHICLE TOGGLE */}
                <div className="ghx-sidebar-search">
                  <SearchWithMultiPart
                    stacked
                    onMultiPartClick={() => {
                      closeSidebar();
                      handleMultiPartSearch();
                    }}
                  />
                  <VehicleToggle
                    vehicleType={vehicleType}
                    onChange={(vehicle) => {
                      closeSidebar();
                      handleChangeVehicle(vehicle);
                    }}
                  />
                </div>

                {/* MY CARS + MY ACCOUNT */}
                <div className="ghx-sidebar-group">
                  <div
                    className="ghx-sidebar-item"
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      closeSidebar();
                      setShowCarModal(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        closeSidebar();
                        setShowCarModal(true);
                      }
                    }}
                  >
                    <i className="fas fa-car"></i>
                    <span className="ghx-sidebar-text">
                      <strong>My Cars</strong>
                      <small>Add your car</small>
                    </span>
                    <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
                  </div>

                  <div
                    className="ghx-sidebar-item"
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      closeSidebar();
                      navigate("/MyAccount");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        closeSidebar();
                        navigate("/MyAccount");
                      }
                    }}
                  >
                    <i className="far fa-user"></i>
                    <span className="ghx-sidebar-text">
                      <strong>My Credit Info</strong>
                      <small>Check Credit Balance</small>
                    </span>
                    <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
                  </div>

                  <div
                    className="ghx-sidebar-item"
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      closeSidebar();
                      navigate("/MyAccount");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        closeSidebar();
                        navigate("/MyAccount");
                      }
                    }}
                  >
                    <i className="far fa-user"></i>
                    <span className="ghx-sidebar-text">
                      <strong>My Account</strong>
                      <small>Login / Register</small>
                    </span>
                    <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
                  </div>
                </div>

                {/* NAVIGATION ITEMS */}
                <div className="ghx-sidebar-group">
                  {filteredNavigationItems.map((item) => {
                    return (
                      <div
                        key={item.label}
                        className="ghx-sidebar-item"
                        role="button"
                        tabIndex={0}
                        onClick={() => handleSidebarNavigation(item)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleSidebarNavigation(item);
                          }
                        }}
                      >
                        <i className={item.icon}></i>
                        <span className="ghx-sidebar-text">
                          <strong>{item.label}</strong>
                        </span>
                        <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
                      </div>
                    );
                  })}
                </div>

                {/* ACTIONS */}
                <div className="ghx-sidebar-group ghx-sidebar-actions">
                  <div
                    className="ghx-sidebar-action"
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      closeSidebar();
                      navigate("/MyAccount/RedeemPoints");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        closeSidebar();
                        navigate("/MyAccount/RedeemPoints");
                      }
                    }}
                  >
                    <i className="fas fa-gift"></i>
                    <span>REDEEM POINTS</span>
                  </div>

                  <div
                    className="ghx-sidebar-action ghx-sidebar-action-outline"
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      closeSidebar();
                      setShowTrainingModal(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        closeSidebar();
                        setShowTrainingModal(true);
                      }
                    }}
                  >
                    <i className="fas fa-graduation-cap"></i>
                    <span>TRAIN YOURSELF</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* =========================================
            MODALS
        ========================================= */}
        <MyCarSelection
          show={showCarModal}
          onClose={() => setShowCarModal(false)}
        />
        <TrainingModal
          show={showTrainingModal}
          onClose={() => setShowTrainingModal(false)}
        />
      </header>
    </>
  );
};

export default Header;