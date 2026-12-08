
import { useTranslation } from "react-i18next";
import {
  ClearGarage,
  GetGarages,
  RemoveCarGarage,
  SelectCarGarageByPCID,
} from "../Helper/MyCars";

import { useContext, useEffect, useRef, useState } from "react";
import { ConfigContext } from "../Context/ConfigContext";
import UniCarSearch from "../Pages/Cars/UniCarSearch";
import { axiosGet, axiosPost } from "../Apis/axiosMethods";

const MyGarage = ({ showDropdown, setShowGarageDropdown }) => {
  const [showModal, setShowModal] = useState(false);
  const [MySavedCars, setMySavedCars] = useState([]);

  const { t } = useTranslation();

  const {
    TillYear,
    MyGarageCars,
    setMyGarageCars,
    setContextPCID,
    setContextMSID,
    vehicleType,
  } = useContext(ConfigContext);

  const dir = localStorage.getItem("dir");
  const isTruck = Number(vehicleType) === 1;

  const divRef = useRef(null);

  // Select car or truck
  const handleSelectCarGarage = async (CAR) => {
    const cars = await SelectCarGarageByPCID(CAR.PC_ID);

    setMyGarageCars(cars);

    setContextPCID(CAR.PC_ID);
    setContextMSID(CAR.PC_MS_ID);

    localStorage.setItem("ms_id", CAR.PC_MS_ID);
    localStorage.setItem("pc_id", CAR.PC_ID);
    localStorage.setItem("car_info", JSON.stringify([CAR]));

    window.location = "/Spare-Parts/Catelog";
  };

  // Remove history car
  const handleSelectCarRemove = async (index) => {
    await RemoveCarGarage(index);
    window.location.reload();
  };

  // Clear history
  const handleClearHistory = async () => {
    await ClearGarage();
    setMyGarageCars([]);
  };

  // Close dropdown
  const handleCloseDropdown = () => {
    setShowGarageDropdown(false);
  };

  // Modal body scroll handling
  useEffect(() => {
    if (!showModal) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showModal]);

  // Close modal on outside click
  const handleModalBackdropClick = (event) => {
    event.stopPropagation();

    if (divRef.current && !divRef.current.contains(event.target)) {
      setShowModal(false);
    }
  };

  // Close modal on Escape
  useEffect(() => {
    if (!showModal) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowModal(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showModal]);

  // Load saved cars
  const loadSavedCars = async () => {
    try {
      const business_id = localStorage.getItem("business_id");

      if (!business_id || isNaN(Number(business_id))) {
        setMySavedCars([]);
        return;
      }

      const response = await axiosGet("/Users/GetMyCars", {
        business_id,
        vehicleType,
      });

      setMySavedCars(response?.data?.data || []);
    } catch (error) {
      console.error("Error loading saved cars:", error);
    }
  };

  useEffect(() => {
    loadSavedCars();
  }, [vehicleType]);

  // Add car to saved cars
  const handleAddCar = async (PC_ID, index) => {
    const customerId = localStorage.getItem("business_id");

    if (!customerId || isNaN(Number(customerId))) {
      return false;
    }

    const addCarData = {
      business_id: customerId,
      customers_car_PC_ID: PC_ID,
    };

    try {
      const { data } = await axiosPost("/Users/AddCar", addCarData);

      if (data.success) {
        await RemoveCarGarage(index);

        setMyGarageCars(GetGarages());

        await loadSavedCars();

        return true;
      }

      return false;
    } catch (error) {
      console.error("Error adding car:", error);
      return false;
    }
  };

  // Remove saved car
  const handleSaveCarRemove = async (car) => {
    const customerId = localStorage.getItem("business_id");

    if (!customerId || isNaN(Number(customerId))) {
      return false;
    }

    const removeCarData = {
      business_id: customerId,
      customers_car_PC_ID: car.PC_ID,
    };

    try {
      const { data } = await axiosPost(
        "/Users/RemoveCar",
        removeCarData
      );

      if (data.success) {
        await loadSavedCars();
        return true;
      }

      return false;
    } catch (error) {
      console.error("Error removing car:", error);
      return false;
    }
  };

  // Add new vehicle
  const handleOpenAddModal = (event) => {
    event.stopPropagation();
    handleCloseDropdown();
    setShowModal(true);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {/* MY GARAGE DROPDOWN */}
      <div
        id="garageDropdownMenu"
        className={`dropdown-menu dropdown-menu-right ${showDropdown ? "show" : ""
          }`}
        aria-labelledby="garageDropdownButton"
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          zIndex: 10000000,
          maxWidth: "min(420px, calc(100vw - 24px))",
          width: "max-content",
          minWidth: "280px",
        }}
      >
        <div>
          <div
            className="p-4"
            dir={dir}
            style={{
              textAlign: dir === "rtl" ? "right" : "left",
            }}
          >
            <h3>{isTruck ? "My Trucks" : t("my_cars")}</h3>

            {/* SAVED CARS */}
            {MySavedCars?.map((car, index) => (
              <div
                className="row pt-4 pb-2"
                key={`saved-car-${car.PC_ID}-${index}`}
                style={{
                  borderBottom: "1px solid rgb(230, 230, 230)",
                  marginTop: 0,
                  marginBottom: 0,
                }}
              >
                <div className="col-sm-1">
                  <input
                    type="radio"
                    value={1}
                    onChange={() => handleSelectCarGarage(car)}
                    checked={
                      String(car.PC_ID) ===
                      String(localStorage.getItem("pc_id"))
                    }
                  />
                </div>

                <div
                  style={{ cursor: "pointer" }}
                  className="col-8 col-sm-8 nav-link-custom"
                >
                  <label
                    onClick={() => handleSelectCarGarage(car)}
                    style={{ cursor: "pointer" }}
                    className="nav-link-custom"
                  >
                    {car.TYPEL} {car.PC_ENG_CODES}{" "}
                    {new Date(car.PCS_CI_FROM).toLocaleString("default", {
                      year: "numeric",
                    })}{" "}
                    -{" "}
                    {car.PCS_CI_TO
                      ? new Date(car.PCS_CI_TO).toLocaleString("default", {
                        year: "numeric",
                      })
                      : TillYear}
                  </label>
                </div>

                <div className="col-sm-1">
                  <button
                    type="button"
                    onClick={() => handleSelectCarGarage(car)}
                    className="btn btn-xs btn-primary"
                    style={{ marginTop: "-5px" }}
                  >
                    <i
                      className="sicon-arrow-right align-right"
                      style={{ fontSize: "12px" }}
                    />
                  </button>
                </div>

                <div className="col-sm-1">
                  <div
                    onClick={() => handleSaveCarRemove(car)}
                    style={{
                      marginTop: "-2px",
                      marginLeft: dir === "rtl" ? "" : "10px",
                      marginRight: dir === "rtl" ? "10px" : "",
                      cursor: "pointer",
                    }}
                  >
                    <i
                      className="fas fa-trash-alt align-right"
                      style={{
                        fontSize: "12px",
                        color: "rgb(0, 104, 215)",
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}

            {/* ADD NEW CAR / TRUCK */}
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: "100%" }}
              onClick={handleOpenAddModal}
            >
              {isTruck ? "Add New Truck" : t("add_new_car")}
            </button>

            {/* GARAGE INFORMATION */}
            <ul>
              <li
                style={{
                  marginTop: "12px",
                  color: "#132530",
                  fontSize: "13px",
                }}
              >
                <svg
                  className="header-nav__icon base-svg mr-2"
                  role="img"
                  style={{
                    width: "20px",
                    height: "20px",
                    fill: "#184460",
                    marginLeft: dir === "rtl" ? "10px" : "",
                  }}
                >
                  <use href="/assets/images/icon-sprite-bw.svg#sprite-garage-car-icon-bw" />
                </svg>

                {isTruck
                  ? "Save truck to your garage"
                  : t("save_to_garage")}
              </li>

              <li
                style={{
                  marginTop: "12px",
                  color: "#132530",
                  fontSize: "13px",
                }}
              >
                <svg
                  className="header-nav__icon base-svg mr-2"
                  role="img"
                  style={{
                    width: "20px",
                    height: "20px",
                    fill: "#184460",
                    marginLeft: dir === "rtl" ? "10px" : "",
                  }}
                >
                  <use href="/assets/images/icon-sprite-bw.svg#sprite-target-icon-bw" />
                </svg>

                {t("quick_search_for_saerch")}
              </li>

              <li
                style={{
                  marginTop: "12px",
                  color: "#132530",
                  fontSize: "13px",
                }}
              >
                <svg
                  className="header-nav__icon base-svg mr-2"
                  role="img"
                  style={{
                    width: "20px",
                    height: "20px",
                    fill: "#184460",
                    marginLeft: dir === "rtl" ? "10px" : "",
                  }}
                >
                  <use href="/assets/images/icon-sprite-bw.svg#sprite-like-icon-bw" />
                </svg>

                {t("guaranteed_compatibility")}
              </li>
            </ul>

            {/* HISTORY HEADER */}
            {MyGarageCars?.length > 0 && (
              <div className="row">
                <div className="col-sm-8">
                  <span
                    style={{
                      fontWeight: "bold",
                      fontSize: "large",
                    }}
                  >
                    {t("history")}
                  </span>
                </div>

                <div
                  className="col-sm-4 pt-2"
                  style={{
                    color: "#0068d7",
                    fontWeight: "600",
                    textAlign: "right",
                  }}
                >
                  <span
                    onClick={handleClearHistory}
                    style={{
                      color: "#0068d7",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    {t("clear_history")}
                  </span>
                </div>
              </div>
            )}

            {/* HISTORY LIST */}
            {MyGarageCars?.slice().reverse().map((car, index) => (
              <div
                className="row pt-4 pb-2"
                key={`history-car-${car.PC_ID}-${index}`}
                style={{
                  borderBottom: "1px solid rgb(230, 230, 230)",
                  marginTop: 0,
                  marginBottom: 0,
                }}
              >
                <div className="col-sm-1">
                  <input
                    type="radio"
                    value={1}
                    onChange={() => handleSelectCarGarage(car)}
                    checked={
                      String(car.PC_ID) ===
                      String(localStorage.getItem("pc_id"))
                    }
                  />
                </div>

                <div
                  style={{ cursor: "pointer" }}
                  className="col-sm-8 nav-link-custom"
                >
                  <label
                    onClick={() => handleSelectCarGarage(car)}
                    style={{ cursor: "pointer" }}
                    className="nav-link-custom"
                  >
                    {car.TYPEL}
                  </label>
                </div>

                <div className="col-sm-1">
                  <button
                    type="button"
                    onClick={() => handleSelectCarGarage(car)}
                    className="btn btn-xs btn-primary"
                    style={{ marginTop: "-5px" }}
                  >
                    <i
                      className="sicon-arrow-right align-right"
                      style={{ fontSize: "12px" }}
                    />
                  </button>
                </div>

                <div className="col-sm-1">
                  <div
                    onClick={() => handleSelectCarRemove(index)}
                    style={{
                      marginTop: "-2px",
                      marginLeft: dir === "rtl" ? "" : "10px",
                      marginRight: dir === "rtl" ? "10px" : "",
                      cursor: "pointer",
                    }}
                  >
                    <i
                      className="fas fa-trash-alt align-right"
                      style={{
                        fontSize: "12px",
                        color: "rgb(0, 104, 215)",
                      }}
                    />
                  </div>
                </div>

                <div
                  style={{ cursor: "pointer" }}
                  onClick={() => handleAddCar(car.PC_ID, index)}
                  className="link-blue-sm col-lg-12"
                >
                  {t("save")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ADD CAR / TRUCK CUSTOM MODAL */}
      {showModal && (
        <div
          id="garageAddVehicleModal"
          onMouseDown={handleModalBackdropClick}
          onClick={(e) => e.stopPropagation()}
          style={{
            display: "block",
            position: "fixed",
            inset: 0,
            zIndex: 105500,
            backgroundColor: "rgba(0, 0, 0, 0.65)",
            overflowY: "auto",
            padding: "30px 0",
          }}
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          aria-labelledby="garageModalTitle"
        >
          <div
            ref={divRef}
            className="modal-dialog modal-lg"
            role="document"
            style={{
              width: "calc(100% - 30px)",
              maxWidth: "800px",
              margin: "20px auto",
            }}
          >
            <div
              className="modal-content"
              style={{
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              {/* HEADER */}
              <div className="modal-header">
                <h5 className="modal-title" id="garageModalTitle">
                  {isTruck ? "Add New Truck" : t("add_new_car")}
                </h5>

                <button
                  type="button"
                  className="close"
                  onClick={() => setShowModal(false)}
                  aria-label="Close"
                >
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              {/* BODY */}
              <div className="modal-body">
                <div className="mt-3">
                  <UniCarSearch
                    setShowModalGarage={setShowModal}
                    addCar={true}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyGarage;
