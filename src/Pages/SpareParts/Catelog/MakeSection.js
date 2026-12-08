// import React, { useContext, useEffect, useRef, useState } from "react";

// import { NavLink, useLocation, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";

// import { useParams } from "react-router-dom";

// // import CarSearchBox from "../Cars/CarSeachBox";
// import { Helmet } from "react-helmet";
// import { ConfigContext } from "../../../Context/ConfigContext";
// import UniCarSearch from "../../Cars/UniCarSearch";
// import CarSelectionSection from "../../Cars/CarSelectionSection";
// import OtherParts from "../OtherParts";
// import PopularSuppliers from "../PopularSuppliers";
// import Sections from "./Sections";
// import Tabs from "./Tabs";
// import axios from "axios";
// import { AddToGarage } from "../../../Helper/MyCars";
// import slugify from "slugify";
// import MobSection from "./MobSection";
// import { OverlayLoader } from "../../../Components/Shimmers";
// import useIsMobile from "../../../Helper/useIsMobile";


// const MakeSection = () => {
//     const isMobileView = useIsMobile(768);
//     const { currency } = useContext(ConfigContext);
//     const location = useLocation();
//     const { t } = useTranslation();
//     const locale = localStorage.getItem("lang") ?? "en";
//     const { gdcURL, makes, setContextPCID, setContextMSID } = useContext(ConfigContext);
//     const dir = localStorage.getItem("dir");
//     var { make, model } = useParams();
//     const [MFA_ID, setMFAID] = useState(0);
//     const [loading, setLoading] = useState(true);

//     const [parts, setParts] = useState([]);

//     const [selectedOE, setSelectedOE] = useState(null);
//     const [selectedBrands, setSelectedBrands] = useState([]);

//     const [departmentName, setDepartmentName] = useState("");
//     const [supplierName, setSupplierName] = useState("");

//     const [car_info, setCarInfo] = useState(
//         localStorage.getItem("car_info")
//             ? JSON.parse(localStorage.getItem("car_info"))
//             : []
//     );
//     const [loadMore, setLoadMore] = useState(false);
//     const loadMoreRef = useRef(null);

//     const navigate = useNavigate();
//     const [models, setModels] = useState([]);
//     const [series, setSeries] = useState([]);
//     const [showAllModels, setShowAllModels] = useState(false);
//     const modelsPerLine = 3;
//     const modelsToShow = showAllModels ? models : models.slice(0, modelsPerLine * 2);

//     useEffect(() => {
//         var foundMake = makes.find((m) => m.MFA_BRAND === make);
//         if (foundMake) {
//             setMFAID(foundMake.MFA_ID);
//         }
//     }, [make, makes]);

//     useEffect(() => {

//         if (!make) return;

//         let mfa_id = MFA_ID;

//         if (!mfa_id) {
//             const foundMake = makes.find((m) => m.MFA_BRAND === make);
//             if (foundMake) {
//                 mfa_id = foundMake.MFA_ID;
//                 setMFAID(foundMake.MFA_ID);
//             }
//         }

//         if (mfa_id && mfa_id !== 0) {

//             setLoading(true);

//             fetch(`${gdcURL}/Cars/GetUniModels?MFAID=${mfa_id}`)
//                 .then((res) => res.json())
//                 .then((data) => {
//                     setModels(data.data || []);
//                 })
//                 .catch((err) => {
//                     console.log("Models API Error:", err);
//                 })
//                 .finally(() => {
//                     setLoading(false);
//                 });

//         }

//     }, [make, MFA_ID]);


//     useEffect(() => {

//         if (!model) return;

//         const ms_id = model.split('-')[0];

//         let mfa_id = MFA_ID;

//         if (!mfa_id) {
//             const foundMake = makes.find((m) => m.MFA_BRAND === make);
//             if (foundMake) {
//                 mfa_id = foundMake.MFA_ID;
//             }
//         }

//         if (ms_id && mfa_id) {

//             setLoading(true); // ✅ START LOADING

//             axios.get(`${gdcURL}/Cars/GetUniSeries?MFAID=${mfa_id}&MSID=${ms_id}`)
//                 .then(res => {
//                     setSeries(res.data.data || []);
//                 })
//                 .catch(err => {
//                     console.log("Series API Error:", err);
//                 })
//                 .finally(() => {
//                     setLoading(false); // ✅ STOP LOADING
//                 });

//         }
//     }, [model, MFA_ID]);


//     const SaveCar = async (pc_id) => {
//         var ms_id = model.split('-')[0];
//         var mfa_id = make.split('-')[0];
//         if (pc_id && ms_id) {
//             localStorage.setItem('mfa_id', mfa_id);
//             localStorage.setItem('pc_id', pc_id);
//             localStorage.setItem('ms_id', ms_id);


//             var car = await GetCarInfo();
//             localStorage.setItem('car_info', JSON.stringify([car]));

//             AddToGarage(car);

//             navigate('/Spare-Parts/Catelog')

//         }

//     }

//     const GetCarInfo = async () => {
//         var response = await axios.get(`${gdcURL}/Cars/GetCarInfo?pc_id=${localStorage.getItem('pc_id')}&lang=${locale}`);
//         var data = response.data;

//         localStorage.setItem('car_info', JSON.stringify(data.data));
//         setContextPCID(data.data[0].PC_ID)
//         setContextMSID(data.data[0].PC_MS_ID)
//         return data.data[0];

//     }

//     return (
//         <>
//             {
//                 loading ?
//                     <div style={{ height: "70vh" }}>
//                         <OverlayLoader />
//                     </div>
//                     :
//                     <main style={{ marginTop: '-10px', textAlign: dir === 'rtl' ? 'right' : '' }} className="main" dir={dir} >

//                         <Helmet>
//                             <title>{departmentName || "Spare Parts"}</title>
//                             <meta name="keywords" />
//                         </Helmet>

//                         <div className="row justify-content-center pl-2" style={{ backgroundColor: '#FFF' }}>
//                             <div className="col-md-8">
//                                 <nav aria-label="breadcrumb" className="breadcrumb-nav">
//                                     <ol className="breadcrumb">
//                                         <li className="breadcrumb-item">
//                                             <NavLink to={"/"}>
//                                                 <i className="icon-home" />
//                                             </NavLink>
//                                         </li>
//                                         <li className="breadcrumb-item">
//                                             <NavLink to={`/Spare-Parts/Catelog`}>{t("catelog")}</NavLink>
//                                         </li>
//                                         <li className="breadcrumb-item active" aria-current="page">
//                                             {departmentName}
//                                         </li>
//                                     </ol>
//                                 </nav>
//                             </div>
//                         </div>
//                         <div className="row justify-content-center pl-2" style={{ backgroundColor: '#FFF' }}>
//                             <div className="col-md-8 mt-2">
//                                 <h2 style={{ color: '#132530', fontFamily: 'Montserrat, Arial, sans-serif', fontSize: '22px', fontWeight: '500', lineHeight: '24px' }}>
//                                     {t('make_parts_catelogue', { make: make })}
//                                 </h2>
//                             </div>
//                         </div>
//                         <div className="row justify-content-center pl-2" style={{ backgroundColor: '#FFF' }}>
//                             <div className="col-md-12" >
//                                 <div className="row justify-content-center pt-0" >
//                                     <div className="col-12 col-md-5 col-lg-4 mb-3 mb-md-0" >
//                                         <div style={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}>
//                                             <UniCarSearch makeSection={true} defaultMake={make && make} defaultModel={model && model.split('-')[1]} defaultMSID={model && model.split('-')[0]} redirectStatus={true} />
//                                         </div>
//                                     </div>
//                                     <div className="col-12 col-md-7 col-lg-5" >
//                                         <center>
//                                             <br />
//                                             <h2 style={{ color: '#132530', fontFamily: 'Montserrat, Arial, sans-serif', fontSize: '22px', fontWeight: '500', lineHeight: '24px' }}>
//                                                 {t('where_to_buy_at_good', { value: departmentName })}
//                                             </h2>
//                                             <div style={{
//                                                 width: 'min(300px, 100%)',
//                                                 height: '200px',
//                                                 overflow: 'hidden',
//                                                 position: 'relative',
//                                                 margin: '0 auto'
//                                             }}>
//                                                 <img
//                                                     src={`${gdcURL}/make_logo/${MFA_ID}.png`}
//                                                     className="img-fluid"
//                                                     alt={departmentName}
//                                                     style={{
//                                                         position: 'absolute',
//                                                         top: '-10px',
//                                                         width: 'calc(50% + 100px)',
//                                                         height: 'calc(50% + 100px)',
//                                                         objectFit: 'cover'
//                                                     }}
//                                                     onError={({ currentTarget }) => {
//                                                         currentTarget.onerror = null;
//                                                         currentTarget.src = "https://placehold.co/100x100/FFFFFF/FFFFFF/png";
//                                                     }}
//                                                 />
//                                             </div>
//                                         </center>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>


//                         <div className="row justify-content-center mt-3">
//                             <div className="col-lg-9">
//                                 {!model && <h3 style={{ fontWeight: 500 }}>{t('spare_parts_for_your', { make: make })}</h3>}
//                                 {models && models.length > 0 && model && (
//                                     <h3 style={{ fontWeight: 500 }}>
//                                         {t('spare_parts_for_your_model', {
//                                             make: models.find((item) =>
//                                                 Number(model.split('-')[0]) === Number(item.MS_ID)
//                                             )?.MS_NAME
//                                         })}
//                                     </h3>
//                                 )}
//                             </div>
//                         </div>
//                         <div className="row justify-content-center pl-2">

//                             {
//                                 !model && models && modelsToShow.map((item, index) => {
//                                     if (index > 0 && index % modelsPerLine === 0) {
//                                         return (
//                                             <>
//                                                 <div className="w-100"></div>
//                                                 <div className="col-sm-3 m-1" style={{ backgroundColor: '#FFF', border: '1px solid #EEE', display: 'flex', alignItems: 'center', justifyContent: 'center', }}>
//                                                     <NavLink style={{ width: '100%' }} onClick={() => {
//                                                         window.location = `/Car-Brands/${make}/${item.MS_ID}-${slugify(item.MS_NAME)}`
//                                                     }} to={() => { }}>
//                                                         <table style={{ textAlign: 'center' }}>
//                                                             <tr>
//                                                                 <td rowSpan={2} style={{ height: '100px', width: '120px', textAlign: dir === 'rtl' ? 'right' : 'left' }}>
//                                                                     <img
//                                                                         width={100}
//                                                                         src={`${gdcURL}/car-ms-images/${item.MS_ID}`}
//                                                                         style={{ float: 'left' }}
//                                                                         onError={e => {
//                                                                             e.target.src = `${window.location.protocol}/${window.location.host}/assets/images/placeholder_car.png`;
//                                                                         }}
//                                                                         alt="Ghayar's Car Placeholder Image"
//                                                                     />
//                                                                 </td>
//                                                                 <td className={`nav-link-custom`} style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
//                                                                     <b>{item && item.label && item.label.split(' ')[0]}</b> <br />
//                                                                     {item.label}
//                                                                 </td>
//                                                             </tr>
//                                                         </table>
//                                                     </NavLink>
//                                                 </div>
//                                             </>
//                                         );
//                                     }
//                                     return (
//                                         <div className="col-sm-3 m-1" style={{ backgroundColor: '#FFF', border: '1px solid #EEE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//                                             <NavLink style={{ width: '100%' }} onClick={() => {

//                                                 window.location = `/Car-Brands/${make}/${item.MS_ID}-${slugify(item.MS_NAME)}`
//                                             }} to={() => { }} >
//                                                 <table style={{ textAlign: 'center' }}>
//                                                     <tr>
//                                                         <td rowSpan={2} style={{ height: '100px', width: '120px', textAlign: 'left' }}>
//                                                             <img
//                                                                 width={100}
//                                                                 src={`${gdcURL}/car-ms-images/${item.MS_ID}`}
//                                                                 style={{ float: 'left' }}
//                                                                 alt={item && item.label}
//                                                                 onError={e => {
//                                                                     e.target.src = `${window.location.protocol}//${window.location.host}/assets/images/placeholder_car.png`;
//                                                                 }}
//                                                             />
//                                                         </td>
//                                                         <td className={`nav-link-custom`} style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
//                                                             <b>{item && item.label && item.label.split(' ')[0]}</b> <br />
//                                                             {item.label}
//                                                         </td>
//                                                     </tr>
//                                                 </table>
//                                             </NavLink>
//                                         </div>
//                                     );
//                                 })
//                             }
//                             <div className="col-lg-12 pb-4">
//                                 {!model && models && models.length > modelsPerLine * 2 && (
//                                     <div className="text-center mt-3">
//                                         <button
//                                             className="btn btn-link"
//                                             onClick={() => setShowAllModels(!showAllModels)}
//                                             style={{ textDecoration: 'none' }}
//                                         >
//                                             {showAllModels ? t('show_less') : t('show_more')}
//                                             <i style={{ marginRight: dir === 'rtl' ? '10px' : '' }} className={`fas fa-chevron-${showAllModels ? 'up' : 'down'} ml-2`}></i>
//                                         </button>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>

//                         <div className="row justify-content-center px-2">
//                             <div className="col-md-9 pb-4">
//                                 <div className="row justify-content-left">

//                                     {
//                                         series && series.map((item, index) => {
//                                             return <div key={item.PC_ID || index} className="col-6 col-sm-4 col-md-3 p-2">
//                                                 <NavLink onClick={() => SaveCar(item.PC_ID)} >{item.label}</NavLink>
//                                             </div>
//                                         })
//                                     }
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="row justify-content-center">
//                             <div className="col-lg-9">
//                                 <h3 style={{ fontWeight: 500 }}>{t('parts_catelogue_online', { make: make })}</h3>
//                             </div>
//                         </div>
//                         {isMobileView ? <MobSection showAll={true} /> : <Tabs />}
//                     </main>
//             }
//         </>
//     );
// };
// const ImageWithFallback = ({ src, index, alt, fallbackText, OE }) => {
//     const [imgError, setImgError] = useState(false);

//     const handleError = () => {
//         setImgError(true);
//     };
//     const fallbackStyle = {
//         textAlign: "center",
//         fontSize: "10px",
//         padding: "10px",
//         wordBreak: "break-word",
//         maxWidth: "90%",
//     };

//     const containerStyle = {
//         position: "relative",
//         width: "100%",
//         height: "40px",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//     };
//     return (
//         <div style={containerStyle}>
//             {imgError ? (
//                 <div style={fallbackStyle}>{fallbackText}</div>
//             ) : (
//                 <img
//                     draggable="false"
//                     style={{
//                         height: "40px",
//                         margin: "auto",
//                         float: "none",
//                         marginTop: OE === false ? "5px" : 0,
//                     }}
//                     key={`img-part-${index}`}
//                     src={src}
//                     alt={alt}
//                     onError={handleError}
//                 />
//             )}
//         </div>
//     );


// };
// export default MakeSection;


import React, {
    useContext,
    useEffect,
    useRef,
    useState
} from "react";

import { NavLink, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import axios from "axios";
import slugify from "slugify";

import { ConfigContext } from "../../../Context/ConfigContext";
import { axiosGet } from "../../../Apis/axiosMethods";
import {
    AddToGarage,
    GetGarages
} from "../../../Helper/MyCars";

import UniCarSearch from "../../Cars/UniCarSearch";
import Tabs from "./Tabs";
import MobSection from "./MobSection";

import { OverlayLoader } from "../../../Components/Shimmers";
import useIsMobile from "../../../Helper/useIsMobile";

// =========================================
// API REQUEST CACHE
// =========================================

const apiCache = new Map();

const cachedRequest = async (key, requestFunction) => {
    if (apiCache.has(key)) {
        return apiCache.get(key);
    }

    const request = requestFunction().catch((error) => {
        apiCache.delete(key);
        throw error;
    });

    apiCache.set(key, request);

    return request;
};

// =========================================
// RESPONSE HELPERS
// =========================================

const getResponseData = (response) => {
    if (response?.data?.data !== undefined) {
        return response.data.data;
    }

    if (response?.data !== undefined) {
        return response.data;
    }

    return response;
};

const getVehicleStorage = () => {
    try {
        const data = JSON.parse(
            localStorage.getItem("car_info") || "[]"
        );

        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
};

const getMakeName = (item) => {
    return (
        item?.MFA_BRAND ||
        item?.MFA_NAME ||
        item?.CV_MFA_NAME ||
        item?.label ||
        ""
    );
};

// =========================================
// COMPONENT
// =========================================

const MakeSection = () => {
    const isMobileView = useIsMobile(768);

    const navigate = useNavigate();
    const { make, model } = useParams();
    const { t } = useTranslation();

    const {
        gdcURL,
        makes,
        setMakes,
        vehicleType,
        setMyGarageCars,
        setContextPCID,
        setContextMSID
    } = useContext(ConfigContext);

    const isTruck = Number(vehicleType) === 1;
    const currentVehicleType = isTruck ? 1 : 0;

    const locale = localStorage.getItem("lang") || "en";
    const dir = localStorage.getItem("dir");

    // Vehicle-specific placeholder
    const vehiclePlaceholder = isTruck
        ? "/assets/images/placeholder_truck.png"
        : "/assets/images/placeholder_car.png";

    // =========================================
    // STATES
    // =========================================

    const [MFA_ID, setMFAID] = useState(0);

    const [models, setModels] = useState([]);
    const [series, setSeries] = useState([]);

    const [departmentName, setDepartmentName] = useState("");

    const [makeLoading, setMakeLoading] = useState(true);
    const [modelsLoading, setModelsLoading] = useState(false);
    const [seriesLoading, setSeriesLoading] = useState(false);
    const [savingVehicle, setSavingVehicle] = useState(false);

    const [showAllModels, setShowAllModels] = useState(false);

    const makesRef = useRef({
        0: [],
        1: []
    });

    const modelsPerLine = 3;

    const modelsToShow = showAllModels
        ? models
        : models.slice(0, modelsPerLine * 2);

    const loading =
        makeLoading ||
        modelsLoading ||
        (!!model && seriesLoading) ||
        savingVehicle;

    // Keep makes separately for CAR and TRUCK.
    useEffect(() => {
        if (Array.isArray(makes) && makes.length > 0) {
            makesRef.current[currentVehicleType] = makes;
        }
    }, [makes, currentVehicleType]);

    // =========================================
    // RESET WHEN MAKE / VEHICLE TYPE CHANGES
    // =========================================

    useEffect(() => {
        setMFAID(0);
        setModels([]);
        setSeries([]);
        setDepartmentName("");
        setShowAllModels(false);

        setMakeLoading(true);
        setModelsLoading(false);
        setSeriesLoading(false);
    }, [make, isTruck]);

    // =========================================
    // GET MAKES
    // =========================================

    useEffect(() => {
        let isMounted = true;

        const fetchMake = async () => {
            setMakeLoading(true);

            try {
                let makeList = makesRef.current[currentVehicleType];

                if (!Array.isArray(makeList) || makeList.length === 0) {
                    const endpoint = isTruck
                        ? "/Parts/GetTrucksMakes"
                        : "/Parts/GetMakes";

                    makeList = await cachedRequest(
                        `makes_${currentVehicleType}`,
                        async () => {
                            const response = await axiosGet(endpoint);
                            return getResponseData(response);
                        }
                    );

                    if (!Array.isArray(makeList)) {
                        makeList = [];
                    }

                    makesRef.current[currentVehicleType] = makeList;

                    if (isMounted && currentVehicleType === 0) {
                        setMakes(makeList);
                    }
                }

                const foundMake = makeList.find(
                    (item) =>
                        String(getMakeName(item)).toLowerCase() ===
                        String(make).toLowerCase()
                );

                if (!foundMake) {
                    console.error("Make not found:", make);
                    return;
                }

                const mfa_id =
                    foundMake.MFA_ID ||
                    foundMake.CV_MFA_ID ||
                    foundMake.MFAID ||
                    0;

                if (!mfa_id) {
                    return;
                }

                if (isMounted) {
                    setMFAID(mfa_id);
                    setDepartmentName(getMakeName(foundMake));
                }
            } catch (error) {
                console.error("Get Makes API Error:", error);
            } finally {
                if (isMounted) {
                    setMakeLoading(false);
                }
            }
        };

        if (make) {
            fetchMake();
        } else {
            setMakeLoading(false);
        }

        return () => {
            isMounted = false;
        };
    }, [make, isTruck, currentVehicleType, setMakes]);

    // =========================================
    // GET MODELS
    // =========================================

    useEffect(() => {
        let isMounted = true;

        const fetchModels = async () => {
            if (!MFA_ID) {
                setModels([]);
                setModelsLoading(false);
                return;
            }

            setModelsLoading(true);

            try {
                const endpoint = isTruck
                    ? "/Parts/GetTrucksUniModels"
                    : "/Parts/GetUniModels";

                const modelData = await cachedRequest(
                    `models_${currentVehicleType}_${MFA_ID}`,
                    async () => {
                        const response = await axiosGet(endpoint, {
                            MFAID: MFA_ID,
                            mfa_id: MFA_ID
                        });

                        return getResponseData(response);
                    }
                );

                if (isMounted) {
                    setModels(
                        Array.isArray(modelData) ? modelData : []
                    );
                }
            } catch (error) {
                console.error("Get Models API Error:", error);

                if (isMounted) {
                    setModels([]);
                }
            } finally {
                if (isMounted) {
                    setModelsLoading(false);
                }
            }
        };

        fetchModels();

        return () => {
            isMounted = false;
        };
    }, [MFA_ID, isTruck, currentVehicleType]);

    // =========================================
    // GET SERIES
    // =========================================

    useEffect(() => {
        let isMounted = true;

        const fetchSeries = async () => {
            if (!MFA_ID || !model) {
                setSeries([]);
                setSeriesLoading(false);
                return;
            }

            const ms_id = model.split("-")[0];

            if (!ms_id) {
                setSeries([]);
                setSeriesLoading(false);
                return;
            }

            setSeriesLoading(true);

            try {
                const endpoint = isTruck
                    ? "/Parts/GetTrucksUniSeries"
                    : "/Parts/GetUniSeries";

                const seriesData = await cachedRequest(
                    `series_${currentVehicleType}_${MFA_ID}_${ms_id}`,
                    async () => {
                        const response = await axiosGet(endpoint, {
                            MFAID: MFA_ID,
                            MSID: ms_id,
                            ms_id
                        });

                        return getResponseData(response);
                    }
                );

                if (isMounted) {
                    setSeries(
                        Array.isArray(seriesData) ? seriesData : []
                    );
                }
            } catch (error) {
                console.error("Get Series API Error:", error);

                if (isMounted) {
                    setSeries([]);
                }
            } finally {
                if (isMounted) {
                    setSeriesLoading(false);
                }
            }
        };

        fetchSeries();

        return () => {
            isMounted = false;
        };
    }, [MFA_ID, model, isTruck, currentVehicleType]);

    // =========================================
    // GET VEHICLE INFORMATION
    // =========================================

    const GetCarInfo = async (vehicleID) => {
        let response;

        if (isTruck) {
            response = await axiosGet(
                `/Parts/GetTruckInfo?pc_id=${vehicleID}&cv_id=${vehicleID}&lang=${locale}`
            );
        } else {
            response = await axios.get(
                `${gdcURL}/Cars/GetCarInfo?pc_id=${vehicleID}&lang=${locale}`
            );
        }

        const data = getResponseData(response);

        const vehicle = Array.isArray(data) ? data[0] : data;

        if (!vehicle) {
            throw new Error("Vehicle information not found");
        }

        return vehicle;
    };

    // =========================================
    // SAVE VEHICLE
    // =========================================

    const SaveCar = async (vehicleID) => {
        if (!vehicleID || !MFA_ID || !model || savingVehicle) {
            return;
        }

        try {
            setSavingVehicle(true);

            const selectedModelID = model.split("-")[0];

            const vehicle = await GetCarInfo(vehicleID);

            const actualVehicleID =
                vehicle.CV_ID ||
                vehicle.PC_ID ||
                vehicle.pc_id ||
                vehicleID;

            const actualModelID =
                vehicle.CV_MS_ID ||
                vehicle.PC_MS_ID ||
                vehicle.MS_ID ||
                selectedModelID;

            const actualMakeID =
                vehicle.CV_MFA_ID ||
                vehicle.PC_MFA_ID ||
                vehicle.MFA_ID ||
                MFA_ID;

            localStorage.setItem("pc_id", String(actualVehicleID));
            localStorage.setItem("mfa_id", String(actualMakeID));
            localStorage.setItem("ms_id", String(actualModelID));

            // Preserve the other vehicle type.
            const vehicleStorage = getVehicleStorage();

            const vehicleKey = isTruck ? "truck" : "car";

            const updatedStorage = vehicleStorage.filter(
                (item) => !item?.[vehicleKey]
            );

            updatedStorage.push({
                [vehicleKey]: vehicle
            });

            localStorage.setItem(
                "car_info",
                JSON.stringify(updatedStorage)
            );

            setContextPCID(actualVehicleID);
            setContextMSID(actualModelID);

            await AddToGarage(vehicle, currentVehicleType);

            if (setMyGarageCars) {
                setMyGarageCars(
                    GetGarages(currentVehicleType)
                );
            }

            navigate("/Spare-Parts/Catelog");
        } catch (error) {
            console.error("Save Vehicle Error:", error);
        } finally {
            setSavingVehicle(false);
        }
    };

    // =========================================
    // OPEN MODEL
    // =========================================

    const openModel = (item) => {
        const modelID = item.MS_ID || item.CV_MS_ID;

        if (!modelID) {
            return;
        }

        const modelName =
            item.MS_NAME ||
            item.CV_MS_NAME ||
            item.label ||
            "";

        navigate(
            `/Car-Brands/${make}/${modelID}-${slugify(modelName)}`
        );
    };

    // =========================================
    // RENDER
    // =========================================

    return (
        <>
            {loading ? (
                <div style={{ height: "70vh" }}>
                    <OverlayLoader />
                </div>
            ) : (
                <main
                    style={{
                        marginTop: "-10px",
                        textAlign: dir === "rtl" ? "right" : ""
                    }}
                    className="main"
                    dir={dir}
                >
                    <Helmet>
                        <title>{departmentName || "Spare Parts"}</title>
                        <meta name="keywords" />
                    </Helmet>

                    {/* BREADCRUMB */}

                    <div
                        className="row justify-content-center pl-2"
                        style={{ backgroundColor: "#FFF" }}
                    >
                        <div className="col-md-8">
                            <nav
                                aria-label="breadcrumb"
                                className="breadcrumb-nav"
                            >
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <NavLink to="/">
                                            <i className="icon-home" />
                                        </NavLink>
                                    </li>

                                    <li className="breadcrumb-item">
                                        <NavLink to="/Spare-Parts/Catelog">
                                            {t("catelog")}
                                        </NavLink>
                                    </li>

                                    <li
                                        className="breadcrumb-item active"
                                        aria-current="page"
                                    >
                                        {departmentName}
                                    </li>
                                </ol>
                            </nav>
                        </div>
                    </div>

                    {/* PAGE TITLE */}

                    <div
                        className="row justify-content-center pl-2"
                        style={{ backgroundColor: "#FFF" }}
                    >
                        <div className="col-md-8 mt-2">
                            <h2
                                style={{
                                    color: "#132530",
                                    fontFamily: "Montserrat, Arial, sans-serif",
                                    fontSize: "22px",
                                    fontWeight: "500",
                                    lineHeight: "24px"
                                }}
                            >
                                {t("make_parts_catelogue", { make })}
                            </h2>
                        </div>
                    </div>

                    {/* SEARCH AND MAKE LOGO */}

                    <div
                        className="row justify-content-center pl-2"
                        style={{ backgroundColor: "#FFF" }}
                    >
                        <div className="col-md-12">
                            <div className="row justify-content-center pt-0">
                                <div className="col-12 col-md-5 col-lg-4 mb-3 mb-md-0">
                                    <div
                                        style={{
                                            width: "100%",
                                            maxWidth: "400px",
                                            margin: "0 auto"
                                        }}
                                    >
                                        <UniCarSearch
                                            makeSection={true}
                                            defaultMake={make}
                                            defaultModel={
                                                model && model.split("-")[1]
                                            }
                                            defaultMSID={
                                                model && model.split("-")[0]
                                            }
                                            redirectStatus={true}
                                        />
                                    </div>
                                </div>

                                <div className="col-12 col-md-7 col-lg-5">
                                    <center>
                                        <br />

                                        <h2
                                            style={{
                                                color: "#132530",
                                                fontFamily: "Montserrat, Arial, sans-serif",
                                                fontSize: "22px",
                                                fontWeight: "500",
                                                lineHeight: "24px"
                                            }}
                                        >
                                            {t("where_to_buy_at_good", {
                                                value: departmentName
                                            })}
                                        </h2>

                                        <div
                                            style={{
                                                width: "min(300px, 100%)",
                                                height: "200px",
                                                overflow: "hidden",
                                                position: "relative",
                                                margin: "0 auto"
                                            }}
                                        >
                                            <img
                                                src={`${gdcURL}/make_logo/${MFA_ID}.png`}
                                                className="img-fluid"
                                                alt={departmentName}
                                                style={{
                                                    position: "absolute",
                                                    top: "-10px",
                                                    width: "calc(50% + 100px)",
                                                    height: "calc(50% + 100px)",
                                                    objectFit: "cover"
                                                }}
                                                onError={(event) => {
                                                    event.currentTarget.onerror = null;
                                                    event.currentTarget.src =
                                                        "https://placehold.co/100x100/FFFFFF/FFFFFF/png";
                                                }}
                                            />
                                        </div>
                                    </center>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* MODEL HEADING */}

                    <div className="row justify-content-center mt-3">
                        <div className="col-lg-9">
                            {!model && (
                                <h3 style={{ fontWeight: 500 }}>
                                    {t("spare_parts_for_your", { make })}
                                </h3>
                            )}

                            {model && models.length > 0 && (
                                <h3 style={{ fontWeight: 500 }}>
                                    {t("spare_parts_for_your_model", {
                                        make: models.find(
                                            (item) =>
                                                Number(model.split("-")[0]) ===
                                                Number(item.MS_ID || item.CV_MS_ID)
                                        )?.MS_NAME
                                    })}
                                </h3>
                            )}
                        </div>
                    </div>

                    {/* MODELS */}

                    <div className="row justify-content-center pl-2">
                        {!model &&
                            modelsToShow.map((item, index) => {
                                const modelID =
                                    item.MS_ID || item.CV_MS_ID;

                                const modelName =
                                    item.MS_NAME ||
                                    item.CV_MS_NAME ||
                                    item.label ||
                                    "";

                                return (
                                    <React.Fragment key={modelID || index}>
                                        {index > 0 &&
                                            index % modelsPerLine === 0 && (
                                                <div className="w-100" />
                                            )}

                                        <div
                                            className="col-sm-3 m-1"
                                            style={{
                                                backgroundColor: "#FFF",
                                                border: "1px solid #EEE",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center"
                                            }}
                                        >
                                            <NavLink
                                                to={`/Car-Brands/${make}/${modelID}-${slugify(modelName)}`}
                                                style={{ width: "100%" }}
                                            >
                                                <table
                                                    style={{
                                                        textAlign: "center"
                                                    }}
                                                >
                                                    <tbody>
                                                        <tr>
                                                            <td
                                                                rowSpan={2}
                                                                style={{
                                                                    height: "100px",
                                                                    width: "120px",
                                                                    textAlign:
                                                                        dir === "rtl"
                                                                            ? "right"
                                                                            : "left"
                                                                }}
                                                            >
                                                                <img
                                                                    width={100}
                                                                    src={`${gdcURL}/car-ms-images/${modelID}`}
                                                                    style={{
                                                                        float: "left"
                                                                    }}
                                                                    alt={modelName}
                                                                    onError={(event) => {
                                                                        event.currentTarget.onerror = null;
                                                                        event.currentTarget.src = vehiclePlaceholder;
                                                                    }}
                                                                />
                                                            </td>

                                                            <td
                                                                className="nav-link-custom"
                                                                style={{
                                                                    textAlign:
                                                                        dir === "rtl"
                                                                            ? "right"
                                                                            : "left"
                                                                }}
                                                            >
                                                                <b>
                                                                    {modelName.split(" ")[0]}
                                                                </b>
                                                                <br />
                                                                {modelName}
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </NavLink>
                                        </div>
                                    </React.Fragment>
                                );
                            })}

                        {/* SHOW MORE / LESS */}

                        <div className="col-lg-12 pb-4">
                            {!model &&
                                models.length > modelsPerLine * 2 && (
                                    <div className="text-center mt-3">
                                        <button
                                            className="btn btn-link"
                                            onClick={() =>
                                                setShowAllModels(!showAllModels)
                                            }
                                            style={{
                                                textDecoration: "none"
                                            }}
                                        >
                                            {showAllModels
                                                ? t("show_less")
                                                : t("show_more")}

                                            <i
                                                style={{
                                                    marginRight:
                                                        dir === "rtl"
                                                            ? "10px"
                                                            : ""
                                                }}
                                                className={`fas fa-chevron-${showAllModels
                                                    ? "up"
                                                    : "down"
                                                    } ml-2`}
                                            />
                                        </button>
                                    </div>
                                )}
                        </div>
                    </div>

                    {/* SERIES */}

                    <div className="row justify-content-center px-2">
                        <div className="col-md-9 pb-4">
                            <div className="row justify-content-left">
                                {series.map((item, index) => {
                                    const vehicleID =
                                        item.PC_ID || item.CV_ID;

                                    return (
                                        <div
                                            key={vehicleID || index}
                                            className="col-6 col-sm-4 col-md-3 p-2"
                                        >
                                            <NavLink
                                                to="/Spare-Parts/Catelog"
                                                onClick={(event) => {
                                                    event.preventDefault();
                                                    SaveCar(vehicleID);
                                                }}
                                            >
                                                {item.label ||
                                                    item.PC_NAME ||
                                                    item.CV_NAME}
                                            </NavLink>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* PARTS CATALOGUE */}

                    <div className="row justify-content-center">
                        <div className="col-lg-9">
                            <h3 style={{ fontWeight: 500 }}>
                                {t("parts_catelogue_online", { make })}
                            </h3>
                        </div>
                    </div>

                    {isMobileView ? (
                        <MobSection showAll={true} />
                    ) : (
                        <Tabs />
                    )}
                </main>
            )}
        </>
    );
};

export default MakeSection;

