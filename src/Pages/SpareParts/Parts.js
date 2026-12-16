// import React, { useContext, useEffect, useRef, useState } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { ConfigContext } from "../../Context/ConfigContext";
// import { OverlayLoader, Spinner } from "../../Components/Shimmers";
// import slugify from "slugify";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import { Helmet } from "react-helmet";
// import UniCarSearch from "../Cars/UniCarSearch";
// import PartsHorizontalCard from "../../Components/Cards/PartsHorizontalCard";
// import OEBrandsCarousel from "./PartsComponent/OEBrandsCarousol";
// import { axiosGet } from "../../Apis/axiosMethods";
// import { default_image } from "../../Images";

// const Parts = () => {
//   const { currency, business_type, vehicleType } = useContext(ConfigContext);
//   const location = useLocation();
//   const navigate = useNavigate();                 // 🔹 new
//   const { t } = useTranslation();
//   const locale = localStorage.getItem("lang") ?? "en";
//   const { gdcURL } = useContext(ConfigContext);
//   const dir = localStorage.getItem("dir");

//   const { slug } = useParams();
//   const parts_slug = slug.split("-");
//   const STR_ID = parts_slug.pop();
//   const nameSlug = parts_slug.join("-").replace(/\s+/g, "-");

//   const [loading, setLoading] = useState(false);
//   const [parts, setParts] = useState([]);

//   const [brands, setBrands] = useState([]);
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [selectedBrandTags, setSelectedBrandTags] = useState([]);

//   const [next, setNext] = useState(false);
//   const [prev, setPrev] = useState(false);
//   const [TotalParts, setTotalParts] = useState(0);

//   const [limit] = useState(50);
//   const [TotalPages, setTotalPages] = useState(0);

//   // 🔹 read the URL page up-front
//   const queryParams = new URLSearchParams(location.search);
//   const selectedPTID = queryParams.get("group");
//   const pageFromUrl = Number(queryParams.get("page")) || 1;

//   const [page, setPage] = useState(pageFromUrl);  // 🔹 was useState(1)

//   const [isSticky, setSticky] = useState(false);
//   const [selectedBrandsArray, setSelectedBrandsArray] = useState([]);
//   const [positions, setPositions] = useState([]);
//   const [selectedPositions, setSelectedPositions] = useState([]);
//   const [selectedOEBrandsArray, setSelectedOEBrandsArray] = useState([]);

//   const [oeBrands, setOEBrands] = useState([]);

//   const [responsive] = useState({
//     ultrawide: { breakpoint: { max: 10000, min: 1600 }, items: 12, slidesToSlide: 3 },
//     desktop: { breakpoint: { max: 1599, min: 1024 }, items: 10, slidesToSlide: 3 },
//     tablet: { breakpoint: { max: 1024, min: 464 }, items: 4, slidesToSlide: 2 },
//     mobile: { breakpoint: { max: 464, min: 0 }, items: 3, slidesToSlide: 1 },
//   });

//   /* ---------------------------------------------------------------- */
//   /* 🔹 URL ↔ page sync (page → ?page=)                               */
//   /* ---------------------------------------------------------------- */
//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const currentUrlPage = Number(params.get("page")) || 1;
//     if (currentUrlPage === page) return;

//     if (page === 1) params.delete("page");
//     else params.set("page", page);

//     navigate({ search: params.toString() }, { replace: true });
//   }, [page, navigate, location.search]);

//   /* ---------------------------------------------------------------- */
//   /* OE brands                                                         */
//   /* ---------------------------------------------------------------- */
//   useEffect(() => {
//     const fetchOEBrands = async () => {
//       try {
//         if (!STR_ID) return;
//         const pcId = localStorage.getItem("pc_id");

//         const url = pcId ? `/Parts/GetOEBrandsWithCar` : `/Dashboard/GetOEBrandsByNoCar`;

//         const strIdValue = Array.isArray(STR_ID) ? STR_ID[0] : STR_ID;
//         const params = {
//           str_id: strIdValue,
//           vehicleType: Number(vehicleType)
//         };
//         if (pcId) params.pc_id = pcId;

//         const response = await axiosGet(url, params);
//         if (response?.data?.success) {
//           setOEBrands(response.data.data || []);
//         } else {
//           setOEBrands([]);
//         }
//       } catch (error) {
//         console.error("Error fetching OE Brands:", error);
//         setOEBrands([]);
//       }
//     };

//     fetchOEBrands();
//   }, [STR_ID]);

//   /* ---------------------------------------------------------------- */
//   /* Redirect if no car selected                                       */
//   /* ---------------------------------------------------------------- */
//   useEffect(() => {
//     window.scrollTo(0, 0);
//     const pc_id = localStorage.getItem("pc_id");
//     if (!pc_id) {
//       window.location.href = `/Spare-Parts/Spare-Parts-nocar/${STR_ID}/${nameSlug}`;
//     }
//   }, [location.pathname]);                          // 🔹 was [location]

//   const [car_info] = useState(
//     localStorage.getItem("car_info")
//       ? JSON.parse(localStorage.getItem("car_info"))
//       : []
//   );
//   const [loadMore, setLoadMore] = useState(false);

//   /* ---------------------------------------------------------------- */
//   /* Reset filters when the route changes                              */
//   /* ---------------------------------------------------------------- */
//   useEffect(() => {
//     setSelectedBrands([]);
//     setSelectedBrandsArray([]);
//     setSelectedBrandTags([]);
//     setSelectedPositions([]);
//     setSelectedOEBrandsArray([]);
//   }, [location.pathname]);

//   /* ---------------------------------------------------------------- */
//   /* Brands                                                            */
//   /* ---------------------------------------------------------------- */
//   useEffect(() => {
//     const fetchBrands = async () => {
//       try {
//         const response = await axiosGet(`/Parts/GetBrandsWithCar`, {
//           pc_id: localStorage.getItem("pc_id"),
//           str_id: STR_ID,
//           lang: locale,
//           currency: currency,
//           limit: limit,
//           page: page,
//           pt_id: selectedPTID,
//           brands: selectedBrands,
//           vehicleType: Number(vehicleType) || 0
//         });
//         if (response?.data?.success) {
//           setBrands(response.data.data || []);
//         }
//       } catch (error) {
//         console.error("Error fetching brands:", error);
//         setBrands([]);
//       }
//     };

//     fetchBrands();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [location.pathname, selectedPTID]);            // 🔹 was [location]

//   /* ---------------------------------------------------------------- */
//   /* Positions                                                         */
//   /* ---------------------------------------------------------------- */
//   useEffect(() => {
//     fetch(`${gdcURL}/Parts/GetPositions?pc_id=${localStorage.getItem("pc_id")}&str_id=${STR_ID}&lang=${locale}&currency=${currency}&limit=${limit}&page=${page}&pt_id=${selectedPTID}&brands=${selectedBrands}`
//     )
//       .then((res) => res.json())
//       .then((data) => {
//         setPositions(data.data);
//       });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   /* ---------------------------------------------------------------- */
//   /* Loaders                                                           */
//   /* ---------------------------------------------------------------- */
//   const LoadParts = async (pageNumber = page) => {
//     if (!localStorage.getItem("pc_id")) return;

//     try {
//       setLoading(true);

//       const response = await axiosGet(`/Parts/GetDepartmentPartsByWithCars`, {
//         pc_id: localStorage.getItem("pc_id") ?? null,
//         str_id: Array.isArray(STR_ID) ? STR_ID[0] : STR_ID,
//         lang: locale ?? "en",
//         currency: currency ?? "aed",
//         limit,
//         page: pageNumber,
//         pt_id: selectedPTID,
//         brands: selectedBrands,
//         selectedBrands: selectedBrandsArray
//           ? JSON.stringify(selectedBrandsArray)
//           : "",
//         selectedPositions: selectedPositions
//           ? JSON.stringify(selectedPositions)
//           : "",
//         type: business_type,
//         selectedOEBrands: selectedOEBrandsArray
//           ? JSON.stringify(selectedOEBrandsArray)
//           : "",
//         vehicleType: Number(vehicleType) || 0
//       });

//       setParts(response?.data.data);
//       setTotalPages(response?.data.total_pages);
//       setTotalParts(response?.data.total_records);
//       setPage(response?.data.page);
//       setPrev(response?.data.prev);
//       setNext(response?.data.next);
//     } catch (error) {
//       console.error("Fetch error:", error);
//     } finally {
//       setLoading(false);
//       setLoadMore(false);
//     }
//   };

//   const isLoadMoreRef = useRef(false);
//   const hasMounted = useRef(false);

//   const LoadMoreParts = async () => {
//     if (!localStorage.getItem("pc_id") || page >= TotalPages) return;
//     const nextPage = page + 1;

//     try {
//       setLoadMore(true);
//       isLoadMoreRef.current = true;

//       const response = await axiosGet(`/Parts/GetDepartmentPartsByWithCars`, {
//         pc_id: localStorage.getItem("pc_id"),
//         str_id: Array.isArray(STR_ID) ? STR_ID[0] : STR_ID,
//         lang: locale ?? "en",
//         currency: currency ?? "aed",
//         limit,
//         page: nextPage,
//         pt_id: selectedPTID,
//         brands: selectedBrands,
//         selectedBrands: selectedBrandsArray
//           ? JSON.stringify(selectedBrandsArray)
//           : "",
//         selectedPositions: selectedPositions
//           ? JSON.stringify(selectedPositions)
//           : "",
//         selectedOEBrands: selectedOEBrandsArray
//           ? JSON.stringify(selectedOEBrandsArray)
//           : "",
//         type: business_type,
//       });

//       setParts((prevParts) => {
//         const existing = new Set(prevParts.map((item) => item.stock_number));
//         const newData = response?.data.data.filter(
//           (item) => !existing.has(item.stock_number)
//         );
//         return [...prevParts, ...newData];
//       });

//       setPage(nextPage);
//     } catch (error) {
//       console.error("Load more error:", error);
//     } finally {
//       setLoadMore(false);
//     }
//   };

//   /* ---------------------------------------------------------------- */
//   /* Handlers                                                          */
//   /* ---------------------------------------------------------------- */
//   const toggleBrand = (SUP_ID, SUP_BRAND, ART_TYPE) => {
//     setSelectedBrands((prevSelectedBrands) => {
//       if (prevSelectedBrands.includes(SUP_ID)) {
//         return prevSelectedBrands.filter((id) => id !== SUP_ID);
//       }
//       return [...prevSelectedBrands, SUP_ID];
//     });

//     setSelectedOEBrandsArray([]);

//     setSelectedBrandsArray((prevArray) => {
//       const index = prevArray.findIndex((item) => item.SUP_ID === SUP_ID);
//       if (index === -1) {
//         return [...prevArray, { SUP_ID, SUP_BRAND, ART_TYPE }];
//       }
//       return prevArray.filter((item) => item.SUP_ID !== SUP_ID);
//     });

//     const nextTags = [...selectedBrandTags];
//     const idx = selectedBrandTags.findIndex((tag) => tag.SUP_ID === SUP_ID);
//     if (idx === -1) nextTags.push({ SUP_ID, SUP_BRAND, ART_TYPE });
//     else nextTags.splice(idx, 1);

//     setSelectedBrandTags(nextTags);
//     setPage(1);
//   };

//   const togglePosition = (Position) => {
//     setSelectedPositions((prevSelectedPositions) => {
//       if (prevSelectedPositions.includes(Position)) return [];
//       return [Position];
//     });
//   };

//   /* ---------------------------------------------------------------- */
//   /* 🔹 Reload on filters / route change (skip the very first mount)  */
//   /* ---------------------------------------------------------------- */
//   useEffect(() => {
//     if (hasMounted.current) {
//       if (!isLoadMoreRef.current) {
//         LoadParts(page);
//       }
//       isLoadMoreRef.current = false;
//     } else {
//       hasMounted.current = true;
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [
//     selectedBrandTags,
//     selectedPositions,
//     selectedOEBrandsArray,
//     location.pathname,   // 🔹 was `location`
//     selectedPTID,        // 🔹 `?group=` changes should reload
//   ]);

//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > TotalPages) return;
//     setPage(newPage);
//     LoadParts(newPage);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   /* ---------------------------------------------------------------- */
//   /* Small components                                                  */
//   /* ---------------------------------------------------------------- */
//   const ButtonGroup = ({ next, previous, ...rest }) => {
//     const {
//       carouselState: { currentSlide },
//     } = rest;
//     return (
//       <div className="carousel-button-group">
//         <button
//           style={{
//             padding: "2px 6px",
//             position: "absolute",
//             left: 0,
//             top: "8px",
//             marginLeft: "-40px",
//           }}
//           className={
//             currentSlide === 0
//               ? "btn btn-outline-dark btn-sm disable"
//               : "btn btn-outline-dark btn-sm "
//           }
//           onClick={() => previous()}
//         >
//           <i className="fas fa-chevron-left"></i>
//         </button>
//         <button
//           style={{
//             padding: "2px 6px",
//             position: "absolute",
//             right: 0,
//             top: "8px",
//             marginRight: "-30px",
//           }}
//           className="btn btn-outline-dark btn-sm"
//           onClick={() => next()}
//         >
//           <i className="fas fa-chevron-right"></i>
//         </button>
//       </div>
//     );
//   };

//   const BrandsTags = () => {
//     return (
//       parts &&
//       parts.length > 0 &&
//       localStorage.getItem("pc_id") &&
//       selectedBrandTags && (
//         <div>
//           <h6 style={{ lineHeight: 0, marginTop: "10px" }}>
//             {selectedBrandTags.length !== 0 && t("selected_filters")}
//           </h6>
//           {selectedBrandTags.map((item) => (
//             <span
//               onClick={() => toggleBrand(item.sup_id, item.sup_brand)}
//               className="badge badge-pill mr-4 pt-2 pb-2"
//               style={{ backgroundColor: "#e9e9e9" }}
//               key={`tags-${item.sup_id}`}
//             >
//               {item.sup_brand}{" "}
//               <i className="fas fa-times-circle lightColorText"></i>{" "}
//             </span>
//           ))}
//         </div>
//       )
//     );
//   };

//   const BrandsOptions = () => (
//     <div
//       style={{ position: "relative", marginTop: '5px' }}
//       className={`prevent-select ${selectedBrandTags && selectedBrandTags.length !== 0 && "mt-2"
//         }`}
//     >
//       <Carousel
//         arrows={false}
//         renderButtonGroupOutside={brands.length > 10}
//         customButtonGroup={<ButtonGroup />}
//         responsive={responsive}
//         swipeable
//         draggable
//         showDots={false}
//         infinite={false}
//         autoPlaySpeed={1000}
//         keyBoardControl
//         customTransition="all .5"
//         transitionDuration={500}
//         containerClass="carousel-container"
//         dotListClass="custom-dot-list-style"
//         itemClass="carousel-item-padding-40-px"
//       >
//         {brands &&
//           [...brands]
//             .sort(
//               (a, b) =>
//                 selectedBrands.includes(b.sup_id) -
//                 selectedBrands.includes(a.sup_id)
//             )
//             .map((img, index) => (
//               <div
//                 key={`img-sup-brand-${index}`}
//                 onClick={() => {
//                   toggleBrand(
//                     img.sup_id,
//                     img.sup_brand.trim().replace(/[\r\n]/g, "").replace(/&/g, "__AMP__"),
//                     "IAM"
//                   );
//                   window.scrollTo(0, 0);
//                 }}
//                 style={{
//                   cursor: "pointer",
//                   height: "40px",
//                   width: "80px",
//                   textAlign: "center",
//                   border: selectedBrands.includes(img.sup_id)
//                     ? "2px solid #cc000b"
//                     : "0px solid #CCC",
//                 }}
//               >
//                 <ImageWithFallback
//                   src={`${img.logo_url}`}
//                   alt={img.sup_brand}
//                   index={index}
//                   fallbackText={img.sup_brand}
//                   OE={false}
//                 />
//               </div>
//             ))}
//       </Carousel>
//     </div>
//   );

//   /* ---------------------------------------------------------------- */
//   /* Sticky header                                                     */
//   /* ---------------------------------------------------------------- */
//   useEffect(() => {
//     const handleScroll = () => setSticky(window.scrollY > 200);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const [title, setTitle] = useState("Ghayar");

//   useEffect(() => {
//     try {
//       let tt = slug && slug.split("-").slice(0, -1).join(" ");
//       tt += " " + car_info && car_info[0] && car_info[0].TYPEL;
//       tt += " " + car_info && car_info[0] && car_info[0].sr_label;
//     } catch (err) {
//       setTitle("Ghayar");
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);


//   const saveScrollPosition = () => {
//     sessionStorage.setItem(
//       "selected_car_page_scroll",
//       window.scrollY.toString()
//     );
//   };

//   const hasRestoredScroll = useRef(false);

//   useEffect(() => {
//     if (loading || hasRestoredScroll.current) return;

//     const savedPosition = sessionStorage.getItem("selected_car_page_scroll");

//     if (savedPosition === null) return;

//     const targetPosition = Number(savedPosition);

//     let attempts = 0;

//     const restoreScroll = () => {
//       window.scrollTo(0, targetPosition);

//       attempts++;

//       const reachedPosition = Math.abs(window.scrollY - targetPosition) <= 2;
//       const reachedPageHeight =
//         document.documentElement.scrollHeight >= targetPosition + window.innerHeight;

//       if (reachedPosition || reachedPageHeight || attempts >= 20) {
//         hasRestoredScroll.current = true;
//         sessionStorage.removeItem("selected_car_page_scroll");
//         return;
//       }

//       requestAnimationFrame(restoreScroll);
//     };

//     requestAnimationFrame(restoreScroll);
//   }, [loading, parts.length]);


//   /* ---------------------------------------------------------------- */
//   /* Pagination numbers                                                */
//   /* ---------------------------------------------------------------- */
//   const getPageNumbers = () => {
//     const pages = [];
//     const start = Math.max(1, page - 1);
//     const end = Math.min(TotalPages, page + 1);

//     if (start > 2) {
//       pages.push(1);
//       pages.push("…");
//     } else if (start === 2) {
//       pages.push(1);
//     }

//     for (let i = start; i <= end; i++) pages.push(i);

//     if (end < TotalPages - 1) {
//       pages.push("…");
//       pages.push(TotalPages);
//     } else if (end === TotalPages - 1) {
//       pages.push(TotalPages);
//     }
//     return pages;
//   };

//   /* ---------------------------------------------------------------- */
//   /* Render                                                            */
//   /* ---------------------------------------------------------------- */
//   return (
//     <>
//       {loading ? (
//         <div style={{ height: "100vh" }}>
//           <OverlayLoader />
//         </div>
//       ) : (
//         <div
//           className="header-bottom"
//           style={{
//             borderBottom: "1px solid rgb(226, 226, 226)",
//             marginBottom: "10px",
//           }}
//         >
//           <Helmet>
//             <title>{title}</title>
//           </Helmet>

//           <div className="container-fluid">
//             <nav
//               className="main-nav w-100"
//               style={{ textAlign: dir === "rtl" ? "right" : "left" }}
//             >
//               <div className="row justify-content-center">

//                 <div className="col-12 col-lg-3 mb-3 mb-lg-0">
//                   <UniCarSearch
//                     redirectURL={`/Spare-Parts/Spare-Parts-nocar/${STR_ID}/${title.replaceAll(
//                       " ",
//                       "-"
//                     )}`}
//                     redirectRemoveURL={`/Spare-Parts/Catelog`}
//                   />
//                 </div>

//                 <div className="col-12 col-lg-9">
//                   <h2
//                     className="mt-2"
//                     style={{
//                       color: "#132530",
//                       fontFamily: "Montserrat, Arial, sans-serif",
//                       fontSize: "22px",
//                       fontWeight: "500",
//                       lineHeight: "24px",
//                     }}
//                   >
//                     {slug && slug.split("-").slice(0, -1).join(" ")}{" "}
//                     {car_info && car_info[0] && car_info[0].TYPEL}{" "}
//                     {car_info && car_info[0] && car_info[0].sr_label}
//                   </h2>

//                   <span
//                     className="mt-2 mb-2"
//                     style={{
//                       color: "#132530",
//                       fontFamily: "Montserrat, Arial, sans-serif",
//                       fontSize: "14px",
//                       fontWeight: "500",
//                       lineHeight: "24px",
//                     }}
//                   >
//                     {t("best_department_for", {
//                       department:
//                         slug && slug.split("-").slice(0, -1).join(" "),
//                       car: car_info && car_info[0] && car_info[0].TYPEL,
//                     })}
//                   </span>

//                   <div
//                     className={isSticky ? "ghx-sticky-bar" : ""}
//                     style={
//                       isSticky
//                         ? {
//                           position: "fixed",
//                           top: "0",
//                           backgroundColor: "#FFF",
//                           width: "100%",
//                           left: "0",
//                           padding: "10px 50px",
//                           boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
//                           zIndex: 10000000,
//                         }
//                         : {}
//                     }
//                   >
//                     {isSticky ? (
//                       <div className="row align-items-center">
//                         <div
//                           className="col-12 col-md-4 mb-2 mb-md-0"
//                           style={{
//                             color: "#59666e",
//                             fontFamily: "Montserrat, Arial, sans-serif",
//                             fontSize: "12px",
//                             fontWeight: "500",
//                             lineHeight: "2",
//                             display: "flex",
//                             alignItems: "center",
//                             width: "100%",
//                             paddingRight: "3%",
//                           }}
//                         >
//                           {t("best_department_for", {
//                             department:
//                               slug && slug.split("-").slice(0, -1).join(" "),
//                             car: car_info && car_info[0] && car_info[0].TYPEL,
//                           })}
//                         </div>

//                         <div className="col-12 col-md-8">
//                           <div className="mb-2">
//                             {Array.isArray(brands) && brands.length > 0 && (
//                               <BrandsOptions />
//                             )}
//                           </div>

//                           <OEBrandsCarousel
//                             brandsData={oeBrands}
//                             setSelectedOEBrandsArray={setSelectedOEBrandsArray}
//                             selectedOEBrandsArray={selectedOEBrandsArray}
//                             setPage={setPage}
//                             setAFMSelectedBrands={setSelectedBrands}
//                             setSelectedBrandsArray={setSelectedBrandsArray}
//                             isSticky={isSticky}
//                             setSelectedBrandTags={setSelectedBrandTags}
//                           />
//                         </div>
//                       </div>
//                     ) : (
//                       <div className={dir === "rtl" ? "pr-lg-5" : "pl-lg-5"}>
//                         {Array.isArray(brands) && brands.length > 0 && (
//                           <BrandsTags />
//                         )}
//                         {Array.isArray(brands) && brands.length > 0 && (
//                           <BrandsOptions />
//                         )}
//                         <div className="mt-2">
//                           <OEBrandsCarousel
//                             brandsData={oeBrands}
//                             setSelectedOEBrandsArray={setSelectedOEBrandsArray}
//                             selectedOEBrandsArray={selectedOEBrandsArray}
//                             setPage={setPage}
//                             setAFMSelectedBrands={setSelectedBrands}
//                             setSelectedBrandsArray={setSelectedBrandsArray}
//                             isSticky={isSticky}
//                             setSelectedBrandTags={setSelectedBrandTags}
//                           />
//                         </div>
//                       </div>
//                     )}
//                   </div>

//                   {localStorage.getItem("pc_id") && (
//                     <div className="row">
//                       {positions && positions.length > 0 && (
//                         <div className="col-lg-12 mt-2">
//                           <span style={{ fontWeight: 500 }}>Fitting Position</span>
//                           <div
//                             className="mt-2"
//                             style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}
//                           >
//                             {positions.map((position, index) => (
//                               <div
//                                 key={index}
//                                 style={{
//                                   display: "flex",
//                                   alignItems: "center",
//                                   gap: "15px",
//                                   background: "#f8f9fa",
//                                   borderRadius: "10px",
//                                   padding: "8px 8px",
//                                   minWidth: "220px",
//                                   border: selectedPositions.includes(position.position)
//                                     ? "2px solid #007bff"
//                                     : "none",
//                                   cursor: "pointer",
//                                 }}
//                                 onClick={() => togglePosition(position.position)}
//                               >
//                                 <img
//                                   src={position.image}
//                                   alt={position.position}
//                                   style={{
//                                     width: "60px",
//                                     height: "auto",
//                                     objectFit: "contain",
//                                   }}
//                                 />
//                                 <span
//                                   style={{
//                                     fontSize: "12px",
//                                     fontWeight: "500",
//                                     color: "#0d1f2a",
//                                   }}
//                                 >
//                                   {position.position}
//                                 </span>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}

//                       <div className="col-12 pt-4">
//                         {parts.length > 0 &&
//                           t("total_items", {
//                             total: TotalParts ? TotalParts : 0,
//                           })}
//                       </div>

//                       <div className="col-12">
//                         <div className="row pb-4">
//                         {parts &&
//                           parts.length > 0 &&
//                           parts.map((part, index) => {
//                             if (part.VD_QTY <= 0) return null;

//                             const productSlug = slugify(
//                               (part?.PRODUCT_GROUP || part?.ART_PRODUCT_NAME || "-")
//                                 .replace(/,/g, "")
//                                 .toLowerCase()
//                             );

//                             const part_slug = `${productSlug}-${part.ART_SEARCH_NUMBER}-${part?.ART_SUP_ID}`;

//                             const OE_part_slug =
//                               slugify(`${productSlug}`.toLowerCase()) +
//                               "-" +
//                               slugify(`${part.ART_SEARCH_NUMBER}`.toLowerCase()) +
//                               `/${part?.ART_SUP_BRAND}`;

//                             const partImg = part.MEDIA_SOURCE
//                               ? part?.MEDIA_SOURCE
//                               : default_image;

//                             return (
//                               <PartsHorizontalCard
//                                 key={`r-part-id-${part.ART_ID}-${index}`}
//                                 partImg={partImg}
//                                 criteria={part.ARTICLE_CRITERIA_JSON}
//                                 url={
//                                   part.ART_TYPE === "OENumber"
//                                     ? `/OE-Spare-Parts/Details/${OE_part_slug}`
//                                     : `/Spare-Parts/Details/${part_slug}`
//                                 }
//                                 id={part.ART_ID}
//                                 title={part.PRODUCT_GROUP ?? part?.ART_PRODUCT_NAME}
//                                 number={part.ART_ARTICLE_NR}
//                                 price={part.VD_PRICE ?? 0}
//                                 display_price={part.display_price ?? 0}
//                                 mrp={part.VD_PRICE_MRP ?? 0}
//                                 display_price_mrp={part.display_price_mrp ?? 0}
//                                 qty={part.VD_QTY}
//                                 imgUrl={partImg}
//                                 action={true}
//                                 brand={part.stock_brand_name}
//                                 suplogo={part.SUP_LOGO_NAME}
//                                 supid={part.SUP_ID}
//                                 redLabel="Aftermarket"
//                                 partInfo={part.ART_INFO}
//                                 pt_intl={part.PT_INTL}
//                                 art_type={part.ART_TYPE}
//                                 mfa_id={part.E_MFA_ID}
//                                 part={part}
//                                 SUP_WARRANTY={part?.SUP_WARRANTY}
//                                 stock_delivery_days={part?.stock_delivery_days}
//                                 saveScrollPosition={saveScrollPosition}
//                               />
//                             );
//                           })}
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {loadMore && (
//                     <div className="text-center mt-2 mb-2">
//                       <Spinner />
//                     </div>
//                   )}

//                   <div className="col-lg-12 d-flex justify-content-center align-items-center">
//                     {TotalPages > 1 && (
//                       <div className="text-center mb-2">
//                         <button
//                           type="button"
//                           disabled={loadMore}
//                           className="btn btn-dark pl-5 pr-5 pt-3 pb-3"
//                           style={{ fontSize: "12px" }}
//                           onClick={(e) => {
//                             e.preventDefault();
//                             LoadMoreParts();
//                           }}
//                         >
//                           <i className="fas fa-redo mr-2"></i>
//                           {loadMore ? "Loading..." : t("load_more")}
//                         </button>
//                       </div>
//                     )}

//                     {TotalPages > 1 && (
//                       <div className="d-flex justify-content-center align-items-center mt-4 flex-wrap gap-3">
//                         <nav>
//                           <ul className="selected-pagination">
//                             <li
//                               className={`selected-page-btn ${page === 1 ? "disabled" : ""
//                                 }`}
//                               onClick={() => page > 1 && handlePageChange(page - 1)}
//                             >
//                               ‹
//                             </li>

//                             {getPageNumbers().map((p, index) => (
//                               <li
//                                 key={index}
//                                 className={`selected-page-btn ${p === page ? "active" : ""
//                                   } ${p === "..." ? "dots" : ""}`}
//                                 onClick={() => p !== "..." && handlePageChange(p)}
//                               >
//                                 {p}
//                               </li>
//                             ))}

//                             <li
//                               className={`selected-page-btn ${page === TotalPages ? "disabled" : ""
//                                 }`}
//                               onClick={() =>
//                                 page < TotalPages && handlePageChange(page + 1)
//                               }
//                             >
//                               ›
//                             </li>
//                           </ul>
//                         </nav>
//                       </div>
//                     )}

//                     <style>
//                       {`
//                         .selected-pagination {
//                           display: flex;
//                           flex-wrap: wrap;
//                           justify-content: center;
//                           list-style: none;
//                           padding: 0;
//                           gap: 10px;
//                         }
//                         .selected-page-btn {
//                           width: 46px;
//                           height: 46px;
//                           border-radius: 12px;
//                           border: 2px solid #e5e5e5;
//                           display: flex;
//                           align-items: center;
//                           justify-content: center;
//                           font-size: 18px;
//                           font-weight: 600;
//                           color: #333;
//                           cursor: pointer;
//                           background: #fff;
//                           transition: all 0.2s ease;
//                         }
//                         .selected-page-btn:hover:not(.active):not(.disabled):not(.dots) {
//                           border-color: #cc000b;
//                           color: #cc000b;
//                         }
//                         .selected-page-btn.active {
//                           background: #cc000b;
//                           color: #fff;
//                           border-color: #cc000b;
//                         }
//                         .selected-page-btn.disabled {
//                           opacity: 0.4;
//                           pointer-events: none;
//                         }
//                         .selected-page-btn.dots {
//                           cursor: default;
//                           font-size: 22px;
//                           border: none;
//                         }
//                         .results-text {
//                           font-size: 16px;
//                           font-weight: 500;
//                           color: #333;
//                         }
//                         .page-size-select {
//                           border-radius: 14px;
//                           padding: 10px 16px;
//                           border: none;
//                           background: #f1f1f3;
//                           font-size: 16px;
//                           font-weight: 600;
//                           cursor: pointer;
//                         }
//                       `}
//                     </style>
//                   </div>
//                 </div>
//               </div>
//             </nav>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// const ImageWithFallback = ({ src, index, alt, fallbackText, OE }) => {
//   const [imgError, setImgError] = useState(false);
//   const handleError = () => setImgError(true);

//   const fallbackStyle = {
//     textAlign: "center",
//     fontSize: "10px",
//     padding: "10px",
//     wordBreak: "break-word",
//     maxWidth: "90%",
//   };

//   const containerStyle = {
//     position: "relative",
//     width: "100%",
//     height: "30px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//   };

//   return (
//     <div style={containerStyle}>
//       {imgError ? (
//         <div style={fallbackStyle}>{fallbackText}</div>
//       ) : (
//         <img
//           draggable="false"
//           style={{
//             height: "30px",
//             margin: "auto",
//             float: "none",
//             marginTop: OE === false ? "5px" : 0,
//           }}
//           key={`img-part-${index}`}
//           src={src}
//           alt={alt}
//           onError={handleError}
//         />
//       )}
//     </div>
//   );
// };

// export default Parts;



import React, { useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import slugify from "slugify";

import { ConfigContext } from "../../Context/ConfigContext";
import { OverlayLoader, Spinner } from "../../Components/Shimmers";
import UniCarSearch from "../Cars/UniCarSearch";
import PartsHorizontalCard from "../../Components/Cards/PartsHorizontalCard";
import OEBrandsCarousel from "./PartsComponent/OEBrandsCarousol";
import { axiosGet } from "../../Apis/axiosMethods";
import { default_image } from "../../Images";

import "./Parts.css";

const responsive = {
  ultrawide: {
    breakpoint: { max: 10000, min: 1600 },
    items: 12,
    slidesToSlide: 3,
  },
  desktop: {
    breakpoint: { max: 1599, min: 1024 },
    items: 10,
    slidesToSlide: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 464 },
    items: 4,
    slidesToSlide: 2,
  },
  mobile: {
    breakpoint: { max: 464, min: 0 },
    items: 3,
    slidesToSlide: 1,
  },
};

const Parts = () => {
  const { currency, business_type, vehicleType, gdcURL } =
    useContext(ConfigContext);

  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { slug } = useParams();

  const locale = localStorage.getItem("lang") || "en";
  const dir = localStorage.getItem("dir");
  const pcId = localStorage.getItem("pc_id");

  const partsSlug = (slug || "").split("-");
  const STR_ID = partsSlug.pop();
  const nameSlug = partsSlug.join("-").replace(/\s+/g, "-");
  const departmentName = partsSlug.join(" ");

  const queryParams = new URLSearchParams(location.search);
  const selectedPTID = queryParams.get("group");
  const pageFromUrl = Math.max(1, Number(queryParams.get("page")) || 1);

  const carInfo = (() => {
    try {
      return JSON.parse(localStorage.getItem("car_info") || "[]");
    } catch {
      return [];
    }
  })();

  const carType = carInfo?.[0]?.TYPEL || "";
  const carLabel = carInfo?.[0]?.sr_label || "";

  const pageTitle = [departmentName, carType, carLabel]
    .filter(Boolean)
    .join(" ");

  const [loading, setLoading] = useState(true);
  const [parts, setParts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [oeBrands, setOEBrands] = useState([]);
  const [positions, setPositions] = useState([]);

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedBrandTags, setSelectedBrandTags] = useState([]);
  const [selectedBrandsArray, setSelectedBrandsArray] = useState([]);
  const [selectedPositions, setSelectedPositions] = useState([]);
  const [selectedOEBrandsArray, setSelectedOEBrandsArray] = useState([]);

  const [totalParts, setTotalParts] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(pageFromUrl);

  const [isSticky, setSticky] = useState(false);
  const [loadMore, setLoadMore] = useState(false);

  const limit = 50;

  const isUrlSyncRef = useRef(false);
  const isLoadMoreRef = useRef(false);
  const hasRestoredScroll = useRef(false);

  // Redirect when no vehicle is selected
  useEffect(() => {
    window.scrollTo(0, 0);

    if (!localStorage.getItem("pc_id")) {
      window.location.href = `/Spare-Parts/Spare-Parts-nocar/${STR_ID}/${nameSlug}`;
    }
  }, [location.pathname, STR_ID, nameSlug]);

  // Sync page with URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const currentUrlPage = Math.max(1, Number(params.get("page")) || 1);

    if (currentUrlPage === page) return;

    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }

    isUrlSyncRef.current = true;

    navigate(
      { search: params.toString() },
      { replace: true }
    );
  }, [page, navigate, location.search]);

  // Fetch OE brands
  useEffect(() => {
    const fetchOEBrands = async () => {
      if (!STR_ID) return;

      try {
        const currentPcId = localStorage.getItem("pc_id");
        const url = currentPcId
          ? "/Parts/GetOEBrandsWithCar"
          : "/Dashboard/GetOEBrandsByNoCar";

        const params = {
          str_id: STR_ID,
          vehicleType: Number(vehicleType) || 0,
        };

        if (currentPcId) params.pc_id = currentPcId;

        const response = await axiosGet(url, params);

        setOEBrands(
          response?.data?.success
            ? response.data.data || []
            : []
        );
      } catch (error) {
        console.error("Error fetching OE Brands:", error);
        setOEBrands([]);
      }
    };

    fetchOEBrands();
  }, [STR_ID, vehicleType]);

  // Reset filters when department changes
  useEffect(() => {
    setSelectedBrands([]);
    setSelectedBrandsArray([]);
    setSelectedBrandTags([]);
    setSelectedPositions([]);
    setSelectedOEBrandsArray([]);
    setPage(1);
  }, [location.pathname]);

  // Fetch aftermarket brands
  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axiosGet("/Parts/GetBrandsWithCar", {
          pc_id: localStorage.getItem("pc_id"),
          str_id: STR_ID,
          lang: locale,
          currency,
          limit,
          page: 1,
          pt_id: selectedPTID,
          brands: selectedBrands,
          vehicleType: Number(vehicleType) || 0,
        });

        setBrands(
          response?.data?.success
            ? response.data.data || []
            : []
        );
      } catch (error) {
        console.error("Error fetching brands:", error);
        setBrands([]);
      }
    };

    fetchBrands();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, selectedPTID]);

  // Fetch fitting positions
  useEffect(() => {
    const fetchPositions = async () => {
      try {
        if (!gdcURL || !pcId) {
          setPositions([]);
          return;
        }

        const params = new URLSearchParams({
          pc_id: pcId,
          str_id: STR_ID,
          lang: locale,
          currency: currency || "aed",
          limit: String(limit),
          page: String(page),
          pt_id: selectedPTID || "",
          brands: selectedBrands.join(","),
        });

        const response = await fetch(
          `${gdcURL}/Parts/GetPositions?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch fitting positions");
        }

        const data = await response.json();
        setPositions(data?.data || []);
      } catch (error) {
        console.error("Error fetching positions:", error);
        setPositions([]);
      }
    };

    fetchPositions();
  }, [
    gdcURL,
    pcId,
    STR_ID,
    locale,
    currency,
    page,
    selectedPTID,
    selectedBrands,
  ]);

  // Load products
  const LoadParts = async (pageNumber = page) => {
    if (!localStorage.getItem("pc_id")) return;

    try {
      setLoading(true);

      const response = await axiosGet(
        "/Parts/GetDepartmentPartsByWithCars",
        {
          pc_id: localStorage.getItem("pc_id"),
          str_id: STR_ID,
          lang: locale || "en",
          currency: currency || "aed",
          limit,
          page: pageNumber,
          pt_id: selectedPTID,
          brands: selectedBrands,
          selectedBrands: selectedBrandsArray.length
            ? JSON.stringify(selectedBrandsArray)
            : "",
          selectedPositions: selectedPositions.length
            ? JSON.stringify(selectedPositions)
            : "",
          type: business_type,
          selectedOEBrands: selectedOEBrandsArray.length
            ? JSON.stringify(selectedOEBrandsArray)
            : "",
          vehicleType: Number(vehicleType) || 0,
        }
      );

      const data = response?.data || {};

      setParts(data.data || []);
      setTotalPages(data.total_pages || 0);
      setTotalParts(data.total_records || 0);
      setPage(data.page || pageNumber);
    } catch (error) {
      console.error("Fetch error:", error);
      setParts([]);
    } finally {
      setLoading(false);
      setLoadMore(false);
    }
  };

  // Initial load and filter changes
  useEffect(() => {
    if (!pcId) return;

    if (isUrlSyncRef.current) {
      isUrlSyncRef.current = false;
      return;
    }

    if (isLoadMoreRef.current) {
      isLoadMoreRef.current = false;
      return;
    }

    LoadParts(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    pcId,
    STR_ID,
    selectedBrandTags,
    selectedPositions,
    selectedOEBrandsArray,
    selectedPTID,
  ]);

  // Load more products
  const LoadMoreParts = async () => {
    if (!pcId || loadMore || page >= totalPages) return;

    const nextPage = page + 1;

    try {
      setLoadMore(true);
      isLoadMoreRef.current = true;

      const response = await axiosGet(
        "/Parts/GetDepartmentPartsByWithCars",
        {
          pc_id: pcId,
          str_id: STR_ID,
          lang: locale || "en",
          currency: currency || "aed",
          limit,
          page: nextPage,
          pt_id: selectedPTID,
          brands: selectedBrands,
          selectedBrands: selectedBrandsArray.length
            ? JSON.stringify(selectedBrandsArray)
            : "",
          selectedPositions: selectedPositions.length
            ? JSON.stringify(selectedPositions)
            : "",
          selectedOEBrands: selectedOEBrandsArray.length
            ? JSON.stringify(selectedOEBrandsArray)
            : "",
          type: business_type,
          vehicleType: Number(vehicleType) || 0,
        }
      );

      const newData = response?.data?.data || [];

      setParts((previousParts) => {
        const existing = new Set(
          previousParts.map((item) => item.stock_number)
        );

        const uniqueData = newData.filter(
          (item) => !existing.has(item.stock_number)
        );

        return [...previousParts, ...uniqueData];
      });

      setPage(nextPage);
    } catch (error) {
      console.error("Load more error:", error);
    } finally {
      setLoadMore(false);
      isLoadMoreRef.current = false;
    }
  };

  // Brand filter
  const toggleBrand = (supId, supBrand, artType = "IAM") => {
    setSelectedBrands((previous) =>
      previous.includes(supId)
        ? previous.filter((id) => id !== supId)
        : [...previous, supId]
    );

    setSelectedOEBrandsArray([]);

    setSelectedBrandsArray((previous) => {
      const exists = previous.some((item) => item.SUP_ID === supId);

      return exists
        ? previous.filter((item) => item.SUP_ID !== supId)
        : [...previous, { SUP_ID: supId, SUP_BRAND: supBrand, ART_TYPE: artType }];
    });

    setSelectedBrandTags((previous) => {
      const exists = previous.some((item) => item.SUP_ID === supId);

      return exists
        ? previous.filter((item) => item.SUP_ID !== supId)
        : [...previous, { SUP_ID: supId, SUP_BRAND: supBrand, ART_TYPE: artType }];
    });

    setPage(1);
  };

  // Position filter
  const togglePosition = (position) => {
    setSelectedPositions((previous) =>
      previous.includes(position) ? [] : [position]
    );
    setPage(1);
  };

  // Pagination
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;

    setPage(newPage);
    LoadParts(newPage);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const getPageNumbers = () => {
    const pages = [];
    const start = Math.max(1, page - 1);
    const end = Math.min(totalPages, page + 1);

    if (start > 2) {
      pages.push(1, "...");
    } else if (start === 2) {
      pages.push(1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages - 1) {
      pages.push("...", totalPages);
    } else if (end === totalPages - 1) {
      pages.push(totalPages);
    }

    return [...new Set(pages)];
  };

  // Sticky brands
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Save scroll position before opening product details
  const saveScrollPosition = () => {
    sessionStorage.setItem(
      "selected_car_page_scroll",
      window.scrollY.toString()
    );
  };

  // Restore scroll position
  useEffect(() => {
    if (loading || hasRestoredScroll.current) return;

    const savedPosition = sessionStorage.getItem(
      "selected_car_page_scroll"
    );

    if (savedPosition === null) return;

    const targetPosition = Number(savedPosition);
    let attempts = 0;

    const restoreScroll = () => {
      window.scrollTo(0, targetPosition);
      attempts++;

      const reachedPosition =
        Math.abs(window.scrollY - targetPosition) <= 2;

      const reachedPageHeight =
        document.documentElement.scrollHeight >=
        targetPosition + window.innerHeight;

      if (reachedPosition || reachedPageHeight || attempts >= 20) {
        hasRestoredScroll.current = true;
        sessionStorage.removeItem("selected_car_page_scroll");
        return;
      }

      requestAnimationFrame(restoreScroll);
    };

    requestAnimationFrame(restoreScroll);
  }, [loading, parts.length]);

  // Carousel arrows
  const ButtonGroup = ({ next, previous, ...rest }) => {
    const {
      carouselState: { currentSlide },
    } = rest;

    return (
      <div className="carousel-button-group">
        <button
          type="button"
          className={`btn btn-outline-dark btn-sm parts-carousel-prev ${
            currentSlide === 0 ? "disabled" : ""
          }`}
          onClick={() => previous()}
          aria-label="Previous brands"
        >
          <i className="fas fa-chevron-left" />
        </button>

        <button
          type="button"
          className="btn btn-outline-dark btn-sm parts-carousel-next"
          onClick={() => next()}
          aria-label="Next brands"
        >
          <i className="fas fa-chevron-right" />
        </button>
      </div>
    );
  };

  // Selected brand tags
  const BrandsTags = () => {
    if (!parts.length || !selectedBrandTags.length) return null;

    return (
      <div className="parts-selected-tags">
        <h6>{t("selected_filters")}</h6>

        {selectedBrandTags.map((item) => (
          <span
            key={`tag-${item.SUP_ID}`}
            className="badge badge-pill parts-selected-tag"
            onClick={() =>
              toggleBrand(
                item.SUP_ID,
                item.SUP_BRAND,
                item.ART_TYPE
              )
            }
          >
            {item.SUP_BRAND}
            <i className="fas fa-times-circle ml-2" />
          </span>
        ))}
      </div>
    );
  };

  // Aftermarket brands carousel
  const BrandsOptions = () => (
    <div className="parts-brands-carousel prevent-select">
      <Carousel
        arrows={false}
        renderButtonGroupOutside={brands.length > 10}
        customButtonGroup={<ButtonGroup />}
        responsive={responsive}
        swipeable
        draggable
        showDots={false}
        infinite={false}
        autoPlaySpeed={1000}
        keyBoardControl
        customTransition="all .5s"
        transitionDuration={500}
        containerClass="carousel-container"
        dotListClass="custom-dot-list-style"
        itemClass="carousel-item-padding-40-px"
      >
        {[...brands]
          .sort(
            (a, b) =>
              Number(selectedBrands.includes(b.sup_id)) -
              Number(selectedBrands.includes(a.sup_id))
          )
          .map((brand, index) => (
            <div
              key={`brand-${brand.sup_id}-${index}`}
              className={`parts-brand-item ${
                selectedBrands.includes(brand.sup_id) ? "selected" : ""
              }`}
              onClick={() => {
                const brandName = (brand.sup_brand || "")
                  .trim()
                  .replace(/[\r\n]/g, "")
                  .replace(/&/g, "__AMP__");

                toggleBrand(brand.sup_id, brandName, "IAM");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <ImageWithFallback
                src={brand.logo_url}
                alt={brand.sup_brand}
                index={index}
                fallbackText={brand.sup_brand}
              />
            </div>
          ))}
      </Carousel>
    </div>
  );

  // Product card
  const renderPartCard = (part, index) => {
    if (Number(part.VD_QTY) <= 0) return null;

    const productSlug = slugify(
      (
        part?.PRODUCT_GROUP ||
        part?.ART_PRODUCT_NAME ||
        "-"
      )
        .replace(/,/g, "")
        .toLowerCase()
    );

    const partSlug =
      `${productSlug}-${part.ART_SEARCH_NUMBER}-${part?.ART_SUP_ID}`;

    const oePartSlug =
      `${slugify(productSlug.toLowerCase())}-` +
      `${slugify(`${part.ART_SEARCH_NUMBER}`.toLowerCase())}/` +
      `${part?.ART_SUP_BRAND}`;

    const partImg = part.MEDIA_SOURCE || default_image;

    return (
      <div
        className="col-12 parts-product-column"
        key={`part-${part.ART_ID}-${index}`}
      >
        <PartsHorizontalCard
          partImg={partImg}
          criteria={part.ARTICLE_CRITERIA_JSON}
          url={
            part.ART_TYPE === "OENumber"
              ? `/OE-Spare-Parts/Details/${oePartSlug}`
              : `/Spare-Parts/Details/${partSlug}`
          }
          id={part.ART_ID}
          title={part.PRODUCT_GROUP ?? part?.ART_PRODUCT_NAME}
          number={part.ART_ARTICLE_NR}
          price={part.VD_PRICE ?? 0}
          display_price={part.display_price ?? 0}
          mrp={part.VD_PRICE_MRP ?? 0}
          display_price_mrp={part.display_price_mrp ?? 0}
          qty={part.VD_QTY}
          imgUrl={partImg}
          action
          brand={part.stock_brand_name}
          suplogo={part.SUP_LOGO_NAME}
          supid={part.SUP_ID}
          redLabel="Aftermarket"
          partInfo={part.ART_INFO}
          pt_intl={part.PT_INTL}
          art_type={part.ART_TYPE}
          mfa_id={part.E_MFA_ID}
          part={part}
          SUP_WARRANTY={part?.SUP_WARRANTY}
          stock_delivery_days={part?.stock_delivery_days}
          saveScrollPosition={saveScrollPosition}
        />
      </div>
    );
  };

  return (
    <div
      className="header-bottom parts-page main-container"
      dir={dir === "rtl" ? "rtl" : "ltr"}
    >
      <Helmet>
        <title>{pageTitle || "Ghayar"}</title>
      </Helmet>

      {loading ? (
        <div className="parts-loader">
          <OverlayLoader />
        </div>
      ) : (
        <div className="container-fluid parts-container">
          <nav
            className="main-nav w-100"
            style={{ textAlign: dir === "rtl" ? "right" : "left" }}
          >
            <div className="row parts-main-row">
              {/* Left sidebar */}
              <aside className="col-12 col-lg-3 parts-sidebar">
                <UniCarSearch
                  redirectURL={`/Spare-Parts/Spare-Parts-nocar/${STR_ID}/${pageTitle.replace(/\s+/g, "-")}`}
                  redirectRemoveURL="/Spare-Parts/Catelog"
                />
              </aside>

              {/* Main content */}
              <main className="col-12 col-lg-9 parts-content">
                <h2 className="parts-page-title">
                  {pageTitle || "Ghayar"}
                </h2>

                <div className="parts-best-department">
                  {t("best_department_for", {
                    department: departmentName,
                    car: carType,
                  })}
                </div>

                {/* Brand filters */}
                <div
                  className={`parts-filter-section ${
                    isSticky ? "parts-filter-sticky" : ""
                  }`}
                >
                  {isSticky ? (
                    <div className="parts-sticky-inner">
                      <div className="parts-sticky-heading">
                        {t("best_department_for", {
                          department: departmentName,
                          car: carType,
                        })}
                      </div>

                      <div className="parts-sticky-brands">
                        {brands.length > 0 && <BrandsOptions />}

                        <OEBrandsCarousel
                          brandsData={oeBrands}
                          setSelectedOEBrandsArray={setSelectedOEBrandsArray}
                          selectedOEBrandsArray={selectedOEBrandsArray}
                          setPage={setPage}
                          setAFMSelectedBrands={setSelectedBrands}
                          setSelectedBrandsArray={setSelectedBrandsArray}
                          isSticky={isSticky}
                          setSelectedBrandTags={setSelectedBrandTags}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="parts-filter-normal">
                      <BrandsTags />

                      {brands.length > 0 && <BrandsOptions />}

                      <div className="parts-oe-brands">
                        <OEBrandsCarousel
                          brandsData={oeBrands}
                          setSelectedOEBrandsArray={setSelectedOEBrandsArray}
                          selectedOEBrandsArray={selectedOEBrandsArray}
                          setPage={setPage}
                          setAFMSelectedBrands={setSelectedBrands}
                          setSelectedBrandsArray={setSelectedBrandsArray}
                          isSticky={isSticky}
                          setSelectedBrandTags={setSelectedBrandTags}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Fitting positions */}
                {positions.length > 0 && (
                  <section className="parts-position-section">
                    <div className="parts-section-heading">
                      Fitting Position
                    </div>

                    <div className="parts-position-list">
                      {positions.map((position, index) => (
                        <div
                          key={`${position.position}-${index}`}
                          className={`parts-position-item ${
                            selectedPositions.includes(position.position)
                              ? "selected"
                              : ""
                          }`}
                          onClick={() =>
                            togglePosition(position.position)
                          }
                        >
                          <img
                            src={position.image}
                            alt={position.position}
                          />

                          <span>{position.position}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Product list */}
                <section className="parts-products-section">
                  <div className="parts-total-items">
                    {parts.length > 0 &&
                      t("total_items", {
                        total: totalParts || 0,
                      })}
                  </div>

                  <div className="row parts-products-row">
                    {parts.length > 0 ? (
                      parts.map(renderPartCard)
                    ) : (
                      <div className="col-12">
                        <div className="parts-empty-card">
                          <div className="parts-empty-icon">
                            <i className="fas fa-exclamation-circle" />
                          </div>

                          <div className="parts-empty-title">
                            Temporarily Out of Stock
                          </div>

                          <div className="parts-empty-text">
                            This part is currently unavailable and will be
                            restocked soon. Our team is updating inventory to
                            make it available shortly.

                            <br />
                            <br />

                            Thank you for your patience. Please check back
                            again soon for updates.
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {loadMore && (
                    <div className="parts-load-spinner">
                      <Spinner />
                    </div>
                  )}

                  {totalPages > 1 && (
                    <>
                      <div className="text-center mb-3">
                        <button
                          type="button"
                          disabled={loadMore || page >= totalPages}
                          className="btn btn-dark parts-load-more"
                          onClick={LoadMoreParts}
                        >
                          <i className="fas fa-redo mr-2" />
                          {loadMore ? "Loading..." : t("load_more")}
                        </button>
                      </div>

                      <div className="parts-pagination">
                        <nav>
                          <ul className="selected-pagination">
                            <li
                              className={`selected-page-btn ${
                                page === 1 ? "disabled" : ""
                              }`}
                              onClick={() =>
                                page > 1 && handlePageChange(page - 1)
                              }
                            >
                              ‹
                            </li>

                            {getPageNumbers().map((item, index) => (
                              <li
                                key={`${item}-${index}`}
                                className={`selected-page-btn ${
                                  item === page ? "active" : ""
                                } ${item === "..." ? "dots" : ""}`}
                                onClick={() =>
                                  item !== "..." &&
                                  handlePageChange(item)
                                }
                              >
                                {item}
                              </li>
                            ))}

                            <li
                              className={`selected-page-btn ${
                                page === totalPages ? "disabled" : ""
                              }`}
                              onClick={() =>
                                page < totalPages &&
                                handlePageChange(page + 1)
                              }
                            >
                              ›
                            </li>
                          </ul>
                        </nav>
                      </div>
                    </>
                  )}
                </section>
              </main>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

const ImageWithFallback = ({ src, index, alt, fallbackText }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  return (
    <div className="parts-brand-image">
      {imgError || !src ? (
        <div className="parts-brand-fallback">
          {fallbackText}
        </div>
      ) : (
        <img
          key={`brand-image-${index}-${src}`}
          draggable="false"
          src={src}
          alt={alt || ""}
          onError={() => setImgError(true)}
        />
      )}
    </div>
  );
};

export default Parts;
