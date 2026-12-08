// import { useContext, useEffect, useRef, useState } from "react";
// import { ConfigContext } from "../../../Context/ConfigContext";
// import { axiosGet } from "../../../Apis/axiosMethods";
// import "../CarBatteries/Batteries.css";
// import { OverlayLoader } from "../../../Components/Shimmers";
// import { useTranslation } from "react-i18next";
// import { useSearchParams } from "react-router-dom";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import OEBrandsCarousol from "../PartsComponent/OEBrandsCarousol";
// import { ImageWithFallback } from "../../../Components/GlobalFunctions";
// import PartsHorizontalCard from "../../../Components/Cards/PartsHorizontalCard";
// import { Helmet } from "react-helmet";
// import slugify from "slugify";
// import BatteriesPagination from "../../../Components/Table/BatteriesPagination";
// import { default_image } from "../../../Images";
// import ShopByGradesOptions from "./ShopByGradesOptions";
// import { responsive } from "../../../Utils/Cities";
// import OilsLubesProductsImagesOptions from "./OilsLubesProductsImagesOptions";
// import OilLubesFilters from "./OilLubesFilters";

// // ---------------------------------------------------------------------------
// // Storage keys
// // ---------------------------------------------------------------------------
// const OIL_LUBES_FILTER_STORAGE_KEY = "oil_lubes_filter_state_v3";
// const OIL_LUBES_SCROLL_KEY = "oil_lubes_page_scroll";
// const OIL_LUBES_SCROLL_PENDING_KEY = "oil_lubes_scroll_pending";

// const OIL_LUBES_PAGE_STYLE_ID = "oil-lubes-page-responsive-styles";

// // ---------------------------------------------------------------------------
// // Responsive style injection (idempotent)
// // ---------------------------------------------------------------------------
// const injectOilLubesStyles = () => {
//     if (typeof document === "undefined") return;
//     if (document.getElementById(OIL_LUBES_PAGE_STYLE_ID)) return;

//     const styleElement = document.createElement("style");
//     styleElement.id = OIL_LUBES_PAGE_STYLE_ID;
//     styleElement.textContent = `
//         /* ---------- Oil & Lubes page — responsive fixes ---------- */
//         .oil-lubes-page {
//             overflow-x: hidden;
//         }
//         .oil-lubes-page .oil-lubes-title {
//             word-break: break-word;
//             overflow-wrap: anywhere;
//         }
//         .oil-lubes-page .oil-lubes-title-sub {
//             display: inline-block;
//             font-size: 14px;
//             font-weight: 400;
//             color: #59666e;
//             line-height: 1.4;
//             margin-top: 2px;
//         }
//         .oil-lubes-page .oil-lubes-empty-card {
//             max-width: 650px;
//             width: 100%;
//             margin: 50px auto;
//         }

//         /* ---------------------------------------------------------
//            3-COLUMN CARD LAYOUT:  IMAGE  |  DETAILS  |  PRICE
//            Details section never overflows its column — content
//            wraps and stays inside its own box.
//         --------------------------------------------------------- */
//         .oil-lubes-page .product-default.product-list {
//             display: grid !important;
//             grid-template-columns: 240px minmax(0, 1fr) 300px !important;
//             gap: 20px !important;
//             align-items: start !important;
//             width: 100% !important;
//             box-sizing: border-box !important;
//         }

//         /* -------- Image column -------- */
//         .oil-lubes-page .product-default.product-list > figure {
//             margin: 0 !important;
//             width: 100% !important;
//             max-width: 100% !important;
//             min-width: 0 !important;
//         }
//         .oil-lubes-page .product-default.product-list > figure > a {
//             display: block !important;
//             width: 100% !important;
//             text-align: center !important;
//         }
//         .oil-lubes-page .product-default.product-list > figure img {
//             margin-left: auto !important;
//             margin-right: auto !important;
//         }

//         /* -------- Details column (bounded, wrapping) -------- */
//         .oil-lubes-page .product-default.product-list .product-details {
//             min-width: 0 !important;
//             width: 100% !important;
//             max-width: 100% !important;
//             overflow-wrap: anywhere !important;
//             word-break: break-word !important;
//             padding-right: 0 !important;
//             box-sizing: border-box !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-details .product-title,
//         .oil-lubes-page .product-default.product-list .product-details .product-title a {
//             word-break: break-word !important;
//             overflow-wrap: anywhere !important;
//             white-space: normal !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-details .product-description {
//             padding-right: 0 !important;
//             width: 100% !important;
//             max-width: 100% !important;
//             overflow-wrap: anywhere !important;
//             word-break: break-word !important;
//             box-sizing: border-box !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-details .product-description table {
//             width: 100% !important;
//             max-width: 100% !important;
//             margin-right: 0 !important;
//             table-layout: fixed !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-details .product-description table th,
//         .oil-lubes-page .product-default.product-list .product-details .product-description table td {
//             word-break: break-word !important;
//             overflow-wrap: anywhere !important;
//             white-space: normal !important;
//             padding: 5px 8px !important;
//             vertical-align: top !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-details .ratings-container > div {
//             flex-wrap: wrap !important;
//             row-gap: 4px !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-details .btn-outline-dark {
//             white-space: normal !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-details [style*="cursor"] {
//             word-break: break-word !important;
//             overflow-wrap: anywhere !important;
//         }

//         /* -------- Price column -------- */
//         .oil-lubes-page .product-default.product-list .product-action {
//             width: 100% !important;
//             max-width: 100% !important;
//             min-width: 0 !important;
//             box-sizing: border-box !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-action .price-box {
//             width: 100% !important;
//             max-width: 100% !important;
//             box-sizing: border-box !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-action .price-box > table {
//             width: 100% !important;
//             max-width: 100% !important;
//             table-layout: auto !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-action .price-box table td {
//             word-break: break-word !important;
//             overflow-wrap: anywhere !important;
//         }
//         .oil-lubes-page .product-default.product-list .product-action .alert.alert-danger .d-flex {
//             flex-wrap: wrap !important;
//             gap: 6px !important;
//         }

//         /* Sticky bar (Brands / OE Brands) — narrower screens */
//         @media (max-width: 1199.98px) {
//             .oil-lubes-page .product-default.product-list {
//                 grid-template-columns: 200px minmax(0, 1fr) 270px !important;
//                 gap: 15px !important;
//             }
//         }

//         @media (max-width: 991.98px) {
//             .oil-lubes-page .ghx-sticky-bar {
//                 padding: 10px 20px !important;
//             }
//             .oil-lubes-page .product-default.product-list {
//                 grid-template-columns: 170px minmax(0, 1fr) 240px !important;
//                 gap: 12px !important;
//             }
//         }

//         @media (max-width: 767.98px) {
//             .oil-lubes-page .ghx-sticky-bar {
//                 padding: 8px 12px !important;
//                 max-height: 55vh;
//                 overflow-y: auto;
//                 -webkit-overflow-scrolling: touch;
//             }
//             .oil-lubes-page .ghx-sticky-bar .sticky-spacer {
//                 display: none !important;
//             }
//             .oil-lubes-page .carousel-button-group > button {
//                 margin-left: 0 !important;
//                 margin-right: 0 !important;
//             }
//             .oil-lubes-page .oil-lubes-empty-card {
//                 margin: 24px auto;
//                 padding: 24px 18px;
//             }

//             /* Card: single column stack */
//             .oil-lubes-page .product-default.product-list {
//                 grid-template-columns: 1fr !important;
//                 gap: 15px !important;
//             }
//             .oil-lubes-page .product-default.product-list > figure {
//                 max-width: 240px !important;
//                 margin-left: auto !important;
//                 margin-right: auto !important;
//             }
//             .oil-lubes-page .product-default.product-list .product-action {
//                 max-width: 320px !important;
//             }
//         }

//         @media (max-width: 575.98px) {
//             .oil-lubes-page .ghx-sticky-bar {
//                 padding: 6px 10px !important;
//             }
//             .oil-lubes-page .carousel-button-group > button {
//                 top: 4px !important;
//             }
//             .oil-lubes-page .oil-lubes-title {
//                 font-size: 18px !important;
//                 line-height: 1.3 !important;
//             }
//             .oil-lubes-page .oil-lubes-title-sub {
//                 font-size: 12px;
//             }
//             .oil-lubes-page .oil-lubes-empty-card {
//                 padding: 18px 14px;
//                 margin: 16px auto;
//             }
//             .oil-lubes-page .product-default.product-list .product-action {
//                 max-width: 100% !important;
//             }
//         }
//     `;
//     document.head.appendChild(styleElement);
// };

// const isPageReload = () => {
//     try {
//         const entries = performance.getEntriesByType("navigation");
//         if (entries.length > 0) {
//             const type = entries[0].type;
//             return type === "reload" || type === "back_forward";
//         }
//         // eslint-disable-next-line no-restricted-globals
//         return performance.navigation?.type === 1;
//     } catch {
//         return false;
//     }
// };

// // ---------------------------------------------------------------------------
// // Storage helpers
// // ---------------------------------------------------------------------------
// const readSavedOilLubesState = () => {
//     try {
//         const saved = sessionStorage.getItem(OIL_LUBES_FILTER_STORAGE_KEY);
//         return saved ? JSON.parse(saved) : null;
//     } catch (error) {
//         console.error("Error reading saved oil and lubes filters:", error);
//         return null;
//     }
// };

// const writeSavedOilLubesState = (state) => {
//     try {
//         sessionStorage.setItem(
//             OIL_LUBES_FILTER_STORAGE_KEY,
//             JSON.stringify(state)
//         );
//     } catch (error) {
//         console.error("Error saving oil and lubes filter state:", error);
//     }
// };

// const clearSavedOilLubesState = () => {
//     try {
//         sessionStorage.removeItem(OIL_LUBES_FILTER_STORAGE_KEY);
//         localStorage.removeItem("oil_lubes_filter_state_v2");
//     } catch (error) {
//         console.error("Error clearing oil and lubes filter state:", error);
//     }
// };

// // ---------------------------------------------------------------------------
// // Defaults & pure helpers
// // ---------------------------------------------------------------------------
// const emptyFilters = {
//     brands: [],
//     capacity: [],
//     viscosity: [],
//     specification: [],
//     manufacture_brands: [],
//     product_names: [],
// };

// const getProductName = (product) => {
//     if (product === null || product === undefined) return "";
//     if (typeof product === "string") return product.trim();
//     return (
//         product?.ART_PRODUCT_NAME ||
//         product?.PRODUCT_NAME ||
//         product?.PRODUCT_DESC ||
//         ""
//     )
//         .toString()
//         .trim();
// };

// const getProductId = (product) => {
//     if (product === null || product === undefined) return null;
//     if (typeof product !== "object") return null;
//     const raw = product?.LAP_PT_ID ?? product?.PT_ID ?? product?.PRODUCT_ID;
//     if (raw === null || raw === undefined || raw === "") return null;
//     return Number(raw);
// };

// const getProductPTId = (product) => {
//     if (product === null || product === undefined) return null;
//     if (typeof product !== "object") return null;

//     const raw = product?.PT_ID ?? product?.LAP_PT_ID ?? product?.PRODUCT_ID;
//     if (raw === null || raw === undefined || raw === "") return null;

//     const numeric = Number(raw);
//     return Number.isNaN(numeric) ? null : numeric;
// };

// const normalizeBrand = (brand) => {
//     if (brand === null || brand === undefined) return null;

//     if (typeof brand === "string") {
//         const name = brand.trim();
//         return name ? { BRAND_NAME: name, SUP_ID: 0, total_stock: 0 } : null;
//     }

//     const name = (
//         brand.BRAND_NAME ??
//         brand.SUP_BRAND ??
//         brand.SUP_BRAND_NAME ??
//         brand.brand ??
//         brand.value ??
//         brand.name ??
//         ""
//     )
//         .toString()
//         .trim();

//     if (!name) return null;

//     const supId =
//         Number(
//             brand.SUP_ID ??
//             brand.sup_id ??
//             brand.SupplierId ??
//             brand.supplier_id ??
//             0
//         ) || 0;

//     const totalStock =
//         Number(
//             brand.total_stock ??
//             brand.TOTAL_STOCK ??
//             brand.stock ??
//             brand.STOCK ??
//             0
//         ) || 0;

//     return { BRAND_NAME: name, SUP_ID: supId, total_stock: totalStock };
// };

// const sanitizeFilters = (raw) => {
//     const base = raw ? { ...raw } : { ...emptyFilters };
//     const filters = {
//         brands: Array.isArray(base.brands) ? base.brands : [],
//         capacity: Array.isArray(base.capacity) ? base.capacity : [],
//         viscosity: Array.isArray(base.viscosity) ? base.viscosity : [],
//         specification: Array.isArray(base.specification)
//             ? base.specification
//             : [],
//         product_names: Array.isArray(base.product_names)
//             ? base.product_names
//             : [],
//     };

//     if (filters.brands.length > 0 || filters.product_names.length > 0) {
//         filters.viscosity = [];
//     }
//     if (filters.viscosity.length > 1) {
//         filters.viscosity = [filters.viscosity[0]];
//     }

//     return filters;
// };

// // ---------------------------------------------------------------------------
// // Component
// // ---------------------------------------------------------------------------
// const OilLubes = () => {
//     const { business_type, currency, PCID, vehicleType } = useContext(ConfigContext);

//     const isReload = useRef(isPageReload()).current;
//     const savedSnapshot = useRef(
//         isReload ? null : readSavedOilLubesState()
//     ).current;

//     const [products, setProducts] = useState([]);
//     const [shopByGrades, setShopByGrades] = useState([]);

//     const { t } = useTranslation();
//     const dir = localStorage.getItem("dir");
//     const title = "Oils & Lubes";

//     const str_id = 706233;
//     const pt_id = 3;

//     // ----- Filters & selection (restored once, synchronously) -----
//     const [filters, setFilters] = useState(() => sanitizeFilters(savedSnapshot?.filters));
//     const [tempFilters, setTempFilters] = useState(() => sanitizeFilters(savedSnapshot?.tempFilters ?? savedSnapshot?.filters));
//     const [selectedBrands, setSelectedBrands] = useState(() => Array.isArray(savedSnapshot?.selectedBrands) ? savedSnapshot.selectedBrands : []);

//     const [selectedBrandsArray, setSelectedBrandsArray] = useState(() => {
//         if (Array.isArray(savedSnapshot?.selectedBrandsArray)) {
//             return savedSnapshot.selectedBrandsArray;
//         }
//         if (Array.isArray(savedSnapshot?.selectedBrands)) {
//             return savedSnapshot.selectedBrands;
//         }
//         return [];
//     });
//     const [selectedBrandTags, setSelectedBrandTags] = useState(() =>
//         Array.isArray(savedSnapshot?.selectedBrandTags)
//             ? savedSnapshot.selectedBrandTags
//             : []
//     );
//     const [selectedOEBrandsArray, setSelectedOEBrandsArray] = useState(() =>
//         Array.isArray(savedSnapshot?.selectedOEBrandsArray)
//             ? savedSnapshot.selectedOEBrandsArray
//             : []
//     );
//     const [selectedGrades, setSelectedGrades] = useState(() =>
//         Array.isArray(savedSnapshot?.selectedGrades)
//             ? savedSnapshot.selectedGrades
//             : []
//     );
//     const [selectedProductId, setSelectedProductId] = useState(() => {
//         const value = savedSnapshot?.selectedProductId;
//         return value === null || value === undefined ? null : value;
//     });
//     const [openAccordion, setOpenAccordion] = useState(
//         () => savedSnapshot?.openAccordion || "Product"
//     );

//     // ----- Pagination & data state -----
//     const [searchParams, setSearchParams] = useSearchParams();

//     const pageFromUrl = Number(searchParams.get("page")) || 1;
//     const limitFromUrl = Number(searchParams.get("limit")) || 50;

//     const [page, setPage] = useState(() => {
//         const saved = Number(savedSnapshot?.page);
//         return Number.isFinite(saved) && saved > 0 ? saved : pageFromUrl;
//     });
//     const [limit, setLimit] = useState(() => {
//         const saved = Number(savedSnapshot?.limit);
//         return Number.isFinite(saved) && saved > 0 ? saved : limitFromUrl;
//     });

//     const [battery, setBattery] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [gradeLoading, setGradeLoading] = useState(false);

//     const [apiFilters, setApiFilters] = useState({
//         brands: [],
//         capacity: [],
//         viscosity: [],
//         specification: [],
//         manufacture_brands: [],
//     });

//     const [filtersLoading, setFiltersLoading] = useState(false);
//     const [totalPages, setTotalPages] = useState(1);
//     const [totalRecords, setTotalRecords] = useState(0);
//     const [isSticky, setSticky] = useState(false);

//     const [afmBrands, setAfmBrands] = useState([]);
//     const [oeBrands, setOeBrands] = useState([]);

//     const isHydrated = useRef(false);

//     // ----- Brand helpers -----
//     const getSelectedAFMBrands = (selectedArray) => {
//         return (selectedArray || [])
//             .map((item) => ({
//                 BRAND_NAME: item?.BRAND_NAME || item?.SUP_BRAND || "",
//                 SUP_ID: Number(item?.SUP_ID || 0),
//             }))
//             .filter((item) => item.BRAND_NAME && item.SUP_ID > 0);
//     };

//     const getSelectedOEBrands = (selectedArray) => {
//         return (selectedArray || [])
//             .map((item) => {
//                 if (typeof item === "string") return item;
//                 return (
//                     item?.BRAND_NAME ||
//                     item?.SUP_BRAND ||
//                     item?.ART_BRAND_NAME ||
//                     item?.brand_name ||
//                     item?.name ||
//                     ""
//                 );
//             })
//             .map((item) => item?.toString().trim())
//             .filter(Boolean);
//     };

//     // ----- Fetch functions -----
//     const fetchShopByGrades = async () => {
//         try {
//             const response = await axiosGet(`/Parts/GetDepartmentShopByGrade`, {
//                 cri_id: 2467,
//                 vehicleType: Number(vehicleType)
//             });

//             if (response?.data?.success && Array.isArray(response?.data?.data)) {
//                 setShopByGrades(response?.data?.data);
//             } else {
//                 setShopByGrades([]);
//             }
//         } catch (error) {
//             console.log("Fetch Shop By Grades Error:", error);
//             setShopByGrades([]);
//         }
//     };

//     const fetchProducts = async () => {
//         try {
//             const response = await axiosGet("/Parts/GetDepartmentProductsName", {
//                 product_id: 3,
//                 vehicleType: Number(vehicleType)
//             });

//             if (response?.data?.success) {
//                 const productList = Array.isArray(response?.data?.data)
//                     ? response.data.data
//                     : [];
//                 setProducts(productList);
//                 return productList;
//             }
//             setProducts([]);
//             return [];
//         } catch (error) {
//             console.error("Error fetching products:", error);
//             setProducts([]);
//             return [];
//         }
//     };

//     const fetchBatteries = async (
//         selectedFilters = filters,
//         selectedPage = page,
//         afmSelection = selectedBrandsArray,
//         oeSelection = selectedOEBrandsArray,
//         selectedLimit = limit,
//         productList = products,
//         productId = selectedProductId,
//         useGradeLoading = false
//     ) => {
//         try {
//             if (useGradeLoading) {
//                 setGradeLoading(true);
//             } else {
//                 setLoading(true);
//             }

//             const params = {
//                 limit: selectedLimit,
//                 page: selectedPage,
//                 type: business_type,
//                 currency,
//                 str_id,
//                 pc_id: PCID,
//                 vehicleType: Number(vehicleType)
//             };

//             const sidebarAFMBrands = (selectedFilters?.brands || [])
//                 .filter((brand) => Number(brand?.SUP_ID) > 0)
//                 .map((brand) => ({
//                     BRAND_NAME: brand?.BRAND_NAME || "",
//                     SUP_ID: Number(brand?.SUP_ID),
//                 }));

//             const sidebarOEBrands = (selectedFilters?.brands || [])
//                 .filter((brand) => Number(brand?.SUP_ID) === 0)
//                 .map((brand) => brand?.BRAND_NAME)
//                 .filter(Boolean);

//             const carouselAFMBrands = getSelectedAFMBrands(afmSelection);
//             const carouselOEBrands = getSelectedOEBrands(oeSelection);

//             const finalAFMBrands =
//                 carouselAFMBrands.length > 0
//                     ? carouselAFMBrands
//                     : sidebarAFMBrands;
//             const finalOEBrands =
//                 carouselOEBrands.length > 0
//                     ? carouselOEBrands
//                     : sidebarOEBrands;

//             if (finalAFMBrands.length > 0) {
//                 params.selectedBrands = JSON.stringify(finalAFMBrands);
//             }

//             if (finalOEBrands.length > 0) {
//                 params.selectedOEBrands = JSON.stringify(finalOEBrands);
//             }

//             Object.entries(selectedFilters || {}).forEach(([key, values]) => {
//                 if (key === "brands") return;

//                 if (key === "product_names") {
//                     const names = Array.isArray(values) ? values : [];
//                     if (names.length === 0) return;

//                     const ids = Array.from(
//                         new Set(
//                             names
//                                 .map((name) => {
//                                     const product = (productList || []).find(
//                                         (p) => getProductName(p) === name
//                                     );
//                                     return product
//                                         ? getProductId(product)
//                                         : null;
//                                 })
//                                 .filter(
//                                     (id) =>
//                                         id !== null &&
//                                         id !== undefined &&
//                                         id !== ""
//                                 )
//                         )
//                     );

//                     if (ids.length > 0) {
//                         params.product_id = ids;
//                     }
//                     return;
//                 }

//                 if (Array.isArray(values) && values.length > 0) {
//                     params[key] = values;
//                 }
//             });

//             if (
//                 productId !== null &&
//                 productId !== undefined &&
//                 productId !== ""
//             ) {
//                 params.product_id = [productId];
//             }

//             const response = await axiosGet(
//                 "/Parts/GetDepartmentPartsByOilAndLubes",
//                 params
//             );

//             if (response?.data?.success) {
//                 setBattery(
//                     Array.isArray(response?.data?.data)
//                         ? response.data.data
//                         : []
//                 );
//                 setTotalPages(Number(response?.data?.total_pages || 1));
//                 setTotalRecords(Number(response?.data?.total_records || 0));
//                 setPage(Number(response?.data?.page || selectedPage));
//             } else {
//                 setBattery([]);
//                 setTotalPages(1);
//                 setTotalRecords(0);
//             }
//         } catch (error) {
//             console.error("Fetch oil and lubes error:", error);
//             setBattery([]);
//             setTotalPages(1);
//             setTotalRecords(0);
//         } finally {
//             if (useGradeLoading) {
//                 setGradeLoading(false);
//             } else {
//                 setLoading(false);
//             }
//         }
//     };

//     const fetchFilters = async () => {
//         try {
//             setFiltersLoading(true);

//             const response = await axiosGet(
//                 "/Parts/GetDepartmentsByOilAndLubesFilters",
//                 {
//                     pc_id: PCID,
//                     vehicleType: Number(vehicleType)
//                 }
//             );

//             if (response?.data?.success) {
//                 const data = response?.data?.data || {};

//                 const rawBrands = Array.isArray(data?.brands)
//                     ? data.brands
//                     : [];
//                 const brands = rawBrands.map(normalizeBrand).filter(Boolean);

//                 setApiFilters({
//                     brands,
//                     viscosity: Array.isArray(data?.viscosity)
//                         ? data.viscosity
//                         : [],
//                     capacity: [],
//                     specification: [],
//                 });
//             } else {
//                 setApiFilters({
//                     brands: [],
//                     capacity: [],
//                     viscosity: [],
//                     specification: [],
//                     manufacture_brands: [],
//                 });
//             }
//         } catch (error) {
//             console.error("Fetch oil and lubes filters error:", error);
//             setApiFilters({
//                 brands: [],
//                 capacity: [],
//                 viscosity: [],
//                 specification: [],
//                 manufacture_brands: [],
//             });
//         } finally {
//             setFiltersLoading(false);
//         }
//     };

//     const fetchAfmBrands = async () => {
//         try {
//             const response = await axiosGet(`/Parts/GetDepartmentsBrandsCar`, {
//                 pc_id: localStorage.getItem("pc_id"),
//                 str_id: 706233,
//                 currency,
//                 limit,
//                 page: 1,
//                 brands: selectedBrands,
//                 type: "oil",
//                 pt_id,
//                 vehicleType: Number(vehicleType)
//             });

//             setAfmBrands(
//                 response?.data?.success ? response?.data?.data || [] : []
//             );
//         } catch (error) {
//             console.error("Error fetching AFM brands:", error);
//             setAfmBrands([]);
//         }
//     };

//     const fetchOeBrands = async () => {
//         try {
//             const pcId = localStorage.getItem("pc_id");
//             const url = `/Parts/GetDepartmentsOEBrandsCar`;
//             const params = { pt_id };
//             if (pcId) params.pc_id = pcId;

//             const response = await axiosGet(url, params);
//             setOeBrands(
//                 response?.data?.success ? response?.data?.data || [] : []
//             );
//         } catch (error) {
//             console.error("Error fetching OE brands:", error);
//             setOeBrands([]);
//         }
//     };

//     // ----- Handlers -----
//     const GradeSelect = (grade) => {
//         const isSelected = selectedGrades.includes(grade);
//         const newGrades = isSelected ? [] : [grade];

//         setSelectedGrades(newGrades);

//         const clearedFilters = {
//             ...emptyFilters,
//             viscosity: newGrades,
//         };

//         setFilters(clearedFilters);
//         setTempFilters(clearedFilters);
//         setSelectedBrands([]);
//         setSelectedBrandsArray([]);
//         setSelectedBrandTags([]);
//         setSelectedOEBrandsArray([]);
//         setSelectedProductId(null);
//         setPage(1);

//         fetchBatteries(
//             clearedFilters,
//             1,
//             [],
//             [],
//             limit,
//             products,
//             null,
//             true
//         );
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     const handleLimitChange = (newLimit) => {
//         setLimit(newLimit);
//         setPage(1);
//         fetchBatteries(
//             filters,
//             1,
//             selectedBrandsArray,
//             selectedOEBrandsArray,
//             newLimit
//         );
//     };

//     const toggleAccordion = (title) => {
//         setOpenAccordion((prev) => (prev === title ? "" : title));
//     };

//     const toggleFilter = (key, value) => {
//         setTempFilters((prev) => {
//             const currentValues = prev?.[key] || [];
//             const isSelected = currentValues.includes(value);

//             const nextValues = isSelected
//                 ? currentValues.filter((item) => item !== value)
//                 : [...currentValues, value];

//             const updated = {
//                 ...prev,
//                 [key]: nextValues,
//             };

//             if (key === "viscosity" && nextValues.length > 0) {
//                 updated.brands = [];
//                 updated.product_names = [];
//             }

//             if (key === "product_names" && nextValues.length > 0) {
//                 updated.viscosity = [];
//             }

//             return updated;
//         });
//     };

//     const toggleSidebarBrand = (brand) => {
//         const brandName = (brand?.BRAND_NAME || "").toString().trim();
//         const supId = Number(brand?.SUP_ID || 0);
//         if (!brandName) return;

//         setTempFilters((prev) => {
//             const current = prev.brands || [];
//             const exists = current.some(
//                 (b) =>
//                     Number(b?.SUP_ID) === supId &&
//                     b?.BRAND_NAME === brandName
//             );

//             const next = exists
//                 ? current.filter(
//                     (b) =>
//                         !(
//                             Number(b?.SUP_ID) === supId &&
//                             b?.BRAND_NAME === brandName
//                         )
//                 )
//                 : [...current, { BRAND_NAME: brandName, SUP_ID: supId }];

//             return { ...prev, brands: next, viscosity: [] };
//         });
//     };

//     const applyFilters = () => {
//         const selectedFilters = { ...tempFilters };

//         if ((selectedFilters?.brands || []).length > 0) {
//             selectedFilters.viscosity = [];
//         }

//         if ((selectedFilters?.product_names || []).length > 0) {
//             selectedFilters.viscosity = [];
//         }

//         if ((selectedFilters?.viscosity || []).length > 1) {
//             selectedFilters.viscosity = [selectedFilters.viscosity[0]];
//         }

//         const selectedAFM =
//             selectedFilters?.brands?.filter(
//                 (item) => Number(item?.SUP_ID) > 0
//             ) || [];
//         const selectedOE =
//             selectedFilters?.brands?.filter(
//                 (item) => Number(item?.SUP_ID) === 0
//             ) || [];

//         const hasSidebarProductFilter =
//             (selectedFilters?.product_names || []).length > 0;
//         const hasViscosityFilter =
//             (selectedFilters?.viscosity || []).length > 0;

//         const nextProductId =
//             hasSidebarProductFilter || hasViscosityFilter
//                 ? null
//                 : selectedProductId;

//         setFilters(selectedFilters);
//         setSelectedBrands(selectedAFM);
//         setSelectedBrandsArray(selectedAFM);
//         setSelectedOEBrandsArray(getSelectedOEBrands(selectedOE));
//         setSelectedBrandTags(selectedFilters?.brands || []);
//         setSelectedProductId(nextProductId);

//         const gradeValues = (shopByGrades || [])
//             .map((g) => g?.value)
//             .filter((v) => v !== null && v !== undefined);

//         const isGradeValue = (v) =>
//             gradeValues.some((gv) => gv === v || String(gv) === String(v));

//         setSelectedGrades(
//             (selectedFilters?.viscosity || []).filter(isGradeValue)
//         );

//         setPage(1);

//         fetchBatteries(
//             selectedFilters,
//             1,
//             selectedAFM,
//             selectedOE,
//             limit,
//             products,
//             nextProductId
//         );
//     };

//     const clearFilters = () => {
//         const cleared = {
//             brands: [],
//             capacity: [],
//             viscosity: [],
//             specification: [],
//             manufacture_brands: [],
//             product_names: [],
//         };

//         setFilters(cleared);
//         setTempFilters(cleared);
//         setSelectedBrands([]);
//         setSelectedBrandsArray([]);
//         setSelectedBrandTags([]);
//         setSelectedOEBrandsArray([]);
//         setSelectedGrades([]);
//         setSelectedProductId(null);
//         setPage(1);

//         clearSavedOilLubesState();

//         fetchBatteries(cleared, 1, [], [], limit, products, null);
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     const toggleAfmBrand = (brand) => {
//         const supId = Number(brand?.sup_id || brand?.SUP_ID || 0);
//         const brandName = (brand?.sup_brand || brand?.BRAND_NAME || "")
//             .toString()
//             .trim();

//         if (!supId || !brandName) return;

//         const alreadySelected = selectedBrandsArray.some(
//             (item) => Number(item?.SUP_ID) === supId
//         );

//         const newSelectedBrands = alreadySelected
//             ? selectedBrandsArray.filter(
//                 (item) => Number(item?.SUP_ID) !== supId
//             )
//             : [...selectedBrandsArray, { BRAND_NAME: brandName, SUP_ID: supId }];

//         const newFilters = {
//             ...filters,
//             brands: newSelectedBrands,
//             viscosity: [],
//         };

//         setSelectedBrands(newSelectedBrands);
//         setSelectedBrandsArray(newSelectedBrands);
//         setSelectedOEBrandsArray([]);
//         setSelectedBrandTags(newSelectedBrands);
//         setSelectedGrades([]);
//         setFilters(newFilters);
//         setTempFilters((prev) => ({
//             ...prev,
//             brands: newSelectedBrands,
//             viscosity: [],
//         }));
//         setPage(1);

//         fetchBatteries(newFilters, 1, newSelectedBrands, []);
//         window.scrollTo(0, 0);
//     };

//     const handleOEBrandsChange = (value) => {
//         const newBrands = getSelectedOEBrands(value);

//         setSelectedOEBrandsArray(newBrands);
//         setSelectedBrands([]);
//         setSelectedBrandsArray([]);

//         const newOEBrands = newBrands.map((brandName) => ({
//             BRAND_NAME: brandName,
//             SUP_ID: 0,
//         }));

//         setSelectedBrandTags(newOEBrands);

//         const newFilters = { ...filters, brands: newOEBrands, viscosity: [] };

//         setSelectedGrades([]);
//         setFilters(newFilters);
//         setTempFilters((prev) => ({
//             ...prev,
//             brands: newOEBrands,
//             viscosity: [],
//         }));
//         setPage(1);
//         fetchBatteries(newFilters, 1, [], newBrands);
//         window.scrollTo(0, 0);
//     };

//     const handleProductSelect = (product) => {
//         const productId = getProductPTId(product);
//         if (productId === null) return;

//         const isAlreadySelected = selectedProductId === productId;
//         const nextProductId = isAlreadySelected ? null : productId;

//         setSelectedProductId(nextProductId);

//         let nextFilters = filters;
//         let nextTempFilters = tempFilters;

//         if (!isAlreadySelected) {
//             const hadSidebarProduct =
//                 (filters?.product_names || []).length > 0 ||
//                 (tempFilters?.product_names || []).length > 0;
//             const hadViscosity =
//                 (filters?.viscosity || []).length > 0 ||
//                 (tempFilters?.viscosity || []).length > 0;

//             if (hadSidebarProduct || hadViscosity) {
//                 nextFilters = {
//                     ...filters,
//                     product_names: [],
//                     viscosity: [],
//                 };
//                 nextTempFilters = {
//                     ...tempFilters,
//                     product_names: [],
//                     viscosity: [],
//                 };
//                 setFilters(nextFilters);
//                 setTempFilters(nextTempFilters);
//                 setSelectedGrades([]);
//             }
//         }

//         setPage(1);

//         fetchBatteries(
//             nextFilters,
//             1,
//             selectedBrandsArray,
//             selectedOEBrandsArray,
//             limit,
//             products,
//             nextProductId
//         );

//         window.scrollTo(0, 0);
//     };

//     const removeBrandTag = (brand) => {
//         const supId = Number(brand?.SUP_ID || 0);
//         const brandName = (
//             brand?.BRAND_NAME ||
//             brand?.SUP_BRAND ||
//             brand?.ART_BRAND_NAME ||
//             ""
//         )
//             .toString()
//             .trim();

//         if (supId > 0) {
//             toggleAfmBrand({ sup_id: supId, sup_brand: brandName });
//             return;
//         }

//         const currentOE = selectedOEBrandsArray || [];

//         const newOE = currentOE.filter((item) => {
//             const itemName = (
//                 typeof item === "string"
//                     ? item
//                     : item?.BRAND_NAME ||
//                     item?.SUP_BRAND ||
//                     item?.ART_BRAND_NAME ||
//                     item?.brand_name ||
//                     item?.name ||
//                     ""
//             )
//                 .toString()
//                 .trim()
//                 .toLowerCase();

//             return itemName !== brandName.toLowerCase();
//         });

//         handleOEBrandsChange(newOE);
//     };

//     const handlePageChange = (newPage) => {
//         if (newPage < 1 || newPage > totalPages || newPage === page) return;

//         setPage(newPage);
//         fetchBatteries(
//             filters,
//             newPage,
//             selectedBrandsArray,
//             selectedOEBrandsArray
//         );

//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     // ----- Effects -----
//     useEffect(() => {
//         injectOilLubesStyles();
//     }, []);

//     useEffect(() => {
//         fetchShopByGrades();
//     }, []);

//     useEffect(() => {
//         let isMounted = true;

//         const initializeOilLubes = async () => {
//             const snapshot = savedSnapshot;

//             const initialFilters = sanitizeFilters(
//                 snapshot?.filters ?? emptyFilters
//             );
//             const initialTempFilters = sanitizeFilters(
//                 snapshot?.tempFilters ?? snapshot?.filters ?? emptyFilters
//             );

//             const initialSelectedBrands = Array.isArray(
//                 snapshot?.selectedBrands
//             )
//                 ? snapshot.selectedBrands
//                 : [];
//             const initialSelectedBrandsArray = Array.isArray(
//                 snapshot?.selectedBrandsArray
//             )
//                 ? snapshot.selectedBrandsArray
//                 : initialSelectedBrands;
//             const initialSelectedOEBrandsArray = Array.isArray(
//                 snapshot?.selectedOEBrandsArray
//             )
//                 ? snapshot.selectedOEBrandsArray
//                 : [];
//             const initialSelectedBrandTags = Array.isArray(
//                 snapshot?.selectedBrandTags
//             )
//                 ? snapshot.selectedBrandTags
//                 : [];

//             const hasBrandsApplied = initialFilters.brands.length > 0;
//             const hasProductsApplied = initialFilters.product_names.length > 0;

//             let initialSelectedGrades =
//                 hasBrandsApplied || hasProductsApplied
//                     ? []
//                     : Array.isArray(snapshot?.selectedGrades)
//                         ? snapshot.selectedGrades
//                         : [];
//             if (initialSelectedGrades.length > 1) {
//                 initialSelectedGrades = [initialSelectedGrades[0]];
//             }

//             let initialSelectedProductId = snapshot?.selectedProductId ?? null;
//             if (initialFilters.viscosity.length > 0 || hasProductsApplied) {
//                 initialSelectedProductId = null;
//             }

//             const initialOpenAccordion = snapshot?.openAccordion || "Product";
//             const initialPage =
//                 Number(snapshot?.page) > 0
//                     ? Number(snapshot.page)
//                     : pageFromUrl || 1;
//             const initialLimit =
//                 Number(snapshot?.limit) > 0
//                     ? Number(snapshot.limit)
//                     : limitFromUrl || 50;

//             setFilters(initialFilters);
//             setTempFilters(initialTempFilters);
//             setSelectedBrands(initialSelectedBrands);
//             setSelectedBrandsArray(initialSelectedBrandsArray);
//             setSelectedOEBrandsArray(initialSelectedOEBrandsArray);
//             setSelectedBrandTags(initialSelectedBrandTags);
//             setSelectedGrades(initialSelectedGrades);
//             setSelectedProductId(initialSelectedProductId);
//             setOpenAccordion(initialOpenAccordion);
//             setPage(initialPage);
//             setLimit(initialLimit);

//             isHydrated.current = true;

//             const productList = await fetchProducts();
//             if (!isMounted) return;

//             fetchBatteries(
//                 initialFilters,
//                 initialPage,
//                 initialSelectedBrandsArray,
//                 initialSelectedOEBrandsArray,
//                 initialLimit,
//                 productList,
//                 initialSelectedProductId
//             );

//             fetchFilters();
//             fetchAfmBrands();
//             fetchOeBrands();
//         };

//         initializeOilLubes();

//         return () => {
//             isMounted = false;
//         };
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [business_type, currency]);

//     useEffect(() => {
//         if (!isHydrated.current) return;

//         writeSavedOilLubesState({
//             filters,
//             tempFilters,
//             page,
//             limit,
//             selectedBrands,
//             selectedBrandsArray,
//             selectedBrandTags,
//             selectedOEBrandsArray,
//             selectedGrades,
//             selectedProductId,
//             openAccordion,
//         });
//     }, [
//         filters,
//         tempFilters,
//         page,
//         limit,
//         selectedBrands,
//         selectedBrandsArray,
//         selectedBrandTags,
//         selectedOEBrandsArray,
//         selectedGrades,
//         selectedProductId,
//         openAccordion,
//     ]);

//     useEffect(() => {
//         setSearchParams(
//             (previousParams) => {
//                 const params = new URLSearchParams(previousParams);
//                 params.set("page", page);
//                 params.set("limit", limit);
//                 return params;
//             },
//             { replace: true }
//         );
//     }, [page, limit]);

//     const saveScrollPosition = () => {
//         sessionStorage.setItem(OIL_LUBES_SCROLL_KEY, window.scrollY.toString());
//         sessionStorage.setItem(OIL_LUBES_SCROLL_PENDING_KEY, "1");
//     };

//     const hasRestoredScroll = useRef(false);

//     useEffect(() => {
//         if (loading || hasRestoredScroll.current) return;

//         const isPending =
//             sessionStorage.getItem(OIL_LUBES_SCROLL_PENDING_KEY) === "1";
//         if (!isPending) return;

//         const savedPosition = sessionStorage.getItem(OIL_LUBES_SCROLL_KEY);

//         if (savedPosition === null) {
//             sessionStorage.removeItem(OIL_LUBES_SCROLL_PENDING_KEY);
//             return;
//         }

//         const targetPosition = Number(savedPosition);
//         let attempts = 0;

//         const restoreScroll = () => {
//             window.scrollTo(0, targetPosition);
//             attempts++;

//             const reachedPosition =
//                 Math.abs(window.scrollY - targetPosition) <= 2;
//             const reachedPageHeight =
//                 document.documentElement.scrollHeight >=
//                 targetPosition + window.innerHeight;

//             if (reachedPosition || reachedPageHeight || attempts >= 20) {
//                 hasRestoredScroll.current = true;
//                 sessionStorage.removeItem(OIL_LUBES_SCROLL_KEY);
//                 sessionStorage.removeItem(OIL_LUBES_SCROLL_PENDING_KEY);
//                 return;
//             }

//             requestAnimationFrame(restoreScroll);
//         };

//         requestAnimationFrame(restoreScroll);
//     }, [loading, battery.length]);

//     useEffect(() => {
//         const handleScroll = () => {
//             setSticky(window.scrollY > 200);
//         };
//         window.addEventListener("scroll", handleScroll);
//         return () => {
//             window.removeEventListener("scroll", handleScroll);
//         };
//     }, []);

//     // ----- Small inner components -----
//     const BrandsTags = () => {
//         if (!selectedBrandTags?.length) return null;

//         return (
//             <div className="mb-3">
//                 <h6 className="mt-2 mb-2">{t("selected_filters")}</h6>

//                 {selectedBrandTags
//                     .filter(
//                         (item) =>
//                             typeof item === "string" ||
//                             Number(item?.SUP_ID || 0) > 0
//                     )
//                     .map((item, index) => {
//                         const brandName =
//                             typeof item === "string"
//                                 ? item
//                                 : item?.BRAND_NAME ||
//                                 item?.SUP_BRAND ||
//                                 item?.ART_BRAND_NAME ||
//                                 "";

//                         return (
//                             <span
//                                 key={`selected-brand-${brandName}-${index}`}
//                                 onClick={() =>
//                                     removeBrandTag(
//                                         typeof item === "string"
//                                             ? { BRAND_NAME: item, SUP_ID: 0 }
//                                             : item
//                                     )
//                                 }
//                                 className="badge badge-pill mr-4 pt-2 pb-2"
//                                 style={{
//                                     backgroundColor: "#e9e9e9",
//                                     cursor: "pointer",
//                                 }}
//                             >
//                                 {brandName}{" "}
//                                 <i
//                                     className="fas fa-times-circle lightColorText"
//                                     style={{ cursor: "pointer" }}
//                                 />
//                             </span>
//                         );
//                     })}
//             </div>
//         );
//     };

//     const ButtonGroup = ({ next, previous, ...rest }) => {
//         const {
//             carouselState: { currentSlide },
//         } = rest;

//         return (
//             <div className="carousel-button-group">
//                 <button
//                     type="button"
//                     style={{
//                         padding: "2px 6px",
//                         position: "absolute",
//                         left: 0,
//                         top: "8px",
//                         marginLeft: "-40px",
//                     }}
//                     className={`btn btn-outline-dark btn-sm ${currentSlide === 0 ? "disable" : ""
//                         }`}
//                     onClick={() => previous()}
//                 >
//                     <i className="fas fa-chevron-left" />
//                 </button>

//                 <button
//                     type="button"
//                     style={{
//                         padding: "2px 6px",
//                         position: "absolute",
//                         right: 0,
//                         top: "8px",
//                         marginRight: "-10px",
//                     }}
//                     className="btn btn-outline-dark btn-sm"
//                     onClick={() => next()}
//                 >
//                     <i className="fas fa-chevron-right" />
//                 </button>
//             </div>
//         );
//     };

//     const BrandsOptions = () => {
//         if (!afmBrands?.length) return null;

//         const sortedBrands = [...afmBrands].sort(
//             (a, b) =>
//                 Number(
//                     selectedBrandsArray.some(
//                         (item) =>
//                             Number(item?.SUP_ID) === Number(b?.sup_id)
//                     )
//                 ) -
//                 Number(
//                     selectedBrandsArray.some(
//                         (item) =>
//                             Number(item?.SUP_ID) === Number(a?.sup_id)
//                     )
//                 )
//         );

//         return (
//             <div
//                 style={{ position: "relative" }}
//                 className={`prevent-select ${selectedBrandTags?.length ? "mt-2" : ""
//                     }`}
//             >
//                 <Carousel
//                     arrows={false}
//                     renderButtonGroupOutside={afmBrands.length > 10}
//                     customButtonGroup={<ButtonGroup />}
//                     responsive={responsive}
//                     swipeable
//                     draggable
//                     showDots={false}
//                     infinite={false}
//                     autoPlaySpeed={1000}
//                     keyBoardControl
//                     customTransition="all .5"
//                     transitionDuration={500}
//                     containerClass="carousel-container"
//                     dotListClass="custom-dot-list-style"
//                     itemClass="carousel-item-padding-40-px"
//                 >
//                     {sortedBrands.map((brand, index) => {
//                         const supId = Number(
//                             brand?.sup_id || brand?.SUP_ID || 0
//                         );
//                         const brandName = (
//                             brand?.sup_brand ||
//                             brand?.BRAND_NAME ||
//                             ""
//                         )
//                             .toString()
//                             .trim();
//                         const selected = selectedBrandsArray.some(
//                             (item) => Number(item?.SUP_ID) === supId
//                         );

//                         return (
//                             <div
//                                 key={`afm-brand-${supId}-${index}`}
//                                 onClick={() => toggleAfmBrand(brand)}
//                                 style={{
//                                     cursor: "pointer",
//                                     height: "40px",
//                                     width: "80px",
//                                     textAlign: "center",
//                                     border: selected
//                                         ? "2px solid #cc000b"
//                                         : "0px solid #ccc",
//                                 }}
//                             >
//                                 <ImageWithFallback
//                                     src={`${brand?.logo_url}`}
//                                     alt={brandName}
//                                     index={index}
//                                     fallbackText={brandName}
//                                 />
//                             </div>
//                         );
//                     })}
//                 </Carousel>
//             </div>
//         );
//     };

//     // ----- Render -----
//     return (
//         <>
//             {loading ? (
//                 <div style={{ height: "100vh" }}>
//                     <OverlayLoader />
//                 </div>
//             ) : (
//                 <div
//                     className="header-bottom oil-lubes-page"
//                     style={{
//                         borderBottom: "1px solid rgb(226, 226, 226)",
//                         marginBottom: "10px",
//                     }}
//                 >
//                     <Helmet>
//                         <title>{title}</title>
//                     </Helmet>

//                     <div className="container-fluid">
//                         <nav
//                             className="main-nav w-100"
//                             style={{
//                                 textAlign: dir === "rtl" ? "right" : "left",
//                             }}
//                         >
//                             <div className="row justify-content-center">
//                                 <div className="col-12 col-lg-3 mb-3 mb-lg-0">
//                                     <OilLubesFilters
//                                         products={products}
//                                         apiFilters={apiFilters}
//                                         tempFilters={tempFilters}
//                                         openAccordion={openAccordion}
//                                         filtersLoading={filtersLoading}
//                                         getProductName={getProductName}
//                                         getProductId={getProductId}
//                                         toggleAccordion={toggleAccordion}
//                                         toggleFilter={toggleFilter}
//                                         toggleSidebarBrand={toggleSidebarBrand}
//                                         applyFilters={applyFilters}
//                                         clearFilters={clearFilters}
//                                     />
//                                 </div>

//                                 <div className="col-12 col-lg-9">
//                                     <h2
//                                         className="mt-2 oil-lubes-title"
//                                         style={{
//                                             color: "#132530",
//                                             fontFamily:
//                                                 "Montserrat, Arial, sans-serif",
//                                             fontSize: "22px",
//                                             fontWeight: "500",
//                                         }}
//                                     >
//                                         {title}
//                                     </h2>

//                                     <div
//                                         className={
//                                             dir === "rtl" ? "pr-lg-5" : "pl-lg-5"
//                                         }
//                                     >
//                                         {/* ===== Non-sticky labels ===== */}
//                                         <div
//                                             style={{
//                                                 display: isSticky
//                                                     ? "none"
//                                                     : "block",
//                                             }}
//                                         >
//                                             {afmBrands.length > 0 && (
//                                                 <h5 className="text-muted mt-3">
//                                                     Aftermarket Brands
//                                                 </h5>
//                                             )}
//                                             {afmBrands.length > 0 && (
//                                                 <BrandsTags />
//                                             )}
//                                         </div>

//                                         {/* ===== Brands (always mounted) ===== */}
//                                         <div
//                                             className={isSticky ? "ghx-sticky-bar" : ""}
//                                             style={
//                                                 isSticky
//                                                     ? {
//                                                         position: "fixed",
//                                                         top: 0,
//                                                         left: 0,
//                                                         width: "100%",
//                                                         backgroundColor: "#FFF",
//                                                         padding: "10px 50px",
//                                                         boxShadow:
//                                                             "0 2px 4px rgba(0,0,0,0.1)",
//                                                         zIndex: 10000000,
//                                                     }
//                                                     : {}
//                                             }
//                                         >
//                                             <div
//                                                 className={
//                                                     isSticky ? "row align-items-center" : ""
//                                                 }
//                                             >
//                                                 <div
//                                                     className={`sticky-spacer ${isSticky
//                                                         ? "col-12 col-md-4 mb-2 mb-md-0"
//                                                         : ""
//                                                         }`}
//                                                     style={
//                                                         isSticky
//                                                             ? {
//                                                                 color: "#59666e",
//                                                                 fontFamily:
//                                                                     "Montserrat, Arial, sans-serif",
//                                                                 fontSize:
//                                                                     "12px",
//                                                                 fontWeight:
//                                                                     "500",
//                                                                 lineHeight:
//                                                                     "2",
//                                                                 display:
//                                                                     "flex",
//                                                                 alignItems:
//                                                                     "center",
//                                                                 width: "100%",
//                                                                 paddingRight:
//                                                                     "3%",
//                                                             }
//                                                             : {
//                                                                 display:
//                                                                     "none",
//                                                             }
//                                                     }
//                                                 ></div>

//                                                 <div
//                                                     className={isSticky ? "col-12 col-md-8" : ""}
//                                                 >
//                                                     <div
//                                                         className={
//                                                             isSticky
//                                                                 ? "mb-2"
//                                                                 : ""
//                                                         }
//                                                     >
//                                                         {afmBrands.length > 0 && (
//                                                             <BrandsOptions />
//                                                         )}
//                                                     </div>

//                                                     <div
//                                                         className={
//                                                             isSticky
//                                                                 ? ""
//                                                                 : "mt-2"
//                                                         }
//                                                     >
//                                                         <OEBrandsCarousol
//                                                             brandsData={oeBrands}
//                                                             setSelectedOEBrandsArray={setSelectedOEBrandsArray}
//                                                             selectedOEBrandsArray={selectedOEBrandsArray}
//                                                             setPage={setPage}
//                                                             setAFMSelectedBrands={setSelectedBrands}
//                                                             setSelectedBrandsArray={setSelectedBrandsArray}
//                                                             isSticky={isSticky}
//                                                             setSelectedBrandTags={setSelectedBrandTags}
//                                                             onChange={handleOEBrandsChange}
//                                                         />
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         {/* ===== Non-sticky extras ===== */}
//                                         <div
//                                             style={{
//                                                 display: isSticky
//                                                     ? "none"
//                                                     : "block",
//                                             }}
//                                         >
//                                             {Array.isArray(shopByGrades) &&
//                                                 shopByGrades.length > 0 && (
//                                                     <div className="mb-2">
//                                                         <h5 className="text-muted mt-3 mb-2">
//                                                             Shop By Grade
//                                                         </h5>
//                                                         <div
//                                                             style={{
//                                                                 position:
//                                                                     "relative",
//                                                             }}
//                                                         >
//                                                             <ShopByGradesOptions
//                                                                 shopByGrades={shopByGrades}
//                                                                 selectedGrades={selectedGrades}
//                                                                 onGradeSelect={GradeSelect}
//                                                             />

//                                                             {gradeLoading && (
//                                                                 <div
//                                                                     style={{
//                                                                         position:
//                                                                             "absolute",
//                                                                         inset: 0,
//                                                                         background:
//                                                                             "rgba(255,255,255,0.75)",
//                                                                         zIndex: 5,
//                                                                         borderRadius:
//                                                                             "4px",
//                                                                         minHeight:
//                                                                             "80px",
//                                                                         overflow:
//                                                                             "hidden",
//                                                                     }}
//                                                                 >
//                                                                     <OverlayLoader />
//                                                                 </div>
//                                                             )}
//                                                         </div>
//                                                     </div>
//                                                 )}

//                                             {products?.length > 0 && (
//                                                 <div>
//                                                     <h5 className="text-muted mb-1">
//                                                         Products
//                                                     </h5>
//                                                     <OilsLubesProductsImagesOptions
//                                                         products={products}
//                                                         selectedProductId={
//                                                             selectedProductId
//                                                         }
//                                                         onProductSelect={
//                                                             handleProductSelect
//                                                         }
//                                                     />
//                                                 </div>
//                                             )}
//                                         </div>
//                                     </div>

//                                     <div className="row">
//                                         <div className="col-12 pt-4">
//                                             {battery.length > 0 &&
//                                                 t("total_items", {
//                                                     total: totalRecords
//                                                         ? totalRecords
//                                                         : 0,
//                                                 })}
//                                         </div>

//                                         <div className="col-12">
//                                         <div className="row pb-4">
//                                             {battery.length > 0 ? (
//                                                 battery.map((part, index) => {
//                                                     const productSlug = slugify(
//                                                         (
//                                                             part?.PRODUCT_GROUP ||
//                                                             part?.ART_PRODUCT_NAME ||
//                                                             "-"
//                                                         )
//                                                             .replace(/,/g, "")
//                                                             .toLowerCase()
//                                                     );

//                                                     const OE_part_slug =
//                                                         slugify(
//                                                             `${productSlug}`.toLowerCase()
//                                                         ) +
//                                                         "-" +
//                                                         slugify(
//                                                             `${part.ART_SEARCH_NUMBER}`.toLowerCase()
//                                                         ) +
//                                                         `/${part?.ART_SUP_BRAND}`;

//                                                     const part_slug = `${productSlug}-${part.ART_SEARCH_NUMBER}-${part?.ART_SUP_ID}`;

//                                                     const partImg =
//                                                         part.MEDIA_SOURCE
//                                                             ? `${part.MEDIA_SOURCE}`
//                                                             : default_image;

//                                                     return (
//                                                         <div
//                                                             key={`r-part-id-${part.ART_ID}-${index}`}
//                                                             className="col-12"
//                                                         >
//                                                             <PartsHorizontalCard
//                                                                 partImg={partImg}
//                                                                 criteria={part.ARTICLE_CRITERIA_JSON}
//                                                                 url={part.ART_TYPE === "OENumber" ? `/OE-Spare-Parts/Details/${OE_part_slug}` : `/Spare-Parts/Details/${part_slug}`}
//                                                                 id={part.ART_ID}
//                                                                 title={part.PRODUCT_GROUP ?? part?.ART_PRODUCT_NAME}
//                                                                 number={part.ART_ARTICLE_NR}
//                                                                 price={business_type === 1
//                                                                     ? Number(part?.VD_BG_PRICE ?? 0).toFixed(2) : Number(
//                                                                         part?.VD_BB_PRICE ??
//                                                                         0
//                                                                     ).toFixed(
//                                                                         2
//                                                                     )
//                                                                 }
//                                                                 display_price={
//                                                                     part.display_price ??
//                                                                     0
//                                                                 }
//                                                                 mrp={
//                                                                     `${part.VD_PRICE_MRP}` ??
//                                                                     `${part?.stock_price_mrp}` ??
//                                                                     0
//                                                                 }
//                                                                 display_price_mrp={
//                                                                     part.display_price_mrp ??
//                                                                     0
//                                                                 }
//                                                                 qty={
//                                                                     part.VD_QTY
//                                                                 }
//                                                                 imgUrl={partImg}
//                                                                 action={true}
//                                                                 brand={
//                                                                     part.stock_brand_name
//                                                                 }
//                                                                 suplogo={
//                                                                     part.SUP_LOGO_NAME
//                                                                 }
//                                                                 supid={
//                                                                     part.SUP_ID
//                                                                 }
//                                                                 redLabel={`Aftermarket`}
//                                                                 partInfo={
//                                                                     part.ART_INFO
//                                                                 }
//                                                                 pt_intl={
//                                                                     part.PT_INTL
//                                                                 }
//                                                                 art_type={
//                                                                     part.ART_TYPE
//                                                                 }
//                                                                 mfa_id={
//                                                                     part.E_MFA_ID
//                                                                 }
//                                                                 part={part}
//                                                                 SUP_WARRANTY={part?.SUP_WARRANTY}
//                                                                 stock_delivery_days={
//                                                                     part?.stock_delivery_days
//                                                                 }
//                                                                 saveScrollPosition={
//                                                                     saveScrollPosition
//                                                                 }
//                                                             />
//                                                         </div>
//                                                     );
//                                                 })
//                                             ) : (
//                                                 <div
//                                                     className="col-12 d-flex justify-content-center align-items-center"
//                                                 >
//                                                     <div className="card out-of-stock-card oil-lubes-empty-card">
//                                                         <div className="out-of-stock-icon">
//                                                             <i className="fas fa-exclamation-circle"></i>
//                                                         </div>
//                                                         <div className="out-of-stock-title">
//                                                             Temporarily Out of
//                                                             Stock
//                                                         </div>
//                                                         <div className="out-of-stock-text">
//                                                             This part is
//                                                             currently
//                                                             unavailable and will
//                                                             be restocked soon.
//                                                             Our team is updating
//                                                             inventory to make it
//                                                             available shortly.
//                                                             <br />
//                                                             <br />
//                                                             Thank you for your
//                                                             patience. Please
//                                                             check back again
//                                                             soon for updates.
//                                                         </div>
//                                                     </div>

//                                                     <style>
//                                                         {`
//                               .out-of-stock-card {
//                                 border: 1px solid #e0e0e0;
//                                 border-left: 6px solid #ff4b4b;
//                                 border-radius: 12px;
//                                 padding: 35px 30px;
//                                 background: #ffffff;
//                                 box-shadow: 0px 4px 14px rgba(0,0,0,0.07);
//                                 text-align: center;
//                                 max-width: 650px;
//                                 margin: 50px auto;
//                                 font-family: 'Montserrat', Arial, sans-serif;
//                               }
//                               .out-of-stock-icon {
//                                 font-size: 50px;
//                                 color: #ff4b4b;
//                                 margin-bottom: 15px;
//                               }
//                               .out-of-stock-title {
//                                 font-size: 22px;
//                                 font-weight: 600;
//                                 color: #0d1f2a;
//                                 margin-bottom: 12px;
//                               }
//                               .out-of-stock-text {
//                                 font-size: 15px;
//                                 color: #4a5a67;
//                                 line-height: 1.7;
//                                 max-width: 500px;
//                                 margin: 0 auto;
//                               }
//                             `}
//                                                     </style>
//                                                 </div>
//                                             )}
//                                         </div>
//                                         </div>
//                                     </div>

//                                     <BatteriesPagination
//                                         page={page}
//                                         totalPages={totalPages}
//                                         totalRecords={totalRecords}
//                                         limit={limit}
//                                         onPageChange={handlePageChange}
//                                         onLimitChange={handleLimitChange}
//                                     />
//                                 </div>
//                             </div>
//                         </nav>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// };

// export default OilLubes;


// import { useContext, useEffect, useRef, useState } from "react";
// import { ConfigContext } from "../../../Context/ConfigContext";
// import { axiosGet } from "../../../Apis/axiosMethods";
// import "../CarBatteries/Batteries.css";
// import "../../../styles/PartsShared.css";
// import { OverlayLoader } from "../../../Components/Shimmers";
// import { useTranslation } from "react-i18next";
// import { useSearchParams } from "react-router-dom";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import OEBrandsCarousol from "../PartsComponent/OEBrandsCarousol";
// import { ImageWithFallback } from "../../../Components/GlobalFunctions";
// import PartsHorizontalCard from "../../../Components/Cards/PartsHorizontalCard";
// import { Helmet } from "react-helmet";
// import slugify from "slugify";
// import BatteriesPagination from "../../../Components/Table/BatteriesPagination";
// import { default_image } from "../../../Images";
// import ShopByGradesOptions from "./ShopByGradesOptions";
// import { responsive } from "../../../Utils/Cities";
// import OilsLubesProductsImagesOptions from "./OilsLubesProductsImagesOptions";
// import OilLubesFilters from "./OilLubesFilters";

// // ---------------------------------------------------------------------------
// // Storage keys
// // ---------------------------------------------------------------------------
// const OIL_LUBES_FILTER_STORAGE_KEY = "oil_lubes_filter_state_v3";
// const OIL_LUBES_SCROLL_KEY = "oil_lubes_page_scroll";
// const OIL_LUBES_SCROLL_PENDING_KEY = "oil_lubes_scroll_pending";

// const isPageReload = () => {
//     try {
//         const entries = performance.getEntriesByType("navigation");
//         if (entries.length > 0) {
//             const type = entries[0].type;
//             return type === "reload" || type === "back_forward";
//         }
//         // eslint-disable-next-line no-restricted-globals
//         return performance.navigation?.type === 1;
//     } catch {
//         return false;
//     }
// };

// // ---------------------------------------------------------------------------
// // Storage helpers
// // ---------------------------------------------------------------------------
// const readSavedOilLubesState = () => {
//     try {
//         const saved = sessionStorage.getItem(OIL_LUBES_FILTER_STORAGE_KEY);
//         return saved ? JSON.parse(saved) : null;
//     } catch (error) {
//         console.error("Error reading saved oil and lubes filters:", error);
//         return null;
//     }
// };

// const writeSavedOilLubesState = (state) => {
//     try {
//         sessionStorage.setItem(
//             OIL_LUBES_FILTER_STORAGE_KEY,
//             JSON.stringify(state)
//         );
//     } catch (error) {
//         console.error("Error saving oil and lubes filter state:", error);
//     }
// };

// const clearSavedOilLubesState = () => {
//     try {
//         sessionStorage.removeItem(OIL_LUBES_FILTER_STORAGE_KEY);
//         localStorage.removeItem("oil_lubes_filter_state_v2");
//     } catch (error) {
//         console.error("Error clearing oil and lubes filter state:", error);
//     }
// };

// // ---------------------------------------------------------------------------
// // Defaults & pure helpers
// // ---------------------------------------------------------------------------
// const emptyFilters = {
//     brands: [],
//     capacity: [],
//     viscosity: [],
//     specification: [],
//     manufacture_brands: [],
//     product_names: [],
// };

// const getProductName = (product) => {
//     if (product === null || product === undefined) return "";
//     if (typeof product === "string") return product.trim();
//     return (
//         product?.ART_PRODUCT_NAME ||
//         product?.PRODUCT_NAME ||
//         product?.PRODUCT_DESC ||
//         ""
//     )
//         .toString()
//         .trim();
// };

// const getProductId = (product) => {
//     if (product === null || product === undefined) return null;
//     if (typeof product !== "object") return null;
//     const raw = product?.LAP_PT_ID ?? product?.PT_ID ?? product?.PRODUCT_ID;
//     if (raw === null || raw === undefined || raw === "") return null;
//     return Number(raw);
// };

// const getProductPTId = (product) => {
//     if (product === null || product === undefined) return null;
//     if (typeof product !== "object") return null;

//     const raw = product?.PT_ID ?? product?.LAP_PT_ID ?? product?.PRODUCT_ID;
//     if (raw === null || raw === undefined || raw === "") return null;

//     const numeric = Number(raw);
//     return Number.isNaN(numeric) ? null : numeric;
// };

// const normalizeBrand = (brand) => {
//     if (brand === null || brand === undefined) return null;

//     if (typeof brand === "string") {
//         const name = brand.trim();
//         return name ? { BRAND_NAME: name, SUP_ID: 0, total_stock: 0 } : null;
//     }

//     const name = (
//         brand.BRAND_NAME ??
//         brand.SUP_BRAND ??
//         brand.SUP_BRAND_NAME ??
//         brand.brand ??
//         brand.value ??
//         brand.name ??
//         ""
//     )
//         .toString()
//         .trim();

//     if (!name) return null;

//     const supId =
//         Number(
//             brand.SUP_ID ??
//             brand.sup_id ??
//             brand.SupplierId ??
//             brand.supplier_id ??
//             0
//         ) || 0;

//     const totalStock =
//         Number(
//             brand.total_stock ??
//             brand.TOTAL_STOCK ??
//             brand.stock ??
//             brand.STOCK ??
//             0
//         ) || 0;

//     return { BRAND_NAME: name, SUP_ID: supId, total_stock: totalStock };
// };

// const sanitizeFilters = (raw) => {
//     const base = raw ? { ...raw } : { ...emptyFilters };
//     const filters = {
//         brands: Array.isArray(base.brands) ? base.brands : [],
//         capacity: Array.isArray(base.capacity) ? base.capacity : [],
//         viscosity: Array.isArray(base.viscosity) ? base.viscosity : [],
//         specification: Array.isArray(base.specification)
//             ? base.specification
//             : [],
//         product_names: Array.isArray(base.product_names)
//             ? base.product_names
//             : [],
//     };

//     if (filters.brands.length > 0 || filters.product_names.length > 0) {
//         filters.viscosity = [];
//     }
//     if (filters.viscosity.length > 1) {
//         filters.viscosity = [filters.viscosity[0]];
//     }

//     return filters;
// };

// // ---------------------------------------------------------------------------
// // Component
// // ---------------------------------------------------------------------------
// const OilLubes = () => {
//     const { business_type, currency, PCID, vehicleType } = useContext(ConfigContext);

//     const isReload = useRef(isPageReload()).current;
//     const savedSnapshot = useRef(
//         isReload ? null : readSavedOilLubesState()
//     ).current;

//     const [products, setProducts] = useState([]);
//     const [shopByGrades, setShopByGrades] = useState([]);

//     const { t } = useTranslation();
//     const dir = localStorage.getItem("dir");
//     const title = "Oils & Lubes";

//     const str_id = 706233;
//     const pt_id = 3;

//     // ----- Filters & selection (restored once, synchronously) -----
//     const [filters, setFilters] = useState(() => sanitizeFilters(savedSnapshot?.filters));
//     const [tempFilters, setTempFilters] = useState(() => sanitizeFilters(savedSnapshot?.tempFilters ?? savedSnapshot?.filters));
//     const [selectedBrands, setSelectedBrands] = useState(() => Array.isArray(savedSnapshot?.selectedBrands) ? savedSnapshot.selectedBrands : []);

//     const [selectedBrandsArray, setSelectedBrandsArray] = useState(() => {
//         if (Array.isArray(savedSnapshot?.selectedBrandsArray)) {
//             return savedSnapshot.selectedBrandsArray;
//         }
//         if (Array.isArray(savedSnapshot?.selectedBrands)) {
//             return savedSnapshot.selectedBrands;
//         }
//         return [];
//     });
//     const [selectedBrandTags, setSelectedBrandTags] = useState(() =>
//         Array.isArray(savedSnapshot?.selectedBrandTags)
//             ? savedSnapshot.selectedBrandTags
//             : []
//     );
//     const [selectedOEBrandsArray, setSelectedOEBrandsArray] = useState(() =>
//         Array.isArray(savedSnapshot?.selectedOEBrandsArray)
//             ? savedSnapshot.selectedOEBrandsArray
//             : []
//     );
//     const [selectedGrades, setSelectedGrades] = useState(() =>
//         Array.isArray(savedSnapshot?.selectedGrades)
//             ? savedSnapshot.selectedGrades
//             : []
//     );
//     const [selectedProductId, setSelectedProductId] = useState(() => {
//         const value = savedSnapshot?.selectedProductId;
//         return value === null || value === undefined ? null : value;
//     });
//     const [openAccordion, setOpenAccordion] = useState(
//         () => savedSnapshot?.openAccordion || "Product"
//     );

//     // ----- Pagination & data state -----
//     const [searchParams, setSearchParams] = useSearchParams();

//     const pageFromUrl = Number(searchParams.get("page")) || 1;
//     const limitFromUrl = Number(searchParams.get("limit")) || 50;

//     const [page, setPage] = useState(() => {
//         const saved = Number(savedSnapshot?.page);
//         return Number.isFinite(saved) && saved > 0 ? saved : pageFromUrl;
//     });
//     const [limit, setLimit] = useState(() => {
//         const saved = Number(savedSnapshot?.limit);
//         return Number.isFinite(saved) && saved > 0 ? saved : limitFromUrl;
//     });

//     const [battery, setBattery] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [gradeLoading, setGradeLoading] = useState(false);

//     const [apiFilters, setApiFilters] = useState({
//         brands: [],
//         capacity: [],
//         viscosity: [],
//         specification: [],
//         manufacture_brands: [],
//     });

//     const [filtersLoading, setFiltersLoading] = useState(false);
//     const [totalPages, setTotalPages] = useState(1);
//     const [totalRecords, setTotalRecords] = useState(0);
//     const [isSticky, setSticky] = useState(false);

//     const [afmBrands, setAfmBrands] = useState([]);
//     const [oeBrands, setOeBrands] = useState([]);

//     const isHydrated = useRef(false);

//     // ----- Brand helpers -----
//     const getSelectedAFMBrands = (selectedArray) => {
//         return (selectedArray || [])
//             .map((item) => ({
//                 BRAND_NAME: item?.BRAND_NAME || item?.SUP_BRAND || "",
//                 SUP_ID: Number(item?.SUP_ID || 0),
//             }))
//             .filter((item) => item.BRAND_NAME && item.SUP_ID > 0);
//     };

//     const getSelectedOEBrands = (selectedArray) => {
//         return (selectedArray || [])
//             .map((item) => {
//                 if (typeof item === "string") return item;
//                 return (
//                     item?.BRAND_NAME ||
//                     item?.SUP_BRAND ||
//                     item?.ART_BRAND_NAME ||
//                     item?.brand_name ||
//                     item?.name ||
//                     ""
//                 );
//             })
//             .map((item) => item?.toString().trim())
//             .filter(Boolean);
//     };

//     // ----- Fetch functions -----
//     const fetchShopByGrades = async () => {
//         try {
//             const response = await axiosGet(`/Parts/GetDepartmentShopByGrade`, {
//                 cri_id: 2467,
//                 vehicleType: Number(vehicleType)
//             });

//             if (response?.data?.success && Array.isArray(response?.data?.data)) {
//                 setShopByGrades(response?.data?.data);
//             } else {
//                 setShopByGrades([]);
//             }
//         } catch (error) {
//             console.log("Fetch Shop By Grades Error:", error);
//             setShopByGrades([]);
//         }
//     };

//     const fetchProducts = async () => {
//         try {
//             const response = await axiosGet("/Parts/GetDepartmentProductsName", {
//                 product_id: 3,
//                 vehicleType: Number(vehicleType)
//             });

//             if (response?.data?.success) {
//                 const productList = Array.isArray(response?.data?.data)
//                     ? response.data.data
//                     : [];
//                 setProducts(productList);
//                 return productList;
//             }
//             setProducts([]);
//             return [];
//         } catch (error) {
//             console.error("Error fetching products:", error);
//             setProducts([]);
//             return [];
//         }
//     };

//     const fetchBatteries = async (
//         selectedFilters = filters,
//         selectedPage = page,
//         afmSelection = selectedBrandsArray,
//         oeSelection = selectedOEBrandsArray,
//         selectedLimit = limit,
//         productList = products,
//         productId = selectedProductId,
//         useGradeLoading = false
//     ) => {
//         try {
//             if (useGradeLoading) {
//                 setGradeLoading(true);
//             } else {
//                 setLoading(true);
//             }

//             const params = {
//                 limit: selectedLimit,
//                 page: selectedPage,
//                 type: business_type,
//                 currency,
//                 str_id,
//                 pc_id: PCID,
//                 vehicleType: Number(vehicleType)
//             };

//             const sidebarAFMBrands = (selectedFilters?.brands || [])
//                 .filter((brand) => Number(brand?.SUP_ID) > 0)
//                 .map((brand) => ({
//                     BRAND_NAME: brand?.BRAND_NAME || "",
//                     SUP_ID: Number(brand?.SUP_ID),
//                 }));

//             const sidebarOEBrands = (selectedFilters?.brands || [])
//                 .filter((brand) => Number(brand?.SUP_ID) === 0)
//                 .map((brand) => brand?.BRAND_NAME)
//                 .filter(Boolean);

//             const carouselAFMBrands = getSelectedAFMBrands(afmSelection);
//             const carouselOEBrands = getSelectedOEBrands(oeSelection);

//             const finalAFMBrands =
//                 carouselAFMBrands.length > 0
//                     ? carouselAFMBrands
//                     : sidebarAFMBrands;
//             const finalOEBrands =
//                 carouselOEBrands.length > 0
//                     ? carouselOEBrands
//                     : sidebarOEBrands;

//             if (finalAFMBrands.length > 0) {
//                 params.selectedBrands = JSON.stringify(finalAFMBrands);
//             }

//             if (finalOEBrands.length > 0) {
//                 params.selectedOEBrands = JSON.stringify(finalOEBrands);
//             }

//             Object.entries(selectedFilters || {}).forEach(([key, values]) => {
//                 if (key === "brands") return;

//                 if (key === "product_names") {
//                     const names = Array.isArray(values) ? values : [];
//                     if (names.length === 0) return;

//                     const ids = Array.from(
//                         new Set(
//                             names
//                                 .map((name) => {
//                                     const product = (productList || []).find(
//                                         (p) => getProductName(p) === name
//                                     );
//                                     return product
//                                         ? getProductId(product)
//                                         : null;
//                                 })
//                                 .filter(
//                                     (id) =>
//                                         id !== null &&
//                                         id !== undefined &&
//                                         id !== ""
//                                 )
//                         )
//                     );

//                     if (ids.length > 0) {
//                         params.product_id = ids;
//                     }
//                     return;
//                 }

//                 if (Array.isArray(values) && values.length > 0) {
//                     params[key] = values;
//                 }
//             });

//             if (
//                 productId !== null &&
//                 productId !== undefined &&
//                 productId !== ""
//             ) {
//                 params.product_id = [productId];
//             }

//             const response = await axiosGet(
//                 "/Parts/GetDepartmentPartsByOilAndLubes",
//                 params
//             );

//             if (response?.data?.success) {
//                 setBattery(
//                     Array.isArray(response?.data?.data)
//                         ? response.data.data
//                         : []
//                 );
//                 setTotalPages(Number(response?.data?.total_pages || 1));
//                 setTotalRecords(Number(response?.data?.total_records || 0));
//                 setPage(Number(response?.data?.page || selectedPage));
//             } else {
//                 setBattery([]);
//                 setTotalPages(1);
//                 setTotalRecords(0);
//             }
//         } catch (error) {
//             console.error("Fetch oil and lubes error:", error);
//             setBattery([]);
//             setTotalPages(1);
//             setTotalRecords(0);
//         } finally {
//             if (useGradeLoading) {
//                 setGradeLoading(false);
//             } else {
//                 setLoading(false);
//             }
//         }
//     };

//     const fetchFilters = async () => {
//         try {
//             setFiltersLoading(true);

//             const response = await axiosGet(
//                 "/Parts/GetDepartmentsByOilAndLubesFilters",
//                 {
//                     pc_id: PCID,
//                     vehicleType: Number(vehicleType)
//                 }
//             );

//             if (response?.data?.success) {
//                 const data = response?.data?.data || {};

//                 const rawBrands = Array.isArray(data?.brands)
//                     ? data.brands
//                     : [];
//                 const brands = rawBrands.map(normalizeBrand).filter(Boolean);

//                 setApiFilters({
//                     brands,
//                     viscosity: Array.isArray(data?.viscosity)
//                         ? data.viscosity
//                         : [],
//                     capacity: [],
//                     specification: [],
//                 });
//             } else {
//                 setApiFilters({
//                     brands: [],
//                     capacity: [],
//                     viscosity: [],
//                     specification: [],
//                     manufacture_brands: [],
//                 });
//             }
//         } catch (error) {
//             console.error("Fetch oil and lubes filters error:", error);
//             setApiFilters({
//                 brands: [],
//                 capacity: [],
//                 viscosity: [],
//                 specification: [],
//                 manufacture_brands: [],
//             });
//         } finally {
//             setFiltersLoading(false);
//         }
//     };

//     const fetchAfmBrands = async () => {
//         try {
//             const response = await axiosGet(`/Parts/GetDepartmentsBrandsCar`, {
//                 pc_id: localStorage.getItem("pc_id"),
//                 str_id: 706233,
//                 currency,
//                 limit,
//                 page: 1,
//                 brands: selectedBrands,
//                 type: "oil",
//                 pt_id,
//                 vehicleType: Number(vehicleType)
//             });

//             setAfmBrands(
//                 response?.data?.success ? response?.data?.data || [] : []
//             );
//         } catch (error) {
//             console.error("Error fetching AFM brands:", error);
//             setAfmBrands([]);
//         }
//     };

//     const fetchOeBrands = async () => {
//         try {
//             const pcId = localStorage.getItem("pc_id");
//             const url = `/Parts/GetDepartmentsOEBrandsCar`;
//             const params = { pt_id, vehicleType };
//             if (pcId) params.pc_id = pcId;

//             const response = await axiosGet(url, params);
//             setOeBrands(
//                 response?.data?.success ? response?.data?.data || [] : []
//             );
//         } catch (error) {
//             console.error("Error fetching OE brands:", error);
//             setOeBrands([]);
//         }
//     };

//     // ----- Handlers -----
//     const GradeSelect = (grade) => {
//         const isSelected = selectedGrades.includes(grade);
//         const newGrades = isSelected ? [] : [grade];

//         setSelectedGrades(newGrades);

//         const clearedFilters = {
//             ...emptyFilters,
//             viscosity: newGrades,
//         };

//         setFilters(clearedFilters);
//         setTempFilters(clearedFilters);
//         setSelectedBrands([]);
//         setSelectedBrandsArray([]);
//         setSelectedBrandTags([]);
//         setSelectedOEBrandsArray([]);
//         setSelectedProductId(null);
//         setPage(1);

//         fetchBatteries(
//             clearedFilters,
//             1,
//             [],
//             [],
//             limit,
//             products,
//             null,
//             true
//         );
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     const handleLimitChange = (newLimit) => {
//         setLimit(newLimit);
//         setPage(1);
//         fetchBatteries(
//             filters,
//             1,
//             selectedBrandsArray,
//             selectedOEBrandsArray,
//             newLimit
//         );
//     };

//     const toggleAccordion = (title) => {
//         setOpenAccordion((prev) => (prev === title ? "" : title));
//     };

//     const toggleFilter = (key, value) => {
//         setTempFilters((prev) => {
//             const currentValues = prev?.[key] || [];
//             const isSelected = currentValues.includes(value);

//             const nextValues = isSelected
//                 ? currentValues.filter((item) => item !== value)
//                 : [...currentValues, value];

//             const updated = {
//                 ...prev,
//                 [key]: nextValues,
//             };

//             if (key === "viscosity" && nextValues.length > 0) {
//                 updated.brands = [];
//                 updated.product_names = [];
//             }

//             if (key === "product_names" && nextValues.length > 0) {
//                 updated.viscosity = [];
//             }

//             return updated;
//         });
//     };

//     const toggleSidebarBrand = (brand) => {
//         const brandName = (brand?.BRAND_NAME || "").toString().trim();
//         const supId = Number(brand?.SUP_ID || 0);
//         if (!brandName) return;

//         setTempFilters((prev) => {
//             const current = prev.brands || [];
//             const exists = current.some(
//                 (b) =>
//                     Number(b?.SUP_ID) === supId &&
//                     b?.BRAND_NAME === brandName
//             );

//             const next = exists
//                 ? current.filter(
//                     (b) =>
//                         !(
//                             Number(b?.SUP_ID) === supId &&
//                             b?.BRAND_NAME === brandName
//                         )
//                 )
//                 : [...current, { BRAND_NAME: brandName, SUP_ID: supId }];

//             return { ...prev, brands: next, viscosity: [] };
//         });
//     };

//     const applyFilters = () => {
//         const selectedFilters = { ...tempFilters };

//         if ((selectedFilters?.brands || []).length > 0) {
//             selectedFilters.viscosity = [];
//         }

//         if ((selectedFilters?.product_names || []).length > 0) {
//             selectedFilters.viscosity = [];
//         }

//         if ((selectedFilters?.viscosity || []).length > 1) {
//             selectedFilters.viscosity = [selectedFilters.viscosity[0]];
//         }

//         const selectedAFM =
//             selectedFilters?.brands?.filter(
//                 (item) => Number(item?.SUP_ID) > 0
//             ) || [];
//         const selectedOE =
//             selectedFilters?.brands?.filter(
//                 (item) => Number(item?.SUP_ID) === 0
//             ) || [];

//         const hasSidebarProductFilter =
//             (selectedFilters?.product_names || []).length > 0;
//         const hasViscosityFilter =
//             (selectedFilters?.viscosity || []).length > 0;

//         const nextProductId =
//             hasSidebarProductFilter || hasViscosityFilter
//                 ? null
//                 : selectedProductId;

//         setFilters(selectedFilters);
//         setSelectedBrands(selectedAFM);
//         setSelectedBrandsArray(selectedAFM);
//         setSelectedOEBrandsArray(getSelectedOEBrands(selectedOE));
//         setSelectedBrandTags(selectedFilters?.brands || []);
//         setSelectedProductId(nextProductId);

//         const gradeValues = (shopByGrades || [])
//             .map((g) => g?.value)
//             .filter((v) => v !== null && v !== undefined);

//         const isGradeValue = (v) =>
//             gradeValues.some((gv) => gv === v || String(gv) === String(v));

//         setSelectedGrades(
//             (selectedFilters?.viscosity || []).filter(isGradeValue)
//         );

//         setPage(1);

//         fetchBatteries(
//             selectedFilters,
//             1,
//             selectedAFM,
//             selectedOE,
//             limit,
//             products,
//             nextProductId
//         );
//     };

//     const clearFilters = () => {
//         const cleared = {
//             brands: [],
//             capacity: [],
//             viscosity: [],
//             specification: [],
//             manufacture_brands: [],
//             product_names: [],
//         };

//         setFilters(cleared);
//         setTempFilters(cleared);
//         setSelectedBrands([]);
//         setSelectedBrandsArray([]);
//         setSelectedBrandTags([]);
//         setSelectedOEBrandsArray([]);
//         setSelectedGrades([]);
//         setSelectedProductId(null);
//         setPage(1);

//         clearSavedOilLubesState();

//         fetchBatteries(cleared, 1, [], [], limit, products, null);
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     const toggleAfmBrand = (brand) => {
//         const supId = Number(brand?.sup_id || brand?.SUP_ID || 0);
//         const brandName = (brand?.sup_brand || brand?.BRAND_NAME || "")
//             .toString()
//             .trim();

//         if (!supId || !brandName) return;

//         const alreadySelected = selectedBrandsArray.some(
//             (item) => Number(item?.SUP_ID) === supId
//         );

//         const newSelectedBrands = alreadySelected
//             ? selectedBrandsArray.filter(
//                 (item) => Number(item?.SUP_ID) !== supId
//             )
//             : [...selectedBrandsArray, { BRAND_NAME: brandName, SUP_ID: supId }];

//         const newFilters = {
//             ...filters,
//             brands: newSelectedBrands,
//             viscosity: [],
//         };

//         setSelectedBrands(newSelectedBrands);
//         setSelectedBrandsArray(newSelectedBrands);
//         setSelectedOEBrandsArray([]);
//         setSelectedBrandTags(newSelectedBrands);
//         setSelectedGrades([]);
//         setFilters(newFilters);
//         setTempFilters((prev) => ({
//             ...prev,
//             brands: newSelectedBrands,
//             viscosity: [],
//         }));
//         setPage(1);

//         fetchBatteries(newFilters, 1, newSelectedBrands, []);
//         window.scrollTo(0, 0);
//     };

//     const handleOEBrandsChange = (value) => {
//         const newBrands = getSelectedOEBrands(value);

//         setSelectedOEBrandsArray(newBrands);
//         setSelectedBrands([]);
//         setSelectedBrandsArray([]);

//         const newOEBrands = newBrands.map((brandName) => ({
//             BRAND_NAME: brandName,
//             SUP_ID: 0,
//         }));

//         setSelectedBrandTags(newOEBrands);

//         const newFilters = { ...filters, brands: newOEBrands, viscosity: [] };

//         setSelectedGrades([]);
//         setFilters(newFilters);
//         setTempFilters((prev) => ({
//             ...prev,
//             brands: newOEBrands,
//             viscosity: [],
//         }));
//         setPage(1);
//         fetchBatteries(newFilters, 1, [], newBrands);
//         window.scrollTo(0, 0);
//     };

//     const handleProductSelect = (product) => {
//         const productId = getProductPTId(product);
//         if (productId === null) return;

//         const isAlreadySelected = selectedProductId === productId;
//         const nextProductId = isAlreadySelected ? null : productId;

//         setSelectedProductId(nextProductId);

//         let nextFilters = filters;
//         let nextTempFilters = tempFilters;

//         if (!isAlreadySelected) {
//             const hadSidebarProduct =
//                 (filters?.product_names || []).length > 0 ||
//                 (tempFilters?.product_names || []).length > 0;
//             const hadViscosity =
//                 (filters?.viscosity || []).length > 0 ||
//                 (tempFilters?.viscosity || []).length > 0;

//             if (hadSidebarProduct || hadViscosity) {
//                 nextFilters = {
//                     ...filters,
//                     product_names: [],
//                     viscosity: [],
//                 };
//                 nextTempFilters = {
//                     ...tempFilters,
//                     product_names: [],
//                     viscosity: [],
//                 };
//                 setFilters(nextFilters);
//                 setTempFilters(nextTempFilters);
//                 setSelectedGrades([]);
//             }
//         }

//         setPage(1);

//         fetchBatteries(
//             nextFilters,
//             1,
//             selectedBrandsArray,
//             selectedOEBrandsArray,
//             limit,
//             products,
//             nextProductId
//         );

//         window.scrollTo(0, 0);
//     };

//     const removeBrandTag = (brand) => {
//         const supId = Number(brand?.SUP_ID || 0);
//         const brandName = (
//             brand?.BRAND_NAME ||
//             brand?.SUP_BRAND ||
//             brand?.ART_BRAND_NAME ||
//             ""
//         )
//             .toString()
//             .trim();

//         if (supId > 0) {
//             toggleAfmBrand({ sup_id: supId, sup_brand: brandName });
//             return;
//         }

//         const currentOE = selectedOEBrandsArray || [];

//         const newOE = currentOE.filter((item) => {
//             const itemName = (
//                 typeof item === "string"
//                     ? item
//                     : item?.BRAND_NAME ||
//                     item?.SUP_BRAND ||
//                     item?.ART_BRAND_NAME ||
//                     item?.brand_name ||
//                     item?.name ||
//                     ""
//             )
//                 .toString()
//                 .trim()
//                 .toLowerCase();

//             return itemName !== brandName.toLowerCase();
//         });

//         handleOEBrandsChange(newOE);
//     };

//     const handlePageChange = (newPage) => {
//         if (newPage < 1 || newPage > totalPages || newPage === page) return;

//         setPage(newPage);
//         fetchBatteries(
//             filters,
//             newPage,
//             selectedBrandsArray,
//             selectedOEBrandsArray
//         );

//         window.scrollTo({ top: 0, behavior: "smooth" });
//     };

//     // ----- Effects -----
//     useEffect(() => {
//         fetchShopByGrades();
//     }, []);

//     useEffect(() => {
//         let isMounted = true;

//         const initializeOilLubes = async () => {
//             const snapshot = savedSnapshot;

//             const initialFilters = sanitizeFilters(
//                 snapshot?.filters ?? emptyFilters
//             );
//             const initialTempFilters = sanitizeFilters(
//                 snapshot?.tempFilters ?? snapshot?.filters ?? emptyFilters
//             );

//             const initialSelectedBrands = Array.isArray(
//                 snapshot?.selectedBrands
//             )
//                 ? snapshot.selectedBrands
//                 : [];
//             const initialSelectedBrandsArray = Array.isArray(
//                 snapshot?.selectedBrandsArray
//             )
//                 ? snapshot.selectedBrandsArray
//                 : initialSelectedBrands;
//             const initialSelectedOEBrandsArray = Array.isArray(
//                 snapshot?.selectedOEBrandsArray
//             )
//                 ? snapshot.selectedOEBrandsArray
//                 : [];
//             const initialSelectedBrandTags = Array.isArray(
//                 snapshot?.selectedBrandTags
//             )
//                 ? snapshot.selectedBrandTags
//                 : [];

//             const hasBrandsApplied = initialFilters.brands.length > 0;
//             const hasProductsApplied = initialFilters.product_names.length > 0;

//             let initialSelectedGrades =
//                 hasBrandsApplied || hasProductsApplied
//                     ? []
//                     : Array.isArray(snapshot?.selectedGrades)
//                         ? snapshot.selectedGrades
//                         : [];
//             if (initialSelectedGrades.length > 1) {
//                 initialSelectedGrades = [initialSelectedGrades[0]];
//             }

//             let initialSelectedProductId = snapshot?.selectedProductId ?? null;
//             if (initialFilters.viscosity.length > 0 || hasProductsApplied) {
//                 initialSelectedProductId = null;
//             }

//             const initialOpenAccordion = snapshot?.openAccordion || "Product";
//             const initialPage =
//                 Number(snapshot?.page) > 0
//                     ? Number(snapshot.page)
//                     : pageFromUrl || 1;
//             const initialLimit =
//                 Number(snapshot?.limit) > 0
//                     ? Number(snapshot.limit)
//                     : limitFromUrl || 50;

//             setFilters(initialFilters);
//             setTempFilters(initialTempFilters);
//             setSelectedBrands(initialSelectedBrands);
//             setSelectedBrandsArray(initialSelectedBrandsArray);
//             setSelectedOEBrandsArray(initialSelectedOEBrandsArray);
//             setSelectedBrandTags(initialSelectedBrandTags);
//             setSelectedGrades(initialSelectedGrades);
//             setSelectedProductId(initialSelectedProductId);
//             setOpenAccordion(initialOpenAccordion);
//             setPage(initialPage);
//             setLimit(initialLimit);

//             isHydrated.current = true;

//             const productList = await fetchProducts();
//             if (!isMounted) return;

//             fetchBatteries(
//                 initialFilters,
//                 initialPage,
//                 initialSelectedBrandsArray,
//                 initialSelectedOEBrandsArray,
//                 initialLimit,
//                 productList,
//                 initialSelectedProductId
//             );

//             fetchFilters();
//             fetchAfmBrands();
//             fetchOeBrands();
//         };

//         initializeOilLubes();

//         return () => {
//             isMounted = false;
//         };
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [business_type, currency]);

//     useEffect(() => {
//         if (!isHydrated.current) return;

//         writeSavedOilLubesState({
//             filters,
//             tempFilters,
//             page,
//             limit,
//             selectedBrands,
//             selectedBrandsArray,
//             selectedBrandTags,
//             selectedOEBrandsArray,
//             selectedGrades,
//             selectedProductId,
//             openAccordion,
//         });
//     }, [
//         filters,
//         tempFilters,
//         page,
//         limit,
//         selectedBrands,
//         selectedBrandsArray,
//         selectedBrandTags,
//         selectedOEBrandsArray,
//         selectedGrades,
//         selectedProductId,
//         openAccordion,
//     ]);

//     useEffect(() => {
//         setSearchParams(
//             (previousParams) => {
//                 const params = new URLSearchParams(previousParams);
//                 params.set("page", page);
//                 params.set("limit", limit);
//                 return params;
//             },
//             { replace: true }
//         );
//     }, [page, limit]);

//     const saveScrollPosition = () => {
//         sessionStorage.setItem(OIL_LUBES_SCROLL_KEY, window.scrollY.toString());
//         sessionStorage.setItem(OIL_LUBES_SCROLL_PENDING_KEY, "1");
//     };

//     const hasRestoredScroll = useRef(false);

//     useEffect(() => {
//         if (loading || hasRestoredScroll.current) return;

//         const isPending =
//             sessionStorage.getItem(OIL_LUBES_SCROLL_PENDING_KEY) === "1";
//         if (!isPending) return;

//         const savedPosition = sessionStorage.getItem(OIL_LUBES_SCROLL_KEY);

//         if (savedPosition === null) {
//             sessionStorage.removeItem(OIL_LUBES_SCROLL_PENDING_KEY);
//             return;
//         }

//         const targetPosition = Number(savedPosition);
//         let attempts = 0;

//         const restoreScroll = () => {
//             window.scrollTo(0, targetPosition);
//             attempts++;

//             const reachedPosition =
//                 Math.abs(window.scrollY - targetPosition) <= 2;
//             const reachedPageHeight =
//                 document.documentElement.scrollHeight >=
//                 targetPosition + window.innerHeight;

//             if (reachedPosition || reachedPageHeight || attempts >= 20) {
//                 hasRestoredScroll.current = true;
//                 sessionStorage.removeItem(OIL_LUBES_SCROLL_KEY);
//                 sessionStorage.removeItem(OIL_LUBES_SCROLL_PENDING_KEY);
//                 return;
//             }

//             requestAnimationFrame(restoreScroll);
//         };

//         requestAnimationFrame(restoreScroll);
//     }, [loading, battery.length]);

//     useEffect(() => {
//         const handleScroll = () => {
//             setSticky(window.scrollY > 200);
//         };
//         window.addEventListener("scroll", handleScroll);
//         return () => {
//             window.removeEventListener("scroll", handleScroll);
//         };
//     }, []);

//     // ----- Small inner components -----
//     const BrandsTags = () => {
//         if (!selectedBrandTags?.length) return null;

//         return (
//             <div className="mb-3">
//                 <h6 className="mt-2 mb-2">{t("selected_filters")}</h6>

//                 {selectedBrandTags
//                     .filter(
//                         (item) =>
//                             typeof item === "string" ||
//                             Number(item?.SUP_ID || 0) > 0
//                     )
//                     .map((item, index) => {
//                         const brandName =
//                             typeof item === "string"
//                                 ? item
//                                 : item?.BRAND_NAME ||
//                                 item?.SUP_BRAND ||
//                                 item?.ART_BRAND_NAME ||
//                                 "";

//                         return (
//                             <span
//                                 key={`selected-brand-${brandName}-${index}`}
//                                 onClick={() =>
//                                     removeBrandTag(
//                                         typeof item === "string"
//                                             ? { BRAND_NAME: item, SUP_ID: 0 }
//                                             : item
//                                     )
//                                 }
//                                 className="badge badge-pill mr-4 pt-2 pb-2"
//                                 style={{
//                                     backgroundColor: "#e9e9e9",
//                                     cursor: "pointer",
//                                 }}
//                             >
//                                 {brandName}{" "}
//                                 <i
//                                     className="fas fa-times-circle lightColorText"
//                                     style={{ cursor: "pointer" }}
//                                 />
//                             </span>
//                         );
//                     })}
//             </div>
//         );
//     };

//     const ButtonGroup = ({ next, previous, ...rest }) => {
//         const {
//             carouselState: { currentSlide },
//         } = rest;

//         return (
//             <div className="carousel-button-group">
//                 <button
//                     type="button"
//                     style={{
//                         padding: "2px 6px",
//                         position: "absolute",
//                         left: 0,
//                         top: "8px",
//                         marginLeft: "-40px",
//                     }}
//                     className={`btn btn-outline-dark btn-sm ${currentSlide === 0 ? "disable" : ""
//                         }`}
//                     onClick={() => previous()}
//                 >
//                     <i className="fas fa-chevron-left" />
//                 </button>

//                 <button
//                     type="button"
//                     style={{
//                         padding: "2px 6px",
//                         position: "absolute",
//                         right: 0,
//                         top: "8px",
//                         marginRight: "-10px",
//                     }}
//                     className="btn btn-outline-dark btn-sm"
//                     onClick={() => next()}
//                 >
//                     <i className="fas fa-chevron-right" />
//                 </button>
//             </div>
//         );
//     };

//     const BrandsOptions = () => {
//         if (!afmBrands?.length) return null;

//         const sortedBrands = [...afmBrands].sort(
//             (a, b) =>
//                 Number(
//                     selectedBrandsArray.some(
//                         (item) =>
//                             Number(item?.SUP_ID) === Number(b?.sup_id)
//                     )
//                 ) -
//                 Number(
//                     selectedBrandsArray.some(
//                         (item) =>
//                             Number(item?.SUP_ID) === Number(a?.sup_id)
//                     )
//                 )
//         );

//         return (
//             <div
//                 style={{ position: "relative" }}
//                 className={`prevent-select ${selectedBrandTags?.length ? "mt-2" : ""
//                     }`}
//             >
//                 <Carousel
//                     arrows={false}
//                     renderButtonGroupOutside={afmBrands.length > 10}
//                     customButtonGroup={<ButtonGroup />}
//                     responsive={responsive}
//                     swipeable
//                     draggable
//                     showDots={false}
//                     infinite={false}
//                     autoPlaySpeed={1000}
//                     keyBoardControl
//                     customTransition="all .5"
//                     transitionDuration={500}
//                     containerClass="carousel-container"
//                     dotListClass="custom-dot-list-style"
//                     itemClass="carousel-item-padding-40-px"
//                 >
//                     {sortedBrands.map((brand, index) => {
//                         const supId = Number(
//                             brand?.sup_id || brand?.SUP_ID || 0
//                         );
//                         const brandName = (
//                             brand?.sup_brand ||
//                             brand?.BRAND_NAME ||
//                             ""
//                         )
//                             .toString()
//                             .trim();
//                         const selected = selectedBrandsArray.some(
//                             (item) => Number(item?.SUP_ID) === supId
//                         );

//                         return (
//                             <div
//                                 key={`afm-brand-${supId}-${index}`}
//                                 onClick={() => toggleAfmBrand(brand)}
//                                 style={{
//                                     cursor: "pointer",
//                                     height: "40px",
//                                     width: "80px",
//                                     textAlign: "center",
//                                     border: selected
//                                         ? "2px solid #cc000b"
//                                         : "0px solid #ccc",
//                                 }}
//                             >
//                                 <ImageWithFallback
//                                     src={`${brand?.logo_url}`}
//                                     alt={brandName}
//                                     index={index}
//                                     fallbackText={brandName}
//                                 />
//                             </div>
//                         );
//                     })}
//                 </Carousel>
//             </div>
//         );
//     };

//     // ----- Render -----
//     return (
//         <>
//             {loading ? (
//                 <div style={{ height: "100vh" }}>
//                     <OverlayLoader />
//                 </div>
//             ) : (
//                 <div
//                     className="header-bottom oil-lubes-page"
//                     style={{
//                         borderBottom: "1px solid rgb(226, 226, 226)",
//                         marginBottom: "10px",
//                     }}
//                 >
//                     <Helmet>
//                         <title>{title}</title>
//                     </Helmet>

//                     <div className="container-fluid">
//                         <nav
//                             className="main-nav w-100"
//                             style={{
//                                 textAlign: dir === "rtl" ? "right" : "left",
//                             }}
//                         >
//                             <div className="row justify-content-center">
//                                 <div className="col-12 col-lg-3 mb-3 mb-lg-0">
//                                     <OilLubesFilters
//                                         products={products}
//                                         apiFilters={apiFilters}
//                                         tempFilters={tempFilters}
//                                         openAccordion={openAccordion}
//                                         filtersLoading={filtersLoading}
//                                         getProductName={getProductName}
//                                         getProductId={getProductId}
//                                         toggleAccordion={toggleAccordion}
//                                         toggleFilter={toggleFilter}
//                                         toggleSidebarBrand={toggleSidebarBrand}
//                                         applyFilters={applyFilters}
//                                         clearFilters={clearFilters}
//                                     />
//                                 </div>

//                                 <div className="col-12 col-lg-9">
//                                     <h2
//                                         className="mt-2 oil-lubes-title"
//                                         style={{
//                                             color: "#132530",
//                                             fontFamily:
//                                                 "Montserrat, Arial, sans-serif",
//                                             fontSize: "22px",
//                                             fontWeight: "500",
//                                         }}
//                                     >
//                                         {title}
//                                     </h2>

//                                     <div
//                                         className={
//                                             dir === "rtl" ? "pr-lg-5" : "pl-lg-5"
//                                         }
//                                     >
//                                         {/* ===== Non-sticky labels ===== */}
//                                         <div
//                                             style={{
//                                                 display: isSticky
//                                                     ? "none"
//                                                     : "block",
//                                             }}
//                                         >
//                                             {afmBrands.length > 0 && (
//                                                 <h5 className="text-muted mt-3">
//                                                     Aftermarket Brands
//                                                 </h5>
//                                             )}
//                                             {afmBrands.length > 0 && (
//                                                 <BrandsTags />
//                                             )}
//                                         </div>

//                                         {/* ===== Brands (always mounted) ===== */}
//                                         <div
//                                             className={isSticky ? "ghx-sticky-bar" : ""}
//                                             style={
//                                                 isSticky
//                                                     ? {
//                                                         position: "fixed",
//                                                         top: 0,
//                                                         left: 0,
//                                                         width: "100%",
//                                                         backgroundColor: "#FFF",
//                                                         padding: "10px 50px",
//                                                         boxShadow:
//                                                             "0 2px 4px rgba(0,0,0,0.1)",
//                                                         zIndex: 10000000,
//                                                     }
//                                                     : {}
//                                             }
//                                         >
//                                             <div
//                                                 className={
//                                                     isSticky ? "row align-items-center" : ""
//                                                 }
//                                             >
//                                                 <div
//                                                     className={`sticky-spacer ${isSticky
//                                                         ? "col-12 col-md-4 mb-2 mb-md-0"
//                                                         : ""
//                                                         }`}
//                                                     style={
//                                                         isSticky
//                                                             ? {
//                                                                 color: "#59666e",
//                                                                 fontFamily:
//                                                                     "Montserrat, Arial, sans-serif",
//                                                                 fontSize:
//                                                                     "12px",
//                                                                 fontWeight:
//                                                                     "500",
//                                                                 lineHeight:
//                                                                     "2",
//                                                                 display:
//                                                                     "flex",
//                                                                 alignItems:
//                                                                     "center",
//                                                                 width: "100%",
//                                                                 paddingRight:
//                                                                     "3%",
//                                                             }
//                                                             : {
//                                                                 display:
//                                                                     "none",
//                                                             }
//                                                     }
//                                                 ></div>

//                                                 <div
//                                                     className={isSticky ? "col-12 col-md-8" : ""}
//                                                 >
//                                                     <div
//                                                         className={
//                                                             isSticky
//                                                                 ? "mb-2"
//                                                                 : ""
//                                                         }
//                                                     >
//                                                         {afmBrands.length > 0 && (
//                                                             <BrandsOptions />
//                                                         )}
//                                                     </div>

//                                                     <div
//                                                         className={
//                                                             isSticky
//                                                                 ? ""
//                                                                 : "mt-2"
//                                                         }
//                                                     >
//                                                         <OEBrandsCarousol
//                                                             brandsData={oeBrands}
//                                                             setSelectedOEBrandsArray={setSelectedOEBrandsArray}
//                                                             selectedOEBrandsArray={selectedOEBrandsArray}
//                                                             setPage={setPage}
//                                                             setAFMSelectedBrands={setSelectedBrands}
//                                                             setSelectedBrandsArray={setSelectedBrandsArray}
//                                                             isSticky={isSticky}
//                                                             setSelectedBrandTags={setSelectedBrandTags}
//                                                             onChange={handleOEBrandsChange}
//                                                         />
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         {/* ===== Non-sticky extras ===== */}
//                                         <div
//                                             style={{
//                                                 display: isSticky
//                                                     ? "none"
//                                                     : "block",
//                                             }}
//                                         >
//                                             {Array.isArray(shopByGrades) &&
//                                                 shopByGrades.length > 0 && (
//                                                     <div className="mb-2">
//                                                         <h5 className="text-muted mt-3 mb-2">
//                                                             Shop By Grade
//                                                         </h5>
//                                                         <div
//                                                             style={{
//                                                                 position:
//                                                                     "relative",
//                                                             }}
//                                                         >
//                                                             <ShopByGradesOptions
//                                                                 shopByGrades={shopByGrades}
//                                                                 selectedGrades={selectedGrades}
//                                                                 onGradeSelect={GradeSelect}
//                                                             />

//                                                             {gradeLoading && (
//                                                                 <div
//                                                                     style={{
//                                                                         position:
//                                                                             "absolute",
//                                                                         inset: 0,
//                                                                         background:
//                                                                             "rgba(255,255,255,0.75)",
//                                                                         zIndex: 5,
//                                                                         borderRadius:
//                                                                             "4px",
//                                                                         minHeight:
//                                                                             "80px",
//                                                                         overflow:
//                                                                             "hidden",
//                                                                     }}
//                                                                 >
//                                                                     <OverlayLoader />
//                                                                 </div>
//                                                             )}
//                                                         </div>
//                                                     </div>
//                                                 )}

//                                             {products?.length > 0 && (
//                                                 <div>
//                                                     <h5 className="text-muted mb-1">
//                                                         Products
//                                                     </h5>
//                                                     <OilsLubesProductsImagesOptions
//                                                         products={products}
//                                                         selectedProductId={
//                                                             selectedProductId
//                                                         }
//                                                         onProductSelect={
//                                                             handleProductSelect
//                                                         }
//                                                     />
//                                                 </div>
//                                             )}
//                                         </div>
//                                     </div>

//                                     <div className="row">
//                                         <div className="col-12 pt-4">
//                                             {battery.length > 0 &&
//                                                 t("total_items", {
//                                                     total: totalRecords
//                                                         ? totalRecords
//                                                         : 0,
//                                                 })}
//                                         </div>

//                                         <div className="col-12">
//                                             <div className="row pb-4">
//                                                 {battery.length > 0 ? (
//                                                     battery.map((part, index) => {
//                                                         const productSlug = slugify(
//                                                             (
//                                                                 part?.PRODUCT_GROUP ||
//                                                                 part?.ART_PRODUCT_NAME ||
//                                                                 "-"
//                                                             )
//                                                                 .replace(/,/g, "")
//                                                                 .toLowerCase()
//                                                         );

//                                                         const OE_part_slug =
//                                                             slugify(
//                                                                 `${productSlug}`.toLowerCase()
//                                                             ) +
//                                                             "-" +
//                                                             slugify(
//                                                                 `${part.ART_SEARCH_NUMBER}`.toLowerCase()
//                                                             ) +
//                                                             `/${part?.ART_SUP_BRAND}`;

//                                                         const part_slug = `${productSlug}-${part.ART_SEARCH_NUMBER}-${part?.ART_SUP_ID}`;

//                                                         const partImg =
//                                                             part.MEDIA_SOURCE
//                                                                 ? `${part.MEDIA_SOURCE}`
//                                                                 : default_image;

//                                                         return (
//                                                             <div
//                                                                 key={`r-part-id-${part.ART_ID}-${index}`}
//                                                                 className="col-12"
//                                                             >
//                                                                 <PartsHorizontalCard
//                                                                     partImg={partImg}
//                                                                     criteria={part.ARTICLE_CRITERIA_JSON}
//                                                                     url={part.ART_TYPE === "OENumber" ? `/OE-Spare-Parts/Details/${OE_part_slug}` : `/Spare-Parts/Details/${part_slug}`}
//                                                                     id={part.ART_ID}
//                                                                     title={part.PRODUCT_GROUP ?? part?.ART_PRODUCT_NAME}
//                                                                     number={part.ART_ARTICLE_NR}
//                                                                     price={business_type === 1
//                                                                         ? Number(part?.VD_BG_PRICE ?? 0).toFixed(2) : Number(
//                                                                             part?.VD_BB_PRICE ??
//                                                                             0
//                                                                         ).toFixed(
//                                                                             2
//                                                                         )
//                                                                     }
//                                                                     display_price={
//                                                                         part.display_price ??
//                                                                         0
//                                                                     }
//                                                                     mrp={
//                                                                         `${part.VD_PRICE_MRP}` ??
//                                                                         `${part?.stock_price_mrp}` ??
//                                                                         0
//                                                                     }
//                                                                     display_price_mrp={
//                                                                         part.display_price_mrp ??
//                                                                         0
//                                                                     }
//                                                                     qty={
//                                                                         part.VD_QTY
//                                                                     }
//                                                                     imgUrl={partImg}
//                                                                     action={true}
//                                                                     brand={
//                                                                         part.stock_brand_name
//                                                                     }
//                                                                     suplogo={
//                                                                         part.SUP_LOGO_NAME
//                                                                     }
//                                                                     supid={
//                                                                         part.SUP_ID
//                                                                     }
//                                                                     redLabel={`Aftermarket`}
//                                                                     partInfo={
//                                                                         part.ART_INFO
//                                                                     }
//                                                                     pt_intl={
//                                                                         part.PT_INTL
//                                                                     }
//                                                                     art_type={
//                                                                         part.ART_TYPE
//                                                                     }
//                                                                     mfa_id={
//                                                                         part.E_MFA_ID
//                                                                     }
//                                                                     part={part}
//                                                                     SUP_WARRANTY={part?.SUP_WARRANTY}
//                                                                     stock_delivery_days={
//                                                                         part?.stock_delivery_days
//                                                                     }
//                                                                     saveScrollPosition={
//                                                                         saveScrollPosition
//                                                                     }
//                                                                 />
//                                                             </div>
//                                                         );
//                                                     })
//                                                 ) : (
//                                                     <div
//                                                         className="col-12 d-flex justify-content-center align-items-center"
//                                                     >
//                                                         <div className="card out-of-stock-card oil-lubes-empty-card">
//                                                             <div className="out-of-stock-icon">
//                                                                 <i className="fas fa-exclamation-circle"></i>
//                                                             </div>
//                                                             <div className="out-of-stock-title">
//                                                                 Temporarily Out of
//                                                                 Stock
//                                                             </div>
//                                                             <div className="out-of-stock-text">
//                                                                 This part is
//                                                                 currently
//                                                                 unavailable and will
//                                                                 be restocked soon.
//                                                                 Our team is updating
//                                                                 inventory to make it
//                                                                 available shortly.
//                                                                 <br />
//                                                                 <br />
//                                                                 Thank you for your
//                                                                 patience. Please
//                                                                 check back again
//                                                                 soon for updates.
//                                                             </div>
//                                                         </div>

//                                                         <style>
//                                                             {`
//                               .out-of-stock-card {
//                                 border: 1px solid #e0e0e0;
//                                 border-left: 6px solid #ff4b4b;
//                                 border-radius: 12px;
//                                 padding: 35px 30px;
//                                 background: #ffffff;
//                                 box-shadow: 0px 4px 14px rgba(0,0,0,0.07);
//                                 text-align: center;
//                                 max-width: 650px;
//                                 margin: 50px auto;
//                                 font-family: 'Montserrat', Arial, sans-serif;
//                               }
//                               .out-of-stock-icon {
//                                 font-size: 50px;
//                                 color: #ff4b4b;
//                                 margin-bottom: 15px;
//                               }
//                               .out-of-stock-title {
//                                 font-size: 22px;
//                                 font-weight: 600;
//                                 color: #0d1f2a;
//                                 margin-bottom: 12px;
//                               }
//                               .out-of-stock-text {
//                                 font-size: 15px;
//                                 color: #4a5a67;
//                                 line-height: 1.7;
//                                 max-width: 500px;
//                                 margin: 0 auto;
//                               }
//                             `}
//                                                         </style>
//                                                     </div>
//                                                 )}
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <BatteriesPagination
//                                         page={page}
//                                         totalPages={totalPages}
//                                         totalRecords={totalRecords}
//                                         limit={limit}
//                                         onPageChange={handlePageChange}
//                                         onLimitChange={handleLimitChange}
//                                     />
//                                 </div>
//                             </div>
//                         </nav>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// };

// export default OilLubes;




import { useContext, useEffect, useRef, useState } from "react";
import { ConfigContext } from "../../../Context/ConfigContext";
import { axiosGet } from "../../../Apis/axiosMethods";
import "../CarBatteries/Batteries.css";
import "../../../styles/PartsShared.css";
import { OverlayLoader } from "../../../Components/Shimmers";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import OEBrandsCarousol from "../PartsComponent/OEBrandsCarousol";
import { ImageWithFallback } from "../../../Components/GlobalFunctions";
import PartsHorizontalCard from "../../../Components/Cards/PartsHorizontalCard";
import { Helmet } from "react-helmet";
import slugify from "slugify";
import BatteriesPagination from "../../../Components/Table/BatteriesPagination";
import { default_image } from "../../../Images";
import ShopByGradesOptions from "./ShopByGradesOptions";
import { responsive } from "../../../Utils/Cities";
import OilsLubesProductsImagesOptions from "./OilsLubesProductsImagesOptions";
import OilLubesFilters from "./OilLubesFilters";

const OIL_LUBES_FILTER_STORAGE_KEY = "oil_lubes_filter_state_v3";
const OIL_LUBES_SCROLL_KEY = "oil_lubes_page_scroll";
const OIL_LUBES_SCROLL_PENDING_KEY = "oil_lubes_scroll_pending";

const isPageReload = () => {
    try {
        const entries = performance.getEntriesByType("navigation");

        if (entries.length > 0) {
            const type = entries[0].type;
            return type === "reload" || type === "back_forward";
        }

        return performance.navigation?.type === 1;
    } catch {
        return false;
    }
};

const readSavedOilLubesState = () => {
    try {
        const saved = sessionStorage.getItem(OIL_LUBES_FILTER_STORAGE_KEY);
        return saved ? JSON.parse(saved) : null;
    } catch (error) {
        console.error("Error reading saved oil and lubes filters:", error);
        return null;
    }
};

const writeSavedOilLubesState = (state) => {
    try {
        sessionStorage.setItem(
            OIL_LUBES_FILTER_STORAGE_KEY,
            JSON.stringify(state)
        );
    } catch (error) {
        console.error("Error saving oil and lubes filter state:", error);
    }
};

const clearSavedOilLubesState = () => {
    try {
        sessionStorage.removeItem(OIL_LUBES_FILTER_STORAGE_KEY);
        localStorage.removeItem("oil_lubes_filter_state_v2");
    } catch (error) {
        console.error("Error clearing oil and lubes filter state:", error);
    }
};

const emptyFilters = {
    brands: [],
    capacity: [],
    viscosity: [],
    specification: [],
    manufacture_brands: [],
    product_names: [],
};

const getProductName = (product) => {
    if (product === null || product === undefined) return "";
    if (typeof product === "string") return product.trim();

    return (
        product?.ART_PRODUCT_NAME ||
        product?.PRODUCT_NAME ||
        product?.PRODUCT_DESC ||
        ""
    ).toString().trim();
};

const getProductId = (product) => {
    if (!product || typeof product !== "object") return null;

    const raw = product?.LAP_PT_ID ?? product?.PT_ID ?? product?.PRODUCT_ID;

    if (raw === null || raw === undefined || raw === "") return null;

    return Number(raw);
};

const getProductPTId = (product) => {
    if (!product || typeof product !== "object") return null;

    const raw = product?.PT_ID ?? product?.LAP_PT_ID ?? product?.PRODUCT_ID;

    if (raw === null || raw === undefined || raw === "") return null;

    const numeric = Number(raw);
    return Number.isNaN(numeric) ? null : numeric;
};

const normalizeBrand = (brand) => {
    if (brand === null || brand === undefined) return null;

    if (typeof brand === "string") {
        const name = brand.trim();

        return name
            ? { BRAND_NAME: name, SUP_ID: 0, total_stock: 0 }
            : null;
    }

    const name = (
        brand.BRAND_NAME ??
        brand.SUP_BRAND ??
        brand.SUP_BRAND_NAME ??
        brand.brand ??
        brand.value ??
        brand.name ??
        ""
    ).toString().trim();

    if (!name) return null;

    const supId =
        Number(
            brand.SUP_ID ??
            brand.sup_id ??
            brand.SupplierId ??
            brand.supplier_id ??
            0
        ) || 0;

    const totalStock =
        Number(
            brand.total_stock ??
            brand.TOTAL_STOCK ??
            brand.stock ??
            brand.STOCK ??
            0
        ) || 0;

    return {
        BRAND_NAME: name,
        SUP_ID: supId,
        total_stock: totalStock,
    };
};

const sanitizeFilters = (raw) => {
    const base = raw ? { ...raw } : { ...emptyFilters };

    const filters = {
        brands: Array.isArray(base.brands) ? base.brands : [],
        capacity: Array.isArray(base.capacity) ? base.capacity : [],
        viscosity: Array.isArray(base.viscosity) ? base.viscosity : [],
        specification: Array.isArray(base.specification)
            ? base.specification
            : [],
        product_names: Array.isArray(base.product_names)
            ? base.product_names
            : [],
    };

    if (filters.brands.length > 0 || filters.product_names.length > 0) {
        filters.viscosity = [];
    }

    if (filters.viscosity.length > 1) {
        filters.viscosity = [filters.viscosity[0]];
    }

    return filters;
};

const OilLubes = () => {
    const { business_type, currency, PCID, vehicleType } =
        useContext(ConfigContext);

    const isReload = useRef(isPageReload()).current;

    const savedSnapshot = useRef(
        isReload ? null : readSavedOilLubesState()
    ).current;

    const [products, setProducts] = useState([]);
    const [shopByGrades, setShopByGrades] = useState([]);

    const { t } = useTranslation();

    const dir = localStorage.getItem("dir");
    const title = "Oils & Lubes";

    const str_id = 706233;
    const pt_id = 3;

    const [filters, setFilters] = useState(() =>
        sanitizeFilters(savedSnapshot?.filters)
    );

    const [tempFilters, setTempFilters] = useState(() =>
        sanitizeFilters(
            savedSnapshot?.tempFilters ?? savedSnapshot?.filters
        )
    );

    const [selectedBrands, setSelectedBrands] = useState(() =>
        Array.isArray(savedSnapshot?.selectedBrands)
            ? savedSnapshot.selectedBrands
            : []
    );

    const [selectedBrandsArray, setSelectedBrandsArray] = useState(() => {
        if (Array.isArray(savedSnapshot?.selectedBrandsArray)) {
            return savedSnapshot.selectedBrandsArray;
        }

        if (Array.isArray(savedSnapshot?.selectedBrands)) {
            return savedSnapshot.selectedBrands;
        }

        return [];
    });

    const [selectedBrandTags, setSelectedBrandTags] = useState(() =>
        Array.isArray(savedSnapshot?.selectedBrandTags)
            ? savedSnapshot.selectedBrandTags
            : []
    );

    const [selectedOEBrandsArray, setSelectedOEBrandsArray] = useState(() =>
        Array.isArray(savedSnapshot?.selectedOEBrandsArray)
            ? savedSnapshot.selectedOEBrandsArray
            : []
    );

    const [selectedGrades, setSelectedGrades] = useState(() =>
        Array.isArray(savedSnapshot?.selectedGrades)
            ? savedSnapshot.selectedGrades
            : []
    );

    const [selectedProductId, setSelectedProductId] = useState(() => {
        const value = savedSnapshot?.selectedProductId;
        return value === null || value === undefined ? null : value;
    });

    const [openAccordion, setOpenAccordion] = useState(
        () => savedSnapshot?.openAccordion || "Product"
    );

    const [searchParams, setSearchParams] = useSearchParams();

    const pageFromUrl = Number(searchParams.get("page")) || 1;
    const limitFromUrl = Number(searchParams.get("limit")) || 50;

    const [page, setPage] = useState(() => {
        const saved = Number(savedSnapshot?.page);

        return Number.isFinite(saved) && saved > 0
            ? saved
            : pageFromUrl;
    });

    const [limit, setLimit] = useState(() => {
        const saved = Number(savedSnapshot?.limit);

        return Number.isFinite(saved) && saved > 0
            ? saved
            : limitFromUrl;
    });

    const [battery, setBattery] = useState([]);
    const [loading, setLoading] = useState(true);
    const [gradeLoading, setGradeLoading] = useState(false);

    const [apiFilters, setApiFilters] = useState({
        brands: [],
        capacity: [],
        viscosity: [],
        specification: [],
        manufacture_brands: [],
    });

    const [filtersLoading, setFiltersLoading] = useState(false);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const [isSticky, setSticky] = useState(false);

    const [afmBrands, setAfmBrands] = useState([]);
    const [oeBrands, setOeBrands] = useState([]);

    const isHydrated = useRef(false);
    const hasRestoredScroll = useRef(false);

    const hasParts = battery.length > 0;

    const getSelectedAFMBrands = (selectedArray) => {
        return (selectedArray || [])
            .map((item) => ({
                BRAND_NAME: item?.BRAND_NAME || item?.SUP_BRAND || "",
                SUP_ID: Number(item?.SUP_ID || 0),
            }))
            .filter((item) => item.BRAND_NAME && item.SUP_ID > 0);
    };

    const getSelectedOEBrands = (selectedArray) => {
        return (selectedArray || [])
            .map((item) => {
                if (typeof item === "string") return item;

                return (
                    item?.BRAND_NAME ||
                    item?.SUP_BRAND ||
                    item?.ART_BRAND_NAME ||
                    item?.brand_name ||
                    item?.name ||
                    ""
                );
            })
            .map((item) => item?.toString().trim())
            .filter(Boolean);
    };

    const fetchShopByGrades = async () => {
        try {
            const response = await axiosGet(
                "/Parts/GetDepartmentShopByGrade",
                {
                    cri_id: 2467,
                    vehicleType: Number(vehicleType),
                }
            );

            if (
                response?.data?.success &&
                Array.isArray(response?.data?.data)
            ) {
                setShopByGrades(response.data.data);
            } else {
                setShopByGrades([]);
            }
        } catch (error) {
            console.log("Fetch Shop By Grades Error:", error);
            setShopByGrades([]);
        }
    };

    const fetchProducts = async () => {
        try {
            const response = await axiosGet(
                "/Parts/GetDepartmentProductsName",
                {
                    product_id: 3,
                    vehicleType: Number(vehicleType),
                }
            );

            if (response?.data?.success) {
                const productList = Array.isArray(response?.data?.data)
                    ? response.data.data
                    : [];

                setProducts(productList);

                return productList;
            }

            setProducts([]);
            return [];
        } catch (error) {
            console.error("Error fetching products:", error);
            setProducts([]);
            return [];
        }
    };

    const fetchBatteries = async (
        selectedFilters = filters,
        selectedPage = page,
        afmSelection = selectedBrandsArray,
        oeSelection = selectedOEBrandsArray,
        selectedLimit = limit,
        productList = products,
        productId = selectedProductId,
        useGradeLoading = false
    ) => {
        try {
            if (useGradeLoading) {
                setGradeLoading(true);
            } else {
                setLoading(true);
            }

            const params = {
                limit: selectedLimit,
                page: selectedPage,
                type: business_type,
                currency,
                str_id,
                pc_id: PCID,
                vehicleType: Number(vehicleType),
            };

            const sidebarAFMBrands = (selectedFilters?.brands || [])
                .filter((brand) => Number(brand?.SUP_ID) > 0)
                .map((brand) => ({
                    BRAND_NAME: brand?.BRAND_NAME || "",
                    SUP_ID: Number(brand?.SUP_ID),
                }));

            const sidebarOEBrands = (selectedFilters?.brands || [])
                .filter((brand) => Number(brand?.SUP_ID) === 0)
                .map((brand) => brand?.BRAND_NAME)
                .filter(Boolean);

            const carouselAFMBrands =
                getSelectedAFMBrands(afmSelection);

            const carouselOEBrands =
                getSelectedOEBrands(oeSelection);

            const finalAFMBrands =
                carouselAFMBrands.length > 0
                    ? carouselAFMBrands
                    : sidebarAFMBrands;

            const finalOEBrands =
                carouselOEBrands.length > 0
                    ? carouselOEBrands
                    : sidebarOEBrands;

            if (finalAFMBrands.length > 0) {
                params.selectedBrands = JSON.stringify(finalAFMBrands);
            }

            if (finalOEBrands.length > 0) {
                params.selectedOEBrands = JSON.stringify(finalOEBrands);
            }

            Object.entries(selectedFilters || {}).forEach(
                ([key, values]) => {
                    if (key === "brands") return;

                    if (key === "product_names") {
                        const names = Array.isArray(values) ? values : [];

                        if (names.length === 0) return;

                        const ids = Array.from(
                            new Set(
                                names
                                    .map((name) => {
                                        const product = (
                                            productList || []
                                        ).find(
                                            (p) =>
                                                getProductName(p) === name
                                        );

                                        return product
                                            ? getProductId(product)
                                            : null;
                                    })
                                    .filter(
                                        (id) =>
                                            id !== null &&
                                            id !== undefined &&
                                            id !== ""
                                    )
                            )
                        );

                        if (ids.length > 0) {
                            params.product_id = ids;
                        }

                        return;
                    }

                    if (Array.isArray(values) && values.length > 0) {
                        params[key] = values;
                    }
                }
            );

            if (
                productId !== null &&
                productId !== undefined &&
                productId !== ""
            ) {
                params.product_id = [productId];
            }

            const response = await axiosGet(
                "/Parts/GetDepartmentPartsByOilAndLubes",
                params
            );

            if (response?.data?.success) {
                setBattery(
                    Array.isArray(response?.data?.data)
                        ? response.data.data
                        : []
                );

                setTotalPages(
                    Number(response?.data?.total_pages || 1)
                );

                setTotalRecords(
                    Number(response?.data?.total_records || 0)
                );

                setPage(
                    Number(response?.data?.page || selectedPage)
                );
            } else {
                setBattery([]);
                setTotalPages(1);
                setTotalRecords(0);
            }
        } catch (error) {
            console.error("Fetch oil and lubes error:", error);

            setBattery([]);
            setTotalPages(1);
            setTotalRecords(0);
        } finally {
            if (useGradeLoading) {
                setGradeLoading(false);
            } else {
                setLoading(false);
            }
        }
    };

    const fetchFilters = async () => {
        try {
            setFiltersLoading(true);

            const response = await axiosGet(
                "/Parts/GetDepartmentsByOilAndLubesFilters",
                {
                    pc_id: PCID,
                    vehicleType: Number(vehicleType),
                }
            );

            if (response?.data?.success) {
                const data = response?.data?.data || {};

                const rawBrands = Array.isArray(data?.brands)
                    ? data.brands
                    : [];

                const brands = rawBrands
                    .map(normalizeBrand)
                    .filter(Boolean);

                setApiFilters({
                    brands,
                    viscosity: Array.isArray(data?.viscosity)
                        ? data.viscosity
                        : [],
                    capacity: [],
                    specification: [],
                    manufacture_brands: [],
                });
            } else {
                setApiFilters({
                    brands: [],
                    capacity: [],
                    viscosity: [],
                    specification: [],
                    manufacture_brands: [],
                });
            }
        } catch (error) {
            console.error("Fetch oil and lubes filters error:", error);

            setApiFilters({
                brands: [],
                capacity: [],
                viscosity: [],
                specification: [],
                manufacture_brands: [],
            });
        } finally {
            setFiltersLoading(false);
        }
    };

    const fetchAfmBrands = async () => {
        try {
            const response = await axiosGet(
                "/Parts/GetDepartmentsBrandsCar",
                {
                    pc_id: localStorage.getItem("pc_id"),
                    str_id: 706233,
                    currency,
                    limit,
                    page: 1,
                    brands: selectedBrands,
                    type: "oil",
                    pt_id,
                    vehicleType: Number(vehicleType),
                }
            );

            setAfmBrands(
                response?.data?.success &&
                Array.isArray(response?.data?.data)
                    ? response.data.data
                    : []
            );
        } catch (error) {
            console.error("Error fetching AFM brands:", error);
            setAfmBrands([]);
        }
    };

    const fetchOeBrands = async () => {
        try {
            const pcId = localStorage.getItem("pc_id");

            const params = {
                pt_id,
                vehicleType: Number(vehicleType),
            };

            if (pcId) params.pc_id = pcId;

            const response = await axiosGet(
                "/Parts/GetDepartmentsOEBrandsCar",
                params
            );

            setOeBrands(
                response?.data?.success &&
                Array.isArray(response?.data?.data)
                    ? response.data.data
                    : []
            );
        } catch (error) {
            console.error("Error fetching OE brands:", error);
            setOeBrands([]);
        }
    };

    const GradeSelect = (grade) => {
        const isSelected = selectedGrades.includes(grade);
        const newGrades = isSelected ? [] : [grade];

        setSelectedGrades(newGrades);

        const clearedFilters = {
            ...emptyFilters,
            viscosity: newGrades,
        };

        setFilters(clearedFilters);
        setTempFilters(clearedFilters);
        setSelectedBrands([]);
        setSelectedBrandsArray([]);
        setSelectedBrandTags([]);
        setSelectedOEBrandsArray([]);
        setSelectedProductId(null);
        setPage(1);

        fetchBatteries(
            clearedFilters,
            1,
            [],
            [],
            limit,
            products,
            null,
            true
        );

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleLimitChange = (newLimit) => {
        setLimit(newLimit);
        setPage(1);

        fetchBatteries(
            filters,
            1,
            selectedBrandsArray,
            selectedOEBrandsArray,
            newLimit
        );
    };

    const toggleAccordion = (title) => {
        setOpenAccordion((prev) =>
            prev === title ? "" : title
        );
    };

    const toggleFilter = (key, value) => {
        setTempFilters((prev) => {
            const currentValues = prev?.[key] || [];

            const isSelected = currentValues.includes(value);

            const nextValues = isSelected
                ? currentValues.filter((item) => item !== value)
                : [...currentValues, value];

            const updated = {
                ...prev,
                [key]: nextValues,
            };

            if (key === "viscosity" && nextValues.length > 0) {
                updated.brands = [];
                updated.product_names = [];
            }

            if (key === "product_names" && nextValues.length > 0) {
                updated.viscosity = [];
            }

            return updated;
        });
    };

    const toggleSidebarBrand = (brand) => {
        const brandName = (brand?.BRAND_NAME || "")
            .toString()
            .trim();

        const supId = Number(brand?.SUP_ID || 0);

        if (!brandName) return;

        setTempFilters((prev) => {
            const current = prev.brands || [];

            const exists = current.some(
                (b) =>
                    Number(b?.SUP_ID) === supId &&
                    b?.BRAND_NAME === brandName
            );

            const next = exists
                ? current.filter(
                    (b) =>
                        !(
                            Number(b?.SUP_ID) === supId &&
                            b?.BRAND_NAME === brandName
                        )
                )
                : [
                    ...current,
                    {
                        BRAND_NAME: brandName,
                        SUP_ID: supId,
                    },
                ];

            return {
                ...prev,
                brands: next,
                viscosity: [],
            };
        });
    };

    const applyFilters = () => {
        const selectedFilters = { ...tempFilters };

        if (selectedFilters?.brands?.length > 0) {
            selectedFilters.viscosity = [];
        }

        if (selectedFilters?.product_names?.length > 0) {
            selectedFilters.viscosity = [];
        }

        if (selectedFilters?.viscosity?.length > 1) {
            selectedFilters.viscosity = [
                selectedFilters.viscosity[0],
            ];
        }

        const selectedAFM =
            selectedFilters?.brands?.filter(
                (item) => Number(item?.SUP_ID) > 0
            ) || [];

        const selectedOE =
            selectedFilters?.brands?.filter(
                (item) => Number(item?.SUP_ID) === 0
            ) || [];

        const hasSidebarProductFilter =
            (selectedFilters?.product_names || []).length > 0;

        const hasViscosityFilter =
            (selectedFilters?.viscosity || []).length > 0;

        const nextProductId =
            hasSidebarProductFilter || hasViscosityFilter
                ? null
                : selectedProductId;

        setFilters(selectedFilters);
        setSelectedBrands(selectedAFM);
        setSelectedBrandsArray(selectedAFM);
        setSelectedOEBrandsArray(
            getSelectedOEBrands(selectedOE)
        );
        setSelectedBrandTags(selectedFilters?.brands || []);
        setSelectedProductId(nextProductId);

        const gradeValues = (shopByGrades || [])
            .map((g) => g?.value)
            .filter(
                (v) => v !== null && v !== undefined
            );

        const isGradeValue = (v) =>
            gradeValues.some(
                (gv) => gv === v || String(gv) === String(v)
            );

        setSelectedGrades(
            (selectedFilters?.viscosity || []).filter(isGradeValue)
        );

        setPage(1);

        fetchBatteries(
            selectedFilters,
            1,
            selectedAFM,
            selectedOE,
            limit,
            products,
            nextProductId
        );
    };

    const clearFilters = () => {
        const cleared = {
            brands: [],
            capacity: [],
            viscosity: [],
            specification: [],
            manufacture_brands: [],
            product_names: [],
        };

        setFilters(cleared);
        setTempFilters(cleared);
        setSelectedBrands([]);
        setSelectedBrandsArray([]);
        setSelectedBrandTags([]);
        setSelectedOEBrandsArray([]);
        setSelectedGrades([]);
        setSelectedProductId(null);
        setPage(1);

        clearSavedOilLubesState();

        fetchBatteries(
            cleared,
            1,
            [],
            [],
            limit,
            products,
            null
        );

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const toggleAfmBrand = (brand) => {
        const supId = Number(
            brand?.sup_id || brand?.SUP_ID || 0
        );

        const brandName = (
            brand?.sup_brand ||
            brand?.BRAND_NAME ||
            ""
        ).toString().trim();

        if (!supId || !brandName) return;

        const alreadySelected = selectedBrandsArray.some(
            (item) => Number(item?.SUP_ID) === supId
        );

        const newSelectedBrands = alreadySelected
            ? selectedBrandsArray.filter(
                (item) => Number(item?.SUP_ID) !== supId
            )
            : [
                ...selectedBrandsArray,
                {
                    BRAND_NAME: brandName,
                    SUP_ID: supId,
                },
            ];

        const newFilters = {
            ...filters,
            brands: newSelectedBrands,
            viscosity: [],
        };

        setSelectedBrands(newSelectedBrands);
        setSelectedBrandsArray(newSelectedBrands);
        setSelectedOEBrandsArray([]);
        setSelectedBrandTags(newSelectedBrands);
        setSelectedGrades([]);
        setFilters(newFilters);

        setTempFilters((prev) => ({
            ...prev,
            brands: newSelectedBrands,
            viscosity: [],
        }));

        setPage(1);

        fetchBatteries(
            newFilters,
            1,
            newSelectedBrands,
            []
        );

        window.scrollTo(0, 0);
    };

    const handleOEBrandsChange = (value) => {
        const newBrands = getSelectedOEBrands(value);

        setSelectedOEBrandsArray(newBrands);
        setSelectedBrands([]);
        setSelectedBrandsArray([]);

        const newOEBrands = newBrands.map((brandName) => ({
            BRAND_NAME: brandName,
            SUP_ID: 0,
        }));

        setSelectedBrandTags(newOEBrands);

        const newFilters = {
            ...filters,
            brands: newOEBrands,
            viscosity: [],
        };

        setSelectedGrades([]);
        setFilters(newFilters);

        setTempFilters((prev) => ({
            ...prev,
            brands: newOEBrands,
            viscosity: [],
        }));

        setPage(1);

        fetchBatteries(
            newFilters,
            1,
            [],
            newBrands
        );

        window.scrollTo(0, 0);
    };

    const handleProductSelect = (product) => {
        const productId = getProductPTId(product);

        if (productId === null) return;

        const isAlreadySelected =
            selectedProductId === productId;

        const nextProductId = isAlreadySelected
            ? null
            : productId;

        setSelectedProductId(nextProductId);

        let nextFilters = filters;

        if (!isAlreadySelected) {
            const hadSidebarProduct =
                (filters?.product_names || []).length > 0 ||
                (tempFilters?.product_names || []).length > 0;

            const hadViscosity =
                (filters?.viscosity || []).length > 0 ||
                (tempFilters?.viscosity || []).length > 0;

            if (hadSidebarProduct || hadViscosity) {
                nextFilters = {
                    ...filters,
                    product_names: [],
                    viscosity: [],
                };

                setFilters(nextFilters);

                setTempFilters((prev) => ({
                    ...prev,
                    product_names: [],
                    viscosity: [],
                }));

                setSelectedGrades([]);
            }
        }

        setPage(1);

        fetchBatteries(
            nextFilters,
            1,
            selectedBrandsArray,
            selectedOEBrandsArray,
            limit,
            products,
            nextProductId
        );

        window.scrollTo(0, 0);
    };

    const removeBrandTag = (brand) => {
        const supId = Number(brand?.SUP_ID || 0);

        const brandName = (
            brand?.BRAND_NAME ||
            brand?.SUP_BRAND ||
            brand?.ART_BRAND_NAME ||
            ""
        ).toString().trim();

        if (supId > 0) {
            toggleAfmBrand({
                sup_id: supId,
                sup_brand: brandName,
            });

            return;
        }

        const currentOE = selectedOEBrandsArray || [];

        const newOE = currentOE.filter((item) => {
            const itemName = (
                typeof item === "string"
                    ? item
                    : item?.BRAND_NAME ||
                    item?.SUP_BRAND ||
                    item?.ART_BRAND_NAME ||
                    item?.brand_name ||
                    item?.name ||
                    ""
            ).toString().trim().toLowerCase();

            return itemName !== brandName.toLowerCase();
        });

        handleOEBrandsChange(newOE);
    };

    const handlePageChange = (newPage) => {
        if (
            newPage < 1 ||
            newPage > totalPages ||
            newPage === page
        ) {
            return;
        }

        setPage(newPage);

        fetchBatteries(
            filters,
            newPage,
            selectedBrandsArray,
            selectedOEBrandsArray
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    useEffect(() => {
        fetchShopByGrades();
    }, []);

    useEffect(() => {
        let isMounted = true;

        const initializeOilLubes = async () => {
            const snapshot = savedSnapshot;

            const initialFilters = sanitizeFilters(
                snapshot?.filters ?? emptyFilters
            );

            const initialTempFilters = sanitizeFilters(
                snapshot?.tempFilters ??
                snapshot?.filters ??
                emptyFilters
            );

            const initialSelectedBrands = Array.isArray(
                snapshot?.selectedBrands
            )
                ? snapshot.selectedBrands
                : [];

            const initialSelectedBrandsArray = Array.isArray(
                snapshot?.selectedBrandsArray
            )
                ? snapshot.selectedBrandsArray
                : initialSelectedBrands;

            const initialSelectedOEBrandsArray = Array.isArray(
                snapshot?.selectedOEBrandsArray
            )
                ? snapshot.selectedOEBrandsArray
                : [];

            const initialSelectedBrandTags = Array.isArray(
                snapshot?.selectedBrandTags
            )
                ? snapshot.selectedBrandTags
                : [];

            const hasBrandsApplied =
                initialFilters.brands.length > 0;

            const hasProductsApplied =
                initialFilters.product_names.length > 0;

            let initialSelectedGrades =
                hasBrandsApplied || hasProductsApplied
                    ? []
                    : Array.isArray(snapshot?.selectedGrades)
                        ? snapshot.selectedGrades
                        : [];

            if (initialSelectedGrades.length > 1) {
                initialSelectedGrades = [
                    initialSelectedGrades[0],
                ];
            }

            let initialSelectedProductId =
                snapshot?.selectedProductId ?? null;

            if (
                initialFilters.viscosity.length > 0 ||
                hasProductsApplied
            ) {
                initialSelectedProductId = null;
            }

            const initialOpenAccordion =
                snapshot?.openAccordion || "Product";

            const initialPage =
                Number(snapshot?.page) > 0
                    ? Number(snapshot.page)
                    : pageFromUrl || 1;

            const initialLimit =
                Number(snapshot?.limit) > 0
                    ? Number(snapshot.limit)
                    : limitFromUrl || 50;

            setFilters(initialFilters);
            setTempFilters(initialTempFilters);
            setSelectedBrands(initialSelectedBrands);
            setSelectedBrandsArray(initialSelectedBrandsArray);
            setSelectedOEBrandsArray(
                initialSelectedOEBrandsArray
            );
            setSelectedBrandTags(initialSelectedBrandTags);
            setSelectedGrades(initialSelectedGrades);
            setSelectedProductId(initialSelectedProductId);
            setOpenAccordion(initialOpenAccordion);
            setPage(initialPage);
            setLimit(initialLimit);

            isHydrated.current = true;

            const productList = await fetchProducts();

            if (!isMounted) return;

            fetchBatteries(
                initialFilters,
                initialPage,
                initialSelectedBrandsArray,
                initialSelectedOEBrandsArray,
                initialLimit,
                productList,
                initialSelectedProductId
            );

            fetchFilters();
            fetchAfmBrands();
            fetchOeBrands();
        };

        initializeOilLubes();

        return () => {
            isMounted = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [business_type, currency]);

    useEffect(() => {
        if (!isHydrated.current) return;

        writeSavedOilLubesState({
            filters,
            tempFilters,
            page,
            limit,
            selectedBrands,
            selectedBrandsArray,
            selectedBrandTags,
            selectedOEBrandsArray,
            selectedGrades,
            selectedProductId,
            openAccordion,
        });
    }, [
        filters,
        tempFilters,
        page,
        limit,
        selectedBrands,
        selectedBrandsArray,
        selectedBrandTags,
        selectedOEBrandsArray,
        selectedGrades,
        selectedProductId,
        openAccordion,
    ]);

    useEffect(() => {
        setSearchParams(
            (previousParams) => {
                const params = new URLSearchParams(previousParams);

                params.set("page", page);
                params.set("limit", limit);

                return params;
            },
            { replace: true }
        );
    }, [page, limit]);

    const saveScrollPosition = () => {
        sessionStorage.setItem(
            OIL_LUBES_SCROLL_KEY,
            window.scrollY.toString()
        );

        sessionStorage.setItem(
            OIL_LUBES_SCROLL_PENDING_KEY,
            "1"
        );
    };

    useEffect(() => {
        if (loading || hasRestoredScroll.current) return;

        const isPending =
            sessionStorage.getItem(
                OIL_LUBES_SCROLL_PENDING_KEY
            ) === "1";

        if (!isPending) return;

        const savedPosition = sessionStorage.getItem(
            OIL_LUBES_SCROLL_KEY
        );

        if (savedPosition === null) {
            sessionStorage.removeItem(
                OIL_LUBES_SCROLL_PENDING_KEY
            );

            return;
        }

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

            if (
                reachedPosition ||
                reachedPageHeight ||
                attempts >= 20
            ) {
                hasRestoredScroll.current = true;

                sessionStorage.removeItem(
                    OIL_LUBES_SCROLL_KEY
                );

                sessionStorage.removeItem(
                    OIL_LUBES_SCROLL_PENDING_KEY
                );

                return;
            }

            requestAnimationFrame(restoreScroll);
        };

        requestAnimationFrame(restoreScroll);
    }, [loading, battery.length]);

    useEffect(() => {
        const handleScroll = () => {
            setSticky(window.scrollY > 200);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const BrandsTags = () => {
        if (!selectedBrandTags?.length) return null;

        return (
            <div className="mb-3">
                <h6 className="mt-2 mb-2">
                    {t("selected_filters")}
                </h6>

                {selectedBrandTags
                    .filter(
                        (item) =>
                            typeof item === "string" ||
                            Number(item?.SUP_ID || 0) > 0
                    )
                    .map((item, index) => {
                        const brandName =
                            typeof item === "string"
                                ? item
                                : item?.BRAND_NAME ||
                                item?.SUP_BRAND ||
                                item?.ART_BRAND_NAME ||
                                "";

                        return (
                            <span
                                key={`selected-brand-${brandName}-${index}`}
                                onClick={() =>
                                    removeBrandTag(
                                        typeof item === "string"
                                            ? {
                                                BRAND_NAME: item,
                                                SUP_ID: 0,
                                            }
                                            : item
                                    )
                                }
                                className="badge badge-pill mr-4 pt-2 pb-2"
                                style={{
                                    backgroundColor: "#e9e9e9",
                                    cursor: "pointer",
                                }}
                            >
                                {brandName}{" "}
                                <i
                                    className="fas fa-times-circle lightColorText"
                                    style={{ cursor: "pointer" }}
                                />
                            </span>
                        );
                    })}
            </div>
        );
    };

    const ButtonGroup = ({ next, previous, ...rest }) => {
        const {
            carouselState: { currentSlide },
        } = rest;

        return (
            <div className="carousel-button-group">
                <button
                    type="button"
                    style={{
                        padding: "2px 6px",
                        position: "absolute",
                        left: 0,
                        top: "8px",
                        marginLeft: "-40px",
                    }}
                    className={`btn btn-outline-dark btn-sm ${
                        currentSlide === 0 ? "disable" : ""
                    }`}
                    onClick={() => previous()}
                >
                    <i className="fas fa-chevron-left" />
                </button>

                <button
                    type="button"
                    style={{
                        padding: "2px 6px",
                        position: "absolute",
                        right: 0,
                        top: "8px",
                        marginRight: "-10px",
                    }}
                    className="btn btn-outline-dark btn-sm"
                    onClick={() => next()}
                >
                    <i className="fas fa-chevron-right" />
                </button>
            </div>
        );
    };

    const BrandsOptions = () => {
        if (!afmBrands?.length) return null;

        const sortedBrands = [...afmBrands].sort(
            (a, b) =>
                Number(
                    selectedBrandsArray.some(
                        (item) =>
                            Number(item?.SUP_ID) ===
                            Number(b?.sup_id)
                    )
                ) -
                Number(
                    selectedBrandsArray.some(
                        (item) =>
                            Number(item?.SUP_ID) ===
                            Number(a?.sup_id)
                    )
                )
        );

        return (
            <div
                style={{ position: "relative" }}
                className={`prevent-select ${
                    selectedBrandTags?.length ? "mt-2" : ""
                }`}
            >
                <Carousel
                    arrows={false}
                    renderButtonGroupOutside={afmBrands.length > 10}
                    customButtonGroup={<ButtonGroup />}
                    responsive={responsive}
                    swipeable
                    draggable
                    showDots={false}
                    infinite={false}
                    autoPlaySpeed={1000}
                    keyBoardControl
                    customTransition="all .5"
                    transitionDuration={500}
                    containerClass="carousel-container"
                    dotListClass="custom-dot-list-style"
                    itemClass="carousel-item-padding-40-px"
                >
                    {sortedBrands.map((brand, index) => {
                        const supId = Number(
                            brand?.sup_id ||
                            brand?.SUP_ID ||
                            0
                        );

                        const brandName = (
                            brand?.sup_brand ||
                            brand?.BRAND_NAME ||
                            ""
                        ).toString().trim();

                        const selected = selectedBrandsArray.some(
                            (item) =>
                                Number(item?.SUP_ID) === supId
                        );

                        return (
                            <div
                                key={`afm-brand-${supId}-${index}`}
                                onClick={() => toggleAfmBrand(brand)}
                                style={{
                                    cursor: "pointer",
                                    height: "40px",
                                    width: "80px",
                                    textAlign: "center",
                                    border: selected
                                        ? "2px solid #cc000b"
                                        : "0px solid #ccc",
                                }}
                            >
                                <ImageWithFallback
                                    src={`${brand?.logo_url}`}
                                    alt={brandName}
                                    index={index}
                                    fallbackText={brandName}
                                />
                            </div>
                        );
                    })}
                </Carousel>
            </div>
        );
    };

    return (
        <>
            {loading ? (
                <div style={{ height: "100vh" }}>
                    <OverlayLoader />
                </div>
            ) : (
                <div
                    className="header-bottom oil-lubes-page"
                    style={{
                        borderBottom: "1px solid rgb(226, 226, 226)",
                        marginBottom: "10px",
                    }}
                >
                    <Helmet>
                        <title>{title}</title>
                    </Helmet>

                    <div className="container-fluid">
                        <nav
                            className="main-nav w-100"
                            style={{
                                textAlign:
                                    dir === "rtl" ? "right" : "left",
                            }}
                        >
                            <div className="row justify-content-center">
                                {hasParts && (
                                    <div className="col-12 col-lg-3 mb-3 mb-lg-0">
                                        <OilLubesFilters
                                            products={products}
                                            apiFilters={apiFilters}
                                            tempFilters={tempFilters}
                                            openAccordion={openAccordion}
                                            filtersLoading={filtersLoading}
                                            getProductName={getProductName}
                                            getProductId={getProductId}
                                            toggleAccordion={toggleAccordion}
                                            toggleFilter={toggleFilter}
                                            toggleSidebarBrand={toggleSidebarBrand}
                                            applyFilters={applyFilters}
                                            clearFilters={clearFilters}
                                        />
                                    </div>
                                )}

                                <div
                                    className={
                                        hasParts
                                            ? "col-12 col-lg-9"
                                            : "col-12 oil-lubes-full-width"
                                    }
                                >
                                    {hasParts && (
                                        <>
                                            <h2
                                                className="mt-2 oil-lubes-title"
                                                style={{
                                                    color: "#132530",
                                                    fontFamily:
                                                        "Montserrat, Arial, sans-serif",
                                                    fontSize: "22px",
                                                    fontWeight: "500",
                                                }}
                                            >
                                                {title}
                                            </h2>

                                            <div
                                                className={
                                                    dir === "rtl"
                                                        ? "pr-lg-5"
                                                        : "pl-lg-5"
                                                }
                                            >
                                                <div
                                                    style={{
                                                        display: isSticky
                                                            ? "none"
                                                            : "block",
                                                    }}
                                                >
                                                    {afmBrands.length > 0 && (
                                                        <h5 className="text-muted mt-3">
                                                            Aftermarket Brands
                                                        </h5>
                                                    )}

                                                    {afmBrands.length > 0 && (
                                                        <BrandsTags />
                                                    )}
                                                </div>

                                                <div
                                                    className={
                                                        isSticky
                                                            ? "ghx-sticky-bar"
                                                            : ""
                                                    }
                                                    style={
                                                        isSticky
                                                            ? {
                                                                position: "fixed",
                                                                top: 0,
                                                                left: 0,
                                                                width: "100%",
                                                                backgroundColor: "#FFF",
                                                                padding: "10px 50px",
                                                                boxShadow:
                                                                    "0 2px 4px rgba(0,0,0,0.1)",
                                                                zIndex: 10000000,
                                                            }
                                                            : {}
                                                    }
                                                >
                                                    <div
                                                        className={
                                                            isSticky
                                                                ? "row align-items-center"
                                                                : ""
                                                        }
                                                    >
                                                        <div
                                                            className={`sticky-spacer ${
                                                                isSticky
                                                                    ? "col-12 col-md-4 mb-2 mb-md-0"
                                                                    : ""
                                                            }`}
                                                            style={
                                                                isSticky
                                                                    ? {
                                                                        color: "#59666e",
                                                                        fontFamily:
                                                                            "Montserrat, Arial, sans-serif",
                                                                        fontSize: "12px",
                                                                        fontWeight: "500",
                                                                        lineHeight: "2",
                                                                        display: "flex",
                                                                        alignItems: "center",
                                                                        width: "100%",
                                                                        paddingRight: "3%",
                                                                    }
                                                                    : {
                                                                        display: "none",
                                                                    }
                                                            }
                                                        />

                                                        <div
                                                            className={
                                                                isSticky
                                                                    ? "col-12 col-md-8"
                                                                    : ""
                                                            }
                                                        >
                                                            <div
                                                                className={
                                                                    isSticky
                                                                        ? "mb-2"
                                                                        : ""
                                                                }
                                                            >
                                                                {afmBrands.length > 0 && (
                                                                    <BrandsOptions />
                                                                )}
                                                            </div>

                                                            <div
                                                                className={
                                                                    isSticky
                                                                        ? ""
                                                                        : "mt-2"
                                                                }
                                                            >
                                                                {oeBrands.length > 0 && (
                                                                    <OEBrandsCarousol
                                                                        brandsData={oeBrands}
                                                                        setSelectedOEBrandsArray={setSelectedOEBrandsArray}
                                                                        selectedOEBrandsArray={selectedOEBrandsArray}
                                                                        setPage={setPage}
                                                                        setAFMSelectedBrands={setSelectedBrands}
                                                                        setSelectedBrandsArray={setSelectedBrandsArray}
                                                                        isSticky={isSticky}
                                                                        setSelectedBrandTags={setSelectedBrandTags}
                                                                        onChange={handleOEBrandsChange}
                                                                    />
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div
                                                    style={{
                                                        display: isSticky
                                                            ? "none"
                                                            : "block",
                                                    }}
                                                >
                                                    {Array.isArray(shopByGrades) &&
                                                        shopByGrades.length > 0 && (
                                                            <div className="mb-2">
                                                                <h5 className="text-muted mt-3 mb-2">
                                                                    Shop By Grade
                                                                </h5>

                                                                <div
                                                                    style={{
                                                                        position: "relative",
                                                                    }}
                                                                >
                                                                    <ShopByGradesOptions
                                                                        shopByGrades={shopByGrades}
                                                                        selectedGrades={selectedGrades}
                                                                        onGradeSelect={GradeSelect}
                                                                    />

                                                                    {gradeLoading && (
                                                                        <div
                                                                            style={{
                                                                                position: "absolute",
                                                                                inset: 0,
                                                                                background:
                                                                                    "rgba(255,255,255,0.75)",
                                                                                zIndex: 5,
                                                                                borderRadius: "4px",
                                                                                minHeight: "80px",
                                                                                overflow: "hidden",
                                                                            }}
                                                                        >
                                                                            <OverlayLoader />
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        )}

                                                    {products?.length > 0 && (
                                                        <div>
                                                            <h5 className="text-muted mb-1">
                                                                Products
                                                            </h5>

                                                            <OilsLubesProductsImagesOptions
                                                                products={products}
                                                                selectedProductId={selectedProductId}
                                                                onProductSelect={handleProductSelect}
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    <div className="row">
                                        {hasParts && (
                                            <div className="col-12 pt-4">
                                                {t("total_items", {
                                                    total: totalRecords || 0,
                                                })}
                                            </div>
                                        )}

                                        <div className="col-12">
                                            <div className="row pb-4">
                                                {hasParts ? (
                                                    battery.map((part, index) => {
                                                        const productSlug = slugify(
                                                            (
                                                                part?.PRODUCT_GROUP ||
                                                                part?.ART_PRODUCT_NAME ||
                                                                "-"
                                                            )
                                                                .replace(/,/g, "")
                                                                .toLowerCase()
                                                        );

                                                        const OE_part_slug =
                                                            slugify(
                                                                `${productSlug}`.toLowerCase()
                                                            ) +
                                                            "-" +
                                                            slugify(
                                                                `${part.ART_SEARCH_NUMBER}`.toLowerCase()
                                                            ) +
                                                            `/${part?.ART_SUP_BRAND}`;

                                                        const part_slug =
                                                            `${productSlug}-${part.ART_SEARCH_NUMBER}-${part?.ART_SUP_ID}`;

                                                        const partImg =
                                                            part.MEDIA_SOURCE
                                                                ? `${part.MEDIA_SOURCE}`
                                                                : default_image;

                                                        return (
                                                            <div
                                                                key={`r-part-id-${part.ART_ID}-${index}`}
                                                                className="col-12"
                                                            >
                                                                <PartsHorizontalCard
                                                                    partImg={partImg}
                                                                    criteria={part.ARTICLE_CRITERIA_JSON}
                                                                    url={
                                                                        part.ART_TYPE === "OENumber"
                                                                            ? `/OE-Spare-Parts/Details/${OE_part_slug}`
                                                                            : `/Spare-Parts/Details/${part_slug}`
                                                                    }
                                                                    id={part.ART_ID}
                                                                    title={
                                                                        part.PRODUCT_GROUP ??
                                                                        part?.ART_PRODUCT_NAME
                                                                    }
                                                                    number={part.ART_ARTICLE_NR}
                                                                    price={
                                                                        business_type === 1
                                                                            ? Number(
                                                                                part?.VD_BG_PRICE ?? 0
                                                                            ).toFixed(2)
                                                                            : Number(
                                                                                part?.VD_BB_PRICE ?? 0
                                                                            ).toFixed(2)
                                                                    }
                                                                    display_price={part.display_price ?? 0}
                                                                    mrp={
                                                                        part.VD_PRICE_MRP ??
                                                                        part?.stock_price_mrp ??
                                                                        0
                                                                    }
                                                                    display_price_mrp={part.display_price_mrp ?? 0}
                                                                    qty={part.VD_QTY}
                                                                    imgUrl={partImg}
                                                                    action={true}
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
                                                    })
                                                ) : (
                                                    <div className="col-12 oil-lubes-empty-state">
                                                        <div className="card out-of-stock-card oil-lubes-empty-card">
                                                            <div className="out-of-stock-icon">
                                                                <i className="fas fa-exclamation-circle" />
                                                            </div>

                                                            <div className="out-of-stock-title">
                                                                Temporarily Out of Stock
                                                            </div>

                                                            <div className="out-of-stock-text">
                                                                This part is currently unavailable and will be restocked soon. Our team is updating inventory to make it available shortly.

                                                                <br />
                                                                <br />

                                                                Thank you for your patience. Please check back again soon for updates.
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {hasParts && (
                                        <BatteriesPagination
                                            page={page}
                                            totalPages={totalPages}
                                            totalRecords={totalRecords}
                                            limit={limit}
                                            onPageChange={handlePageChange}
                                            onLimitChange={handleLimitChange}
                                        />
                                    )}
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>
            )}
        </>
    );
};

export default OilLubes;
