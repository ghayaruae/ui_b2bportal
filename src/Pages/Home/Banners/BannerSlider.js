// import { useContext, useEffect, useState } from "react";
// import Select, { components } from "react-select";
// import { useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import axios from "axios";

// import "./BannerSlider.css";

// import { ConfigContext } from "../../../Context/ConfigContext";
// import { axiosGet } from "../../../Apis/axiosMethods";
// import { AddToGarage, GetGarages } from "../../../Helper/MyCars";
// import HeroSection from "../HeroSection/HeroSection";
// import useIsMobile from "../../../Helper/useIsMobile";

// const BannerSlider = ({
//     setShowModalGarage,
//     defaultMake,
//     defaultMSID,
//     makeSection,
//     redirectURL,
//     redirectRemoveURL,
// }) => {
//     const { t } = useTranslation();
//     const navigate = useNavigate();

//     const isMobile = useIsMobile();

//     const {
//         setMyGarageCars,
//         gdcURL,
//         setContextMSID,
//         setContextPCID,
//         saveCarInformation,
//         makes,
//         setMakes,
//         handleCloseTip,
//         saveScrollPosition,
//         vehicleType,
//     } = useContext(ConfigContext);

//     const isTruck = Number(vehicleType) === 1;

//     const VEHICLE_STORAGE_KEY = isTruck ? "cv_id" : "pc_id";

//     const dir = localStorage.getItem("dir");
//     const locale = localStorage.getItem("lang");

//     const [selectedCarMake, setSelectedCarMake] = useState(null);
//     const [models, setModels] = useState([]);
//     const [selectedCarModel, setSelectedCarModel] = useState(null);
//     const [series, setSeries] = useState([]);
//     const [selectedVehicleID, setSelectedVehicleID] = useState(null);

//     const [vinLoading, setVINLoading] = useState(false);
//     const [vin, setVIN] = useState("");
//     const [carInfo, setCarInfo] = useState(null);

//     // =========================
//     // STORED VEHICLE INFORMATION
//     // =========================

//     const getStoredCarInfo = () => {
//         try {
//             const storedInfo = JSON.parse(localStorage.getItem("car_info") || "null");

//             console.log("storedInfo", storedInfo)

//             const vehicleInfo = Array.isArray(storedInfo)
//                 ? storedInfo[0] || null
//                 : storedInfo;

//             if (!vehicleInfo) return null;

//             if (isTruck && !vehicleInfo.CV_ID && !vehicleInfo.PC_ID) {
//                 return null;
//             }

//             if (!isTruck && !vehicleInfo.PC_ID) {
//                 return null;
//             }

//             return vehicleInfo;
//         } catch (error) {
//             return null;
//         }
//     };

//     const getVehicleID = (vehicle) => isTruck ? vehicle?.CV_ID || vehicle?.PC_ID
//         : vehicle?.PC_ID;

//     const getManufacturerID = (vehicle) =>
//         isTruck ? vehicle?.CV_MFA_ID : vehicle?.PC_MFA_ID;

//     const getModelSeriesID = (vehicle) =>
//         isTruck ? vehicle?.CV_MS_ID : vehicle?.PC_MS_ID;

//     // =========================
//     // PLACEHOLDERS
//     // =========================

//     const GetPlaceHolder = (type) => {
//         if (carInfo) {
//             if (type === "MAKE") {
//                 return carInfo.MFA_BRAND || null;
//             }

//             if (type === "MODEL") {
//                 return carInfo.model_label || carInfo.ms_label || null;
//             }

//             if (type === "SERIES") {
//                 return (
//                     carInfo.sr_label ||
//                     carInfo.TYPEL ||
//                     carInfo.CV_MODEL_DES ||
//                     null
//                 );
//             }
//         }

//         if (type === "MAKE" && defaultMake) {
//             return defaultMake;
//         }

//         return null;
//     };

//     const handleResetModel = () => {
//         setSelectedCarModel(null);
//         setModels([]);
//         setSelectedVehicleID(null);
//         setSeries([]);
//     };

//     // =========================
//     // VEHICLE TYPE CHANGE
//     // =========================

//     useEffect(() => {
//         setCarInfo(getStoredCarInfo());

//         setSelectedCarMake(null);
//         setSelectedCarModel(null);
//         setSelectedVehicleID(null);

//         setModels([]);
//         setSeries([]);
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [vehicleType]);

//     // =========================
//     // FETCH MAKES
//     // =========================

//     useEffect(() => {
//         const GetMakes = async () => {
//             try {
//                 const { data } = await axiosGet(
//                     `/Parts/${isTruck ? "GetTrucksMakes" : "GetMakes"}`
//                 );

//                 setMakes(data?.data || []);
//                 handleResetModel();
//             } catch (error) {
//                 console.error("Error fetching makes:", error);
//             }
//         };

//         GetMakes();
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [vehicleType]);

//     // =========================
//     // DEFAULT SELECTION
//     // =========================

//     useEffect(() => {
//         if (!makes?.length) return;

//         if (defaultMake) {
//             const selectedMake = makes.find(
//                 (item) => item.MFA_BRAND === defaultMake
//             );

//             if (selectedMake) {
//                 setSelectedCarMake(selectedMake.MFA_ID);
//             }
//         }

//         if (defaultMSID) {
//             setSelectedCarModel(Number(defaultMSID));
//         }
//     }, [makes, defaultMake, defaultMSID]);

//     // =========================
//     // FETCH MODELS
//     // =========================

//     useEffect(() => {
//         const GetModels = async () => {
//             const defaultMakeID = makes?.find(
//                 (item) => item.MFA_BRAND === defaultMake
//             )?.MFA_ID;

//             const mfa_id =
//                 selectedCarMake ||
//                 getManufacturerID(carInfo) ||
//                 defaultMakeID;

//             if (!mfa_id) return;

//             try {
//                 const { data } = await axiosGet(
//                     `/Parts/${isTruck ? "GetTrucksUniModels" : "GetUniModels"}`,
//                     { MFAID: mfa_id, mfa_id }
//                 );

//                 setModels(data?.data || []);
//                 setSelectedVehicleID(null);
//                 setSeries([]);
//             } catch (error) {
//                 console.error("Error fetching models:", error);
//             }
//         };

//         GetModels();
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [selectedCarMake, defaultMake, vehicleType, carInfo, makes]);

//     // =========================
//     // FETCH SERIES
//     // =========================

//     useEffect(() => {
//         const GetSeries = async () => {
//             const mfa_id =
//                 selectedCarMake || getManufacturerID(carInfo);

//             const ms_id =
//                 selectedCarModel ||
//                 (!selectedCarMake ? getModelSeriesID(carInfo) : null);

//             if (!mfa_id || !ms_id) return;

//             try {
//                 const { data } = await axiosGet(
//                     `/Parts/${isTruck ? "GetTrucksUniSeries" : "GetUniSeries"}`,
//                     { MFAID: mfa_id, MSID: ms_id, ms_id }
//                 );

//                 setSeries(data?.data || []);
//             } catch (error) {
//                 console.error("Error fetching series:", error);
//             }
//         };

//         GetSeries();
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [selectedCarMake, selectedCarModel, carInfo, vehicleType]);

//     // =========================
//     // GET VEHICLE INFORMATION
//     // =========================

//     const GetCarInfo = async (vehicleID) => {
//         if (!vehicleID) return null;

//         let response;

//         if (isTruck) {
//             response = await axiosGet(`/Parts/GetTruckInfo?pc_id=${encodeURIComponent(vehicleID)}&cv_id=${encodeURIComponent(vehicleID)}&lang=${encodeURIComponent(locale || "")}`);
//         } else {
//             response = await axios.get(
//                 `${gdcURL}/Cars/GetCarInfo?pc_id=${encodeURIComponent(
//                     vehicleID
//                 )}&lang=${encodeURIComponent(locale || "")}`
//             );
//         }

//         const data = response.data;

//         if (!data?.success || !data.data) return null;

//         const vehicleInfo = Array.isArray(data.data) 
//             ? data.data[0]
//             : data.data;

//         if (!vehicleInfo) return null;

//         localStorage.setItem("car_info", JSON.stringify([vehicleInfo]));

//         setCarInfo(vehicleInfo);
//         setContextPCID(getVehicleID(vehicleInfo));
//         setContextMSID(getModelSeriesID(vehicleInfo));

//         return vehicleInfo;
//     };

//     // =========================
//     // SAVE VEHICLE
//     // =========================

//     const SaveCar = async () => {
//         if (vin.trim()) {
//             if (isTruck) {
//                 alert(
//                     "Truck VIN decoding is not configured. Please select your truck manually."
//                 );
//                 return;
//             }

//             await GetVIN();
//             return;
//         }

//         if (selectedVehicleID) {
//             const manufacturerID =
//                 selectedCarMake || getManufacturerID(carInfo);
//             const modelSeriesID =
//                 selectedCarModel || getModelSeriesID(carInfo);

//             localStorage.setItem(VEHICLE_STORAGE_KEY, selectedVehicleID);

//             if (manufacturerID) {
//                 localStorage.setItem("mfa_id", manufacturerID);
//             }

//             if (modelSeriesID) {
//                 localStorage.setItem("ms_id", modelSeriesID);
//             }

//             const vehicle = await GetCarInfo(selectedVehicleID);

//             if (!vehicle) return;

//             await AddToGarage(vehicle);

//             setMyGarageCars(GetGarages());
//             saveScrollPosition();

//             window.location.href = redirectURL || "/Spare-Parts/Catelog";

//             return;
//         }

//         if (GetPlaceHolder("SERIES")) {
//             window.location.href = "/Spare-Parts/Catelog";
//             return;
//         }

//         saveScrollPosition();
//     };

//     // =========================
//     // REMOVE VEHICLE
//     // =========================

//     const removeCar = () => {
//         saveCarInformation("", "", "", "", "");

//         localStorage.removeItem("pc_id");
//         localStorage.removeItem("cv_id");
//         localStorage.removeItem("mfa_id");
//         localStorage.removeItem("ms_id");
//         localStorage.removeItem("car_info");

//         setCarInfo(null);
//         setSelectedCarMake(null);
//         setSelectedCarModel(null);
//         setSelectedVehicleID(null);

//         setModels([]);
//         setSeries([]);

//         setContextPCID(null);
//         setContextMSID(null);

//         if (redirectRemoveURL) {
//             window.history.replaceState(null, "", "/");
//             window.location.href = redirectRemoveURL;
//         } else {
//             window.location.reload();
//         }
//     };

//     // =========================
//     // VIN DECODING
//     // =========================

//     const GetVIN = async () => {
//         if (vin.trim().length < 17) {
//             alert("Invalid VIN");
//             return false;
//         }

//         setVINLoading(true);

//         try {
//             const response = await fetch(
//                 `${gdcURL}/Cars/GetVINDecode?vin=${encodeURIComponent(
//                     vin.trim()
//                 )}`
//             );

//             const responseText = await response.text();

//             let vinData = JSON.parse(responseText);

//             if (typeof vinData === "string") {
//                 vinData = JSON.parse(vinData);
//             }

//             const decodedVehicleID = vinData?.result?.[0]?.carId;

//             if (
//                 vinData?.statusMsg !== "Success" ||
//                 !decodedVehicleID
//             ) {
//                 alert("Not Found, Please select from above menu");
//                 return false;
//             }

//             localStorage.setItem("pc_id", decodedVehicleID);

//             const vehicle = await GetCarInfo(decodedVehicleID);

//             if (!vehicle) {
//                 alert("Vehicle information not found");
//                 return false;
//             }

//             await AddToGarage(vehicle);
//             setMyGarageCars(GetGarages());

//             if (setShowModalGarage) {
//                 setShowModalGarage(false);
//             }

//             saveScrollPosition();

//             window.location.href = redirectURL || "/Spare-Parts/Catelog";
//         } catch (error) {
//             console.error("Error decoding VIN:", error);
//             alert("Unable to decode VIN. Please select your vehicle manually.");
//         } finally {
//             setVINLoading(false);
//         }
//     };

//     // =========================
//     // SELECT STYLES
//     // =========================

//     const customStyles = {
//         menuPortal: (base) => ({
//             ...base,
//             zIndex: 999999,
//             textAlign: dir === "rtl" ? "right" : "left",
//             // menu opens at least as wide as the control, grows to fit
//             // its options, and never runs past the right edge of the viewport
//             width: "max-content",
//             minWidth: base.width,
//             maxWidth: `min(420px, calc(100vw - ${base.left ?? 0}px - 8px))`,
//         }),

//         menu: (base) => ({
//             ...base,
//             width: "100%",
//             minWidth: "100%",
//             borderRadius: "12px",
//             overflow: "hidden",
//         }),

//         menuList: (base) => ({
//             ...base,
//             maxHeight: "300px",
//             overflowX: "auto",
//         }),

//         control: (base) => ({
//             ...base,
//             width: "100%",
//             boxSizing: "border-box",
//             zIndex: 1,
//             textAlign: dir === "rtl" ? "right" : "left",
//             paddingLeft: "12px",
//             paddingRight: dir === "rtl" ? "12px" : "0px",
//             borderRadius: "20px",
//             border: "1px solid #dcdcdc",
//             boxShadow: "none",
//             backgroundColor: "#fff",
//             minHeight: "38px",
//             height: "auto",
//             alignItems: "center",
//             cursor: "pointer",
//         }),

//         valueContainer: (base) => ({
//             ...base,
//             padding: "2px 4px",
//             flexWrap: "nowrap",
//         }),

//         placeholder: (base) => ({
//             ...base,
//             position: "static",
//             transform: "none",
//             top: "auto",
//             margin: 0,
//             maxWidth: "100%",
//             overflow: "visible",
//             textOverflow: "clip",
//             whiteSpace: "normal",
//             overflowWrap: "break-word",
//             lineHeight: 1.25,
//             textAlign: dir === "rtl" ? "right" : "left",
//             color: "#6c757d",
//             fontSize: "12px",
//             fontWeight: "500",
//         }),

//         singleValue: (base) => ({
//             ...base,
//             position: "static",
//             transform: "none",
//             top: "auto",
//             margin: 0,
//             maxWidth: "100%",
//             overflow: "visible",
//             textOverflow: "clip",
//             whiteSpace: "normal",
//             overflowWrap: "break-word",
//             lineHeight: 1.25,
//             fontSize: "12px",
//             color: "#000",
//         }),

//         indicatorSeparator: () => ({
//             display: "none",
//         }),

//         dropdownIndicator: (base) => ({
//             ...base,
//             padding: "2px 6px",
//             color: "#999",
//         }),

//         clearIndicator: (base) => ({
//             ...base,
//             padding: "2px 4px",
//         }),
//     };

//     // =========================
//     // CUSTOM SELECT CONTROL
//     // =========================

//     const CustomControl = ({ children, ...props }) => {
//         const controlIcons = {
//             "1": "fas fa-car",
//             "2": "fas fa-car-side",
//             "3": "far fa-calendar-alt",
//         };

//         return (
//             <components.Control {...props}>
//                 <i
//                     className={
//                         controlIcons[props.selectProps.srNo] || "fas fa-car"
//                     }
//                     style={{
//                         color: "#555",
//                         fontSize: "12px",
//                         marginLeft: "2px",
//                         flexShrink: 0,
//                     }}
//                 />
//                 {children}
//             </components.Control>
//         );
//     };

//     // =========================
//     // GROUP OPTIONS
//     // =========================

//     const groupModels = (modelList) => {
//         const grouped = modelList.reduce((acc, model) => {
//             const groupName = model.label?.split(" ")[0] || "Other";

//             if (!acc[groupName]) {
//                 acc[groupName] = {
//                     label: groupName,
//                     options: [],
//                 };
//             }

//             acc[groupName].options.push(model);

//             return acc;
//         }, {});

//         return Object.values(grouped);
//     };

//     const groupSeriesByFuelType = (seriesList) => {
//         const grouped = seriesList.reduce((acc, item) => {
//             const fuelType = item.FUEL_TYPE || "Other Fuel Type";

//             if (!acc[fuelType]) {
//                 acc[fuelType] = {
//                     label: fuelType,
//                     options: [],
//                 };
//             }

//             acc[fuelType].options.push(item);

//             return acc;
//         }, {});

//         return Object.values(grouped);
//     };

//     // =========================
//     // MAKE SELECT
//     // =========================

//     const SelectMake = () => (
//         <Select
//             srNo="1"
//             components={{ Control: CustomControl }}
//             menuPortalTarget={document.body}
//             styles={customStyles}
//             className="w-100"
//             options={makes ?? []}
//             onChange={(e) => {
//                 setSelectedCarMake(e?.value || null);
//                 handleResetModel();
//                 handleCloseTip();

//                 if (makeSection && e) {
//                     window.location.href = `/Car-Brands/${e.label}`;
//                 }
//             }}
//             placeholder={GetPlaceHolder("MAKE") ?? isTruck ? t("Truck Make") : t("Car Make")}
//             value={
//                 selectedCarMake
//                     ? makes?.find(
//                         (item) => item.MFA_ID === selectedCarMake
//                     ) || null
//                     : makes?.find(
//                         (item) =>
//                             item.MFA_BRAND === GetPlaceHolder("MAKE")
//                     ) || null
//             }
//         />
//     );

//     // =========================
//     // MODEL SELECT
//     // =========================

//     const SelectModel = () => (
//         <Select
//             srNo="2"
//             components={{ Control: CustomControl }}
//             menuPortalTarget={document.body}
//             styles={customStyles}
//             className="w-100"
//             options={groupModels(models)}
//             onChange={(e) => {
//                 setSelectedCarModel(e ? Number(e.value) : null);
//                 setSelectedVehicleID(null);
//                 setSeries([]);
//             }}
//             placeholder={GetPlaceHolder("MODEL") ?? isTruck ? t("Truck Model") : t("Car Model")}
//             value={
//                 models?.find(
//                     (item) =>
//                         Number(item.value) ===
//                         Number(selectedCarModel || defaultMSID)
//                 ) || null
//             }
//             isClearable
//         />
//     );

//     // =========================
//     // SERIES SELECT
//     // =========================

//     const SelectSeries = () => (
//         <Select
//             srNo="3"
//             components={{ Control: CustomControl }}
//             menuPortalTarget={document.body}
//             styles={customStyles}
//             className="w-100"
//             options={groupSeriesByFuelType(series)}
//             onChange={(e) => {
//                 setSelectedVehicleID(e ? e.value : null);
//             }}
//             placeholder={GetPlaceHolder("SERIES") ?? isTruck ? t("Truck Series") : t("Car Series")}
//             value={
//                 selectedVehicleID
//                     ? series.find(
//                         (item) => item.value === selectedVehicleID
//                     )
//                     : null
//             }
//             isClearable
//         />
//     );

//     // =========================
//     // RENDER
//     // =========================

//     return (
//         <div dir={dir} className="container-fluid">
//             <div
//                 className={`uni-car-banner ${isTruck
//                     ? "uni-car-banner-truck"
//                     : "uni-car-banner-car"
//                     }`}
//             >
//                 {isMobile === false && <HeroSection />}

//                 {/* VEHICLE SEARCH */}
//                 <div className="uni-car-banner-search" dir={dir}>
//                     <div className="uni-car-banner-title">
//                         <div className="uni-car-banner-title-left">
//                             <i className="fas fa-car" />
//                             Find Parts
//                         </div>

//                         <i
//                             className="sicon-reload"
//                             style={{
//                                 color: "#132531",
//                                 cursor: "pointer",
//                                 fontSize: "14px",
//                                 transform: "rotate(90deg)",
//                             }}
//                             onClick={removeCar}
//                         />
//                     </div>

//                     <div className="uni-car-banner-selects">
//                         <div
//                             className={`uni-select-cell uni-select-make ${selectedCarMake || GetPlaceHolder("MAKE")
//                                 ? "has-value"
//                                 : ""
//                                 }`}
//                         >
//                             <SelectMake />
//                         </div>

//                         <div
//                             className={`uni-select-cell uni-select-model ${selectedCarModel ||
//                                 defaultMSID ||
//                                 GetPlaceHolder("MODEL")
//                                 ? "has-value"
//                                 : ""
//                                 }`}
//                         >
//                             <SelectModel />
//                         </div>

//                         <div
//                             className={`uni-select-cell uni-select-series ${selectedVehicleID || GetPlaceHolder("SERIES")
//                                 ? "has-value"
//                                 : ""
//                                 }`}
//                         >
//                             <SelectSeries />
//                         </div>
//                     </div>

//                     <button
//                         type="button"
//                         className="uni-car-banner-search-button"
//                         onClick={SaveCar}
//                         disabled={vinLoading}
//                     >
//                         {vinLoading ? (
//                             <i className="fas fa-spinner fa-spin" />
//                         ) : (
//                             <>
//                                 <i className="fas fa-search" />
//                                 {t("search")}
//                             </>
//                         )}
//                     </button>
//                 </div>

//                 {/* ACTION BUTTONS */}
//                 {isMobile === false && (
//                     <div className="uni-car-banner-actions">
//                         <button
//                             type="button"
//                             className="btn btn-white btn-sm text-primary"
//                             onClick={() =>
//                                 navigate("/MyAccount/RequestStatementAccount")
//                             }
//                             style={{ fontWeight: "bold" }}
//                         >
//                             <i className="fas fa-file-invoice-dollar mr-2" />
//                             <span>View Statement of Account</span>
//                             <i className="fas fa-arrow-right ml-2 action-arrow" />
//                         </button>

//                         <button
//                             type="button"
//                             className="btn btn-white btn-sm text-success"
//                             onClick={() =>
//                                 navigate("/MyAccount/CreditApplication")
//                             }
//                             style={{ fontWeight: "bold" }}
//                         >
//                             <i className="fas fa-credit-card mr-2" />
//                             <span>Apply For Credit</span>
//                             <i className="fas fa-arrow-right ml-2 action-arrow" />
//                         </button>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default BannerSlider;



import { useContext, useEffect, useState } from "react";
import Select, { components } from "react-select";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";

import "./BannerSlider.css";

import { ConfigContext } from "../../../Context/ConfigContext";
import { axiosGet } from "../../../Apis/axiosMethods";
import { AddToGarage, GetGarages } from "../../../Helper/MyCars";
import HeroSection from "../HeroSection/HeroSection";
import useIsMobile from "../../../Helper/useIsMobile";

const BannerSlider = ({
    setShowModalGarage,
    defaultMake,
    defaultMSID,
    makeSection,
    redirectURL,
    redirectRemoveURL,
}) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const isMobile = useIsMobile();

    const {
        setMyGarageCars,
        gdcURL,
        setContextMSID,
        setContextPCID,
        saveCarInformation,
        makes,
        setMakes,
        handleCloseTip,
        saveScrollPosition,
        vehicleType,
    } = useContext(ConfigContext);

    const isTruck = Number(vehicleType) === 1;
    const currentVehicleType = Number(vehicleType);
    const dir = localStorage.getItem("dir");
    const locale = localStorage.getItem("lang");

    const [selectedCarMake, setSelectedCarMake] = useState(null);
    const [models, setModels] = useState([]);
    const [selectedCarModel, setSelectedCarModel] = useState(null);
    const [series, setSeries] = useState([]);
    const [selectedVehicleID, setSelectedVehicleID] = useState(null);

    const [vinLoading, setVINLoading] = useState(false);
    const [vin, setVIN] = useState("");
    const [carInfo, setCarInfo] = useState(null);

    // =========================================
    // VEHICLE INFORMATION STORAGE
    // =========================================

    const getVehicleID = (vehicle) =>
        isTruck
            ? vehicle?.CV_ID || vehicle?.PC_ID
            : vehicle?.PC_ID;

    const getManufacturerID = (vehicle) =>
        isTruck
            ? vehicle?.CV_MFA_ID
            : vehicle?.PC_MFA_ID;

    const getModelSeriesID = (vehicle) =>
        isTruck
            ? vehicle?.CV_MS_ID
            : vehicle?.PC_MS_ID;

    const getStoredCarInfo = () => {
        try {
            const storedInfo = JSON.parse(
                localStorage.getItem("car_info") || "[]"
            );

            // New format: [{ truck: {} }, { car: {} }]
            if (Array.isArray(storedInfo)) {
                const key = isTruck ? "truck" : "car";

                const vehicleObject = storedInfo.find(
                    (item) =>
                        item &&
                        Object.prototype.hasOwnProperty.call(item, key)
                );

                if (vehicleObject?.[key]) {
                    return vehicleObject[key];
                }

                // Support old format: [vehicleInfo]
                const oldVehicle = storedInfo.find(
                    (item) =>
                        item &&
                        (item.CV_ID || item.PC_ID)
                );

                if (oldVehicle) {
                    const oldIsTruck = Boolean(oldVehicle.CV_ID);

                    if (oldIsTruck === isTruck) {
                        return oldVehicle;
                    }
                }

                return null;
            }

            // Support old format: { vehicleInfo }
            if (storedInfo && typeof storedInfo === "object") {
                if (storedInfo.truck || storedInfo.car) {
                    return isTruck
                        ? storedInfo.truck || null
                        : storedInfo.car || null;
                }

                const oldIsTruck = Boolean(storedInfo.CV_ID);

                return oldIsTruck === isTruck
                    ? storedInfo
                    : null;
            }

            return null;
        } catch (error) {
            console.error("Error reading car_info:", error);
            return null;
        }
    };

    const saveStoredCarInfo = (vehicleInfo) => {
        let storedInfo = [];

        try {
            const parsed = JSON.parse(
                localStorage.getItem("car_info") || "[]"
            );

            if (Array.isArray(parsed)) {
                storedInfo = parsed;
            } else if (parsed && typeof parsed === "object") {
                // Migrate old object format
                if (parsed.truck || parsed.car) {
                    if (parsed.truck) {
                        storedInfo.push({ truck: parsed.truck });
                    }

                    if (parsed.car) {
                        storedInfo.push({ car: parsed.car });
                    }
                } else if (parsed.CV_ID) {
                    storedInfo.push({ truck: parsed });
                } else if (parsed.PC_ID) {
                    storedInfo.push({ car: parsed });
                }
            }
        } catch (error) {
            storedInfo = [];
        }

        const key = isTruck ? "truck" : "car";

        const existingIndex = storedInfo.findIndex(
            (item) =>
                item &&
                Object.prototype.hasOwnProperty.call(item, key)
        );

        const updatedObject = {
            [key]: vehicleInfo,
        };

        if (existingIndex !== -1) {
            storedInfo[existingIndex] = updatedObject;
        } else {
            storedInfo.push(updatedObject);
        }

        localStorage.setItem(
            "car_info",
            JSON.stringify(storedInfo)
        );
    };

    // =========================================
    // PLACEHOLDERS
    // =========================================

    const GetPlaceHolder = (type) => {
        if (carInfo) {
            if (type === "MAKE") {
                return carInfo.MFA_BRAND || null;
            }

            if (type === "MODEL") {
                return carInfo.model_label || carInfo.ms_label || null;
            }

            if (type === "SERIES") {
                return (
                    carInfo.sr_label ||
                    carInfo.TYPEL ||
                    carInfo.CV_MODEL_DES ||
                    null
                );
            }
        }

        if (type === "MAKE" && defaultMake) {
            return defaultMake;
        }

        return null;
    };

    const handleResetModel = () => {
        setSelectedCarModel(null);
        setModels([]);
        setSelectedVehicleID(null);
        setSeries([]);
    };

    // =========================================
    // RESTORE VEHICLE WHEN TYPE CHANGES
    // =========================================

    useEffect(() => {
        const vehicleInfo = getStoredCarInfo();

        setCarInfo(vehicleInfo);

        setSelectedCarMake(
            vehicleInfo
                ? Number(getManufacturerID(vehicleInfo))
                : null
        );

        setSelectedCarModel(
            vehicleInfo
                ? Number(getModelSeriesID(vehicleInfo))
                : null
        );

        setSelectedVehicleID(null);

        setModels([]);
        setSeries([]);

        if (vehicleInfo) {
            const vehicleID = getVehicleID(vehicleInfo);
            const manufacturerID = getManufacturerID(vehicleInfo);
            const modelSeriesID = getModelSeriesID(vehicleInfo);

            if (vehicleID) {
                localStorage.setItem("pc_id", vehicleID);
            }

            if (manufacturerID) {
                localStorage.setItem("mfa_id", manufacturerID);
            }

            if (modelSeriesID) {
                localStorage.setItem("ms_id", modelSeriesID);
            }

            setContextPCID(vehicleID || null);
            setContextMSID(modelSeriesID || null);
        } else {
            localStorage.removeItem("pc_id");
            localStorage.removeItem("mfa_id");
            localStorage.removeItem("ms_id");

            setContextPCID(null);
            setContextMSID(null);
        }

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [vehicleType]);

    // =========================================
    // FETCH MAKES
    // =========================================

    useEffect(() => {
        const GetMakes = async () => {
            try {
                const { data } = await axiosGet(
                    `/Parts/${isTruck ? "GetTrucksMakes" : "GetMakes"}`
                );

                setMakes(data?.data || []);
            } catch (error) {
                console.error("Error fetching makes:", error);
                setMakes([]);
            }
        };

        GetMakes();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [vehicleType]);

    // =========================================
    // DEFAULT SELECTION
    // =========================================

    useEffect(() => {
        if (!makes?.length || carInfo) return;

        if (defaultMake) {
            const selectedMake = makes.find(
                (item) => item.MFA_BRAND === defaultMake
            );

            if (selectedMake) {
                setSelectedCarMake(Number(selectedMake.MFA_ID));
            }
        }

        if (defaultMSID) {
            setSelectedCarModel(Number(defaultMSID));
        }
    }, [makes, defaultMake, defaultMSID, carInfo]);

    // =========================================
    // FETCH MODELS
    // =========================================

    useEffect(() => {
        const GetModels = async () => {
            const defaultMakeID = makes?.find(
                (item) => item.MFA_BRAND === defaultMake
            )?.MFA_ID;

            const mfa_id =
                selectedCarMake ||
                getManufacturerID(carInfo) ||
                defaultMakeID;

            if (!mfa_id) {
                setModels([]);
                return;
            }

            try {
                const { data } = await axiosGet(
                    `/Parts/${isTruck ? "GetTrucksUniModels" : "GetUniModels"}`,
                    {
                        MFAID: mfa_id,
                        mfa_id,
                    }
                );

                setModels(data?.data || []);
            } catch (error) {
                console.error("Error fetching models:", error);
                setModels([]);
            }
        };

        GetModels();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedCarMake, defaultMake, vehicleType, carInfo, makes]);

    // =========================================
    // FETCH SERIES
    // =========================================

    useEffect(() => {
        const GetSeries = async () => {
            const mfa_id =
                selectedCarMake || getManufacturerID(carInfo);

            const ms_id =
                selectedCarModel ||
                (!selectedCarMake
                    ? getModelSeriesID(carInfo)
                    : null);

            if (!mfa_id || !ms_id) {
                setSeries([]);
                setSelectedVehicleID(null);
                return;
            }

            try {
                const { data } = await axiosGet(
                    `/Parts/${isTruck ? "GetTrucksUniSeries" : "GetUniSeries"}`,
                    {
                        MFAID: mfa_id,
                        MSID: ms_id,
                        ms_id,
                    }
                );

                const seriesData = data?.data || [];

                setSeries(seriesData);

                const savedVehicleID = getVehicleID(carInfo);

                const shouldRestoreSeries =
                    carInfo &&
                    Number(ms_id) === Number(getModelSeriesID(carInfo)) &&
                    Number(mfa_id) === Number(getManufacturerID(carInfo));

                if (shouldRestoreSeries && savedVehicleID) {
                    const selectedSeries = seriesData.find(
                        (item) =>
                            String(item.value) === String(savedVehicleID)
                    );

                    setSelectedVehicleID(
                        selectedSeries ? selectedSeries.value : null
                    );
                } else {
                    setSelectedVehicleID(null);
                }
            } catch (error) {
                console.error("Error fetching series:", error);
                setSeries([]);
            }
        };

        GetSeries();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedCarMake, selectedCarModel, carInfo, vehicleType]);

    // =========================================
    // GET VEHICLE INFORMATION
    // =========================================

    const GetCarInfo = async (vehicleID) => {
        if (!vehicleID) return null;

        try {
            let response;

            if (isTruck) {
                response = await axiosGet(
                    `/Parts/GetTruckInfo?pc_id=${encodeURIComponent(vehicleID)}&cv_id=${encodeURIComponent(vehicleID)}&lang=${encodeURIComponent(locale || "")}`
                );
            } else {
                response = await axios.get(
                    `${gdcURL}/Cars/GetCarInfo?pc_id=${encodeURIComponent(vehicleID)}&lang=${encodeURIComponent(locale || "")}`
                );
            }

            const data = response.data;

            if (!data?.success || !data.data) {
                return null;
            }

            const vehicleInfo = Array.isArray(data.data)
                ? data.data[0]
                : data.data;

            if (!vehicleInfo) return null;

            // Save current vehicle without overwriting the other type
            saveStoredCarInfo(vehicleInfo);

            const savedVehicleID = getVehicleID(vehicleInfo);
            const savedManufacturerID = getManufacturerID(vehicleInfo);
            const savedModelSeriesID = getModelSeriesID(vehicleInfo);

            localStorage.setItem("pc_id", savedVehicleID);

            if (savedManufacturerID) {
                localStorage.setItem("mfa_id", savedManufacturerID);
            }

            if (savedModelSeriesID) {
                localStorage.setItem("ms_id", savedModelSeriesID);
            }

            setCarInfo(vehicleInfo);

            setContextPCID(savedVehicleID);
            setContextMSID(savedModelSeriesID);

            return vehicleInfo;
        } catch (error) {
            console.error("Error fetching vehicle information:", error);
            return null;
        }
    };

    // =========================================
    // SAVE VEHICLE
    // =========================================

    const SaveCar = async () => {
        if (vin.trim()) {
            if (isTruck) {
                alert(
                    "Truck VIN decoding is not configured. Please select your truck manually."
                );
                return;
            }

            await GetVIN();
            return;
        }

        if (selectedVehicleID) {
            const manufacturerID =
                selectedCarMake || getManufacturerID(carInfo);

            const modelSeriesID =
                selectedCarModel || getModelSeriesID(carInfo);

            localStorage.setItem("pc_id", selectedVehicleID);

            if (manufacturerID) {
                localStorage.setItem("mfa_id", manufacturerID);
            }

            if (modelSeriesID) {
                localStorage.setItem("ms_id", modelSeriesID);
            }

            const vehicle = await GetCarInfo(selectedVehicleID);

            if (!vehicle) {
                alert("Vehicle information not found");
                return;
            }

            await AddToGarage(vehicle, currentVehicleType);

            setMyGarageCars(
                GetGarages(currentVehicleType)
            );

            saveScrollPosition();

            window.location.href =
                redirectURL || "/Spare-Parts/Catelog";

            return;
        }

        if (GetPlaceHolder("SERIES")) {
            window.location.href = "/Spare-Parts/Catelog";
            return;
        }

        saveScrollPosition();
    };

    // =========================================
    // REMOVE CURRENT VEHICLE
    // =========================================



    const removeCar = () => {
        const vehicleKey = isTruck ? "truck" : "car";
        const vehicleIdKey = isTruck ? "cv_id" : "pc_id";

        saveCarInformation("", "", "", "", "");

        // Remove only current vehicle ID
        localStorage.removeItem(vehicleIdKey);

        // Remove only current vehicle information
        try {
            const storedInfo = JSON.parse(
                localStorage.getItem("car_info") || "[]"
            );

            let updatedInfo = [];

            if (Array.isArray(storedInfo)) {
                updatedInfo = storedInfo.filter(
                    (item) => !item?.[vehicleKey]
                );
            } else if (storedInfo && typeof storedInfo === "object") {
                if (storedInfo.car || storedInfo.truck) {
                    updatedInfo = Object.entries(storedInfo)
                        .filter(([key]) => key !== vehicleKey)
                        .map(([key, value]) => ({ [key]: value }));
                } else {
                    const isStoredTruck = Boolean(storedInfo.CV_ID);

                    if (isStoredTruck !== isTruck) {
                        updatedInfo = [
                            {
                                [isStoredTruck ? "truck" : "car"]: storedInfo,
                            },
                        ];
                    }
                }
            }

            localStorage.setItem(
                "car_info",
                JSON.stringify(updatedInfo)
            );
        } catch (error) {
            console.error("Error removing vehicle:", error);
        }

        // Clear current vehicle selection
        setCarInfo(null);
        setSelectedCarMake(null);
        setSelectedCarModel(null);
        setSelectedVehicleID(null);

        setModels([]);
        setSeries([]);

        // Clear current vehicle context
        setContextPCID(null);
        setContextMSID(null);

        // Clear shared IDs only if removing the active vehicle's values
        localStorage.removeItem("mfa_id");
        localStorage.removeItem("ms_id");

        if (redirectRemoveURL) {
            window.history.replaceState(null, "", "/");
            window.location.href = redirectRemoveURL;
        } else {
            window.location.reload();
        }
    };


    // =========================================
    // VIN DECODING
    // =========================================

    const GetVIN = async () => {
        if (vin.trim().length < 17) {
            alert("Invalid VIN");
            return false;
        }

        setVINLoading(true);

        try {
            const response = await fetch(
                `${gdcURL}/Cars/GetVINDecode?vin=${encodeURIComponent(vin.trim())}`
            );

            const responseText = await response.text();

            let vinData = JSON.parse(responseText);

            if (typeof vinData === "string") {
                vinData = JSON.parse(vinData);
            }

            const decodedVehicleID = vinData?.result?.[0]?.carId;

            if (
                vinData?.statusMsg !== "Success" ||
                !decodedVehicleID
            ) {
                alert("Not Found, Please select from above menu");
                return false;
            }

            localStorage.setItem("pc_id", decodedVehicleID);

            const vehicle = await GetCarInfo(decodedVehicleID);

            if (!vehicle) {
                alert("Vehicle information not found");
                return false;
            }

            await AddToGarage(vehicle, 0);

            setMyGarageCars(GetGarages(0));

            if (setShowModalGarage) {
                setShowModalGarage(false);
            }

            saveScrollPosition();

            window.location.href =
                redirectURL || "/Spare-Parts/Catelog";
        } catch (error) {
            console.error("Error decoding VIN:", error);

            alert(
                "Unable to decode VIN. Please select your vehicle manually."
            );
        } finally {
            setVINLoading(false);
        }
    };

    // =========================================
    // SELECT STYLES
    // =========================================

    const customStyles = {
        menuPortal: (base) => ({
            ...base,
            zIndex: 999999,
            textAlign: dir === "rtl" ? "right" : "left",
            width: "max-content",
            minWidth: base.width,
            maxWidth: `min(420px, calc(100vw - ${base.left ?? 0}px - 8px))`,
        }),

        menu: (base) => ({
            ...base,
            width: "100%",
            minWidth: "100%",
            borderRadius: "12px",
            overflow: "hidden",
        }),

        menuList: (base) => ({
            ...base,
            maxHeight: "300px",
            overflowX: "auto",
        }),

        control: (base) => ({
            ...base,
            width: "100%",
            boxSizing: "border-box",
            zIndex: 1,
            textAlign: dir === "rtl" ? "right" : "left",
            paddingLeft: "12px",
            paddingRight: dir === "rtl" ? "12px" : "0px",
            borderRadius: "20px",
            border: "1px solid #dcdcdc",
            boxShadow: "none",
            backgroundColor: "#fff",
            minHeight: "38px",
            height: "auto",
            alignItems: "center",
            cursor: "pointer",
        }),

        valueContainer: (base) => ({
            ...base,
            padding: "2px 4px",
            flexWrap: "nowrap",
        }),

        placeholder: (base) => ({
            ...base,
            position: "static",
            transform: "none",
            top: "auto",
            margin: 0,
            maxWidth: "100%",
            overflow: "visible",
            textOverflow: "clip",
            whiteSpace: "normal",
            overflowWrap: "break-word",
            lineHeight: 1.25,
            textAlign: dir === "rtl" ? "right" : "left",
            color: "#6c757d",
            fontSize: "12px",
            fontWeight: "500",
        }),

        singleValue: (base) => ({
            ...base,
            position: "static",
            transform: "none",
            top: "auto",
            margin: 0,
            maxWidth: "100%",
            overflow: "visible",
            textOverflow: "clip",
            whiteSpace: "normal",
            overflowWrap: "break-word",
            lineHeight: 1.25,
            fontSize: "12px",
            color: "#000",
        }),

        indicatorSeparator: () => ({
            display: "none",
        }),

        dropdownIndicator: (base) => ({
            ...base,
            padding: "2px 6px",
            color: "#999",
        }),

        clearIndicator: (base) => ({
            ...base,
            padding: "2px 4px",
        }),
    };

    // =========================================
    // CUSTOM SELECT CONTROL
    // =========================================

    const CustomControl = ({ children, ...props }) => {
        const controlIcons = {
            "1": "fas fa-car",
            "2": "fas fa-car-side",
            "3": "far fa-calendar-alt",
        };

        return (
            <components.Control {...props}>
                <i
                    className={
                        controlIcons[props.selectProps.srNo] ||
                        "fas fa-car"
                    }
                    style={{
                        color: "#555",
                        fontSize: "12px",
                        marginLeft: "2px",
                        flexShrink: 0,
                    }}
                />
                {children}
            </components.Control>
        );
    };

    // =========================================
    // GROUP OPTIONS
    // =========================================

    const groupModels = (modelList) => {
        const grouped = modelList.reduce((acc, model) => {
            const groupName = model.label?.split(" ")[0] || "Other";

            if (!acc[groupName]) {
                acc[groupName] = {
                    label: groupName,
                    options: [],
                };
            }

            acc[groupName].options.push(model);

            return acc;
        }, {});

        return Object.values(grouped);
    };

    const groupSeriesByFuelType = (seriesList) => {
        const grouped = seriesList.reduce((acc, item) => {
            const fuelType = item.FUEL_TYPE || "Other Fuel Type";

            if (!acc[fuelType]) {
                acc[fuelType] = {
                    label: fuelType,
                    options: [],
                };
            }

            acc[fuelType].options.push(item);

            return acc;
        }, {});

        return Object.values(grouped);
    };

    // =========================================
    // MAKE SELECT
    // =========================================

    const SelectMake = () => (
        <Select
            srNo="1"
            components={{ Control: CustomControl }}
            menuPortalTarget={document.body}
            styles={customStyles}
            className="w-100"
            options={makes ?? []}
            onChange={(e) => {
                const makeID = e
                    ? Number(e.MFA_ID ?? e.value)
                    : null;

                setSelectedCarMake(makeID);
                setSelectedCarModel(null);
                setSelectedVehicleID(null);

                setModels([]);
                setSeries([]);

                handleCloseTip();

                if (makeSection && e) {
                    window.location.href = `/Car-Brands/${e.label}`;
                }
            }}
            placeholder={
                GetPlaceHolder("MAKE") ||
                (isTruck ? t("Truck Make") : t("Car Make"))
            }
            value={
                makes?.find(
                    (item) =>
                        Number(item.MFA_ID ?? item.value) ===
                        Number(selectedCarMake)
                ) || null
            }
            isClearable
        />
    );

    // =========================================
    // MODEL SELECT
    // =========================================

    const SelectModel = () => (
        <Select
            srNo="2"
            components={{ Control: CustomControl }}
            menuPortalTarget={document.body}
            styles={customStyles}
            className="w-100"
            options={groupModels(models)}
            onChange={(e) => {
                setSelectedCarModel(
                    e ? Number(e.value) : null
                );

                setSelectedVehicleID(null);
                setSeries([]);
            }}
            placeholder={
                GetPlaceHolder("MODEL") ||
                (isTruck ? t("Truck Model") : t("Car Model"))
            }
            value={
                models.find(
                    (item) =>
                        Number(item.value) ===
                        Number(selectedCarModel)
                ) || null
            }
            isClearable
        />
    );

    // =========================================
    // SERIES SELECT
    // =========================================

    const SelectSeries = () => (
        <Select
            srNo="3"
            components={{ Control: CustomControl }}
            menuPortalTarget={document.body}
            styles={customStyles}
            className="w-100"
            options={groupSeriesByFuelType(series)}
            onChange={(e) => {
                setSelectedVehicleID(
                    e ? e.value : null
                );
            }}
            placeholder={
                GetPlaceHolder("SERIES") ||
                (isTruck ? t("Truck Series") : t("Car Series"))
            }
            value={
                selectedVehicleID
                    ? series.find(
                        (item) =>
                            String(item.value) ===
                            String(selectedVehicleID)
                    ) || null
                    : null
            }
            isClearable
        />
    );

    // =========================================
    // RENDER
    // =========================================

    return (
        <div dir={dir} className="container-fluid">
            <div
                className={`uni-car-banner ${isTruck
                    ? "uni-car-banner-truck"
                    : "uni-car-banner-car"
                    }`}
            >
                {isMobile === false && <HeroSection />}

                {/* VEHICLE SEARCH */}
                <div
                    className="uni-car-banner-search"
                    dir={dir}
                >
                    <div className="uni-car-banner-title">
                        <div className="uni-car-banner-title-left">
                            <i className="fas fa-car" />
                            Find Parts
                        </div>

                        <i
                            className="sicon-reload"
                            style={{
                                color: "#132531",
                                cursor: "pointer",
                                fontSize: "14px",
                                transform: "rotate(90deg)",
                            }}
                            onClick={removeCar}
                        />
                    </div>

                    <div className="uni-car-banner-selects">
                        <div
                            className={`uni-select-cell uni-select-make ${selectedCarMake || GetPlaceHolder("MAKE")
                                ? "has-value"
                                : ""
                                }`}
                        >
                            <SelectMake />
                        </div>

                        <div
                            className={`uni-select-cell uni-select-model ${selectedCarModel || GetPlaceHolder("MODEL")
                                ? "has-value"
                                : ""
                                }`}
                        >
                            <SelectModel />
                        </div>

                        <div
                            className={`uni-select-cell uni-select-series ${selectedVehicleID || GetPlaceHolder("SERIES")
                                ? "has-value"
                                : ""
                                }`}
                        >
                            <SelectSeries />
                        </div>
                    </div>

                    <button
                        type="button"
                        className="uni-car-banner-search-button"
                        onClick={SaveCar}
                        disabled={vinLoading}
                    >
                        {vinLoading ? (
                            <i className="fas fa-spinner fa-spin" />
                        ) : (
                            <>
                                <i className="fas fa-search" />
                                {t("search")}
                            </>
                        )}
                    </button>
                </div>

                {/* ACTION BUTTONS */}
                {isMobile === false && (
                    <div className="uni-car-banner-actions">
                        <button
                            type="button"
                            className="btn btn-white btn-sm text-primary"
                            onClick={() =>
                                navigate("/MyAccount/RequestStatementAccount")
                            }
                            style={{ fontWeight: "bold" }}
                        >
                            <i className="fas fa-file-invoice-dollar mr-2" />
                            <span>View Statement of Account</span>
                            <i className="fas fa-arrow-right ml-2 action-arrow" />
                        </button>

                        <button
                            type="button"
                            className="btn btn-white btn-sm text-success"
                            onClick={() =>
                                navigate("/MyAccount/CreditApplication")
                            }
                            style={{ fontWeight: "bold" }}
                        >
                            <i className="fas fa-credit-card mr-2" />
                            <span>Apply For Credit</span>
                            <i className="fas fa-arrow-right ml-2 action-arrow" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BannerSlider;
