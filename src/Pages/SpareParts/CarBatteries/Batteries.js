
// import React, {
//     useContext,
//     useEffect,
//     useRef,
//     useState
// } from "react";

// import { ConfigContext } from "../../../Context/ConfigContext";
// import { axiosGet } from "../../../Apis/axiosMethods";
// import {
//     FiChevronDown,
//     FiChevronUp,
//     FiCheck,
//     FiFilter
// } from "react-icons/fi";

// import "./Batteries.css";
// import "../../../styles/PartsShared.css";
// import { OverlayLoader } from "../../../Components/Shimmers";
// import { useTranslation } from "react-i18next";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";

// import OEBrandsCarousol from "../PartsComponent/OEBrandsCarousol";
// import {
//     ImageWithFallback
// } from "../../../Components/GlobalFunctions";

// import PartsHorizontalCard from "../../../Components/Cards/PartsHorizontalCard";
// import { Helmet } from "react-helmet";
// import slugify from "slugify";
// import BatteriesPagination from "../../../Components/Table/BatteriesPagination";
// import { default_image } from "../../../Images";

// import {
//     useSearchParams,
//     useNavigationType
// } from "react-router-dom";

// import ShopByBatteriesGradesOptions from "./ShopByBatteriesGradesOptions";


// const emptyFilters = {
//     brands: [],
//     capacityAh: [],
//     coldTestCurrent: [],
//     height: [],
//     terminals: [],
//     voltage: [],
//     width: [],
//     product_names: [],
// };

// const getApiFilterValue = (item) => {
//     if (item === null || item === undefined) return "";
//     if (typeof item === "object") {
//         return item?.value?.toString()?.trim() || "";
//     }
//     return item?.toString()?.trim();
// };

// const parseBatteryGrade = (gradeValue) => {
//     if (!gradeValue || typeof gradeValue !== "string") {
//         return { voltage: "", capacityAh: "" };
//     }

//     const idx = gradeValue.indexOf("-");

//     if (idx <= 0) {
//         return { voltage: "", capacityAh: "" };
//     }

//     return {
//         voltage: gradeValue.slice(0, idx).replace(/V$/i, "").trim(),
//         capacityAh: gradeValue.slice(idx + 1).replace(/Ah$/i, "").trim(),
//     };
// };

// const getSavedBatteryFilters = (storageKey, navigationType) => {
//     try {
//         const restoreKey = sessionStorage.getItem(
//             "batteries_restore_filters"
//         );

//         if (navigationType !== "POP" || restoreKey !== storageKey) {
//             return {};
//         }

//         const saved = sessionStorage.getItem(storageKey);

//         return saved ? JSON.parse(saved) : {};

//     } catch (error) {
//         console.error("Error restoring battery filters:", error);
//         return {};
//     }
// };


// const Batteries = () => {

//     const {
//         business_type,
//         currency,
//         vehicleType,
//         PCID
//     } = useContext(ConfigContext);

//     const { t } = useTranslation();

//     const dir = localStorage.getItem("dir");
//     const title = "Batteries";

//     const str_id = 100042;
//     const pt_id = 1;

//     const [searchParams, setSearchParams] = useSearchParams();

//     const navigationType = useNavigationType();

//     const filterStorageKey = `batteries_filters_${PCID || localStorage.getItem("pc_id") || "default"}_${business_type}_${currency}`;

//     const [savedFilters] = useState(() =>
//         getSavedBatteryFilters(filterStorageKey, navigationType)
//     );

//     const isReturningFromDetails = Object.keys(savedFilters).length > 0;

//     const pageFromUrl = Number(searchParams.get("page")) || 1;
//     const limitFromUrl = Number(searchParams.get("limit")) || 50;

//     const [battery, setBattery] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [gradeLoading, setGradeLoading] = useState(false);

//     const [apiFilters, setApiFilters] = useState({
//         brands: [],
//         capacityAh: [],
//         height: [],
//         width: [],
//         voltage: [],
//         coldTestCurrent: [],
//         terminals: [],
//     });

//     const [products, setProducts] = useState([]);

//     const [filtersLoading, setFiltersLoading] = useState(false);

//     const [openAccordion, setOpenAccordion] = useState("Grade");

//     const [shopByGrades, setShopByGrades] = useState([]);

//     const [selectedGrades, setSelectedGrades] = useState(
//         () => savedFilters.selectedGrades || []
//     );

//     const [filters, setFilters] = useState(() => ({
//         ...emptyFilters,
//         ...(savedFilters.filters || {}),
//     }));

//     const [tempFilters, setTempFilters] = useState(() => ({
//         ...emptyFilters,
//         ...(savedFilters.tempFilters || savedFilters.filters || {}),
//     }));

//     const [page, setPage] = useState(
//         savedFilters.page || pageFromUrl
//     );

//     const [limit, setLimit] = useState(
//         savedFilters.limit || limitFromUrl
//     );

//     const [totalPages, setTotalPages] = useState(1);
//     const [totalRecords, setTotalRecords] = useState(0);

//     const [isSticky, setSticky] = useState(false);

//     const [afmBrands, setAfmBrands] = useState([]);

//     const [selectedBrands, setSelectedBrands] = useState(
//         () => savedFilters.selectedBrands || []
//     );

//     const [selectedBrandsArray, setSelectedBrandsArray] = useState(
//         () => savedFilters.selectedBrandsArray || []
//     );

//     const [selectedBrandTags, setSelectedBrandTags] = useState(
//         () => savedFilters.selectedBrandTags || []
//     );

//     const [oeBrands, setOeBrands] = useState([]);

//     const [selectedOEBrandsArray, setSelectedOEBrandsArray] = useState(
//         () => savedFilters.selectedOEBrandsArray || []
//     );

//     const responsive = {
//         ultrawide: {
//             breakpoint: { max: 10000, min: 1600 },
//             items: 12,
//             slidesToSlide: 3,
//         },
//         desktop: {
//             breakpoint: { max: 1599, min: 1024 },
//             items: 10,
//             slidesToSlide: 3,
//         },
//         tablet: {
//             breakpoint: { max: 1024, min: 464 },
//             items: 4,
//             slidesToSlide: 2,
//         },
//         mobile: {
//             breakpoint: { max: 464, min: 0 },
//             items: 3,
//             slidesToSlide: 1,
//         },
//     };


//     // --------------------------------------------------
//     // HANDLE RESTORE / CLEAR SESSION
//     // --------------------------------------------------

//     useEffect(() => {

//         const restoreKey = sessionStorage.getItem(
//             "batteries_restore_filters"
//         );

//         if (
//             navigationType === "POP" &&
//             restoreKey === filterStorageKey
//         ) {
//             sessionStorage.removeItem("batteries_restore_filters");
//         } else {
//             sessionStorage.removeItem(filterStorageKey);
//             sessionStorage.removeItem(
//                 `batteries_scroll_${filterStorageKey}`
//             );
//             sessionStorage.removeItem("batteries_restore_filters");
//         }

//     }, [filterStorageKey, navigationType]);


//     useEffect(() => {

//         return () => {

//             const restoreKey = sessionStorage.getItem(
//                 "batteries_restore_filters"
//             );

//             if (restoreKey !== filterStorageKey) {
//                 sessionStorage.removeItem(filterStorageKey);
//                 sessionStorage.removeItem(
//                     `batteries_scroll_${filterStorageKey}`
//                 );
//             }

//         };

//     }, [filterStorageKey]);


//     // --------------------------------------------------
//     // BRAND HELPERS
//     // --------------------------------------------------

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


//     // --------------------------------------------------
//     // PRODUCT HELPERS
//     // --------------------------------------------------

//     const getProductName = (product) => {
//         if (product === null || product === undefined) return "";
//         if (typeof product === "string") return product.trim();
//         return (
//             product?.ART_PRODUCT_NAME ||
//             product?.PRODUCT_NAME ||
//             product?.PRODUCT_DESC ||
//             ""
//         ).toString().trim();
//     };


//     const getProductId = (product) => {
//         if (product === null || product === undefined) return null;
//         if (typeof product !== "object") return null;
//         const raw =
//             product?.LAP_PT_ID ??
//             product?.PT_ID ??
//             product?.PRODUCT_ID;
//         if (raw === null || raw === undefined || raw === "") {
//             return null;
//         }
//         return Number(raw);
//     };


//     // --------------------------------------------------
//     // FETCH SHOP BY GRADES
//     // --------------------------------------------------

//     const fetchShopByGrades = async () => {
//         try {
//             const response = await axiosGet(
//                 "/Parts/GetDepartmentShopByBatteriesGrade",
//                 { pt_id, vehicleType: Number(vehicleType) }
//             );

//             if (
//                 response?.data?.success &&
//                 Array.isArray(response?.data?.data)
//             ) {
//                 setShopByGrades(response.data.data);
//             } else {
//                 setShopByGrades([]);
//             }
//         } catch (error) {
//             console.log("Fetch Batteries Shop By Grades Error:", error);
//             setShopByGrades([]);
//         }
//     };


//     // --------------------------------------------------
//     // FETCH PRODUCTS
//     // --------------------------------------------------

//     const fetchProducts = async () => {
//         try {
//             const response = await axiosGet(
//                 "/Parts/GetDepartmentProductsName",
//                 { product_id: 1, vehicleType }
//             );

//             if (response?.data?.success) {
//                 setProducts(
//                     Array.isArray(response?.data?.data)
//                         ? response.data.data
//                         : []
//                 );
//             }
//         } catch (error) {
//             console.error("Fetch products error:", error);
//         }
//     };


//     // --------------------------------------------------
//     // FETCH BATTERIES
//     // --------------------------------------------------

//     const fetchBatteries = async (
//         selectedFilters = filters,
//         selectedPage = page,
//         afmSelection = selectedBrandsArray,
//         oeSelection = selectedOEBrandsArray,
//         selectedLimit = limit,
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
//                                     const product = (products || []).find(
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
//                     return;
//                 }

//                 if (
//                     values !== null &&
//                     values !== undefined &&
//                     values !== ""
//                 ) {
//                     params[key] = values;
//                 }

//             });

//             const response = await axiosGet(
//                 "/Parts/GetDepartmentPartsByBatteries",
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

//             console.error("Fetch batteries error:", error);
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


//     // --------------------------------------------------
//     // FETCH FILTERS
//     // --------------------------------------------------

//     const fetchFilters = async () => {

//         try {

//             setFiltersLoading(true);

//             const response = await axiosGet(
//                 "/Parts/GetDepartmentsByBatteriesFilters",
//                 { pc_id: PCID, pt_id: 1, vehicleType }
//             );

//             if (response?.data?.success) {

//                 const data = response?.data?.data || {};

//                 setApiFilters({
//                     brands: Array.isArray(data?.brands) ? data.brands : [],
//                     capacityAh: Array.isArray(data?.capacityAh) ? data.capacityAh : [],
//                     height: Array.isArray(data?.height) ? data.height : [],
//                     width: Array.isArray(data?.width) ? data.width : [],
//                     voltage: Array.isArray(data?.voltage) ? data.voltage : [],
//                     coldTestCurrent: Array.isArray(data?.coldTestCurrent) ? data.coldTestCurrent : [],
//                     terminals: Array.isArray(data?.terminals) ? data.terminals : [],
//                 });

//             } else {

//                 setApiFilters({
//                     brands: [],
//                     capacityAh: [],
//                     height: [],
//                     width: [],
//                     voltage: [],
//                     coldTestCurrent: [],
//                     terminals: [],
//                 });

//             }

//         } catch (error) {

//             console.error("Fetch battery filters error:", error);

//             setApiFilters({
//                 brands: [],
//                 capacityAh: [],
//                 height: [],
//                 width: [],
//                 voltage: [],
//                 coldTestCurrent: [],
//                 terminals: [],
//             });

//         } finally {
//             setFiltersLoading(false);
//         }

//     };


//     // --------------------------------------------------
//     // FETCH AFM BRANDS
//     // --------------------------------------------------

//     const fetchAfmBrands = async () => {
//         try {
//             const response = await axiosGet(
//                 "/Parts/GetDepartmentsBrandsCar",
//                 {
//                     pc_id: localStorage.getItem("pc_id"),
//                     str_id: 100042,
//                     currency,
//                     limit,
//                     page: 1,
//                     brands: selectedBrands,
//                     pt_id,
//                     vehicleType
//                 }
//             );

//             setAfmBrands(
//                 response?.data?.success
//                     ? response?.data?.data || []
//                     : []
//             );
//         } catch (error) {
//             console.error("Error fetching AFM brands:", error);
//             setAfmBrands([]);
//         }
//     };


//     // --------------------------------------------------
//     // FETCH OE BRANDS
//     // --------------------------------------------------

//     const fetchOeBrands = async () => {
//         try {
//             const pcId = localStorage.getItem("pc_id");
//             const params = { pt_id, vehicleType };
//             if (pcId) params.pc_id = pcId;

//             const response = await axiosGet(
//                 "/Parts/GetDepartmentsOEBrandsCar",
//                 params
//             );

//             setOeBrands(
//                 response?.data?.success
//                     ? response?.data?.data || []
//                     : []
//             );
//         } catch (error) {
//             console.error("Error fetching OE brands:", error);
//             setOeBrands([]);
//         }
//     };


//     // --------------------------------------------------
//     // INITIAL API CALLS
//     // --------------------------------------------------

//     const isFirstRun = useRef(true);

//     useEffect(() => {

//         const initialPage = isFirstRun.current
//             ? (
//                 isReturningFromDetails
//                     ? savedFilters.page || pageFromUrl
//                     : pageFromUrl
//             )
//             : 1;

//         isFirstRun.current = false;

//         setPage(initialPage);

//         fetchBatteries(
//             filters,
//             initialPage,
//             selectedBrandsArray,
//             selectedOEBrandsArray,
//             limit
//         );

//         fetchFilters();
//         fetchAfmBrands();
//         fetchOeBrands();
//         fetchProducts();

//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [business_type, currency]);


//     useEffect(() => {
//         fetchShopByGrades();
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, []);


//     // --------------------------------------------------
//     // SAVE FILTERS + SCROLL ON DETAILS CLICK
//     // --------------------------------------------------

//     const saveScrollPosition = () => {
//         try {
//             const filterData = {
//                 filters,
//                 tempFilters,
//                 selectedBrands,
//                 selectedBrandsArray,
//                 selectedBrandTags,
//                 selectedOEBrandsArray,
//                 selectedGrades,
//                 page,
//                 limit,
//             };

//             sessionStorage.setItem(
//                 filterStorageKey,
//                 JSON.stringify(filterData)
//             );

//             sessionStorage.setItem(
//                 `batteries_scroll_${filterStorageKey}`,
//                 window.scrollY.toString()
//             );

//             sessionStorage.setItem(
//                 "batteries_restore_filters",
//                 filterStorageKey
//             );
//         } catch (error) {
//             console.error("Error saving battery state:", error);
//         }
//     };


//     // --------------------------------------------------
//     // UPDATE URL PAGINATION
//     // --------------------------------------------------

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
//     }, [page, limit, setSearchParams]);


//     // --------------------------------------------------
//     // RESTORE SCROLL POSITION
//     // --------------------------------------------------

//     const hasRestoredScroll = useRef(false);

//     useEffect(() => {

//         if (
//             loading ||
//             hasRestoredScroll.current ||
//             !isReturningFromDetails
//         ) {
//             return;
//         }

//         const savedPosition = sessionStorage.getItem(
//             `batteries_scroll_${filterStorageKey}`
//         );

//         if (savedPosition === null) return;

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

//             if (
//                 reachedPosition ||
//                 reachedPageHeight ||
//                 attempts >= 20
//             ) {
//                 hasRestoredScroll.current = true;
//                 sessionStorage.removeItem(
//                     `batteries_scroll_${filterStorageKey}`
//                 );
//                 return;
//             }

//             requestAnimationFrame(restoreScroll);
//         };

//         requestAnimationFrame(restoreScroll);

//     }, [
//         loading,
//         battery.length,
//         filterStorageKey,
//         isReturningFromDetails
//     ]);


//     // --------------------------------------------------
//     // STICKY BRANDS
//     // --------------------------------------------------

//     useEffect(() => {
//         const handleScroll = () => setSticky(window.scrollY > 200);
//         window.addEventListener("scroll", handleScroll);
//         return () => {
//             window.removeEventListener("scroll", handleScroll);
//         };
//     }, []);


//     // --------------------------------------------------
//     // FILTER OPTIONS
//     // --------------------------------------------------

//     const filterOptions = [
//         { key: "voltage", title: "Voltage" },
//         { key: "capacityAh", title: "Capacity" },
//         { key: "coldTestCurrent", title: "Cold Test" },
//         { key: "terminals", title: "Terminal" },
//         { key: "height", title: "Height" },
//         { key: "width", title: "Width" },
//     ];


//     const getFilterOptions = (key) => {
//         const values = apiFilters?.[key] || [];
//         const seen = new Set();
//         const items = [];

//         for (const item of values) {
//             const value = getApiFilterValue(item);
//             if (!value || seen.has(value)) continue;

//             seen.add(value);

//             items.push({
//                 value,
//                 total_stock:
//                     item && typeof item === "object"
//                         ? item?.total_stock
//                         : undefined,
//             });
//         }

//         return items;
//     };


//     // --------------------------------------------------
//     // FILTER ACTIONS
//     // --------------------------------------------------

//     const toggleFilter = (key, value) => {
//         setTempFilters((prev) => {
//             const currentValues = prev?.[key] || [];
//             const isSelected = currentValues.includes(value);
//             return {
//                 ...prev,
//                 [key]: isSelected
//                     ? currentValues.filter((item) => item !== value)
//                     : [...currentValues, value],
//             };
//         });
//     };


//     const toggleAccordion = (title) => {
//         setOpenAccordion((prev) => (prev === title ? "" : title));
//     };


//     const applyFilters = () => {

//         const selectedFilters = { ...tempFilters };

//         setFilters(selectedFilters);

//         setSelectedBrands([]);
//         setSelectedBrandsArray([]);
//         setSelectedOEBrandsArray([]);
//         setSelectedGrades([]);

//         setSelectedBrandTags(selectedFilters?.brands || []);

//         setPage(1);

//         fetchBatteries(selectedFilters, 1, [], []);
//     };


//     const clearFilters = () => {

//         setFilters(emptyFilters);
//         setTempFilters(emptyFilters);

//         setSelectedBrands([]);
//         setSelectedBrandsArray([]);
//         setSelectedBrandTags([]);
//         setSelectedOEBrandsArray([]);

//         setSelectedGrades([]);

//         setPage(1);

//         fetchBatteries(emptyFilters, 1, [], []);
//     };


//     const GradeSelect = (gradeValue) => {

//         const isSelected = selectedGrades.includes(gradeValue);
//         const newGrades = isSelected ? [] : [gradeValue];

//         setSelectedGrades(newGrades);

//         if (isSelected) {

//             const clearedFilters = { ...emptyFilters };

//             setFilters(clearedFilters);
//             setTempFilters({ ...emptyFilters });
//             setSelectedBrands([]);
//             setSelectedBrandsArray([]);
//             setSelectedBrandTags([]);
//             setSelectedOEBrandsArray([]);
//             setPage(1);

//             fetchBatteries(clearedFilters, 1, [], [], limit, true);

//         } else {

//             const { voltage, capacityAh } = parseBatteryGrade(gradeValue);

//             const newFilters = {
//                 ...emptyFilters,
//                 voltage: voltage ? [voltage] : [],
//                 capacityAh: capacityAh ? [capacityAh] : [],
//             };

//             setFilters(newFilters);
//             setTempFilters({ ...emptyFilters });
//             setSelectedBrands([]);
//             setSelectedBrandsArray([]);
//             setSelectedBrandTags([]);
//             setSelectedOEBrandsArray([]);
//             setPage(1);

//             fetchBatteries(newFilters, 1, [], [], limit, true);

//         }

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
//             : [
//                 ...selectedBrandsArray,
//                 { BRAND_NAME: brandName, SUP_ID: supId }
//             ];

//         const newFilters = { ...emptyFilters };

//         setSelectedBrands(newSelectedBrands);
//         setSelectedBrandsArray(newSelectedBrands);
//         setSelectedOEBrandsArray([]);
//         setSelectedGrades([]);
//         setFilters(newFilters);
//         setTempFilters({ ...emptyFilters });
//         setSelectedBrandTags(newSelectedBrands);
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

//         const newFilters = { ...emptyFilters };

//         setSelectedGrades([]);
//         setFilters(newFilters);
//         setTempFilters({ ...emptyFilters });
//         setPage(1);

//         fetchBatteries(newFilters, 1, [], newBrands);
//         window.scrollTo(0, 0);
//     };


//     const removeBrandTag = (brand) => {

//         const supId = Number(brand?.SUP_ID || 0);
//         const brandName = (
//             brand?.BRAND_NAME ||
//             brand?.SUP_BRAND ||
//             brand?.ART_BRAND_NAME ||
//             ""
//         ).toString().trim();

//         if (!brandName) return;

//         if (selectedBrandsArray.length > 0) {
//             toggleAfmBrand({ sup_id: supId, sup_brand: brandName });
//             return;
//         }

//         if (selectedOEBrandsArray.length > 0) {
//             const newOE = selectedOEBrandsArray.filter((item) => {
//                 const itemName = (
//                     typeof item === "string"
//                         ? item
//                         : item?.BRAND_NAME ||
//                         item?.SUP_BRAND ||
//                         item?.ART_BRAND_NAME ||
//                         item?.brand_name ||
//                         item?.name ||
//                         ""
//                 )
//                     .toString()
//                     .trim()
//                     .toLowerCase();
//                 return itemName !== brandName.toLowerCase();
//             });
//             handleOEBrandsChange(newOE);
//             return;
//         }

//         const newSidebarBrands = (filters.brands || []).filter(
//             (b) =>
//                 !(
//                     Number(b?.SUP_ID || 0) === supId &&
//                     b?.BRAND_NAME === brandName
//                 )
//         );

//         const newFilters = { ...filters, brands: newSidebarBrands };
//         const newTempFilters = { ...tempFilters, brands: newSidebarBrands };

//         setFilters(newFilters);
//         setTempFilters(newTempFilters);
//         setSelectedBrandTags(newSidebarBrands);
//         setPage(1);

//         fetchBatteries(newFilters, 1, [], []);
//     };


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
//                                     cursor: "pointer"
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
//                         marginRight: "-30px",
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


//     const handlePageChange = (newPage) => {

//         if (
//             newPage < 1 ||
//             newPage > totalPages ||
//             newPage === page
//         ) {
//             return;
//         }

//         setPage(newPage);

//         fetchBatteries(
//             filters,
//             newPage,
//             selectedBrandsArray,
//             selectedOEBrandsArray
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


//     const renderFiltersSidebar = () => (
//         <div className="mt-2 border p-4 batteries-filter-sidebar">

//             <h5 className="d-flex align-items-center mb-1">
//                 <FiFilter className="mr-2" />
//                 Filters
//             </h5>

//             {shopByGrades?.length > 0 && (
//                 <FilterAccordion
//                     title="Grade"
//                     openAccordion={openAccordion}
//                     toggleAccordion={toggleAccordion}
//                 >
//                     <div style={{ position: "relative" }}>
//                         {shopByGrades.map((grade, idx) => {
//                             const gradeKey = grade?.BATTERY_SPECIFICATION;
//                             if (!gradeKey) return null;

//                             return (
//                                 <FilterOption
//                                     key={`grade-${gradeKey}-${idx}`}
//                                     label={gradeKey}
//                                     totalStock={grade?.total_stock}
//                                     checked={(selectedGrades || []).includes(gradeKey)}
//                                     onChange={() => GradeSelect(gradeKey)}
//                                 />
//                             );
//                         })}

//                         {gradeLoading && (
//                             <div
//                                 style={{
//                                     position: "absolute",
//                                     inset: 0,
//                                     background: "rgba(255,255,255,0.75)",
//                                     zIndex: 5,
//                                     borderRadius: "4px",
//                                     minHeight: "80px",
//                                     overflow: "hidden",
//                                 }}
//                             >
//                                 <OverlayLoader />
//                             </div>
//                         )}
//                     </div>
//                 </FilterAccordion>
//             )}

//             {products?.length > 0 && (
//                 <FilterAccordion
//                     title="Product"
//                     openAccordion={openAccordion}
//                     toggleAccordion={toggleAccordion}
//                 >
//                     {products.map((product, idx) => {
//                         const productName = getProductName(product);
//                         const productId = getProductId(product);

//                         if (!productName || productId === null) return null;

//                         return (
//                             <FilterOption
//                                 key={`product-${productId}-${idx}`}
//                                 label={productName}
//                                 totalStock={product?.total_stock}
//                                 checked={(tempFilters.product_names || []).includes(productName)}
//                                 onChange={() => toggleFilter("product_names", productName)}
//                             />
//                         );
//                     })}
//                 </FilterAccordion>
//             )}

//             {apiFilters?.brands?.length > 0 && (
//                 <FilterAccordion
//                     title="Brands"
//                     openAccordion={openAccordion}
//                     toggleAccordion={toggleAccordion}
//                 >
//                     {apiFilters.brands.map((brand, index) => {

//                         const brandName =
//                             brand?.BRAND_NAME || brand?.SUP_BRAND || "";

//                         const supId = Number(brand?.SUP_ID || 0);

//                         if (!brandName) return null;

//                         const isSelected = (tempFilters.brands || []).some(
//                             (item) =>
//                                 Number(item?.SUP_ID || 0) === supId &&
//                                 item?.BRAND_NAME === brandName
//                         );

//                         return (
//                             <FilterOption
//                                 key={`brand-${supId}-${index}`}
//                                 label={brandName}
//                                 totalStock={brand?.total_stock}
//                                 checked={isSelected}
//                                 onChange={() => {
//                                     setTempFilters((prev) => {

//                                         const current = prev.brands || [];

//                                         const exists = current.some(
//                                             (item) =>
//                                                 Number(item?.SUP_ID || 0) === supId &&
//                                                 item?.BRAND_NAME === brandName
//                                         );

//                                         return {
//                                             ...prev,
//                                             brands: exists
//                                                 ? current.filter(
//                                                     (item) =>
//                                                         !(
//                                                             Number(item?.SUP_ID || 0) === supId &&
//                                                             item?.BRAND_NAME === brandName
//                                                         )
//                                                 )
//                                                 : [
//                                                     ...current,
//                                                     {
//                                                         BRAND_NAME: brandName,
//                                                         SUP_ID: supId,
//                                                     },
//                                                 ],
//                                         };
//                                     });
//                                 }}
//                             />
//                         );
//                     })}
//                 </FilterAccordion>
//             )}

//             {filterOptions.map((opt) => {

//                 const items = getFilterOptions(opt.key);

//                 if (!items.length) return null;

//                 return (
//                     <FilterAccordion
//                         key={opt.key}
//                         title={opt.title}
//                         openAccordion={openAccordion}
//                         toggleAccordion={toggleAccordion}
//                     >
//                         {items.map((item) => (
//                             <FilterOption
//                                 key={`${opt.key}-${item.value}`}
//                                 label={item.value}
//                                 totalStock={item.total_stock}
//                                 checked={(tempFilters[opt.key] || []).includes(item.value)}
//                                 onChange={() => toggleFilter(opt.key, item.value)}
//                             />
//                         ))}
//                     </FilterAccordion>
//                 );
//             })}

//             <div className="mt-3">
//                 <button
//                     className="btn btn-primary btn-block"
//                     onClick={applyFilters}
//                     disabled={filtersLoading}
//                 >
//                     Apply Filters
//                 </button>

//                 <button
//                     className="btn btn-outline-secondary btn-block mt-2"
//                     onClick={clearFilters}
//                     disabled={filtersLoading}
//                 >
//                     Clear Filters
//                 </button>
//             </div>

//         </div>
//     );


//     return (
//         <>
//             {loading ? (
//                 <div style={{ height: "100vh" }}>
//                     <OverlayLoader />
//                 </div>
//             ) : (
//                 <div
//                     className="header-bottom batteries-page"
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
//                                 textAlign: dir === "rtl" ? "right" : "left"
//                             }}
//                         >
//                             <div className="row justify-content-center">

//                                 <div className="col-12 col-lg-3 mb-3 mb-lg-0">
//                                     {renderFiltersSidebar()}
//                                 </div>

//                                 <div className="col-12 col-lg-9">

//                                     <h2
//                                         className="mt-2 batteries-title"
//                                         style={{
//                                             color: "#132530",
//                                             fontFamily: "Montserrat, Arial, sans-serif",
//                                             fontSize: "22px",
//                                             fontWeight: "500",
//                                         }}
//                                     >
//                                         {title}
//                                     </h2>

//                                     <div
//                                         className={
//                                             dir === "rtl"
//                                                 ? "pr-lg-5"
//                                                 : "pl-lg-5"
//                                         }
//                                     >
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
//                                             <div className={isSticky ? "row align-items-center" : ""}>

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
//                                                                 fontSize: "12px",
//                                                                 fontWeight: "500",
//                                                                 lineHeight: "2",
//                                                                 display: "flex",
//                                                                 alignItems: "center",
//                                                                 width: "100%",
//                                                                 paddingRight: "3%",
//                                                             }
//                                                             : { display: "none" }
//                                                     }
//                                                 />

//                                                 <div
//                                                     className={
//                                                         isSticky ? "col-12 col-md-8" : ""
//                                                     }
//                                                 >
//                                                     <div
//                                                         className={
//                                                             isSticky ? "mb-2" : ""
//                                                         }
//                                                     >
//                                                         {afmBrands.length > 0 && (
//                                                             <BrandsOptions />
//                                                         )}
//                                                     </div>

//                                                     <div
//                                                         className={
//                                                             isSticky ? "" : "mt-2"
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

//                                         <div
//                                             style={{
//                                                 display: isSticky
//                                                     ? "none"
//                                                     : "block",
//                                             }}
//                                         >
//                                             {shopByGrades.length > 0 && (
//                                                 <div className="mb-2">
//                                                     <h5 className="text-muted mt-3 mb-2">
//                                                         Shop By Grade
//                                                     </h5>

//                                                     <div
//                                                         style={{
//                                                             position: "relative",
//                                                         }}
//                                                     >
//                                                         <ShopByBatteriesGradesOptions
//                                                             shopByGrades={shopByGrades}
//                                                             selectedGrades={selectedGrades}
//                                                             onGradeSelect={GradeSelect}
//                                                         />

//                                                         {gradeLoading && (
//                                                             <div
//                                                                 style={{
//                                                                     position: "absolute",
//                                                                     inset: 0,
//                                                                     background:
//                                                                         "rgba(255,255,255,0.75)",
//                                                                     zIndex: 5,
//                                                                     borderRadius: "4px",
//                                                                     minHeight: "80px",
//                                                                     overflow: "hidden",
//                                                                 }}
//                                                             >
//                                                                 <OverlayLoader />
//                                                             </div>
//                                                         )}
//                                                     </div>
//                                                 </div>
//                                             )}
//                                         </div>
//                                     </div>

//                                     <div className="row">

//                                         <div className="col-12 pt-4">
//                                             {battery.length > 0 &&
//                                                 t("total_items", {
//                                                     total: totalRecords || 0,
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
//                                                             slugify(`${productSlug}`.toLowerCase()) +
//                                                             "-" +
//                                                             slugify(`${part.ART_SEARCH_NUMBER}`.toLowerCase()) +
//                                                             `/${part?.ART_SUP_BRAND}`;

//                                                         const part_slug =
//                                                             `${productSlug}-${part.ART_SEARCH_NUMBER}-${part?.ART_SUP_ID}`;

//                                                         const partImg = part.MEDIA_SOURCE
//                                                             ? `${part.MEDIA_SOURCE}`
//                                                             : default_image;

//                                                         return (
//                                                             <div
//                                                                 key={`r-part-id-${part.ART_ID}-${index}`}
//                                                                 className="col-12"
//                                                             >
//                                                                 <PartsHorizontalCard
//                                                                     partImg={partImg}
//                                                                     criteria={part.ARTICLE_CRITERIA_JSON}
//                                                                     url={
//                                                                         part.ART_TYPE === "OENumber"
//                                                                             ? `/OE-Spare-Parts/Details/${OE_part_slug}`
//                                                                             : `/Spare-Parts/Details/${part_slug}`
//                                                                     }
//                                                                     id={part.ART_ID}
//                                                                     title={part.PRODUCT_GROUP ?? part?.ART_PRODUCT_NAME}
//                                                                     number={part.ART_ARTICLE_NR}
//                                                                     price={
//                                                                         business_type === 1
//                                                                             ? Number(part?.VD_BG_PRICE ?? 0).toFixed(2)
//                                                                             : Number(part?.VD_BB_PRICE ?? 0).toFixed(2)
//                                                                     }
//                                                                     display_price={part.display_price ?? 0}
//                                                                     mrp={`${part.VD_PRICE_MRP}` || `${part?.stock_price_mrp}` || 0}
//                                                                     display_price_mrp={part.display_price_mrp ?? 0}
//                                                                     qty={part.VD_QTY}
//                                                                     imgUrl={partImg}
//                                                                     action={true}
//                                                                     brand={part.stock_brand_name}
//                                                                     suplogo={part.SUP_LOGO_NAME}
//                                                                     supid={part.SUP_ID}
//                                                                     redLabel="Aftermarket"
//                                                                     partInfo={part.ART_INFO}
//                                                                     pt_intl={part.PT_INTL}
//                                                                     art_type={part.ART_TYPE}
//                                                                     mfa_id={part.E_MFA_ID}
//                                                                     part={part}
//                                                                     SUP_WARRANTY={part?.SUP_WARRANTY}
//                                                                     stock_delivery_days={part?.stock_delivery_days}
//                                                                     isBattery={true}
//                                                                     saveScrollPosition={saveScrollPosition}
//                                                                 />
//                                                             </div>
//                                                         );
//                                                     })
//                                                 ) : (
//                                                     <div
//                                                         className="col-12 d-flex justify-content-center align-items-center"
//                                                     >
//                                                         <div className="card out-of-stock-card batteries-empty-card">
//                                                             <div className="out-of-stock-icon">
//                                                                 <i className="fas fa-exclamation-circle"></i>
//                                                             </div>
//                                                             <div className="out-of-stock-title">
//                                                                 Temporarily Out of Stock
//                                                             </div>
//                                                             <div className="out-of-stock-text">
//                                                                 This part is currently unavailable and will be
//                                                                 restocked soon. Our team is updating inventory
//                                                                 to make it available shortly.
//                                                                 <br />
//                                                                 <br />
//                                                                 Thank you for your patience. Please check back
//                                                                 again soon for updates.
//                                                             </div>
//                                                         </div>

//                                                         <style>
//                                                             {`
//                                                             .out-of-stock-card {
//                                                                 border: 1px solid #e0e0e0;
//                                                                 border-left: 6px solid #ff4b4b;
//                                                                 border-radius: 12px;
//                                                                 padding: 35px 30px;
//                                                                 background: #ffffff;
//                                                                 box-shadow: 0px 4px 14px rgba(0,0,0,0.07);
//                                                                 text-align: center;
//                                                                 max-width: 650px;
//                                                                 margin: 50px auto;
//                                                                 font-family: 'Montserrat', Arial, sans-serif;
//                                                                 width: 100%;
//                                                             }

//                                                             .out-of-stock-icon {
//                                                                 font-size: 50px;
//                                                                 color: #ff4b4b;
//                                                                 margin-bottom: 15px;
//                                                             }

//                                                             .out-of-stock-title {
//                                                                 font-size: 22px;
//                                                                 font-weight: 600;
//                                                                 color: #0d1f2a;
//                                                                 margin-bottom: 12px;
//                                                                 word-break: break-word;
//                                                             }

//                                                             .out-of-stock-text {
//                                                                 font-size: 15px;
//                                                                 color: #4a5a67;
//                                                                 line-height: 1.7;
//                                                                 max-width: 500px;
//                                                                 margin: 0 auto;
//                                                                 word-break: break-word;
//                                                             }
//                                                         `}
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


// const FilterAccordion = ({
//     title,
//     openAccordion,
//     toggleAccordion,
//     children
// }) => {
//     const isOpen = openAccordion === title;

//     return (
//         <div className="filter-accordion">
//             <div
//                 className="filter-accordion-header"
//                 onClick={() => toggleAccordion(title)}
//             >
//                 <span>{title}</span>
//                 {isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
//             </div>

//             {isOpen && (
//                 <div className="filter-accordion-body">{children}</div>
//             )}
//         </div>
//     );
// };


// const FilterOption = ({ label, checked, onChange, totalStock }) => (
//     <label className="filter-option">
//         <input
//             type="checkbox"
//             checked={checked}
//             onChange={onChange}
//         />
//         <span title={label}>
//             {label}
//             {totalStock ? ` (${totalStock})` : ""}
//         </span>
//         {checked && (
//             <FiCheck size={12} className="filter-option-check" />
//         )}
//     </label>
// );


// export default Batteries;


import React, {
    useContext,
    useEffect,
    useRef,
    useState
} from "react";

import { ConfigContext } from "../../../Context/ConfigContext";
import { axiosGet } from "../../../Apis/axiosMethods";

import {
    FiChevronDown,
    FiChevronUp,
    FiCheck,
    FiFilter
} from "react-icons/fi";

import "./Batteries.css";
import "../../../styles/PartsShared.css";

import { OverlayLoader } from "../../../Components/Shimmers";
import { useTranslation } from "react-i18next";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

import OEBrandsCarousol from "../PartsComponent/OEBrandsCarousol";

import {
    ImageWithFallback
} from "../../../Components/GlobalFunctions";

import PartsHorizontalCard from "../../../Components/Cards/PartsHorizontalCard";
import { Helmet } from "react-helmet";
import slugify from "slugify";

import BatteriesPagination from "../../../Components/Table/BatteriesPagination";
import { default_image } from "../../../Images";

import {
    useSearchParams,
    useNavigationType
} from "react-router-dom";

import ShopByBatteriesGradesOptions from "./ShopByBatteriesGradesOptions";


const emptyFilters = {
    brands: [],
    capacityAh: [],
    coldTestCurrent: [],
    height: [],
    terminals: [],
    voltage: [],
    width: [],
    product_names: [],
};


const getApiFilterValue = (item) => {
    if (item === null || item === undefined) return "";

    if (typeof item === "object") {
        return item?.value?.toString()?.trim() || "";
    }

    return item?.toString()?.trim() || "";
};


const parseBatteryGrade = (gradeValue) => {
    if (!gradeValue || typeof gradeValue !== "string") {
        return {
            voltage: "",
            capacityAh: ""
        };
    }

    const idx = gradeValue.indexOf("-");

    if (idx <= 0) {
        return {
            voltage: "",
            capacityAh: ""
        };
    }

    return {
        voltage: gradeValue
            .slice(0, idx)
            .replace(/V$/i, "")
            .trim(),

        capacityAh: gradeValue
            .slice(idx + 1)
            .replace(/Ah$/i, "")
            .trim(),
    };
};


const getSavedBatteryFilters = (storageKey, navigationType) => {
    try {
        const restoreKey = sessionStorage.getItem(
            "batteries_restore_filters"
        );

        if (
            navigationType !== "POP" ||
            restoreKey !== storageKey
        ) {
            return {};
        }

        const saved = sessionStorage.getItem(storageKey);

        return saved ? JSON.parse(saved) : {};

    } catch (error) {
        console.error("Error restoring battery filters:", error);
        return {};
    }
};


const Batteries = () => {

    const {
        business_type,
        currency,
        vehicleType,
        PCID
    } = useContext(ConfigContext);

    const { t } = useTranslation();

    const dir = localStorage.getItem("dir");

    const title = "Batteries";

    const str_id = 100042;
    const pt_id = 1;

    const [searchParams, setSearchParams] = useSearchParams();

    const navigationType = useNavigationType();

    const filterStorageKey =
        `batteries_filters_${PCID || localStorage.getItem("pc_id") || "default"}_${business_type}_${currency}`;

    const [savedFilters] = useState(() =>
        getSavedBatteryFilters(
            filterStorageKey,
            navigationType
        )
    );

    const isReturningFromDetails =
        Object.keys(savedFilters).length > 0;

    const pageFromUrl =
        Number(searchParams.get("page")) || 1;

    const limitFromUrl =
        Number(searchParams.get("limit")) || 50;


    // --------------------------------------------------
    // STATES
    // --------------------------------------------------

    const [battery, setBattery] = useState([]);

    const [loading, setLoading] = useState(true);

    const [gradeLoading, setGradeLoading] = useState(false);

    const [filtersLoading, setFiltersLoading] = useState(false);

    const [apiFilters, setApiFilters] = useState({
        brands: [],
        capacityAh: [],
        height: [],
        width: [],
        voltage: [],
        coldTestCurrent: [],
        terminals: [],
    });

    const [products, setProducts] = useState([]);

    const [openAccordion, setOpenAccordion] = useState("Grade");

    const [shopByGrades, setShopByGrades] = useState([]);

    const [selectedGrades, setSelectedGrades] = useState(
        () => savedFilters.selectedGrades || []
    );

    const [filters, setFilters] = useState(() => ({
        ...emptyFilters,
        ...(savedFilters.filters || {}),
    }));

    const [tempFilters, setTempFilters] = useState(() => ({
        ...emptyFilters,
        ...(savedFilters.tempFilters || savedFilters.filters || {}),
    }));

    const [page, setPage] = useState(
        savedFilters.page || pageFromUrl
    );

    const [limit, setLimit] = useState(
        savedFilters.limit || limitFromUrl
    );

    const [totalPages, setTotalPages] = useState(1);

    const [totalRecords, setTotalRecords] = useState(0);

    const [isSticky, setSticky] = useState(false);

    const [afmBrands, setAfmBrands] = useState([]);

    const [selectedBrands, setSelectedBrands] = useState(
        () => savedFilters.selectedBrands || []
    );

    const [selectedBrandsArray, setSelectedBrandsArray] = useState(
        () => savedFilters.selectedBrandsArray || []
    );

    const [selectedBrandTags, setSelectedBrandTags] = useState(
        () => savedFilters.selectedBrandTags || []
    );

    const [oeBrands, setOeBrands] = useState([]);

    const [selectedOEBrandsArray, setSelectedOEBrandsArray] = useState(
        () => savedFilters.selectedOEBrandsArray || []
    );


    // --------------------------------------------------
    // CAROUSEL RESPONSIVE
    // --------------------------------------------------

    const responsive = {
        ultrawide: {
            breakpoint: {
                max: 10000,
                min: 1600
            },
            items: 12,
            slidesToSlide: 3,
        },

        desktop: {
            breakpoint: {
                max: 1599,
                min: 1024
            },
            items: 10,
            slidesToSlide: 3,
        },

        tablet: {
            breakpoint: {
                max: 1024,
                min: 464
            },
            items: 4,
            slidesToSlide: 2,
        },

        mobile: {
            breakpoint: {
                max: 464,
                min: 0
            },
            items: 3,
            slidesToSlide: 1,
        },
    };


    // --------------------------------------------------
    // RESTORE / CLEAR SESSION
    // --------------------------------------------------

    useEffect(() => {

        const restoreKey = sessionStorage.getItem(
            "batteries_restore_filters"
        );

        if (
            navigationType === "POP" &&
            restoreKey === filterStorageKey
        ) {
            sessionStorage.removeItem(
                "batteries_restore_filters"
            );

        } else {

            sessionStorage.removeItem(filterStorageKey);

            sessionStorage.removeItem(
                `batteries_scroll_${filterStorageKey}`
            );

            sessionStorage.removeItem(
                "batteries_restore_filters"
            );
        }

    }, [filterStorageKey, navigationType]);


    useEffect(() => {

        return () => {

            const restoreKey = sessionStorage.getItem(
                "batteries_restore_filters"
            );

            if (restoreKey !== filterStorageKey) {

                sessionStorage.removeItem(filterStorageKey);

                sessionStorage.removeItem(
                    `batteries_scroll_${filterStorageKey}`
                );
            }

        };

    }, [filterStorageKey]);


    // --------------------------------------------------
    // BRAND HELPERS
    // --------------------------------------------------

    const getSelectedAFMBrands = (selectedArray) => {

        return (selectedArray || [])
            .map((item) => ({
                BRAND_NAME:
                    item?.BRAND_NAME ||
                    item?.SUP_BRAND ||
                    "",

                SUP_ID: Number(item?.SUP_ID || 0),
            }))
            .filter(
                (item) =>
                    item.BRAND_NAME &&
                    item.SUP_ID > 0
            );
    };


    const getSelectedOEBrands = (selectedArray) => {

        return (selectedArray || [])
            .map((item) => {

                if (typeof item === "string") {
                    return item;
                }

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


    // --------------------------------------------------
    // PRODUCT HELPERS
    // --------------------------------------------------

    const getProductName = (product) => {

        if (
            product === null ||
            product === undefined
        ) {
            return "";
        }

        if (typeof product === "string") {
            return product.trim();
        }

        return (
            product?.ART_PRODUCT_NAME ||
            product?.PRODUCT_NAME ||
            product?.PRODUCT_DESC ||
            ""
        ).toString().trim();
    };


    const getProductId = (product) => {

        if (
            product === null ||
            product === undefined ||
            typeof product !== "object"
        ) {
            return null;
        }

        const raw =
            product?.LAP_PT_ID ??
            product?.PT_ID ??
            product?.PRODUCT_ID;

        if (
            raw === null ||
            raw === undefined ||
            raw === ""
        ) {
            return null;
        }

        return Number(raw);
    };


    // --------------------------------------------------
    // FETCH SHOP BY GRADES
    // --------------------------------------------------

    const fetchShopByGrades = async () => {

        try {

            const response = await axiosGet(
                "/Parts/GetDepartmentShopByBatteriesGrade",
                {
                    pt_id,
                    vehicleType: Number(vehicleType)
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

            console.log(
                "Fetch Batteries Shop By Grades Error:",
                error
            );

            setShopByGrades([]);
        }
    };


    // --------------------------------------------------
    // FETCH PRODUCTS
    // --------------------------------------------------

    const fetchProducts = async () => {

        try {

            const response = await axiosGet(
                "/Parts/GetDepartmentProductsName",
                {
                    product_id: 1,
                    vehicleType
                }
            );

            if (response?.data?.success) {

                setProducts(
                    Array.isArray(response?.data?.data)
                        ? response.data.data
                        : []
                );

            } else {
                setProducts([]);
            }

        } catch (error) {

            console.error(
                "Fetch products error:",
                error
            );

            setProducts([]);
        }
    };


    // --------------------------------------------------
    // FETCH BATTERIES
    // --------------------------------------------------

    const fetchBatteries = async (
        selectedFilters = filters,
        selectedPage = page,
        afmSelection = selectedBrandsArray,
        oeSelection = selectedOEBrandsArray,
        selectedLimit = limit,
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
                vehicleType: Number(vehicleType)
            };


            const sidebarAFMBrands =
                (selectedFilters?.brands || [])
                    .filter(
                        (brand) =>
                            Number(brand?.SUP_ID) > 0
                    )
                    .map((brand) => ({
                        BRAND_NAME: brand?.BRAND_NAME || "",
                        SUP_ID: Number(brand?.SUP_ID),
                    }));


            const sidebarOEBrands =
                (selectedFilters?.brands || [])
                    .filter(
                        (brand) =>
                            Number(brand?.SUP_ID) === 0
                    )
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

                params.selectedBrands =
                    JSON.stringify(finalAFMBrands);
            }


            if (finalOEBrands.length > 0) {

                params.selectedOEBrands =
                    JSON.stringify(finalOEBrands);
            }


            Object.entries(selectedFilters || {}).forEach(
                ([key, values]) => {

                    if (key === "brands") return;


                    if (key === "product_names") {

                        const names = Array.isArray(values)
                            ? values
                            : [];

                        if (names.length === 0) return;


                        const ids = Array.from(
                            new Set(
                                names
                                    .map((name) => {

                                        const product =
                                            (products || []).find(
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


                    if (
                        Array.isArray(values) &&
                        values.length > 0
                    ) {
                        params[key] = values;
                        return;
                    }


                    if (
                        values !== null &&
                        values !== undefined &&
                        values !== ""
                    ) {
                        params[key] = values;
                    }

                }
            );


            const response = await axiosGet(
                "/Parts/GetDepartmentPartsByBatteries",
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

            console.error(
                "Fetch batteries error:",
                error
            );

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


    // --------------------------------------------------
    // FETCH FILTERS
    // --------------------------------------------------

    const fetchFilters = async () => {

        try {

            setFiltersLoading(true);

            const response = await axiosGet(
                "/Parts/GetDepartmentsByBatteriesFilters",
                {
                    pc_id: PCID,
                    pt_id: 1,
                    vehicleType
                }
            );


            if (response?.data?.success) {

                const data = response?.data?.data || {};

                setApiFilters({
                    brands: Array.isArray(data?.brands)
                        ? data.brands
                        : [],

                    capacityAh: Array.isArray(data?.capacityAh)
                        ? data.capacityAh
                        : [],

                    height: Array.isArray(data?.height)
                        ? data.height
                        : [],

                    width: Array.isArray(data?.width)
                        ? data.width
                        : [],

                    voltage: Array.isArray(data?.voltage)
                        ? data.voltage
                        : [],

                    coldTestCurrent: Array.isArray(data?.coldTestCurrent)
                        ? data.coldTestCurrent
                        : [],

                    terminals: Array.isArray(data?.terminals)
                        ? data.terminals
                        : [],
                });

            } else {

                setApiFilters({
                    brands: [],
                    capacityAh: [],
                    height: [],
                    width: [],
                    voltage: [],
                    coldTestCurrent: [],
                    terminals: [],
                });
            }

        } catch (error) {

            console.error(
                "Fetch battery filters error:",
                error
            );

            setApiFilters({
                brands: [],
                capacityAh: [],
                height: [],
                width: [],
                voltage: [],
                coldTestCurrent: [],
                terminals: [],
            });

        } finally {
            setFiltersLoading(false);
        }
    };


    // --------------------------------------------------
    // FETCH AFM BRANDS
    // --------------------------------------------------

    const fetchAfmBrands = async () => {

        try {

            const response = await axiosGet(
                "/Parts/GetDepartmentsBrandsCar",
                {
                    pc_id: localStorage.getItem("pc_id"),
                    str_id: 100042,
                    currency,
                    limit,
                    page: 1,
                    brands: selectedBrands,
                    pt_id,
                    vehicleType
                }
            );


            setAfmBrands(
                response?.data?.success &&
                    Array.isArray(response?.data?.data)
                    ? response.data.data
                    : []
            );

        } catch (error) {

            console.error(
                "Error fetching AFM brands:",
                error
            );

            setAfmBrands([]);
        }
    };


    // --------------------------------------------------
    // FETCH OE BRANDS
    // --------------------------------------------------

    const fetchOeBrands = async () => {

        try {

            const pcId = localStorage.getItem("pc_id");

            const params = {
                pt_id,
                vehicleType
            };

            if (pcId) {
                params.pc_id = pcId;
            }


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

            console.error(
                "Error fetching OE brands:",
                error
            );

            setOeBrands([]);
        }
    };


    // --------------------------------------------------
    // INITIAL API CALLS
    // --------------------------------------------------

    const isFirstRun = useRef(true);

    useEffect(() => {

        const initialPage = isFirstRun.current
            ? (
                isReturningFromDetails
                    ? savedFilters.page || pageFromUrl
                    : pageFromUrl
            )
            : 1;


        isFirstRun.current = false;

        setPage(initialPage);


        fetchBatteries(
            filters,
            initialPage,
            selectedBrandsArray,
            selectedOEBrandsArray,
            limit
        );

        fetchFilters();
        fetchAfmBrands();
        fetchOeBrands();
        fetchProducts();

        // eslint-disable-next-line react-hooks/exhaustive-deps

    }, [business_type, currency]);


    useEffect(() => {

        fetchShopByGrades();

        // eslint-disable-next-line react-hooks/exhaustive-deps

    }, []);


    // --------------------------------------------------
    // SAVE FILTERS + SCROLL
    // --------------------------------------------------

    const saveScrollPosition = () => {

        try {

            const filterData = {
                filters,
                tempFilters,
                selectedBrands,
                selectedBrandsArray,
                selectedBrandTags,
                selectedOEBrandsArray,
                selectedGrades,
                page,
                limit,
            };


            sessionStorage.setItem(
                filterStorageKey,
                JSON.stringify(filterData)
            );


            sessionStorage.setItem(
                `batteries_scroll_${filterStorageKey}`,
                window.scrollY.toString()
            );


            sessionStorage.setItem(
                "batteries_restore_filters",
                filterStorageKey
            );

        } catch (error) {

            console.error(
                "Error saving battery state:",
                error
            );
        }
    };


    // --------------------------------------------------
    // UPDATE URL PAGINATION
    // --------------------------------------------------

    useEffect(() => {

        setSearchParams(
            (previousParams) => {

                const params = new URLSearchParams(previousParams);

                params.set("page", page);
                params.set("limit", limit);

                return params;
            },
            {
                replace: true
            }
        );

    }, [page, limit, setSearchParams]);


    // --------------------------------------------------
    // RESTORE SCROLL POSITION
    // --------------------------------------------------

    const hasRestoredScroll = useRef(false);

    useEffect(() => {

        if (
            loading ||
            hasRestoredScroll.current ||
            !isReturningFromDetails
        ) {
            return;
        }


        const savedPosition = sessionStorage.getItem(
            `batteries_scroll_${filterStorageKey}`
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


            if (
                reachedPosition ||
                reachedPageHeight ||
                attempts >= 20
            ) {

                hasRestoredScroll.current = true;

                sessionStorage.removeItem(
                    `batteries_scroll_${filterStorageKey}`
                );

                return;
            }


            requestAnimationFrame(restoreScroll);
        };


        requestAnimationFrame(restoreScroll);


    }, [
        loading,
        battery.length,
        filterStorageKey,
        isReturningFromDetails
    ]);


    // --------------------------------------------------
    // STICKY BRANDS
    // --------------------------------------------------

    useEffect(() => {

        const handleScroll = () => {
            setSticky(window.scrollY > 200);
        };


        window.addEventListener(
            "scroll",
            handleScroll
        );


        return () => {

            window.removeEventListener(
                "scroll",
                handleScroll
            );
        };

    }, []);


    // --------------------------------------------------
    // FILTER OPTIONS
    // --------------------------------------------------

    const filterOptions = [
        {
            key: "voltage",
            title: "Voltage"
        },
        {
            key: "capacityAh",
            title: "Capacity"
        },
        {
            key: "coldTestCurrent",
            title: "Cold Test"
        },
        {
            key: "terminals",
            title: "Terminal"
        },
        {
            key: "height",
            title: "Height"
        },
        {
            key: "width",
            title: "Width"
        },
    ];


    const getFilterOptions = (key) => {

        const values = apiFilters?.[key] || [];

        const seen = new Set();

        const items = [];


        for (const item of values) {

            const value = getApiFilterValue(item);

            if (!value || seen.has(value)) continue;

            seen.add(value);


            items.push({
                value,

                total_stock:
                    item && typeof item === "object"
                        ? item?.total_stock
                        : undefined,
            });
        }


        return items;
    };


    // --------------------------------------------------
    // CHECK FILTER DATA
    // --------------------------------------------------

    const hasFilterData =

        (shopByGrades || []).some(
            (grade) => Boolean(grade?.BATTERY_SPECIFICATION)
        ) ||

        (products || []).some(
            (product) =>
                Boolean(getProductName(product)) &&
                getProductId(product) !== null
        ) ||

        (apiFilters?.brands || []).some(
            (brand) =>
                Boolean(
                    brand?.BRAND_NAME ||
                    brand?.SUP_BRAND
                )
        ) ||

        filterOptions.some(
            (option) =>
                getFilterOptions(option.key).length > 0
        );


    // Show sidebar only when filter data exists.
    const showSidebar = hasFilterData;


    // --------------------------------------------------
    // FILTER ACTIONS
    // --------------------------------------------------

    const toggleFilter = (key, value) => {

        setTempFilters((prev) => {

            const currentValues = prev?.[key] || [];

            const isSelected = currentValues.includes(value);


            return {
                ...prev,

                [key]: isSelected
                    ? currentValues.filter(
                        (item) => item !== value
                    )
                    : [...currentValues, value],
            };
        });
    };


    const toggleAccordion = (title) => {

        setOpenAccordion((prev) =>
            prev === title ? "" : title
        );
    };


    const applyFilters = () => {

        const selectedFilters = {
            ...tempFilters
        };


        setFilters(selectedFilters);

        setSelectedBrands([]);
        setSelectedBrandsArray([]);
        setSelectedOEBrandsArray([]);
        setSelectedGrades([]);

        setSelectedBrandTags(
            selectedFilters?.brands || []
        );

        setPage(1);


        fetchBatteries(
            selectedFilters,
            1,
            [],
            []
        );
    };


    const clearFilters = () => {

        setFilters({
            ...emptyFilters
        });

        setTempFilters({
            ...emptyFilters
        });

        setSelectedBrands([]);
        setSelectedBrandsArray([]);
        setSelectedBrandTags([]);
        setSelectedOEBrandsArray([]);
        setSelectedGrades([]);

        setPage(1);


        fetchBatteries(
            emptyFilters,
            1,
            [],
            []
        );
    };


    // --------------------------------------------------
    // GRADE SELECT
    // --------------------------------------------------

    const GradeSelect = (gradeValue) => {

        const isSelected =
            selectedGrades.includes(gradeValue);

        const newGrades = isSelected
            ? []
            : [gradeValue];


        setSelectedGrades(newGrades);


        if (isSelected) {

            const clearedFilters = {
                ...emptyFilters
            };


            setFilters(clearedFilters);

            setTempFilters({
                ...emptyFilters
            });

            setSelectedBrands([]);
            setSelectedBrandsArray([]);
            setSelectedBrandTags([]);
            setSelectedOEBrandsArray([]);

            setPage(1);


            fetchBatteries(
                clearedFilters,
                1,
                [],
                [],
                limit,
                true
            );

        } else {

            const {
                voltage,
                capacityAh
            } = parseBatteryGrade(gradeValue);


            const newFilters = {
                ...emptyFilters,

                voltage: voltage
                    ? [voltage]
                    : [],

                capacityAh: capacityAh
                    ? [capacityAh]
                    : [],
            };


            setFilters(newFilters);

            setTempFilters({
                ...emptyFilters
            });

            setSelectedBrands([]);
            setSelectedBrandsArray([]);
            setSelectedBrandTags([]);
            setSelectedOEBrandsArray([]);

            setPage(1);


            fetchBatteries(
                newFilters,
                1,
                [],
                [],
                limit,
                true
            );
        }


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };


    // --------------------------------------------------
    // AFM BRAND SELECT
    // --------------------------------------------------

    const toggleAfmBrand = (brand) => {

        const supId = Number(
            brand?.sup_id ||
            brand?.SUP_ID ||
            0
        );

        const brandName = (
            brand?.sup_brand ||
            brand?.BRAND_NAME ||
            ""
        )
            .toString()
            .trim();


        if (!supId || !brandName) return;


        const alreadySelected =
            selectedBrandsArray.some(
                (item) =>
                    Number(item?.SUP_ID) === supId
            );


        const newSelectedBrands = alreadySelected

            ? selectedBrandsArray.filter(
                (item) =>
                    Number(item?.SUP_ID) !== supId
            )

            : [
                ...selectedBrandsArray,
                {
                    BRAND_NAME: brandName,
                    SUP_ID: supId
                }
            ];


        const newFilters = {
            ...emptyFilters
        };


        setSelectedBrands(newSelectedBrands);

        setSelectedBrandsArray(newSelectedBrands);

        setSelectedOEBrandsArray([]);

        setSelectedGrades([]);

        setFilters(newFilters);

        setTempFilters({
            ...emptyFilters
        });

        setSelectedBrandTags(newSelectedBrands);

        setPage(1);


        fetchBatteries(
            newFilters,
            1,
            newSelectedBrands,
            []
        );


        window.scrollTo(0, 0);
    };


    // --------------------------------------------------
    // OE BRAND SELECT
    // --------------------------------------------------

    const handleOEBrandsChange = (value) => {

        const newBrands =
            getSelectedOEBrands(value);


        setSelectedOEBrandsArray(newBrands);

        setSelectedBrands([]);

        setSelectedBrandsArray([]);


        const newOEBrands = newBrands.map(
            (brandName) => ({
                BRAND_NAME: brandName,
                SUP_ID: 0,
            })
        );


        setSelectedBrandTags(newOEBrands);


        const newFilters = {
            ...emptyFilters
        };


        setSelectedGrades([]);

        setFilters(newFilters);

        setTempFilters({
            ...emptyFilters
        });

        setPage(1);


        fetchBatteries(
            newFilters,
            1,
            [],
            newBrands
        );


        window.scrollTo(0, 0);
    };


    // --------------------------------------------------
    // REMOVE BRAND TAG
    // --------------------------------------------------

    const removeBrandTag = (brand) => {

        const supId = Number(
            brand?.SUP_ID || 0
        );

        const brandName = (
            brand?.BRAND_NAME ||
            brand?.SUP_BRAND ||
            brand?.ART_BRAND_NAME ||
            ""
        )
            .toString()
            .trim();


        if (!brandName) return;


        if (selectedBrandsArray.length > 0) {

            toggleAfmBrand({
                sup_id: supId,
                sup_brand: brandName
            });

            return;
        }


        if (selectedOEBrandsArray.length > 0) {

            const newOE =
                selectedOEBrandsArray.filter((item) => {

                    const itemName = (
                        typeof item === "string"
                            ? item
                            : item?.BRAND_NAME ||
                            item?.SUP_BRAND ||
                            item?.ART_BRAND_NAME ||
                            item?.brand_name ||
                            item?.name ||
                            ""
                    )
                        .toString()
                        .trim()
                        .toLowerCase();


                    return itemName !== brandName.toLowerCase();
                });


            handleOEBrandsChange(newOE);

            return;
        }


        const newSidebarBrands =
            (filters.brands || []).filter(
                (b) =>
                    !(
                        Number(b?.SUP_ID || 0) === supId &&
                        b?.BRAND_NAME === brandName
                    )
            );


        const newFilters = {
            ...filters,
            brands: newSidebarBrands
        };


        const newTempFilters = {
            ...tempFilters,
            brands: newSidebarBrands
        };


        setFilters(newFilters);

        setTempFilters(newTempFilters);

        setSelectedBrandTags(newSidebarBrands);

        setPage(1);


        fetchBatteries(
            newFilters,
            1,
            [],
            []
        );
    };


    // --------------------------------------------------
    // SELECTED BRAND TAGS
    // --------------------------------------------------

    const BrandsTags = () => {

        if (!selectedBrandTags?.length) {
            return null;
        }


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
                                                SUP_ID: 0
                                            }
                                            : item
                                    )
                                }

                                className="badge badge-pill mr-4 pt-2 pb-2"

                                style={{
                                    backgroundColor: "#e9e9e9",
                                    cursor: "pointer"
                                }}
                            >

                                {brandName}{" "}

                                <i
                                    className="fas fa-times-circle lightColorText"
                                    style={{
                                        cursor: "pointer"
                                    }}
                                />

                            </span>
                        );
                    })}

            </div>
        );
    };


    // --------------------------------------------------
    // CAROUSEL BUTTON GROUP
    // --------------------------------------------------

    const ButtonGroup = ({
        next,
        previous,
        ...rest
    }) => {

        const {
            carouselState: {
                currentSlide
            },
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

                    className={`btn btn-outline-dark btn-sm ${currentSlide === 0 ? "disable" : ""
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
                        marginRight: "-30px",
                    }}

                    className="btn btn-outline-dark btn-sm"

                    onClick={() => next()}
                >
                    <i className="fas fa-chevron-right" />
                </button>

            </div>
        );
    };


    // --------------------------------------------------
    // AFM BRAND CAROUSEL
    // --------------------------------------------------

    const BrandsOptions = () => {

        if (!afmBrands?.length) {
            return null;
        }


        const sortedBrands = [...afmBrands].sort(
            (a, b) =>

                Number(
                    selectedBrandsArray.some(
                        (item) =>
                            Number(item?.SUP_ID) ===
                            Number(b?.sup_id)
                    )
                )

                -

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
                style={{
                    position: "relative"
                }}

                className={`prevent-select ${selectedBrandTags?.length ? "mt-2" : ""
                    }`}
            >

                <Carousel
                    arrows={false}

                    renderButtonGroupOutside={
                        afmBrands.length > 10
                    }

                    customButtonGroup={
                        <ButtonGroup />
                    }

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
                        )
                            .toString()
                            .trim();


                        const selected =
                            selectedBrandsArray.some(
                                (item) =>
                                    Number(item?.SUP_ID) === supId
                            );


                        return (
                            <div
                                key={`afm-brand-${supId}-${index}`}

                                onClick={() =>
                                    toggleAfmBrand(brand)
                                }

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


    // --------------------------------------------------
    // PAGINATION
    // --------------------------------------------------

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
            behavior: "smooth"
        });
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


    // --------------------------------------------------
    // FILTER SIDEBAR
    // --------------------------------------------------

    const renderFiltersSidebar = () => (

        <div className="mt-2 border p-4 batteries-filter-sidebar">

            <h5 className="d-flex align-items-center mb-1">

                <FiFilter className="mr-2" />

                Filters

            </h5>


            {/* GRADE FILTER */}

            {shopByGrades?.length > 0 && (

                <FilterAccordion
                    title="Grade"
                    openAccordion={openAccordion}
                    toggleAccordion={toggleAccordion}
                >

                    <div style={{
                        position: "relative"
                    }}>

                        {shopByGrades.map((grade, idx) => {

                            const gradeKey =
                                grade?.BATTERY_SPECIFICATION;

                            if (!gradeKey) return null;


                            return (
                                <FilterOption
                                    key={`grade-${gradeKey}-${idx}`}

                                    label={gradeKey}

                                    totalStock={grade?.total_stock}

                                    checked={
                                        (selectedGrades || [])
                                            .includes(gradeKey)
                                    }

                                    onChange={() =>
                                        GradeSelect(gradeKey)
                                    }
                                />
                            );
                        })}


                        {gradeLoading && (

                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "rgba(255,255,255,0.75)",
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

                </FilterAccordion>
            )}


            {/* PRODUCT FILTER */}

            {products?.length > 0 && (

                <FilterAccordion
                    title="Product"
                    openAccordion={openAccordion}
                    toggleAccordion={toggleAccordion}
                >

                    {products.map((product, idx) => {

                        const productName =
                            getProductName(product);

                        const productId =
                            getProductId(product);


                        if (
                            !productName ||
                            productId === null
                        ) {
                            return null;
                        }


                        return (
                            <FilterOption
                                key={`product-${productId}-${idx}`}

                                label={productName}

                                totalStock={product?.total_stock}

                                checked={
                                    (tempFilters.product_names || [])
                                        .includes(productName)
                                }

                                onChange={() =>
                                    toggleFilter(
                                        "product_names",
                                        productName
                                    )
                                }
                            />
                        );
                    })}

                </FilterAccordion>
            )}


            {/* BRAND FILTER */}

            {apiFilters?.brands?.length > 0 && (

                <FilterAccordion
                    title="Brands"
                    openAccordion={openAccordion}
                    toggleAccordion={toggleAccordion}
                >

                    {apiFilters.brands.map((brand, index) => {

                        const brandName =
                            brand?.BRAND_NAME ||
                            brand?.SUP_BRAND ||
                            "";

                        const supId =
                            Number(brand?.SUP_ID || 0);


                        if (!brandName) return null;


                        const isSelected =
                            (tempFilters.brands || []).some(
                                (item) =>
                                    Number(item?.SUP_ID || 0) === supId &&
                                    item?.BRAND_NAME === brandName
                            );


                        return (
                            <FilterOption
                                key={`brand-${supId}-${index}`}

                                label={brandName}

                                totalStock={brand?.total_stock}

                                checked={isSelected}

                                onChange={() => {

                                    setTempFilters((prev) => {

                                        const current =
                                            prev.brands || [];


                                        const exists =
                                            current.some(
                                                (item) =>
                                                    Number(item?.SUP_ID || 0) === supId &&
                                                    item?.BRAND_NAME === brandName
                                            );


                                        return {
                                            ...prev,

                                            brands: exists

                                                ? current.filter(
                                                    (item) =>
                                                        !(
                                                            Number(item?.SUP_ID || 0) === supId &&
                                                            item?.BRAND_NAME === brandName
                                                        )
                                                )

                                                : [
                                                    ...current,
                                                    {
                                                        BRAND_NAME: brandName,
                                                        SUP_ID: supId,
                                                    },
                                                ],
                                        };
                                    });
                                }}
                            />
                        );
                    })}

                </FilterAccordion>
            )}


            {/* OTHER FILTERS */}

            {filterOptions.map((opt) => {

                const items =
                    getFilterOptions(opt.key);


                if (!items.length) return null;


                return (
                    <FilterAccordion
                        key={opt.key}

                        title={opt.title}

                        openAccordion={openAccordion}

                        toggleAccordion={toggleAccordion}
                    >

                        {items.map((item) => (

                            <FilterOption
                                key={`${opt.key}-${item.value}`}

                                label={item.value}

                                totalStock={item.total_stock}

                                checked={
                                    (tempFilters[opt.key] || [])
                                        .includes(item.value)
                                }

                                onChange={() =>
                                    toggleFilter(
                                        opt.key,
                                        item.value
                                    )
                                }
                            />

                        ))}

                    </FilterAccordion>
                );
            })}


            {/* ACTION BUTTONS */}

            <div className="mt-3">

                <button
                    className="btn btn-primary btn-block"

                    onClick={applyFilters}

                    disabled={filtersLoading}
                >
                    Apply Filters
                </button>


                <button
                    className="btn btn-outline-secondary btn-block mt-2"

                    onClick={clearFilters}

                    disabled={filtersLoading}
                >
                    Clear Filters
                </button>

            </div>

        </div>
    );


    // --------------------------------------------------
    // MAIN RENDER
    // --------------------------------------------------

    return (

        <>

            {loading ? (

                <div style={{
                    height: "100vh"
                }}>
                    <OverlayLoader />
                </div>

            ) : (

                <div
                    className="header-bottom batteries-page main-container"

                    style={{
                        borderBottom: "1px solid rgb(226, 226, 226)",
                        marginBottom: "10px",
                        minHeight: "70vh"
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
                                    dir === "rtl"
                                        ? "right"
                                        : "left"
                            }}
                        >

                            <div className="row">

                                {/* ---------------------------------
                                    FILTER SIDEBAR
                                ---------------------------------- */}

                                {showSidebar && (

                                    <div className="col-12 col-lg-3 mb-3 mb-lg-0">

                                        {renderFiltersSidebar()}

                                    </div>
                                )}


                                {/* ---------------------------------
                                    MAIN CONTENT
                                ---------------------------------- */}

                                <div
                                    className={
                                        showSidebar
                                            ? "col-12 col-lg-9"
                                            : "col-12"
                                    }
                                >

                                    <h2
                                        className="mt-2 batteries-title"

                                        style={{
                                            color: "#132530",
                                            fontFamily: "Montserrat, Arial, sans-serif",
                                            fontSize: "22px",
                                            fontWeight: "500",
                                        }}
                                    >
                                        {title}
                                    </h2>


                                    {/* ---------------------------------
                                        BRAND CAROUSELS
                                    ---------------------------------- */}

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


                                        {/* STICKY BRAND BAR */}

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
                                                        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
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
                                                    className={`sticky-spacer ${isSticky
                                                            ? "col-12 col-md-4 mb-2 mb-md-0"
                                                            : ""
                                                        }`}

                                                    style={
                                                        isSticky
                                                            ? {
                                                                color: "#59666e",
                                                                fontFamily: "Montserrat, Arial, sans-serif",
                                                                fontSize: "12px",
                                                                fontWeight: "500",
                                                                lineHeight: "2",
                                                                display: "flex",
                                                                alignItems: "center",
                                                                width: "100%",
                                                                paddingRight: "3%",
                                                            }
                                                            : {
                                                                display: "none"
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


                                        {/* ---------------------------------
                                            SHOP BY GRADE
                                        ---------------------------------- */}

                                        <div
                                            style={{
                                                display: isSticky
                                                    ? "none"
                                                    : "block",
                                            }}
                                        >

                                            {shopByGrades.length > 0 && (

                                                <div className="mb-2">

                                                    <h5 className="text-muted mt-3 mb-2">
                                                        Shop By Grade
                                                    </h5>


                                                    <div
                                                        style={{
                                                            position: "relative"
                                                        }}
                                                    >

                                                        <ShopByBatteriesGradesOptions
                                                            shopByGrades={shopByGrades}

                                                            selectedGrades={selectedGrades}

                                                            onGradeSelect={GradeSelect}
                                                        />


                                                        {gradeLoading && (

                                                            <div
                                                                style={{
                                                                    position: "absolute",
                                                                    inset: 0,
                                                                    background: "rgba(255,255,255,0.75)",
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

                                        </div>

                                    </div>


                                    {/* ---------------------------------
                                        PRODUCT COUNT
                                    ---------------------------------- */}

                                    <div className="row">

                                        {battery.length > 0 && (

                                            <div className="col-12 pt-4">

                                                {t("total_items", {
                                                    total: totalRecords || 0,
                                                })}

                                            </div>
                                        )}


                                        {/* ---------------------------------
                                            PRODUCT LIST
                                        ---------------------------------- */}

                                        <div className="col-12">

                                            <div className="row pb-4">

                                                {battery.length > 0 ? (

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
                                                            slugify(`${productSlug}`.toLowerCase()) +
                                                            "-" +
                                                            slugify(`${part.ART_SEARCH_NUMBER}`.toLowerCase()) +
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
                                                                            ? Number(part?.VD_BG_PRICE ?? 0).toFixed(2)
                                                                            : Number(part?.VD_BB_PRICE ?? 0).toFixed(2)
                                                                    }

                                                                    display_price={part.display_price ?? 0}

                                                                    mrp={
                                                                        `${part.VD_PRICE_MRP}` ||
                                                                        `${part?.stock_price_mrp}` ||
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

                                                                    isBattery={true}

                                                                    saveScrollPosition={saveScrollPosition}
                                                                />

                                                            </div>
                                                        );
                                                    })

                                                ) : (

                                                    /* ---------------------------------
                                                        CENTERED OUT OF STOCK
                                                    ---------------------------------- */

                                                    <div className="col-12">

                                                        <div className="batteries-empty-wrapper">

                                                            <div className="out-of-stock-card batteries-empty-card">

                                                                <div className="out-of-stock-icon">

                                                                    <i className="fas fa-exclamation-circle"></i>

                                                                </div>


                                                                <div className="out-of-stock-title">

                                                                    Temporarily Out of Stock

                                                                </div>


                                                                <div className="out-of-stock-text">

                                                                    This part is currently unavailable and will be
                                                                    restocked soon. Our team is updating inventory
                                                                    to make it available shortly.

                                                                    <br />
                                                                    <br />

                                                                    Thank you for your patience. Please check back
                                                                    again soon for updates.

                                                                </div>

                                                            </div>

                                                        </div>

                                                    </div>

                                                )}

                                            </div>

                                        </div>

                                    </div>


                                    {/* ---------------------------------
                                        PAGINATION
                                    ---------------------------------- */}

                                    <BatteriesPagination
                                        page={page}

                                        totalPages={totalPages}

                                        totalRecords={totalRecords}

                                        limit={limit}

                                        onPageChange={handlePageChange}

                                        onLimitChange={handleLimitChange}
                                    />

                                </div>

                            </div>

                        </nav>

                    </div>

                </div>

            )}

        </>

    );
};


// --------------------------------------------------
// FILTER ACCORDION
// --------------------------------------------------

const FilterAccordion = ({
    title,
    openAccordion,
    toggleAccordion,
    children
}) => {

    const isOpen = openAccordion === title;


    return (

        <div className="filter-accordion">

            <div
                className="filter-accordion-header"

                onClick={() =>
                    toggleAccordion(title)
                }
            >

                <span>
                    {title}
                </span>


                {isOpen
                    ? <FiChevronUp size={16} />
                    : <FiChevronDown size={16} />
                }

            </div>


            {isOpen && (

                <div className="filter-accordion-body">
                    {children}
                </div>

            )}

        </div>
    );
};


// --------------------------------------------------
// FILTER OPTION
// --------------------------------------------------

const FilterOption = ({
    label,
    checked,
    onChange,
    totalStock
}) => (

    <label className="filter-option">

        <input
            type="checkbox"
            checked={checked}
            onChange={onChange}
        />


        <span title={label}>

            {label}

            {totalStock
                ? ` (${totalStock})`
                : ""
            }

        </span>


        {checked && (

            <FiCheck
                size={12}
                className="filter-option-check"
            />

        )}

    </label>
);


export default Batteries;
