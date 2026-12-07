
// import { useContext, useEffect, useState } from "react";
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
//     marqueeRows,
//   } = useContext(ConfigContext);

//   const [showDiscountComponents, setShowDiscountComponents] = useState(false);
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

//   /* =========================================
//      COUNTRY WISE LOGO
//   ========================================= */
//   const logo =
//     Config.country === "uae"
//       ? "/assets/images/Logo/Ghayar.png"
//       : Config.country === "ksa" ? "/assets/images/Logo/ghayar_alemtiyaz.png" : "/assets/images/Logo/car7_transparent_powered_by.png";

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
//      LOAD DISCOUNT COMPONENTS DURING IDLE TIME
//   ========================================= */
//   useEffect(() => {
//     const loadDiscountComponents = () => {
//       setShowDiscountComponents(true);
//     };

//     if ("requestIdleCallback" in window) {
//       const idleId = window.requestIdleCallback(loadDiscountComponents, {
//         timeout: 1000,
//       });

//       return () => window.cancelIdleCallback(idleId);
//     }

//     const timeoutId = setTimeout(loadDiscountComponents, 100);

//     return () => clearTimeout(timeoutId);
//   }, []);

//   /* =========================================
//      FETCH CATEGORIES
//   ========================================= */
//   useEffect(() => {
//     fetchDepartmentCategories({ pc_id, vehicleType }).catch(() => {});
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

//   const hasDiscount = marqueeRows?.some(
//     (sup) => sup?.sup_brand && Number(sup?.business_brand_discount || 0) > 0
//   );

//   return (
//     <>
//       {/* DISCOUNT COMPONENTS */}
//       {/* {showDiscountComponents && (
//         <>
//           <DiscountBanner />
//         </>
//       )} */}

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

//           <img
//             className="ghx-mobile-logo"
//             src={logo}
//             alt="Ghayar Logo"
//             onClick={() => navigate("/")}
//           />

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

//         {marqueeRows?.length > 0 && hasDiscount && (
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
//                           if (
//                             !sup?.sup_brand ||
//                             Number(sup.business_brand_discount) <= 0
//                           )
//                             return null;

//                           return (
//                             <span
//                               key={`${i}-${index}`}
//                               className="gh-marquee-item"
//                             >
//                               <NavLink
//                                 to={`/Spare-Parts/PartsByBrand/${sup.sup_id}-${sup.sup_brand}`}
//                               >
//                                 <span className="gh-marquee-brand">
//                                   {sup.sup_brand}
//                                 </span>

//                                 <span className="gh-marquee-discount">
//                                   {sup.business_brand_discount}% OFF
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


       
//           <div className="container-fluid">

//             <div className="header-left col-sm-3 w-auto pl-0 pd-1"></div>
//             {/* End .header-left */}

//             <div className="header-right w-lg-max">
//               <div
//                 style={{
//                   direction: dir,
//                   width: '530px',
//                   cursor: "pointer"
//                 }}
//                 className="header-icon header-search header-search-inline header-search-category mt-0">
//                 <img
//                   src={logo}
//                   style={{
//                     height: Config.country === "ksa" ? '100px' : "63px",
//                     margin: 'auto'
//                   }}
//                   onClick={() =>
//                     window.location.href = "/"
//                   }
//                   alt="Ghayar Logo"
//                 />

//               </div>
//               {/* End .header-search */}

//               <div className="pl-3 pr-3 pt-1 pb-1"
//                 style={{ display: "flex", alignItems: "center", right: '15px', position: 'absolute' }}>
//               </div>


//             </div>
//           </div>


//         <div className="ghx-top-wrapper">
//           <div className="container-fluid">
//             <div className="ghx-top-content">
//               {/* LOGO */}
//                 <div className="header-middle" style={{ borderTop: "0px", paddingBottom: '12px', width: '250px', marginRight: '15px' }}>
//               {/* <div className="ghx-brand"> */}

//                 <VehicleToggle
//                   vehicleType={vehicleType}
//                   onChange={handleChangeVehicle}
//                 />

//               </div>
//               <div className="container">
//                   <SearchBar />
//               </div>

//               {/* MY CARS */}
//               <div className="ghx-user-option">
//                 <i className={vehicleIcon}></i>

//                 <div
//                   className="ghx-user-details"
//                   id="dropdownMenuButton"
//                   data-toggle="dropdown"
//                   aria-expanded="false"
//                 >
//                   <strong>{vehicleLabel}</strong>

//                   <small>
//                     {vehicleSubtitle}
//                     <i className="fas fa-chevron-down"></i>
//                   </small>

//                   <MyGarage />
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
//                       top: "50px",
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
//                                 style={{
//                                   width: "70px",
//                                   minWidth: "70px",
//                                 }}
//                                 rowSpan={2}
//                               >
//                                 <img
//                                   src={item.item_img_url}
//                                   style={{
//                                     width: "70px",
//                                     minWidth: "70px",
//                                   }}
//                                   alt={item.item_title}
//                                 />
//                               </td>

//                               <td
//                                 className="pl-2 pr-2"
//                                 style={{ color: "#000" }}
//                               >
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
//                                 style={{
//                                   color: "#999",
//                                   width: "200px",
//                                 }}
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
//                             <td
//                               style={{
//                                 textAlign: dir === "rtl" ? "right" : "left",
//                               }}
//                             >
//                               {t("sub_total")}
//                             </td>

//                             <td
//                               className="custom-dark"
//                               style={{
//                                 textAlign: dir !== "rtl" ? "right" : "left",
//                               }}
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
//                             style={{
//                               fontSize: "22px",
//                               color: "#003e94",
//                               cursor: "pointer",
//                             }}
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
//               {navigationItems.map((item) => {
//                 const isSpecialOffer = item.label === "SPECIAL OFFERS";
//                 return (
//                   <div
//                     key={item.label}
//                     className={`ghx-navigation-item ${
//                       isSpecialOffer ? "ghx-special-offer-item" : ""
//                     }`}
//                     onClick={() => handleNavigation(item)}
//                     role="button"
//                     tabIndex={0}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         handleNavigation(item);
//                       }
//                     }}
//                   >
//                     <i className={item.icon}></i>
//                     <span>{item.label}</span>
//                   </div>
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
//                       <strong>My Account</strong>
//                       <small>Login / Register</small>
//                     </span>

//                     <i className="fas fa-chevron-right ghx-sidebar-arrow"></i>
//                   </div>
//                 </div>

//                 {/* NAVIGATION ITEMS */}
//                 <div className="ghx-sidebar-group">
//                   {navigationItems.map((item) => {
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








import { useContext, useEffect, useState } from "react";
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

/* =========================================
   VEHICLE BUTTON IMAGES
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
   VEHICLE TOGGLE
========================================= */

const VehicleToggle = ({ vehicleType, onChange }) => {
  const isTruck = Number(vehicleType) === 1;

  return (
    <div className="ghx-vehicle-toggle">
      <button
        type="button"
        className="ghx-vehicle-img-btn"
        onClick={() => onChange(0)}
        aria-label="Select car"
        aria-pressed={!isTruck}
      >
        <img
          src={
            isTruck
              ? VEHICLE_BTN_IMAGES.car.inactive
              : VEHICLE_BTN_IMAGES.car.active
          }
          alt="Car"
        />
      </button>

      <button
        type="button"
        className="ghx-vehicle-img-btn"
        onClick={() => onChange(1)}
        aria-label="Select truck"
        aria-pressed={isTruck}
      >
        <img
          src={
            isTruck
              ? VEHICLE_BTN_IMAGES.truck.active
              : VEHICLE_BTN_IMAGES.truck.inactive
          }
          alt="Truck"
        />
      </button>
    </div>
  );
};

/* =========================================
   HEADER
========================================= */

const Header = ({ openDrawer, isMobile }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const dir = localStorage.getItem("dir");
  const pc_id = localStorage.getItem("pc_id");

  const { cartItems, sub_total_display } = useContext(CartsContext);

  const {
    fetchDepartmentCategories,
    isCartDropdownOpen,
    setIsCartDropdownOpen,
    vehicleType,
    setVehicleType,
    marqueeRows,
  } = useContext(ConfigContext);

  const [showCarModal, setShowCarModal] = useState(false);
  const [showTrainingModal, setShowTrainingModal] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isTruck = Number(vehicleType) === 1;

  /* =========================================
     LOGO
  ========================================= */

  const logo =
    Config.country === "uae"
      ? "/assets/images/Logo/Ghayar.png"
      : Config.country === "ksa"
      ? "/assets/images/Logo/ghayar_alemtiyaz.png"
      : "/assets/images/Logo/car7_transparent_powered_by.png";

  /* =========================================
     VEHICLE CHANGE
  ========================================= */

  const handleChangeVehicle = (vehicle) => {
    const selectedVehicle = Number(vehicle) === 1 ? 1 : 0;

    if (selectedVehicle === Number(vehicleType)) return;

    setVehicleType(selectedVehicle);
    window.location.reload();
  };

  /* =========================================
     FETCH DEPARTMENT CATEGORIES
  ========================================= */

  useEffect(() => {
    fetchDepartmentCategories({ pc_id, vehicleType }).catch(() => {});
  }, [pc_id, vehicleType]);

  /* =========================================
     SIDEBAR BODY SCROLL
  ========================================= */

  useEffect(() => {
    if (!isSidebarOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isSidebarOpen]);

  /* =========================================
     DISCOUNT MARQUEE
  ========================================= */

  const hasDiscount = marqueeRows?.some(
    (item) =>
      item?.sup_brand &&
      Number(item?.business_brand_discount || 0) > 0
  );

  /* =========================================
     NAVIGATION ITEMS
  ========================================= */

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

  const handleNavigation = (item) => {
    navigate(item.route);
  };

  const handleSidebarNavigation = (item) => {
    setIsSidebarOpen(false);
    handleNavigation(item);
  };

  /* =========================================
     SIDEBAR
  ========================================= */

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <header
      className="container-fluid ghx-header prevent-select"
      dir={dir}
    >
      {/* =====================================
          MOBILE HEADER
      ===================================== */}

      <div className="ghx-mobile-bar">
        <button
          type="button"
          className="ghx-hamburger"
          onClick={() => setIsSidebarOpen(true)}
          aria-label="Open menu"
        >
          <i className="fas fa-bars"></i>
        </button>

        <img
          className="ghx-mobile-logo"
          src={logo}
          alt="Ghayar"
          onClick={() => navigate("/")}
        />

        <div
          className="ghx-mobile-cart"
          onClick={() => navigate("/basket")}
          role="button"
          tabIndex={0}
          aria-label="Open cart"
          onKeyDown={(e) => {
            if (e.key === "Enter") navigate("/basket");
          }}
        >
          <i className="fas fa-shopping-cart"></i>
          <span>{cartItems?.length || 0}</span>
        </div>
      </div>

      {/* =====================================
          DISCOUNT MARQUEE
      ===================================== */}

      {marqueeRows?.length > 0 && hasDiscount && (
        <div className="gh-marquee-header">
          <div className="gh-marquee-wrapper">
            <div className="gh-marquee-content">
              {[0, 1].map((loop) => (
                <div className="gh-marquee-track" key={loop}>
                  <span className="gh-marquee-title">
                    <span className="gh-marquee-star">✦</span>
                    Special Discounts on Spare Parts
                  </span>

                  {marqueeRows.map((sup, index) => {
                    if (
                      !sup?.sup_brand ||
                      Number(sup.business_brand_discount || 0) <= 0
                    ) {
                      return null;
                    }

                    return (
                      <span
                        className="gh-marquee-item"
                        key={`${loop}-${index}`}
                      >
                        <NavLink
                          to={`/Spare-Parts/PartsByBrand/${sup.sup_id}-${sup.sup_brand}`}
                        >
                          <span className="gh-marquee-brand">
                            {sup.sup_brand}
                          </span>

                          <span className="gh-marquee-discount">
                            {sup.business_brand_discount}% OFF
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
      )}

      {/* =====================================
          DESKTOP HEADER
      ===================================== */}

      <div className="ghx-top-wrapper">

        {/* LOGO FIRST ROW */}

        <div className="ghx-logo-row">
          <img
            className="ghx-center-logo"
            src={logo}
            alt="Ghayar Logo"
            onClick={() => navigate("/")}
          />
        </div>

        {/* SECOND ROW */}

        <div className="ghx-top-content">

          {/* VEHICLE SELECTION */}

          <div className="ghx-top-left">
            <VehicleToggle
              vehicleType={vehicleType}
              onChange={handleChangeVehicle}
            />
          </div>

          {/* SEARCH BAR */}

          <div className="ghx-center-search">
            <SearchBar />
          </div>

          {/* USER OPTIONS */}

          <div className="ghx-top-right">

            {/* MY CARS / MY TRUCKS */}

            <div className="ghx-user-option">
              <i className={isTruck ? "fas fa-truck" : "fas fa-car"}></i>

              <div
                className="ghx-user-details"
                id="dropdownMenuButton"
                data-toggle="dropdown"
                aria-expanded="false"
              >
                <strong>{isTruck ? "My Trucks" : "My Cars"}</strong>

                <small>
                  {isTruck ? "Add your truck" : "Add your car"}
                  <i className="fas fa-chevron-down"></i>
                </small>

                <MyGarage />
              </div>
            </div>

            {/* MY ACCOUNT */}

            <div
              className="ghx-user-option"
              onClick={() => navigate("/MyAccount")}
            >
              <i className="far fa-user"></i>

              <div className="ghx-user-details">
                <strong>My Account</strong>
                <small>Login / Register</small>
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
                  onClick={(e) => e.stopPropagation()}
                >
                  {!cartItems?.length ? (
                    <div className="ghx-empty-cart">
                      Your basket is empty
                    </div>
                  ) : (
                    <>
                      {cartItems.map((item, index) => (
                        <div
                          className="ghx-cart-product"
                          key={item.item_id || index}
                        >
                          <img
                            src={item.item_img_url}
                            alt={item.item_title}
                          />

                          <div className="ghx-cart-product-details">
                            <strong>{item.item_title}</strong>
                            <small>
                              {t("qty")} x {item.item_qty}
                            </small>
                            <span>{item.display_price}</span>
                          </div>

                          {item.part_available === false && (
                            <span className="ghx-out-of-stock">
                              Out of stock
                            </span>
                          )}
                        </div>
                      ))}

                      <div className="ghx-cart-subtotal">
                        <strong>{t("sub_total")}</strong>
                        <strong>{sub_total_display}</strong>
                      </div>

                      <button
                        type="button"
                        className="ghx-checkout-btn"
                        onClick={() => navigate("/basket")}
                      >
                        {t("proceed_to_checkout")}
                      </button>

                      <button
                        type="button"
                        className="ghx-basket-btn"
                        onClick={() => navigate("/basket")}
                      >
                        {t("go_to_basket")}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================
          BOTTOM NAVIGATION
      ===================================== */}

      <div className="ghx-navigation">
        <div className="ghx-navigation-content">
          {navigationItems.map((item) => (
            <div
              key={item.label}
              className={`ghx-navigation-item ${
                item.label === "SPECIAL OFFERS"
                  ? "ghx-special-offer-item"
                  : ""
              }`}
              onClick={() => handleNavigation(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleNavigation(item);
              }}
            >
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </div>
          ))}

          <div
            className="ghx-navigation-action"
            onClick={() => navigate("/MyAccount/RedeemPoints")}
            role="button"
            tabIndex={0}
          >
            <i className="fas fa-gift"></i>
            <span>REDEEM POINTS</span>
          </div>

          <div
            className="ghx-navigation-action ghx-training-action"
            onClick={() => setShowTrainingModal(true)}
            role="button"
            tabIndex={0}
          >
            <i className="fas fa-graduation-cap"></i>
            <span>TRAIN YOURSELF</span>
          </div>
        </div>
      </div>

      {/* =====================================
          MOBILE SIDEBAR
      ===================================== */}

      {isSidebarOpen && (
        <div
          className="ghx-sidebar-overlay"
          onClick={closeSidebar}
        >
          <aside
            className="ghx-sidebar"
            onClick={(e) => e.stopPropagation()}
            dir={dir || "ltr"}
          >
            <div className="ghx-sidebar-head">
              <img
                src={logo}
                alt="Ghayar"
                onClick={() => {
                  closeSidebar();
                  navigate("/");
                }}
              />

              <button
                type="button"
                className="ghx-sidebar-close"
                onClick={closeSidebar}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="ghx-sidebar-body">

              <div className="ghx-sidebar-search">
                <SearchBar />

                <VehicleToggle
                  vehicleType={vehicleType}
                  onChange={(vehicle) => {
                    closeSidebar();
                    handleChangeVehicle(vehicle);
                  }}
                />
              </div>

              <div className="ghx-sidebar-group">
                <div
                  className="ghx-sidebar-item"
                  onClick={() => {
                    closeSidebar();
                    setShowCarModal(true);
                  }}
                >
                  <i className="fas fa-car"></i>
                  <span>My Cars / My Trucks</span>
                </div>

                <div
                  className="ghx-sidebar-item"
                  onClick={() => {
                    closeSidebar();
                    navigate("/MyAccount");
                  }}
                >
                  <i className="far fa-user"></i>
                  <span>My Account</span>
                </div>
              </div>

              <div className="ghx-sidebar-group">
                {navigationItems.map((item) => (
                  <div
                    key={item.label}
                    className="ghx-sidebar-item"
                    onClick={() => handleSidebarNavigation(item)}
                  >
                    <i className={item.icon}></i>
                    <span>{item.label}</span>
                    <i className="fas fa-chevron-right"></i>
                  </div>
                ))}
              </div>

              <div className="ghx-sidebar-group ghx-sidebar-actions">
                <button
                  type="button"
                  className="ghx-sidebar-action"
                  onClick={() => {
                    closeSidebar();
                    navigate("/MyAccount/RedeemPoints");
                  }}
                >
                  <i className="fas fa-gift"></i>
                  REDEEM POINTS
                </button>

                <button
                  type="button"
                  className="ghx-sidebar-action ghx-sidebar-action-outline"
                  onClick={() => {
                    closeSidebar();
                    setShowTrainingModal(true);
                  }}
                >
                  <i className="fas fa-graduation-cap"></i>
                  TRAIN YOURSELF
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* =====================================
          MODALS
      ===================================== */}

      <MyCarSelection
        show={showCarModal}
        onClose={() => setShowCarModal(false)}
      />

      <TrainingModal
        show={showTrainingModal}
        onClose={() => setShowTrainingModal(false)}
      />
    </header>
  );
};

export default Header;
