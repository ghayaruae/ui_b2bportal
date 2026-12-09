
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";

import { ConfigContext } from "../../Context/ConfigContext";
import { default_image } from "../../Images";
import useIsMobile from "../../Helper/useIsMobile";
import BannerSlider from "../Home/Banners/BannerSlider";

const CarInfoBox = () => {
  const { t } = useTranslation();

  const { gdcURL, TillYear, vehicleType } =
    useContext(ConfigContext);

  const isTruck = Number(vehicleType) === 1;
  const isMobile = useIsMobile(768);
  const dir = localStorage.getItem("dir");

  const [showCarModal, setShowCarModal] = useState(false);
  const [showCarDetailsModal, setShowCarDetailsModal] = useState(false);

  // =========================================
  // GET VEHICLE INFORMATION
  // Compatible with BannerSlider car_info format
  // =========================================

  const getVehicleInfo = () => {
    try {
      const storedInfo = JSON.parse(
        localStorage.getItem("car_info") || "[]"
      );

      const vehicleKey = isTruck ? "truck" : "car";

      // New format:
      // [
      //   { truck: {...} },
      //   { car: {...} }
      // ]

      if (Array.isArray(storedInfo)) {
        const vehicleEntry = storedInfo.find((item) => {
          const data = item?.[vehicleKey];

          return (
            data &&
            typeof data === "object" &&
            !Array.isArray(data)
          );
        });

        if (vehicleEntry) {
          return vehicleEntry[vehicleKey];
        }

        // Backward compatibility:
        // [{ CV_ID: ... }] or [{ PC_ID: ... }]

        const oldVehicle = storedInfo.find(
          (item) =>
            item &&
            typeof item === "object" &&
            !Array.isArray(item) &&
            (item.CV_ID || item.PC_ID)
        );

        if (oldVehicle) {
          const oldIsTruck = Boolean(oldVehicle.CV_ID);

          return oldIsTruck === isTruck
            ? oldVehicle
            : null;
        }

        return null;
      }

      // Object format:
      // { truck: {...}, car: {...} }

      if (
        storedInfo &&
        typeof storedInfo === "object"
      ) {
        if (storedInfo.truck || storedInfo.car) {
          const data = storedInfo[vehicleKey];

          return data &&
            typeof data === "object" &&
            !Array.isArray(data)
            ? data
            : null;
        }

        // Backward compatibility: direct vehicle object

        const oldIsTruck = Boolean(storedInfo.CV_ID);

        return (
          oldIsTruck === isTruck &&
          (storedInfo.CV_ID || storedInfo.PC_ID)
        )
          ? storedInfo
          : null;
      }

      return null;
    } catch (error) {
      console.error("Error reading car_info:", error);
      return null;
    }
  };

  const vehicle = getVehicleInfo();

  // =========================================
  // MODAL CONTROLS
  // =========================================

  const closeCarModal = () => {
    setShowCarModal(false);
  };

  const closeCarDetailsModal = () => {
    setShowCarDetailsModal(false);
  };

  // =========================================
  // SAFE DATE HELPERS
  // =========================================

  const getYear = (date, fallback = "...") => {
    if (!date) return fallback;

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return fallback;
    }

    return parsedDate.getFullYear();
  };

  const getMonthYear = (date) => {
    if (!date) return "...";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "...";
    }

    return parsedDate.toLocaleString("default", {
      month: "2-digit",
      year: "numeric",
    });
  };

  // =========================================
  // VEHICLE IMAGE
  // =========================================

  const getVehicleImage = () => {
    const msId = localStorage.getItem("ms_id");

    return msId
      ? `${gdcURL}/car-ms-images/${msId}`
      : default_image;
  };

  const getVehicleAlt = () => {
    if (!vehicle) {
      return t("spare_parts_catelogue");
    }

    const from = isTruck
      ? vehicle.CCS_CI_FROM || vehicle.MS_CI_FROM
      : vehicle.PCS_CI_FROM;

    const to = isTruck
      ? vehicle.CCS_CI_TO || vehicle.MS_CI_TO
      : vehicle.PCS_CI_TO;

    const startYear = getYear(from, "");
    const endYear = getYear(to, TillYear);

    const type = vehicle.TYPEL || "";

    const engineCode = isTruck
      ? vehicle.CV_ENG_CODES || ""
      : vehicle.PC_ENG_CODES || "";

    return `${type} ${engineCode} ${startYear} - ${endYear}`.trim();
  };

  // =========================================
  // VEHICLE DETAILS
  // =========================================

  const getVehicleYears = () => {
    if (!vehicle) return "";

    const from = isTruck
      ? vehicle.CCS_CI_FROM || vehicle.MS_CI_FROM
      : vehicle.PCS_CI_FROM;

    const to = isTruck
      ? vehicle.CCS_CI_TO || vehicle.MS_CI_TO
      : vehicle.PCS_CI_TO;

    return `${getYear(from)} - ${getYear(to, TillYear)}`;
  };

  const getEngineCode = () => {
    if (!vehicle) return "";

    return isTruck
      ? vehicle.CV_ENG_CODES || "..."
      : vehicle.PC_ENG_CODES || "...";
  };

  const getFuelOrEngineType = () => {
    if (!vehicle) return "...";

    return isTruck
      ? vehicle.CV_ENGINE_TYPE || "..."
      : vehicle.PC_FUEL_TYPE || "...";
  };

  const formatCapacity = (value) => {
    if (value === null || value === undefined || value === "") {
      return "...";
    }

    const number = parseFloat(value);

    return Number.isNaN(number)
      ? "..."
      : number.toFixed(1);
  };

  const getDisplayValue = (value) => {
    return value !== null &&
      value !== undefined &&
      value !== ""
      ? value
      : "...";
  };

  // =========================================
  // VEHICLE DETAILS TABLE
  // =========================================

  const renderVehicleDetails = () => {
    if (!vehicle || typeof vehicle !== "object") {
      return null;
    }

    const truckRows = [
      [t("type"), vehicle.CV_PLATFORM_TYPE],
      [t("tech_capacity"), vehicle.CCS_CAPACITY_TECH],
      [
        t("manuf_year"),
        `${getMonthYear(
          vehicle.CCS_CI_FROM || vehicle.MS_CI_FROM
        )} - ${getMonthYear(
          vehicle.CCS_CI_TO || vehicle.MS_CI_TO
        )}`,
      ],
      ["Tonnage", vehicle.CCS_TONNAGE],
      ["Axle configuration", vehicle.CV_AXLE_CONFIGURATION],
      ["Axles", vehicle.AXLES],
      [t("power_kw"), vehicle.CCS_POWER_KW_START],
      [t("power_hp"), vehicle.CCS_POWER_PS_START],
      [t("engine_type"), vehicle.CV_ENGINE_TYPE],
      [t("engine_code"), vehicle.CV_ENG_CODES],
      ["Wheelbases", vehicle.CV_WHEELBASES],
      ["Suspensions", vehicle.CV_SUSPENSIONS],
      ["Driver's cabs", vehicle.DRIVERS_CABS],
    ];

    const carRows = [
      [t("type"), formatCapacity(vehicle.PCS_CAPACITY_LT)],
      [t("tech_capacity"), formatCapacity(vehicle.PCS_CAPACITY_TECH)],
      [
        t("manuf_year"),
        `${getMonthYear(vehicle.PCS_CI_FROM)} - ${getMonthYear(
          vehicle.PCS_CI_TO
        )}`,
      ],
      [t("car_body_type"), vehicle.PC_BODY_TYPE],
      [t("type_of_drive"), vehicle.PC_DRIVE_TYPE],
      [t("power_kw"), vehicle.PCS_POWER_KW],
      [t("power_hp"), vehicle.PCS_POWER_PS],
      [t("number_cylinder"), vehicle.PCS_NUMBER_OF_CYLINDERS],
      [t("engine_type"), vehicle.PC_ENGINE_TYPE],
      [t("engine_code"), vehicle.PC_ENG_CODES],
      [t("fuel_type_label"), vehicle.PC_FUEL_TYPE],
      [t("fuel_handling"), vehicle.PC_FUEL_MIXTURE],
      [t("braking_system"), vehicle.PC_BRAKE_SYSTEM],
    ];

    const rows = isTruck ? truckRows : carRows;

    return (
      <div className="table-responsive">
        <table
          className="table table-bordered"
          style={{
            textAlign: dir === "rtl" ? "right" : "left",
          }}
        >
          <tbody>
            {rows.map(([label, value], index) => (
              <tr key={index}>
                <td>{label}:</td>
                <td>{getDisplayValue(value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  // =========================================
  // VEHICLE SELECTION MODAL
  // =========================================

  const renderVehicleModal = () => (
    <div
      className={`modal fade ${showCarModal ? "show" : ""}`}
      style={{
        display: showCarModal ? "block" : "none",
        backgroundColor: "rgba(0,0,0,0.5)",
        zIndex: 100000,
        boxShadow: "none"
      }}
      tabIndex="-1"
      aria-hidden={!showCarModal}
      onClick={closeCarModal}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{
          width: "95%",
          maxWidth: "600px",
          margin: "0.5rem auto",
          minHeight: "300px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="modal-content"
          // style={{ minHeight: "300px", background: "transparent", boxShadow: "none", border: "none" }}
          style={{ minHeight: "300px", background: "transparent", boxShadow: "none", border: "none" }}
        >
          <i
            className="fas fa-times position-absolute"
            style={{
              zIndex: 10,
              top: "8px",
              right: "12px",
              color: "#FFF",
              fontSize: "20px",
              cursor: "pointer",
            }}
            onClick={closeCarModal}
          />

          <div className="modal-body">
            <div style={{ marginTop: "90px" }}>
              <BannerSlider isModal={true} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // =========================================
  // VEHICLE DETAILS MODAL
  // =========================================

  const renderDetailsModal = () => (
    <div
      className={`modal fade ${showCarDetailsModal ? "show" : ""
        }`}
      style={{
        display: showCarDetailsModal ? "block" : "none",
        backgroundColor: "rgba(0,0,0,0.3)",
        zIndex: 100001,
        position: "fixed",
        inset: 0,
      }}
      tabIndex="-1"
      aria-hidden={!showCarDetailsModal}
      onClick={closeCarDetailsModal}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{
          width: "95%",
          maxWidth: "500px",
          margin: "0.5rem auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <i
            className="fas fa-times position-absolute"
            style={{
              zIndex: 10,
              top: "8px",
              right: "12px",
              color: "#666",
              fontSize: "20px",
              cursor: "pointer",
            }}
            onClick={closeCarDetailsModal}
          />

          <div
            className="modal-body"
            style={{ textAlign: "center" }}
          >
            {vehicle && (
              <>
                <h4>{vehicle.TYPEL || "..."}</h4>
                {renderVehicleDetails()}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // =========================================
  // MAIN COMPONENT
  // =========================================

  return (
    <>
      <div
        className={`parts p-2 ${isMobile ? "" : "text-right"
          }`}
        style={{
          borderTop: "1px solid #CCC",
          borderBottom: "1px solid #CCC",
          backgroundColor: "#FFF",
        }}
      >
        <div
          className={`container-fluid ${isMobile
            ? ""
            : "d-flex flex-wrap justify-content-between align-items-center"
            }`}
        >
          {/* DESKTOP VEHICLE INFORMATION */}

          {!isMobile && (
            <div className="d-flex align-items-center">
              {vehicle && (
                <img
                  src={getVehicleImage()}
                  alt={getVehicleAlt()}
                  style={{
                    width: "130px",
                    marginRight: "15px",
                    objectFit: "contain",
                    WebkitTransform: "scaleX(-1)",
                    transform: "scaleX(-1)",
                  }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = default_image;
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.webkitTransform = "none";
                  }}
                />
              )}

              <h3
                className="mt-2"
                style={{ fontWeight: 500 }}
              >
                {vehicle ? (
                  <div
                    style={{
                      width: "100%",
                      textAlign:
                        dir === "rtl" ? "right" : "left",
                    }}
                  >
                    <span>
                      {vehicle.TYPEL || "..."} {getEngineCode()}
                    </span>

                    <div style={{ color: "#7e7c84" }}>
                      <small>
                        {t("engine")}: {getEngineCode()}{" "}
                        {t("year")}: {getVehicleYears()}{" "}
                        {isTruck
                          ? t("engine_type")
                          : t("fuel_type")}
                        : {getFuelOrEngineType()}
                      </small>
                    </div>
                  </div>
                ) : (
                  t("spare_parts_catelogue")
                )}
              </h3>
            </div>
          )}

          {/* MOBILE - NO VEHICLE */}

          {isMobile && !vehicle && (
            <div className="row ml-2 mr-2">
              <div className="col-8">
                <h4
                  className="mt-2"
                  style={{ fontWeight: 500 }}
                >
                  {t("spare_parts_catelogue")}
                </h4>
              </div>

              <div className="col-4 d-flex align-items-center justify-content-end">
                <button
                  className="btn btn-primary btn-sm"
                  style={{
                    direction: dir === "rtl" ? "ltr" : "",
                  }}
                  onClick={() => setShowCarModal(true)}
                >
                  <i className="fas fa-cog ml-2" />{" "}
                  {isTruck
                    ? "Choose a Truck"
                    : t("choose_a_car")}
                </button>
              </div>
            </div>
          )}

          {/* MOBILE - SELECTED VEHICLE */}

          {isMobile && vehicle && (
            <div className="row">
              <div className="col-4 d-flex align-items-center">
                <img
                  src={getVehicleImage()}
                  alt={getVehicleAlt()}
                  style={{
                    width: "100%",
                    maxWidth: "130px",
                    marginRight: "15px",
                    objectFit: "contain",
                    transform: "scaleX(-1)",
                  }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = default_image;
                  }}
                />
              </div>

              <div className="col-8">
                <h3
                  className="mt-2"
                  style={{ fontWeight: 500 }}
                >
                  <div
                    style={{
                      textAlign:
                        dir === "rtl" ? "right" : "left",
                    }}
                  >
                    <span>
                      {vehicle.TYPEL || "..."} {getEngineCode()}
                    </span>

                    <div style={{ color: "#7e7c84" }}>
                      <small>
                        {t("engine")}: {getEngineCode()}{" "}
                        {t("year")}: {getVehicleYears()}{" "}
                        {isTruck
                          ? t("engine_type")
                          : t("fuel_type")}
                        : {getFuelOrEngineType()}
                      </small>
                    </div>
                  </div>
                </h3>
              </div>
            </div>
          )}

          {/* ACTION BUTTONS */}

          <div
            className={`d-flex flex-wrap align-items-center mt-2 mt-md-0 ${isMobile ? "justify-content-start" : ""
              }`}
            style={{ gap: "8px" }}
          >
            {vehicle && (
              <button
                className={`btn btn-outline-primary ${isMobile ? "btn-sm" : "mr-2"
                  }`}
                style={{
                  direction: dir === "rtl" ? "ltr" : "",
                }}
                onClick={() => setShowCarDetailsModal(true)}
              >
                <i className="fas fa-info-circle mr-2" />
                {isTruck
                  ? "Truck Details"
                  : t("car_details")}
              </button>
            )}

            <button
              className={`btn btn-primary ${isMobile ? "btn-sm" : "mr-md-3"
                }`}
              style={{
                direction: dir === "rtl" ? "ltr" : "",
              }}
              onClick={() => setShowCarModal(true)}
            >
              <i className="fas fa-cog ml-2" />{" "}
              {isTruck
                ? vehicle
                  ? "Change a Truck"
                  : "Choose a Truck"
                : vehicle
                  ? t("change_a_car")
                  : t("choose_a_car")}
            </button>
          </div>
        </div>
      </div>

      {renderVehicleModal()}

      {vehicle && renderDetailsModal()}
    </>
  );
};

export default CarInfoBox;
