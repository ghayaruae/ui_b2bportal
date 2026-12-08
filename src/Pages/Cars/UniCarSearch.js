
import React, {
  useContext,
  useEffect,
  useState
} from "react";

import Select, { components } from "react-select";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import axios from "axios";

import { ConfigContext } from "../../Context/ConfigContext";
import { AddToGarage, GetGarages } from "../../Helper/MyCars";
import { axiosGet } from "../../Apis/axiosMethods";
import useIsMobile from "../../Helper/useIsMobile";

// =========================================
// API CACHE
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
// HELPERS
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

const getStoredVehicleInfo = (isTruck) => {
  try {
    const storedInfo = JSON.parse(
      localStorage.getItem("car_info") || "[]"
    );

    if (!Array.isArray(storedInfo)) {
      return storedInfo?.[isTruck ? "truck" : "car"] || storedInfo;
    }

    const vehicleKey = isTruck ? "truck" : "car";

    const matchedVehicle = storedInfo.find(
      (item) => item?.[vehicleKey]
    );

    if (matchedVehicle?.[vehicleKey]) {
      return matchedVehicle[vehicleKey];
    }

    const oldVehicle = storedInfo.find(
      (item) => item?.PC_ID || item?.CV_ID
    );

    if (oldVehicle) {
      if (isTruck && oldVehicle.CV_ID) {
        return oldVehicle;
      }

      if (!isTruck && oldVehicle.PC_ID) {
        return oldVehicle;
      }
    }

    return null;
  } catch (error) {
    return null;
  }
};

const saveStoredVehicleInfo = (vehicle, isTruck) => {
  let storedInfo = [];

  try {
    const existingInfo = JSON.parse(
      localStorage.getItem("car_info") || "[]"
    );

    storedInfo = Array.isArray(existingInfo)
      ? existingInfo
      : [];
  } catch (error) {
    storedInfo = [];
  }

  const vehicleKey = isTruck ? "truck" : "car";

  const updatedInfo = storedInfo.filter(
    (item) => !item?.[vehicleKey]
  );

  updatedInfo.push({
    [vehicleKey]: vehicle
  });

  localStorage.setItem(
    "car_info",
    JSON.stringify(updatedInfo)
  );
};

// =========================================
// COMPONENT
// =========================================

const UniCarSearch = ({
  setShowModalGarage,
  defaultMake,
  defaultMSID,
  isHorizontal,
  makeSection,
  redirectURL,
  redirectRemoveURL,
  addCar
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isMobile = useIsMobile(768);

  const {
    setMyGarageCars,
    gdcURL,
    setContextMSID,
    setContextPCID,
    saveCarInformation,
    setMakes,
    handleCloseTip,
    saveScrollPosition,
    vehicleType
  } = useContext(ConfigContext);

  const isTruck = Number(vehicleType) === 1;
  const currentVehicleType = isTruck ? 1 : 0;

  const VEHICLE_STORAGE_KEY = "pc_id";

  const dir = localStorage.getItem("dir");
  const locale = localStorage.getItem("lang") || "en";

  // =========================================
  // VEHICLE PLACEHOLDERS
  // =========================================

  const makePlaceholder = isTruck
    ? t("Truck Make")
    : t("Car Make");

  const modelPlaceholder = isTruck
    ? t("Truck Model")
    : t("Car Model");

  const seriesPlaceholder = isTruck
    ? t("Truck Series")
    : t("Car Series");

  // =========================================
  // STATES
  // =========================================

  const [vehicleMakes, setVehicleMakes] = useState([]);
  const [selectedCarMake, setSelectedCarMake] = useState(null);

  const [models, setModels] = useState([]);
  const [selectedCarModel, setSelectedCarModel] = useState(null);

  const [series, setSeries] = useState([]);
  const [selectedVehicleID, setSelectedVehicleID] = useState(null);

  const [vinLoading, setVINLoading] = useState(false);
  const [vin, setVIN] = useState("");

  const [carInfo, setCarInfo] = useState(null);
  const [savingVehicle, setSavingVehicle] = useState(false);

  // =========================================
  // VEHICLE INFORMATION HELPERS
  // =========================================

  const getVehicleID = (vehicle) => {
    return isTruck
      ? vehicle?.CV_ID || vehicle?.PC_ID
      : vehicle?.PC_ID;
  };

  const getManufacturerID = (vehicle) => {
    return isTruck
      ? vehicle?.CV_MFA_ID || vehicle?.MFA_ID
      : vehicle?.PC_MFA_ID || vehicle?.MFA_ID;
  };

  const getModelSeriesID = (vehicle) => {
    return isTruck
      ? vehicle?.CV_MS_ID || vehicle?.MS_ID
      : vehicle?.PC_MS_ID || vehicle?.MS_ID;
  };

  const getMakeName = (vehicle) => {
    return (
      vehicle?.MFA_BRAND ||
      vehicle?.MFA_NAME ||
      vehicle?.CV_MFA_NAME ||
      ""
    );
  };

  // =========================================
  // NAVIGATION
  // =========================================

  const navigateAfterSave = () => {
    const destination =
      redirectURL || "/Spare-Parts/Catelog";

    if (setShowModalGarage) {
      setShowModalGarage(false);
    }

    navigate(destination);
  };

  // =========================================
  // PLACEHOLDERS
  // =========================================

  const GetPlaceHolder = (type) => {
    if (carInfo) {
      if (type === "MAKE") {
        return getMakeName(carInfo) || null;
      }

      if (type === "MODEL") {
        return (
          carInfo.model_label ||
          carInfo.ms_label ||
          carInfo.MS_NAME ||
          carInfo.CV_MS_NAME ||
          null
        );
      }

      if (type === "SERIES") {
        return (
          carInfo.sr_label ||
          carInfo.TYPEL ||
          carInfo.CV_MODEL_DES ||
          carInfo.PC_NAME ||
          carInfo.CV_NAME ||
          null
        );
      }
    }

    if (type === "MAKE" && defaultMake) {
      return defaultMake;
    }

    return null;
  };

  // =========================================
  // RESET MODEL / SERIES
  // =========================================

  const handleResetModel = () => {
    setSelectedCarModel(null);
    setModels([]);
    setSelectedVehicleID(null);
    setSeries([]);
  };

  // =========================================
  // LOAD STORED VEHICLE
  // =========================================

  useEffect(() => {
    const storedVehicle = getStoredVehicleInfo(isTruck);

    setCarInfo(storedVehicle);

    setSelectedCarMake(null);
    setSelectedCarModel(
      defaultMSID ? Number(defaultMSID) : null
    );

    setSelectedVehicleID(null);
    setModels([]);
    setSeries([]);

    if (storedVehicle) {
      setContextPCID(getVehicleID(storedVehicle));
      setContextMSID(getModelSeriesID(storedVehicle));
    }
  }, [vehicleType]);

  // =========================================
  // GET MAKES
  // =========================================

  useEffect(() => {
    let isMounted = true;

    const fetchMakes = async () => {
      try {
        const endpoint = isTruck
          ? "/Parts/GetTrucksMakes"
          : "/Parts/GetMakes";

        const makeList = await cachedRequest(
          `makes_${currentVehicleType}`,
          async () => {
            const response = await axiosGet(endpoint);
            return getResponseData(response);
          }
        );

        const formattedMakes = Array.isArray(makeList)
          ? makeList
          : [];

        if (isMounted) {
          setVehicleMakes(formattedMakes);

          if (!isTruck && setMakes) {
            setMakes(formattedMakes);
          }
        }
      } catch (error) {
        console.error("Get Makes API Error:", error);

        if (isMounted) {
          setVehicleMakes([]);
        }
      }
    };

    fetchMakes();

    return () => {
      isMounted = false;
    };
  }, [vehicleType, currentVehicleType, isTruck, setMakes]);

  // =========================================
  // SET DEFAULT MAKE
  // =========================================

  useEffect(() => {
    if (!vehicleMakes.length || !defaultMake) {
      return;
    }

    const selectedMake = vehicleMakes.find(
      (item) =>
        String(
          item.MFA_BRAND ||
          item.MFA_NAME ||
          item.CV_MFA_NAME ||
          item.label ||
          ""
        ).toLowerCase() === String(defaultMake).toLowerCase()
    );

    if (selectedMake) {
      setSelectedCarMake(
        selectedMake.MFA_ID ||
        selectedMake.CV_MFA_ID ||
        selectedMake.value ||
        null
      );
    }
  }, [vehicleMakes, defaultMake]);

  // =========================================
  // RESOLVE MANUFACTURER ID
  // =========================================

  const defaultMakeID = vehicleMakes.find(
    (item) =>
      String(
        item.MFA_BRAND ||
        item.MFA_NAME ||
        item.CV_MFA_NAME ||
        item.label ||
        ""
      ).toLowerCase() === String(defaultMake || "").toLowerCase()
  );

  const manufacturerID =
    selectedCarMake ||
    getManufacturerID(carInfo) ||
    defaultMakeID?.MFA_ID ||
    defaultMakeID?.CV_MFA_ID ||
    defaultMakeID?.value ||
    null;

  // =========================================
  // GET MODELS
  // =========================================

  useEffect(() => {
    let isMounted = true;

    const fetchModels = async () => {
      if (!manufacturerID) {
        setModels([]);
        return;
      }

      try {
        const endpoint = isTruck
          ? "/Parts/GetTrucksUniModels"
          : "/Parts/GetUniModels";

        const modelData = await cachedRequest(
          `models_${currentVehicleType}_${manufacturerID}`,
          async () => {
            const response = await axiosGet(endpoint, {
              MFAID: manufacturerID,
              mfa_id: manufacturerID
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
      }
    };

    fetchModels();

    return () => {
      isMounted = false;
    };
  }, [manufacturerID, isTruck, currentVehicleType]);

  // =========================================
  // RESOLVE MODEL ID
  // =========================================

  const modelSeriesID =
    selectedCarModel ||
    getModelSeriesID(carInfo) ||
    null;

  // =========================================
  // GET SERIES
  // =========================================

  useEffect(() => {
    let isMounted = true;

    const fetchSeries = async () => {
      if (!manufacturerID || !modelSeriesID) {
        setSeries([]);
        return;
      }

      try {
        const endpoint = isTruck
          ? "/Parts/GetTrucksUniSeries"
          : "/Parts/GetUniSeries";

        const seriesData = await cachedRequest(
          `series_${currentVehicleType}_${manufacturerID}_${modelSeriesID}`,
          async () => {
            const response = await axiosGet(endpoint, {
              MFAID: manufacturerID,
              MSID: modelSeriesID,
              ms_id: modelSeriesID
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
      }
    };

    fetchSeries();

    return () => {
      isMounted = false;
    };
  }, [
    manufacturerID,
    modelSeriesID,
    isTruck,
    currentVehicleType
  ]);

  // =========================================
  // GET VEHICLE INFORMATION
  // =========================================

  const GetCarInfo = async (vehicleID) => {
    if (!vehicleID) {
      return null;
    }

    let response;

    if (isTruck) {
      response = await axiosGet(
        `/Parts/GetTruckInfo?pc_id=${encodeURIComponent(vehicleID)}&cv_id=${encodeURIComponent(vehicleID)}&lang=${encodeURIComponent(locale)}`
      );
    } else {
      response = await axios.get(
        `${gdcURL}/Cars/GetCarInfo?pc_id=${encodeURIComponent(vehicleID)}&lang=${encodeURIComponent(locale)}`
      );
    }

    if (response?.data?.success === false) {
      return null;
    }

    const data = getResponseData(response);

    const vehicleInfo = Array.isArray(data)
      ? data[0]
      : data;

    if (!vehicleInfo) {
      return null;
    }

    setCarInfo(vehicleInfo);

    setContextPCID(getVehicleID(vehicleInfo));
    setContextMSID(getModelSeriesID(vehicleInfo));

    return vehicleInfo;
  };

  // =========================================
  // SAVE VEHICLE
  // =========================================

  const SaveCar = async () => {
    if (savingVehicle || vinLoading) {
      return;
    }

    if (vin.trim()) {
      await GetVIN();
      return;
    }

    if (selectedVehicleID) {
      try {
        setSavingVehicle(true);

        const vehicleID = selectedVehicleID;

        localStorage.setItem(
          VEHICLE_STORAGE_KEY,
          String(vehicleID)
        );

        if (manufacturerID) {
          localStorage.setItem(
            "mfa_id",
            String(manufacturerID)
          );
        }

        if (modelSeriesID) {
          localStorage.setItem(
            "ms_id",
            String(modelSeriesID)
          );
        }

        const vehicle = await GetCarInfo(vehicleID);

        if (!vehicle) {
          return;
        }

        saveStoredVehicleInfo(vehicle, isTruck);

        await AddToGarage(vehicle, currentVehicleType);

        if (setMyGarageCars) {
          setMyGarageCars(
            GetGarages(currentVehicleType)
          );
        }

        if (saveScrollPosition) {
          saveScrollPosition();
        }

        // Navigate on the FIRST click.
        // Do not reload the page when redirectURL is missing.
        navigateAfterSave();

      } catch (error) {
        console.error("Save Vehicle Error:", error);
      } finally {
        setSavingVehicle(false);
      }

      return;
    }

    if (GetPlaceHolder("SERIES")) {
      navigate(redirectURL || "/Spare-Parts/Catelog");
    }

    if (saveScrollPosition) {
      saveScrollPosition();
    }
  };

  // =========================================
  // REMOVE CURRENT VEHICLE
  // =========================================

  const removeCar = () => {
    const vehicleKey = isTruck ? "truck" : "car";

    let storedInfo = [];

    try {
      const existingInfo = JSON.parse(
        localStorage.getItem("car_info") || "[]"
      );

      storedInfo = Array.isArray(existingInfo)
        ? existingInfo
        : [];
    } catch (error) {
      storedInfo = [];
    }

    const updatedInfo = storedInfo.filter(
      (item) => !item?.[vehicleKey]
    );

    localStorage.setItem(
      "car_info",
      JSON.stringify(updatedInfo)
    );

    localStorage.removeItem("pc_id");
    localStorage.removeItem("cv_id");
    localStorage.removeItem("mfa_id");
    localStorage.removeItem("ms_id");

    setCarInfo(null);
    setSelectedCarMake(null);
    setSelectedCarModel(null);
    setSelectedVehicleID(null);

    setModels([]);
    setSeries([]);

    setContextPCID(null);
    setContextMSID(null);

    if (saveCarInformation) {
      saveCarInformation("", "", "", "", "");
    }

    if (redirectRemoveURL) {
      window.history.replaceState(null, "", "/");
      navigate(redirectRemoveURL);
    } else {
      navigate("/");
    }
  };

  // =========================================
  // VIN DECODING - CAR ONLY
  // =========================================

  const GetVIN = async () => {
    if (isTruck) {
      alert(
        "Truck VIN decoding is not configured. Please select your truck manually."
      );
      return false;
    }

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

      const decodedVehicleID =
        vinData?.result?.[0]?.carId;

      if (
        vinData?.statusMsg !== "Success" ||
        !decodedVehicleID
      ) {
        alert("Not Found, Please select from above menu");
        return false;
      }

      localStorage.setItem(
        VEHICLE_STORAGE_KEY,
        String(decodedVehicleID)
      );

      const vehicle = await GetCarInfo(decodedVehicleID);

      if (!vehicle) {
        alert("Vehicle information not found");
        return false;
      }

      saveStoredVehicleInfo(vehicle, false);

      await AddToGarage(vehicle, 0);

      if (setMyGarageCars) {
        setMyGarageCars(GetGarages(0));
      }

      if (saveScrollPosition) {
        saveScrollPosition();
      }

      // Navigate immediately after VIN vehicle is saved.
      navigateAfterSave();

      return true;
    } catch (error) {
      console.error("VIN Decode Error:", error);

      alert(
        "Unable to decode VIN. Please select your vehicle manually."
      );

      return false;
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
      zIndex: 999999999999,
      textAlign: dir === "rtl" ? "right" : "left"
    }),

    control: (base) => ({
      ...base,
      zIndex: setShowModalGarage ? 999999999999 : 1,
      textAlign: dir === "rtl" ? "right" : "left",
      paddingLeft: "10px",
      paddingRight: dir === "rtl" ? "10px" : ""
    }),

    placeholder: (base) => ({
      ...base,
      zIndex: setShowModalGarage ? 999999999999 : 1,
      textAlign: dir === "rtl" ? "right" : "left"
    })
  };

  // =========================================
  // CUSTOM SELECT CONTROL
  // =========================================

  const CustomControl = ({ children, ...props }) => {
    const controlIcons = {
      "1": isTruck ? "fas fa-truck" : "fas fa-car",
      "2": isTruck ? "fas fa-truck-moving" : "fas fa-car-side",
      "3": "far fa-calendar-alt"
    };

    return (
      <components.Control {...props}>
        <i
          className={
            controlIcons[props.selectProps.srNo] ||
            (isTruck ? "fas fa-truck" : "fas fa-car")
          }
          style={{
            color: "#555",
            fontSize: "12px",
            marginLeft: "2px",
            flexShrink: 0
          }}
        />

        {children}
      </components.Control>
    );
  };

  // =========================================
  // GROUP MODELS
  // =========================================

  const groupModels = (modelList) => {
    const grouped = modelList.reduce((acc, item) => {
      const modelLabel =
        item.label ||
        item.MS_NAME ||
        item.CV_MS_NAME ||
        "";

      const groupName = modelLabel.split(" ")[0] || "Other";

      if (!acc[groupName]) {
        acc[groupName] = {
          label: groupName,
          options: []
        };
      }

      acc[groupName].options.push(item);

      return acc;
    }, {});

    return Object.values(grouped);
  };

  // =========================================
  // GROUP SERIES BY FUEL TYPE
  // =========================================

  const groupSeriesByFuelType = (seriesList) => {
    const grouped = seriesList.reduce((acc, item) => {
      const fuelType =
        item.FUEL_TYPE ||
        item.fuel_type ||
        "Other Fuel Type";

      if (!acc[fuelType]) {
        acc[fuelType] = {
          label: fuelType,
          options: []
        };
      }

      acc[fuelType].options.push(item);

      return acc;
    }, {});

    return Object.values(grouped);
  };

  // =========================================
  // MAKE DROPDOWN
  // =========================================

  const SelectMake = () => (
    <Select
      srNo="1"
      components={{
        Control: CustomControl,
        DropdownIndicator: null
      }}
      menuPortalTarget={document.body}
      styles={customStyles}
      className="w-100"
      options={vehicleMakes}
      onChange={(item) => {
        const makeID =
          item?.MFA_ID ||
          item?.CV_MFA_ID ||
          item?.value ||
          null;

        setSelectedCarMake(makeID);

        setCarInfo(null);
        handleResetModel();

        if (handleCloseTip) {
          handleCloseTip();
        }

        if (makeSection && item) {
          const makeName =
            item.MFA_BRAND ||
            item.MFA_NAME ||
            item.CV_MFA_NAME ||
            item.label;

          navigate(`/Car-Brands/${encodeURIComponent(makeName)}`);
        }
      }}
      placeholder={
        GetPlaceHolder("MAKE") || makePlaceholder
      }
      value={
        vehicleMakes.find(
          (item) =>
            Number(
              item.MFA_ID ||
              item.CV_MFA_ID ||
              item.value
            ) === Number(selectedCarMake)
        ) ||
        vehicleMakes.find(
          (item) =>
            String(
              item.MFA_BRAND ||
              item.MFA_NAME ||
              item.CV_MFA_NAME ||
              item.label ||
              ""
            ).toLowerCase() ===
            String(GetPlaceHolder("MAKE") || "").toLowerCase()
        ) ||
        null
      }
      isClearable
    />
  );

  // =========================================
  // MODEL DROPDOWN
  // =========================================

  const SelectModel = () => (
    <Select
      srNo="2"
      components={{
        Control: CustomControl,
        DropdownIndicator: null
      }}
      menuPortalTarget={document.body}
      styles={customStyles}
      className="w-100"
      options={groupModels(models)}
      onChange={(item) => {
        setSelectedCarModel(
          item
            ? Number(item.value || item.MS_ID || item.CV_MS_ID)
            : null
        );

        setSelectedVehicleID(null);
        setSeries([]);
      }}
      placeholder={
        GetPlaceHolder("MODEL") || modelPlaceholder
      }
      value={
        models.find(
          (item) =>
            Number(
              item.value ||
              item.MS_ID ||
              item.CV_MS_ID
            ) === Number(selectedCarModel)
        ) || null
      }
      isClearable
    />
  );

  // =========================================
  // SERIES DROPDOWN
  // =========================================

  const SelectSeries = () => (
    <Select
      srNo="3"
      components={{
        Control: CustomControl,
        DropdownIndicator: null
      }}
      menuPortalTarget={document.body}
      styles={customStyles}
      className="w-100"
      options={groupSeriesByFuelType(series)}
      onChange={(item) => {
        setSelectedVehicleID(
          item
            ? item.value || item.PC_ID || item.CV_ID
            : null
        );
      }}
      placeholder={
        GetPlaceHolder("SERIES") || seriesPlaceholder
      }
      value={
        series.find(
          (item) =>
            String(
              item.value ||
              item.PC_ID ||
              item.CV_ID
            ) === String(selectedVehicleID)
        ) || null
      }
      isClearable
    />
  );

  // =========================================
  // VIN INPUT
  // =========================================

  const VINInput = () => (
    <div
      style={{
        position: "relative",
        width: "100%"
      }}
    >
      <input
        style={{
          borderRadius: "0px",
          height: "43px",
          paddingRight: "30px",
          paddingLeft: dir === "rtl" ? "40px" : ""
        }}
        className="form-control"
        placeholder={t("enter_vin")}
        value={vin}
        onKeyUp={(event) => {
          if (event.key === "Enter") {
            SaveCar();
          }
        }}
        onChange={(event) => {
          setVIN(
            event.target.value.replaceAll(" ", "")
          );
        }}
      />

      <img
        src="/assets/icons/credit-card.png"
        alt="Credit Card"
        style={{
          position: "absolute",
          right: "10px",
          top: "40%",
          transform: "translateY(-50%)",
          width: "20px",
          height: "20px"
        }}
      />
    </div>
  );

  // =========================================
  // SEARCH BUTTON
  // =========================================

  const SearchButton = () => (
    <button
      type="button"
      className="uni-car-banner-search-button"
      onClick={SaveCar}
      disabled={savingVehicle || vinLoading}
      style={{
        marginTop: "-20px"
      }}
    >
      {savingVehicle || vinLoading ? (
        <i className="fas fa-spinner fa-spin" />
      ) : (
        <>
          <i className="fas fa-search" />
          {!addCar ? t("search") : "Add Car"}
        </>
      )}
    </button>
  );

  // =========================================
  // RENDER
  // =========================================

  return (
    <div
      dir={dir}
      className="uni-car-search-web-view"
      style={{
        backgroundColor: "#FFF",
        border: "1px solid #eeeeee",
        height: "300px"
      }}
    >
      <div
        className="row justify-content-center"
        style={{
          minHeight: isMobile ? "auto" : "351px",
          height: "auto",
          margin: 0
        }}
      >
        <div className="col-12 d-flex justify-content-between align-items-center">
          <div className="uni-car-banner-title d-flex justify-content-between align-items-center w-100">
            <div className="uni-car-banner-title-left">
              <i
                className={
                  isTruck
                    ? "fas fa-truck me-2"
                    : "fas fa-car me-2"
                }
              />
              Find Parts
            </div>

            <i
              className="sicon-reload"
              style={{
                color: "#132531",
                cursor: "pointer",
                fontSize: "14px",
                transform: "rotate(90deg)"
              }}
              onClick={removeCar}
            />
          </div>
        </div>

        <div
          className="col-12"
          style={{
            marginTop: "-20px"
          }}
        >
          <SelectMake />
        </div>

        <div
          className="col-12"
          style={{
            marginTop: "-20px"
          }}
        >
          <SelectModel />
        </div>

        <div
          className="col-12"
          style={{
            marginTop: "-20px"
          }}
        >
          <SelectSeries />
        </div>

        <div
          className="col-12"
          style={{
            paddingBottom: "25px"
          }}
        >
          <SearchButton />
        </div>
      </div>
    </div>
  );
};

export default UniCarSearch;
