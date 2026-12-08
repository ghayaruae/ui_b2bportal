// import { useTranslation } from "react-i18next";
// import UniCarSearch from "./UniCarSearch";
// import { useContext, useState } from "react";
// import { ConfigContext } from "../../Context/ConfigContext";
// import { default_image } from "../../Images";
// import useIsMobile from "../../Helper/useIsMobile";

// const CarInfoBox = () => {
//   const car_info = localStorage.getItem('car_info') ? JSON.parse(localStorage.getItem('car_info')) : null;
//   const [showCarModal, setShowCarModal] = useState(false);
//   const [showCarDetailsModal, setShowCarDetailsModal] = useState(false);
//   const { t } = useTranslation();
//   const { gdcURL, TillYear, vehicleType } = useContext(ConfigContext);
//   const isTruck = Number(vehicleType) === 1;
//   const dir = localStorage.getItem('dir');
//   const isMobile = useIsMobile(768);

//   if (isMobile) {
//     return (
//       <div className="parts p-2" style={{ borderTop: '1px solid #CCC', borderBottom: '1px solid #CCC', backgroundColor: '#FFF' }}>
//         <div className="container-fluid">
//           {
//             !car_info && <div className="row ml-2 mr-2">
//               <div className="col-8"><h4 className='mt-2' style={{ fontWeight: 500 }}>{t('spare_parts_catelogue')}</h4></div>
//               <div className="col-4 d-flex align-items-center justify-content-end">
//                 <button
//                   className='btn btn-primary btn-sm'
//                   data-bs-toggle="modal"
//                   data-bs-target="#carSelectionModal"
//                   style={{ direction: dir === 'rtl' ? 'ltr' : '' }}
//                   onClick={() => setShowCarModal(true)} ><i className="fas fa-cog ml-2"></i>  {" "}
//                   {isTruck ? (car_info ? 'Change a Truck' : 'Choose a Truck') : (car_info ? t('change_a_car') : t('choose_a_car'))}
//                 </button>
//               </div>
//             </div>
//           }
//           {car_info &&
//             <div className="row">
//               <div className="col-4 d-flex align-items-center">
//                 {car_info && (
//                   <img
//                     src={`${gdcURL}/car-ms-images/${localStorage.getItem('ms_id')}`}
//                     alt={car_info && car_info[0] ? `${car_info[0].TYPEL} ${isTruck ? car_info[0].CV_ENG_CODES : car_info[0].PC_ENG_CODES} ${new Date(isTruck ? (car_info[0].CCS_CI_FROM || car_info[0].MS_CI_FROM) : car_info[0].PCS_CI_FROM).toLocaleString('default', { year: 'numeric' })} - ${(isTruck ? (car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) : car_info[0].PCS_CI_TO) ? new Date(isTruck ? (car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) : car_info[0].PCS_CI_TO).toLocaleString('default', { year: 'numeric' }) : TillYear}` : t('spare_parts_catelogue')}
//                     style={{
//                       width: '130px',
//                       marginRight: '15px',
//                       objectFit: 'contain',
//                       WebkitTransform: 'scaleX(-1)',
//                       transform: 'scaleX(-1)'
//                     }}
//                     onError={({ currentTarget }) => {
//                       currentTarget.onerror = null;
//                       currentTarget.src = "https://placehold.co/80x80/FFFFFF/FFFFFF/png";
//                     }}
//                   />
//                 )}
//               </div>
//               <div className="col-8">
//                 <h3 className='mt-2' style={{ fontWeight: 500 }}>
//                   {car_info && car_info[0] ? <div style={{ width: '100%', textAlign: dir === 'rtl' ? 'right' : 'left' }}>

//                     <span >{car_info[0].TYPEL} {isTruck ? car_info[0].CV_ENG_CODES : car_info[0].PC_ENG_CODES}</span>
//                     <div style={{ width: '100%', color: '#7e7c84', textAlign: dir === 'rtl' ? 'right' : 'left' }}><small >{t('engine')}: {isTruck ? car_info[0].CV_ENG_CODES : car_info[0].PC_ENG_CODES} {t('year')}: {`${new Date(isTruck ? (car_info[0].CCS_CI_FROM || car_info[0].MS_CI_FROM) : car_info[0].PCS_CI_FROM).toLocaleString('default', { year: 'numeric' })} - ${(isTruck ? (car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) : car_info[0].PCS_CI_TO) ? new Date(isTruck ? (car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) : car_info[0].PCS_CI_TO).toLocaleString('default', { year: 'numeric' }) : TillYear}`} {isTruck ? t('engine_type') : t('fuel_type')}: {isTruck ? car_info[0].CV_ENGINE_TYPE : car_info[0].PC_FUEL_TYPE}</small></div>

//                   </div> : ''
//                   }
//                 </h3>
//               </div>
//             </div>
//           }
//           {car_info &&
//             <div className="col-md-12 d-flex flex-wrap justify-content-start mt-2" style={{ gap: '8px' }} >

//               {car_info && <button
//                 className='btn btn-outline-primary btn-sm'
//                 data-bs-toggle="modal"
//                 data-bs-target="#carDetailsModal"
//                 style={{ direction: dir === 'rtl' ? 'ltr' : '' }}
//                 onClick={() => setShowCarDetailsModal(true)}>
//                 <i className="fas fa-info-circle mr-2"></i> {isTruck ? "Truck Details" : t("car_details")}
//               </button>}
//               <button
//                 className='btn btn-primary btn-sm'
//                 data-bs-toggle="modal"
//                 data-bs-target="#carSelectionModal"
//                 style={{ direction: dir === 'rtl' ? 'ltr' : '' }}
//                 onClick={() => setShowCarModal(true)} ><i className="fas fa-cog ml-2"></i>  {" "}
//                 {isTruck ? (car_info ? 'Change a Truck' : 'Choose a Truck') : (car_info ? t('change_a_car') : t('choose_a_car'))}
//               </button>
//             </div>
//           }
//         </div>

//         <div className={`modal fade ${showCarModal ? 'show' : ''}`}
//           style={{ display: showCarModal ? 'block' : 'none', transition: 'opacity 0.3s ease-in-out', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100000 }}
//           id="carSelectionModal" tabIndex="-1" aria-labelledby="carSelectionModalLabel" aria-hidden="true">
//           <div className="modal-dialog modal-dialog-centered" style={{ width: '100%', maxWidth: '400px', margin: '0.5rem auto' }} >
//             <div className="modal-content" style={{ width: '100%' }}>
//               <i
//                 type="button"
//                 className="fas fa-times position-absolute"
//                 data-bs-dismiss="modal"
//                 aria-label="Close"
//                 style={{ zIndex: 10, top: '8px', right: '12px', color: '#666', fontSize: '20px', cursor: 'pointer' }}
//                 onClick={() => setShowCarModal(false)}
//               ></i>
//               <div className="modal-body" style={{ padding: 0 }}>
//                 <UniCarSearch />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className={`modal fade ${showCarDetailsModal ? 'show' : ''}`}
//           style={{ display: showCarDetailsModal ? 'block' : 'none', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999999999 }}
//           id="carDetailsModal" tabIndex="-1" aria-labelledby="carDetailsModalLabel" aria-hidden="true">
//           <div className="modal-dialog modal-dialog-centered" style={{ width: '100%', maxWidth: '500px', margin: '0.5rem auto' }}>
//             <div className="modal-content">
//               <i
//                 type="button"
//                 className="fas fa-times position-absolute"
//                 data-bs-dismiss="modal"
//                 aria-label="Close"
//                 style={{ zIndex: 10, top: '8px', right: '12px', color: '#666', fontSize: '20px', cursor: "pointer" }}
//                 onClick={() => setShowCarDetailsModal(false)}
//               ></i>
//               <div className="modal-body " style={{ textAlign: 'center' }}>
//                 {car_info && car_info[0] && <h4>{car_info[0].TYPEL}</h4>}
//                 {car_info && (
//                   <div className="table-responsive">
//                     <table className='table table-bordered' style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
//                       <tbody>
//                         {isTruck ? (
//                           <>
//                             <tr><td>{t('type')}:</td><td>{car_info[0].CV_PLATFORM_TYPE ?? '...'}</td></tr>
//                             <tr><td>{t('tech_capacity')}:</td><td>{car_info[0].CCS_CAPACITY_TECH ?? '...'}</td></tr>
//                             <tr><td>{t('manuf_year')}:</td><td>{car_info[0].CCS_CI_FROM || car_info[0].MS_CI_FROM ? new Date(car_info[0].CCS_CI_FROM || car_info[0].MS_CI_FROM).toLocaleString('default', { month: '2-digit', year: 'numeric' }) : '...'} - {(car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) ? new Date(car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO).toLocaleString('default', { month: '2-digit', year: 'numeric' }) : '...'}</td></tr>
//                             <tr><td>Tonnage:</td><td>{car_info[0].CCS_TONNAGE ?? '...'}</td></tr>
//                             <tr><td>Axle configuration:</td><td>{car_info[0].CV_AXLE_CONFIGURATION ?? '...'}</td></tr>
//                             <tr><td>Axles:</td><td>{car_info[0].AXLES ?? '...'}</td></tr>
//                             <tr><td>{t('power_kw')}:</td><td>{car_info[0].CCS_POWER_KW_START ?? '...'}</td></tr>
//                             <tr><td>{t('power_hp')}:</td><td>{car_info[0].CCS_POWER_PS_START ?? '...'}</td></tr>
//                             <tr><td>{t('engine_type')}:</td><td>{car_info[0].CV_ENGINE_TYPE ?? '...'}</td></tr>
//                             <tr><td>{t('engine_code')}:</td><td>{car_info[0].CV_ENG_CODES ?? '...'}</td></tr>
//                             <tr><td>Wheelbases:</td><td>{car_info[0].CV_WHEELBASES ?? '...'}</td></tr>
//                             <tr><td>Suspensions:</td><td>{car_info[0].CV_SUSPENSIONS ?? '...'}</td></tr>
//                             <tr><td>Driver's cabs:</td><td>{car_info[0].DRIVERS_CABS ?? '...'}</td></tr>
//                           </>
//                         ) : (
//                           <>
//                             <tr><td>{t('type')}:</td><td>{car_info[0].PCS_CAPACITY_LT ? parseFloat(car_info[0].PCS_CAPACITY_LT).toFixed(1) : '...'}</td></tr>
//                             <tr><td>{t('tech_capacity')}:</td><td>{car_info[0].PCS_CAPACITY_TECH ? parseFloat(car_info[0].PCS_CAPACITY_TECH).toFixed(1) : '...'}</td></tr>
//                             <tr><td>{t('manuf_year')}:</td><td>{new Date(car_info[0].PCS_CI_FROM).toLocaleString('default', { month: '2-digit', year: 'numeric' })} - {car_info[0].PCS_CI_TO ? new Date(car_info[0].PCS_CI_TO).toLocaleString('default', { month: '2-digit', year: 'numeric' }) : '...'}</td></tr>
//                             <tr><td>{t('car_body_type')}:</td><td>{car_info[0].PC_BODY_TYPE ?? '...'}</td></tr>
//                             <tr><td>{t('type_of_drive')}:</td><td>{car_info[0].PC_DRIVE_TYPE ?? '...'}</td></tr>
//                             <tr><td>{t('power_kw')}:</td><td>{car_info[0].PCS_POWER_KW ?? '...'}</td></tr>
//                             <tr><td>{t('power_hp')}:</td><td>{car_info[0].PCS_POWER_PS ?? '...'}</td></tr>
//                             <tr><td>{t('number_cylinder')}:</td><td>{car_info[0].PCS_NUMBER_OF_CYLINDERS}</td></tr>
//                             <tr><td>{t('engine_type')}:</td><td>{car_info[0].PC_ENGINE_TYPE}</td></tr>
//                             <tr><td>{t('engine_code')}:</td><td>{car_info[0].PC_ENG_CODES}</td></tr>
//                             <tr><td>{t('fuel_type_label')}:</td><td>{car_info[0].PC_FUEL_TYPE}</td></tr>
//                             <tr><td>{t('fuel_handling')}:</td><td>{car_info[0].PC_FUEL_MIXTURE ?? '...'}</td></tr>
//                             <tr><td>{t('braking_system')}:</td><td>{car_info[0].PC_BRAKE_SYSTEM ?? '...'}</td></tr>
//                           </>
//                         )}
//                       </tbody>

//                     </table>

//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="parts p-2 text-right" style={{ borderTop: '1px solid #CCC', borderBottom: '1px solid #CCC', backgroundColor: '#FFF' }}>
//       <div className="container-fluid d-flex flex-wrap justify-content-between align-items-center">
//         <div className="d-flex align-items-center">
//           {car_info && (
//             <img
//               src={`${gdcURL}/car-ms-images/${localStorage.getItem('ms_id')}` || default_image}
//               alt={car_info && car_info[0] ? `${car_info[0].TYPEL} ${isTruck ? car_info[0].CV_ENG_CODES : car_info[0].PC_ENG_CODES} ${new Date(isTruck ? (car_info[0].CCS_CI_FROM || car_info[0].MS_CI_FROM) : car_info[0].PCS_CI_FROM).toLocaleString('default', { year: 'numeric' })} - ${(isTruck ? (car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) : car_info[0].PCS_CI_TO) ? new Date(isTruck ? (car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) : car_info[0].PCS_CI_TO).toLocaleString('default', { year: 'numeric' }) : TillYear}` : t('spare_parts_catelogue')}
//               style={{
//                 width: '130px',
//                 marginRight: '15px',
//                 objectFit: 'contain',
//                 WebkitTransform: 'scaleX(-1)',
//                 transform: 'scaleX(-1)'
//               }}
//               onError={({ currentTarget }) => {
//                 currentTarget.onerror = null;
//                 currentTarget.src = default_image;
//                 currentTarget.style.transform = "none";
//                 currentTarget.style.webkitTransform = "none";
//               }}
//             />
//           )}
//           <h3 className='mt-2' style={{ fontWeight: 500 }}>
//             {car_info && car_info[0] ? <div style={{ width: '100%', textAlign: dir === 'rtl' ? 'right' : 'left' }}>

//               <span >{car_info[0].TYPEL} {isTruck ? car_info[0].CV_ENG_CODES : car_info[0].PC_ENG_CODES}</span>
//               <div style={{ width: '100%', color: '#7e7c84', textAlign: dir === 'rtl' ? 'right' : 'left' }}><small >{t('engine')}: {isTruck ? car_info[0].CV_ENG_CODES : car_info[0].PC_ENG_CODES} {t('year')}: {`${new Date(isTruck ? (car_info[0].CCS_CI_FROM || car_info[0].MS_CI_FROM) : car_info[0].PCS_CI_FROM).toLocaleString('default', { year: 'numeric' })} - ${(isTruck ? (car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) : car_info[0].PCS_CI_TO) ? new Date(isTruck ? (car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) : car_info[0].PCS_CI_TO).toLocaleString('default', { year: 'numeric' }) : TillYear}`} {isTruck ? t('engine_type') : t('fuel_type')}: {isTruck ? car_info[0].CV_ENGINE_TYPE : car_info[0].PC_FUEL_TYPE}</small></div>

//             </div> : t('spare_parts_catelogue')
//             }
//           </h3>
//         </div>
//         <div className="d-flex flex-wrap align-items-center mt-2 mt-md-0" style={{ gap: '8px' }}>
//           {car_info && <button
//             className='btn btn-outline-primary mr-2'
//             data-bs-toggle="modal"
//             data-bs-target="#carDetailsModal"
//             style={{ direction: dir === 'rtl' ? 'ltr' : '' }}
//             onClick={() => setShowCarDetailsModal(true)}>
//             <i className="fas fa-info-circle mr-2"></i> {isTruck ? "Truck Details" : t("car_details")}
//           </button>
//           }
//           <button
//             className='btn btn-primary mr-md-3'
//             data-bs-toggle="modal"
//             data-bs-target="#carSelectionModal"
//             style={{ direction: dir === 'rtl' ? 'ltr' : '' }}
//             onClick={() => setShowCarModal(true)} ><i className="fas fa-cog ml-2"></i>  {" "}
//             {isTruck ? (car_info ? 'Change a Truck' : 'Choose a Truck') : (car_info ? t('change_a_car') : t('choose_a_car'))}
//           </button>
//         </div>
//       </div>


//       {
//         showCarModal &&
//         <div className={`modal fade show`}
//           style={{
//             display: 'block',
//             backgroundColor: 'rgba(0,0,0,0.5)',
//             zIndex: 9999999999,
//             // transition: 'opacity 0.3s ease-in-out'
//           }}
//           id="carSelectionModal"
//           tabIndex="-1"
//           aria-labelledby="carSelectionModalLabel"
//           aria-hidden="true"
//         >
//           <div className="modal-dialog modal-dialog-centered" style={{ width: '100%', maxWidth: '400px', margin: '0.5rem auto' }} >
//             <div className="modal-content" style={{ width: '100%' }}>
//               <i
//                 type="button"
//                 className="fas fa-times position-absolute"
//                 data-bs-dismiss="modal"
//                 aria-label="Close"
//                 style={{ zIndex: 10, top: '8px', right: '12px', color: '#666', fontSize: '20px', cursor: 'pointer' }}
//                 onClick={() => setShowCarModal(false)}
//               ></i>
//               <div className="modal-body" style={{ padding: 0 }}>
//                 <UniCarSearch />
//               </div>
//             </div>
//           </div>
//         </div>
//       }



//       {
//         showCarDetailsModal && <div
//           className="modal fade show"
//           style={{
//             display: "block",
//             background: "rgba(0,0,0,0.3)",
//             zIndex: 9999999999,
//             position: "fixed",
//             top: 0, left: 0, right: 0, bottom: 0
//           }}
//           id="carDetailsModal"
//           tabIndex="-1"
//           aria-labelledby="carDetailsModalLabel"
//           aria-hidden="true"
//           onClick={() => setShowCarDetailsModal(false)}
//         >
//           <div
//             className="modal-dialog modal-dialog-centered"
//             role="document"
//             style={{ width: "100%", maxWidth: "500px", margin: "0.5rem auto" }}
//           >
//             <div className="modal-content">
//               <i
//                 type="button"
//                 className="fas fa-times position-absolute"
//                 data-bs-dismiss="modal"
//                 aria-label="Close"
//                 style={{ zIndex: 10, top: '8px', right: '12px', color: '#666', fontSize: '20px', cursor: "pointer" }}
//                 onClick={() => setShowCarDetailsModal(false)}
//               ></i>
//               <div className="modal-body " style={{ textAlign: 'center' }}>
//                 {car_info && car_info[0] && <h4>{car_info[0].TYPEL}</h4>}
//                 {car_info && (
//                   <div className="table-responsive">
//                     <table className='table table-bordered' style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
//                       <tbody>
//                         {isTruck ? (
//                           <>
//                             <tr><td>{t('type')}:</td><td>{car_info[0].CV_PLATFORM_TYPE ?? '...'}</td></tr>
//                             <tr><td>{t('tech_capacity')}:</td><td>{car_info[0].CCS_CAPACITY_TECH ?? '...'}</td></tr>
//                             <tr><td>{t('manuf_year')}:</td><td>{car_info[0].CCS_CI_FROM || car_info[0].MS_CI_FROM ? new Date(car_info[0].CCS_CI_FROM || car_info[0].MS_CI_FROM).toLocaleString('default', { month: '2-digit', year: 'numeric' }) : '...'} - {(car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO) ? new Date(car_info[0].CCS_CI_TO || car_info[0].MS_CI_TO).toLocaleString('default', { month: '2-digit', year: 'numeric' }) : '...'}</td></tr>
//                             <tr><td>Tonnage:</td><td>{car_info[0].CCS_TONNAGE ?? '...'}</td></tr>
//                             <tr><td>Axle configuration:</td><td>{car_info[0].CV_AXLE_CONFIGURATION ?? '...'}</td></tr>
//                             <tr><td>Axles:</td><td>{car_info[0].AXLES ?? '...'}</td></tr>
//                             <tr><td>{t('power_kw')}:</td><td>{car_info[0].CCS_POWER_KW_START ?? '...'}</td></tr>
//                             <tr><td>{t('power_hp')}:</td><td>{car_info[0].CCS_POWER_PS_START ?? '...'}</td></tr>
//                             <tr><td>{t('engine_type')}:</td><td>{car_info[0].CV_ENGINE_TYPE ?? '...'}</td></tr>
//                             <tr><td>{t('engine_code')}:</td><td>{car_info[0].CV_ENG_CODES ?? '...'}</td></tr>
//                             <tr><td>Wheelbases:</td><td>{car_info[0].CV_WHEELBASES ?? '...'}</td></tr>
//                             <tr><td>Suspensions:</td><td>{car_info[0].CV_SUSPENSIONS ?? '...'}</td></tr>
//                             <tr><td>Driver's cabs:</td><td>{car_info[0].DRIVERS_CABS ?? '...'}</td></tr>
//                           </>
//                         ) : (
//                           <>
//                             <tr><td>{t('type')}:</td><td>{car_info[0].PCS_CAPACITY_LT ? parseFloat(car_info[0].PCS_CAPACITY_LT).toFixed(1) : '...'}</td></tr>
//                             <tr><td>{t('tech_capacity')}:</td><td>{car_info[0].PCS_CAPACITY_TECH ? parseFloat(car_info[0].PCS_CAPACITY_TECH).toFixed(1) : '...'}</td></tr>
//                             <tr><td>{t('manuf_year')}:</td><td>{new Date(car_info[0].PCS_CI_FROM).toLocaleString('default', { month: '2-digit', year: 'numeric' })} - {car_info[0].PCS_CI_TO ? new Date(car_info[0].PCS_CI_TO).toLocaleString('default', { month: '2-digit', year: 'numeric' }) : '...'}</td></tr>
//                             <tr><td>{t('car_body_type')}:</td><td>{car_info[0].PC_BODY_TYPE ?? '...'}</td></tr>
//                             <tr><td>{t('type_of_drive')}:</td><td>{car_info[0].PC_DRIVE_TYPE ?? '...'}</td></tr>
//                             <tr><td>{t('power_kw')}:</td><td>{car_info[0].PCS_POWER_KW ?? '...'}</td></tr>
//                             <tr><td>{t('power_hp')}:</td><td>{car_info[0].PCS_POWER_PS ?? '...'}</td></tr>
//                             <tr><td>{t('number_cylinder')}:</td><td>{car_info[0].PCS_NUMBER_OF_CYLINDERS}</td></tr>
//                             <tr><td>{t('engine_type')}:</td><td>{car_info[0].PC_ENGINE_TYPE}</td></tr>
//                             <tr><td>{t('engine_code')}:</td><td>{car_info[0].PC_ENG_CODES}</td></tr>
//                             <tr><td>{t('fuel_type_label')}:</td><td>{car_info[0].PC_FUEL_TYPE}</td></tr>
//                             <tr><td>{t('fuel_handling')}:</td><td>{car_info[0].PC_FUEL_MIXTURE ?? '...'}</td></tr>
//                             <tr><td>{t('braking_system')}:</td><td>{car_info[0].PC_BRAKE_SYSTEM ?? '...'}</td></tr>
//                           </>
//                         )}
//                       </tbody>

//                     </table>

//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       }

//     </div>
//   )
// }

// export default CarInfoBox;


import { useTranslation } from "react-i18next";
import UniCarSearch from "./UniCarSearch";
import { useContext, useState } from "react";
import { ConfigContext } from "../../Context/ConfigContext";
import { default_image } from "../../Images";
import useIsMobile from "../../Helper/useIsMobile";

const CarInfoBox = () => {
  const { t } = useTranslation();
  const { gdcURL, TillYear, vehicleType } = useContext(ConfigContext);

  const isTruck = Number(vehicleType) === 1;
  const dir = localStorage.getItem("dir");
  const isMobile = useIsMobile(768);

  const [showCarModal, setShowCarModal] = useState(false);
  const [showCarDetailsModal, setShowCarDetailsModal] = useState(false);

  const getVehicleInfo = () => {
    try {
      const storedInfo = JSON.parse(
        localStorage.getItem("car_info") || "[]"
      );

      if (!Array.isArray(storedInfo)) return null;

      const vehicleKey = isTruck ? "truck" : "car";

      const vehicleEntry = storedInfo.find(
        (item) => item && item[vehicleKey]
      );

      if (!vehicleEntry || !vehicleEntry[vehicleKey]) {
        return null;
      }

      return [vehicleEntry[vehicleKey]];
    } catch (error) {
      console.error("Error reading car_info:", error);
      return null;
    }
  };

  const car_info = getVehicleInfo();
  const vehicle = car_info?.[0];

  const closeCarModal = () => setShowCarModal(false);
  const closeCarDetailsModal = () => setShowCarDetailsModal(false);

  const getVehicleImage = () => {
    const msId = localStorage.getItem("ms_id");
    return msId ? `${gdcURL}/car-ms-images/${msId}` : default_image;
  };

  const getVehicleAlt = () => {
    if (!vehicle) return t("spare_parts_catelogue");

    const from = isTruck
      ? vehicle.CCS_CI_FROM || vehicle.MS_CI_FROM
      : vehicle.PCS_CI_FROM;

    const to = isTruck
      ? vehicle.CCS_CI_TO || vehicle.MS_CI_TO
      : vehicle.PCS_CI_TO;

    const startYear = from ? new Date(from).getFullYear() : "";

    const endYear = to ? new Date(to).getFullYear() : TillYear;

    return `${vehicle.TYPEL} ${isTruck ? vehicle.CV_ENG_CODES : vehicle.PC_ENG_CODES
      } ${startYear} - ${endYear}`;
  };

  const getVehicleYears = () => {
    if (!vehicle) return "";

    const from = isTruck
      ? vehicle.CCS_CI_FROM || vehicle.MS_CI_FROM
      : vehicle.PCS_CI_FROM;

    const to = isTruck
      ? vehicle.CCS_CI_TO || vehicle.MS_CI_TO
      : vehicle.PCS_CI_TO;

    const startYear = from ? new Date(from).getFullYear() : "...";
    const endYear = to ? new Date(to).getFullYear() : TillYear;

    return `${startYear} - ${endYear}`;
  };

  const getEngineCode = () =>
    isTruck ? vehicle?.CV_ENG_CODES : vehicle?.PC_ENG_CODES;

  const getEngineType = () =>
    isTruck ? vehicle?.CV_ENGINE_TYPE : vehicle?.PC_ENGINE_TYPE;

  const renderVehicleDetails = () => (
    <div className="table-responsive">
      <table
        className="table table-bordered"
        style={{ textAlign: dir === "rtl" ? "right" : "left" }}
      >
        <tbody>
          {isTruck ? (
            <>
              <tr>
                <td>{t("type")}:</td>
                <td>{vehicle.CV_PLATFORM_TYPE ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("tech_capacity")}:</td>
                <td>{vehicle.CCS_CAPACITY_TECH ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("manuf_year")}:</td>
                <td>
                  {vehicle.CCS_CI_FROM || vehicle.MS_CI_FROM
                    ? new Date(
                      vehicle.CCS_CI_FROM || vehicle.MS_CI_FROM
                    ).toLocaleString("default", {
                      month: "2-digit",
                      year: "numeric",
                    })
                    : "..."}
                  {" - "}
                  {vehicle.CCS_CI_TO || vehicle.MS_CI_TO
                    ? new Date(
                      vehicle.CCS_CI_TO || vehicle.MS_CI_TO
                    ).toLocaleString("default", {
                      month: "2-digit",
                      year: "numeric",
                    })
                    : "..."}
                </td>
              </tr>
              <tr>
                <td>Tonnage:</td>
                <td>{vehicle.CCS_TONNAGE ?? "..."}</td>
              </tr>
              <tr>
                <td>Axle configuration:</td>
                <td>{vehicle.CV_AXLE_CONFIGURATION ?? "..."}</td>
              </tr>
              <tr>
                <td>Axles:</td>
                <td>{vehicle.AXLES ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("power_kw")}:</td>
                <td>{vehicle.CCS_POWER_KW_START ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("power_hp")}:</td>
                <td>{vehicle.CCS_POWER_PS_START ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("engine_type")}:</td>
                <td>{vehicle.CV_ENGINE_TYPE ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("engine_code")}:</td>
                <td>{vehicle.CV_ENG_CODES ?? "..."}</td>
              </tr>
              <tr>
                <td>Wheelbases:</td>
                <td>{vehicle.CV_WHEELBASES ?? "..."}</td>
              </tr>
              <tr>
                <td>Suspensions:</td>
                <td>{vehicle.CV_SUSPENSIONS ?? "..."}</td>
              </tr>
              <tr>
                <td>Driver's cabs:</td>
                <td>{vehicle.DRIVERS_CABS ?? "..."}</td>
              </tr>
            </>
          ) : (
            <>
              <tr>
                <td>{t("type")}:</td>
                <td>
                  {vehicle.PCS_CAPACITY_LT
                    ? parseFloat(vehicle.PCS_CAPACITY_LT).toFixed(1)
                    : "..."}
                </td>
              </tr>
              <tr>
                <td>{t("tech_capacity")}:</td>
                <td>
                  {vehicle.PCS_CAPACITY_TECH
                    ? parseFloat(vehicle.PCS_CAPACITY_TECH).toFixed(1)
                    : "..."}
                </td>
              </tr>
              <tr>
                <td>{t("manuf_year")}:</td>
                <td>
                  {vehicle.PCS_CI_FROM
                    ? new Date(vehicle.PCS_CI_FROM).toLocaleString(
                      "default",
                      {
                        month: "2-digit",
                        year: "numeric",
                      }
                    )
                    : "..."}
                  {" - "}
                  {vehicle.PCS_CI_TO
                    ? new Date(vehicle.PCS_CI_TO).toLocaleString(
                      "default",
                      {
                        month: "2-digit",
                        year: "numeric",
                      }
                    )
                    : "..."}
                </td>
              </tr>
              <tr>
                <td>{t("car_body_type")}:</td>
                <td>{vehicle.PC_BODY_TYPE ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("type_of_drive")}:</td>
                <td>{vehicle.PC_DRIVE_TYPE ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("power_kw")}:</td>
                <td>{vehicle.PCS_POWER_KW ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("power_hp")}:</td>
                <td>{vehicle.PCS_POWER_PS ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("number_cylinder")}:</td>
                <td>{vehicle.PCS_NUMBER_OF_CYLINDERS ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("engine_type")}:</td>
                <td>{vehicle.PC_ENGINE_TYPE ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("engine_code")}:</td>
                <td>{vehicle.PC_ENG_CODES ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("fuel_type_label")}:</td>
                <td>{vehicle.PC_FUEL_TYPE ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("fuel_handling")}:</td>
                <td>{vehicle.PC_FUEL_MIXTURE ?? "..."}</td>
              </tr>
              <tr>
                <td>{t("braking_system")}:</td>
                <td>{vehicle.PC_BRAKE_SYSTEM ?? "..."}</td>
              </tr>
            </>
          )}
        </tbody>
      </table>
    </div>
  );

  const renderVehicleModal = () => (
    <div
      className={`modal fade ${showCarModal ? "show" : ""}`}
      style={{
        display: showCarModal ? "block" : "none",
        backgroundColor: "rgba(0,0,0,0.5)",
        zIndex: 100000,
      }}
      tabIndex="-1"
      aria-hidden="true"
      onClick={closeCarModal}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{
          width: "100%",
          maxWidth: "400px",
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
            onClick={closeCarModal}
          />
          <div className="modal-body" style={{ padding: 0 }}>
            <UniCarSearch />
          </div>
        </div>
      </div>
    </div>
  );

  const renderDetailsModal = () => (
    <div
      className={`modal fade ${showCarDetailsModal ? "show" : ""}`}
      style={{
        display: showCarDetailsModal ? "block" : "none",
        backgroundColor: "rgba(0,0,0,0.3)",
        zIndex: 100001,
        position: "fixed",
        inset: 0,
      }}
      tabIndex="-1"
      aria-hidden="true"
      onClick={closeCarDetailsModal}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{
          width: "100%",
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
          <div className="modal-body" style={{ textAlign: "center" }}>
            {vehicle && <h4>{vehicle.TYPEL}</h4>}
            {vehicle && renderVehicleDetails()}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div
        className={`parts p-2 ${isMobile ? "" : "text-right"}`}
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

              <h3 className="mt-2" style={{ fontWeight: 500 }}>
                {vehicle ? (
                  <div
                    style={{
                      width: "100%",
                      textAlign: dir === "rtl" ? "right" : "left",
                    }}
                  >
                    <span>
                      {vehicle.TYPEL} {getEngineCode()}
                    </span>
                    <div style={{ color: "#7e7c84" }}>
                      <small>
                        {t("engine")}: {getEngineCode()} {t("year")}:{" "}
                        {getVehicleYears()}{" "}
                        {isTruck ? t("engine_type") : t("fuel_type")}:{" "}
                        {isTruck
                          ? vehicle.CV_ENGINE_TYPE
                          : vehicle.PC_FUEL_TYPE}
                      </small>
                    </div>
                  </div>
                ) : (
                  t("spare_parts_catelogue")
                )}
              </h3>
            </div>
          )}

          {isMobile && !vehicle && (
            <div className="row ml-2 mr-2">
              <div className="col-8">
                <h4 className="mt-2" style={{ fontWeight: 500 }}>
                  {t("spare_parts_catelogue")}
                </h4>
              </div>
              <div className="col-4 d-flex align-items-center justify-content-end">
                <button
                  className="btn btn-primary btn-sm"
                  style={{ direction: dir === "rtl" ? "ltr" : "" }}
                  onClick={() => setShowCarModal(true)}
                >
                  <i className="fas fa-cog ml-2" />{" "}
                  {isTruck ? "Choose a Truck" : t("choose_a_car")}
                </button>
              </div>
            </div>
          )}

          {isMobile && vehicle && (
            <>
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
                  <h3 className="mt-2" style={{ fontWeight: 500 }}>
                    <div
                      style={{
                        textAlign: dir === "rtl" ? "right" : "left",
                      }}
                    >
                      <span>
                        {vehicle.TYPEL} {getEngineCode()}
                      </span>
                      <div style={{ color: "#7e7c84" }}>
                        <small>
                          {t("engine")}: {getEngineCode()} {t("year")}:{" "}
                          {getVehicleYears()}{" "}
                          {isTruck ? t("engine_type") : t("fuel_type")}:{" "}
                          {isTruck
                            ? vehicle.CV_ENGINE_TYPE
                            : vehicle.PC_FUEL_TYPE}
                        </small>
                      </div>
                    </div>
                  </h3>
                </div>
              </div>
            </>
          )}

          <div
            className={`d-flex flex-wrap align-items-center mt-2 mt-md-0 ${isMobile ? "justify-content-start" : ""
              }`}
            style={{ gap: "8px" }}
          >
            {vehicle && (
              <button
                className={`btn btn-outline-primary ${isMobile ? "btn-sm" : "mr-2"
                  }`}
                style={{ direction: dir === "rtl" ? "ltr" : "" }}
                onClick={() => setShowCarDetailsModal(true)}
              >
                <i className="fas fa-info-circle mr-2" />
                {isTruck ? "Truck Details" : t("car_details")}
              </button>
            )}

            <button
              className={`btn btn-primary ${isMobile ? "btn-sm" : "mr-md-3"
                }`}
              style={{ direction: dir === "rtl" ? "ltr" : "" }}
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
