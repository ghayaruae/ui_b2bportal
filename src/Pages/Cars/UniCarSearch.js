// import React, { useContext, useEffect, useState } from 'react'
// import Select from 'react-select'
// import { components } from 'react-select';
// import { ConfigContext } from '../../Context/ConfigContext';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import axios from 'axios';
// import { AddToGarage, GetGarages } from '../../Helper/MyCars';
// import { axiosGet } from '../../Apis/axiosMethods';

// const UniCarSearch = ({ setShowModalGarage, defaultMake, defaultMSID, isHorizontal, makeSection, redirectURL, redirectRemoveURL, addCar }) => {
//   const { t } = useTranslation();
//   const {
//     setMyGarageCars,
//     gdcURL,
//     setContextMSID,
//     setContextPCID,
//     saveCarInformation,
//     makes,
//     setMakes,
//     handleCloseTip,
//     saveScrollPosition,
//     vehicleType
//   } = useContext(ConfigContext);

//   const dir = localStorage.getItem('dir');
//   const navigate = useNavigate();
//   const locale = localStorage.getItem('lang');

//   const [selectedCarMake, setSelectedCarMake] = useState();
//   const [models, setModels] = useState([]);
//   const [selectedCarModel, setSelectedCarModel] = useState();
//   const [series, setSeries] = useState([]);
//   const [selectedPCID, setSelectedPCID] = useState();
//   const [vinLoading, setVINLoading] = useState(false);
//   const [vin, setVIN] = useState('');
//   const [carInfo, setCarInfo] = useState(localStorage.getItem('car_info') ? JSON.parse(localStorage.getItem('car_info'))[0] : '');

//   useEffect(() => {
//     if (localStorage.getItem('car_info')) {
//       var car = JSON.parse(localStorage.getItem('car_info'))[0];
//       setCarInfo(car);
//     }
//   }, [])

//   const GetPlaceHolder = (type) => {
//     if (localStorage.getItem('car_info')) {
//       var car = "";
//       try {
//         car = JSON.parse(localStorage.getItem('car_info'))[0];
//       } catch (err) {
//         return null;
//       }

//       if (type === 'MAKE') {
//         return car && car.MFA_BRAND;
//       } else if (type === "MODEL") {
//         return car && car.ms_label;
//       } else if (type === "SERIES") {
//         return car && car.sr_label;
//       }

//     } else {
//       if (type === 'MAKE' && defaultMake) {
//         return defaultMake;
//       }
//       return null;
//     }
//   }

//   const handleResetModel = () => {
//     setSelectedCarModel(null);
//     setModels([]);
//     setSelectedPCID(null);
//     setSeries([]);
//   };

//   // useEffect(() => {
//   //   axios.get(`${apiB2BURL}/Customer/Parts/GetMakes`)
//   //     .then(data => {
//   //       setMakes(data.data.data);
//   //       handleResetModel();
//   //     })
//   // }, []);

//   useEffect(() => {
//     const GetMakes = async () => {
//       try {
//         const { data } = await axiosGet(`/Parts/${Number(vehicleType) === 1 ? "GetTrucksMakes" : "GetMakes"}`);

//         setMakes(data.data);
//         handleResetModel();
//       } catch (error) {
//         console.error("Error fetching makes:", error);
//       }
//     };

//     GetMakes();
//   }, [vehicleType]);



//   useEffect(() => {
//     if (defaultMake && makes && makes.length > 0) {
//       var m = makes.find((item) => item.MFA_BRAND === defaultMake);
//       setSelectedCarMake(m.MFA_ID);
//     }

//     if (defaultMake && makes && makes.length > 0 && defaultMSID) {
//       setSelectedCarModel(parseInt(defaultMSID));
//     }
//   }, [makes])

//   useEffect(() => {
//     const GetModels = async () => {
//       if (!(selectedCarMake || carInfo || defaultMake)) return;

//       try {
//         let mfa_id = "";

//         if (selectedCarMake) {
//           mfa_id = selectedCarMake;
//         } else if (carInfo) {
//           mfa_id = carInfo.PC_MFA_ID;
//         } else if (Number(vehicleType) === 1) {
//           mfa_id = carInfo.CV_MFA_ID;
//         }

//         const { data } = await axiosGet(`/Parts/${Number(vehicleType) === 1 ? "GetTrucksUniModels" : "GetUniModels"}`, {
//           MFAID: mfa_id,
//           mfa_id: mfa_id,
//         });

//         setModels(data.data);
//         setSelectedPCID("");
//         setSeries([]);
//       } catch (error) {
//         console.error("Error fetching models:", error);
//       }
//     };

//     GetModels();
//   }, [selectedCarMake, defaultMake]);

//   useEffect(() => {
//     const GetSeries = async () => {
//       if (!((selectedCarMake && selectedCarModel) || carInfo)) return;

//       try {
//         let mfa_id = "";
//         let ms_id = "";

//         if (selectedCarMake) {
//           mfa_id = selectedCarMake;
//         } else if (carInfo) {
//           mfa_id = carInfo.PC_MFA_ID;
//         }

//         if (selectedCarModel) {
//           ms_id = selectedCarModel;
//         } else if (carInfo) {
//           ms_id = carInfo.PC_MS_ID;
//         } else if (Number(vehicleType) === 1) {
//           ms_id = carInfo.CV_MS_ID;
//         }



//         const { data } = await axiosGet(`/Parts/${Number(vehicleType) === 1 ? "GetTrucksUniSeries" : "GetUniSeries"}`,
//           {
//             MFAID: mfa_id,
//             MSID: ms_id,
//             ms_id: ms_id,
//           }
//         );

//         setSeries(data.data);
//       } catch (error) {
//         console.error("Error fetching series:", error);
//       }
//     };

//     GetSeries();
//   }, [selectedCarModel]);

//   const SaveCar = async () => {
//     if (vin !== '') {
//       GetVIN();
//       return false;
//     }
//     if (selectedPCID) {
//       localStorage.setItem('mfa_id', selectedCarMake);
//       localStorage.setItem('pc_id', selectedPCID);
//       localStorage.setItem('ms_id', selectedCarModel);
//       var car = await GetCarInfo();
//       localStorage.setItem('car_info', JSON.stringify([car]));

//       await AddToGarage(car);
//       setMyGarageCars(GetGarages());

//       if (redirectURL) {
//         window.location = redirectURL;
//       } else {
//         window.location.reload()
//       }

//     } else if (GetPlaceHolder('SERIES')) {
//       navigate(`/Spare-Parts/Catelog`);
//     }
//     saveScrollPosition();
//   }

//   const removeCar = () => {
//     saveCarInformation('', '', '', '', '');
//     localStorage.setItem('pc_id', '');
//     localStorage.setItem('ms_id', '');
//     localStorage.setItem('car_info', '');
//     setSelectedCarMake(null);
//     setSelectedCarModel(null);
//     setSelectedPCID(null);

//     if (redirectRemoveURL) {
//       window.history.replaceState(null, '', '/');
//       window.location = redirectRemoveURL;
//     } else {
//       window.location.reload()
//     }
//   }

//   const GetVIN = async () => {
//     if (vin.length < 17) {
//       alert('Invalid VIN');
//       return false;
//     }
//     setVINLoading(true);
//     fetch(`${gdcURL}/Cars/GetVINDecode?vin=${vin}`)
//       .then((res) => res.text())
//       .then(async (data) => {
//         var vindata = JSON.parse(data);
//         vindata = JSON.parse(vindata);

//         setVINLoading(false);
//         if (vindata.statusMsg === "Success") {
//           if (vindata.result[0].carId) {
//             localStorage.setItem('pc_id', vindata.result[0].carId);
//             var car = await GetCarInfo();
//             AddToGarage(car);
//             if (setShowModalGarage) {
//               setShowModalGarage(false);
//             }
//             if (redirectURL) {
//               window.location = redirectURL;
//             } else {
//               window.location.reload()
//             }
//           } else {
//             alert("Not Found, Please select from above menu")
//           }
//         } else {
//           alert("Not Found, Please select from above menu")
//         }

//       })
//   }

//   // const GetCarInfo = async () => {

//   //   if (Number(vehicleType) === 1) {
//   //     var response = await axiosGet(`/Parts/GetTruckInfo?cv_id=${localStorage.getItem('pc_id')}&lang=${locale}`);
//   //   } else {
//   //     var response = await axios.get(`${gdcURL}/Cars/GetCarInfo?pc_id=${localStorage.getItem('pc_id')}&lang=${locale}`);
//   //   }
//   //   var data = response.data;

//   //   localStorage.setItem('car_info', JSON.stringify(data.data));

//   //   setContextPCID(data.data[0].PC_ID)
//   //   setContextMSID(data.data[0].PC_MS_ID)
//   //   return data.data[0];

//   // }


//   const GetCarInfo = async () => {
//     let response;

//     if (Number(vehicleType) === 1) {
//       response = await axiosGet(
//         `/Parts/GetTruckInfo?cv_id=${localStorage.getItem('pc_id')}&lang=${locale}`
//       );
//     } else {
//       response = await axios.get(
//         `${gdcURL}/Cars/GetCarInfo?pc_id=${localStorage.getItem('pc_id')}&lang=${locale}`
//       );
//     }

//     const data = response.data;

//     if (!data.success || !data.data) {
//       return null;
//     }

//     const vehicleInfo = data.data;

//     localStorage.setItem('car_info', JSON.stringify(vehicleInfo));

//     setContextPCID(
//       Number(vehicleType) === 1
//         ? vehicleInfo.CV_ID
//         : vehicleInfo.PC_ID
//     );

//     setContextMSID(vehicleInfo.CV_MS_ID);

//     return vehicleInfo;
//   };


//   const customStyles = {
//     menuPortal: base => ({ ...base, zIndex: 999999999999, textAlign: dir === 'rtl' ? 'right' : 'left', }),
//     control: base => ({ ...base, zIndex: setShowModalGarage ? 999999999999 : 1, textAlign: dir === 'rtl' ? 'right' : 'left', paddingLeft: '10px', paddingRight: dir === 'rtl' ? '10px' : '' }),
//     placeholder: base => ({ ...base, zIndex: setShowModalGarage ? 999999999999 : 1, textAlign: dir === 'rtl' ? 'right' : 'left' })
//   };

//   const CustomControl = ({ children, ...props }) => (
//     <components.Control {...props}>
//       <span style={{ backgroundColor: props.selectProps.isDisabled ? '#CCC' : '#cc000b', borderRadius: '50px', width: '20px', textAlign: 'center', color: '#FFF', fontSize: '10px', paddingTop: '3px', paddingBottom: '3px' }}>{props.selectProps.srNo}</span>
//       {children}
//     </components.Control>
//   );

//   const groupModels = (models) => {
//     const grouped = models.reduce((acc, model) => {
//       const groupName = model.label.split(' ')[0];
//       if (!acc[groupName]) {
//         acc[groupName] = {
//           label: groupName,
//           options: []
//         };
//       }
//       acc[groupName].options.push(model);
//       return acc;
//     }, {});

//     return Object.values(grouped);
//   };

//   const groupSeriesByFuelType = (series) => {
//     const grouped = series.reduce((acc, item) => {
//       const fuelType = item.FUEL_TYPE || 'Other Fuel Type';
//       if (!acc[fuelType]) {
//         acc[fuelType] = {
//           label: fuelType,
//           options: []
//         };
//       }
//       acc[fuelType].options.push(item);
//       return acc;
//     }, {});

//     return Object.values(grouped);
//   };

//   const SelectMake = () => {
//     return <Select
//       srNo={'1'}
//       components={{ Control: CustomControl, DropdownIndicator: null }}
//       menuPortalTarget={document.body}
//       styles={customStyles}
//       className='w-100'
//       options={makes ?? []}
//       onChange={(e) => {
//         setSelectedCarMake(e.value);
//         handleResetModel();
//         handleCloseTip()
//         if (makeSection) {
//           window.location = `/Car-Brands/${e.label}`;
//         }
//       }}
//       placeholder={GetPlaceHolder('MAKE') ?? t('select_car_make')}
//       value={
//         selectedCarMake
//           ? (makes?.find(item => item.MFA_ID === selectedCarMake) || null)
//           : (makes?.find(item => item.MFA_BRAND === GetPlaceHolder('MAKE')) || null)
//       }
//     />
//   }

//   const SelectModel = () => {
//     return <Select
//       srNo={'2'}
//       components={{ Control: CustomControl, DropdownIndicator: null }}
//       menuPortalTarget={document.body}
//       styles={customStyles}
//       className='w-100'
//       options={groupModels(models) ?? []}
//       onChange={(e) => {
//         if (e) {
//           setSelectedCarModel(parseInt(e.value));
//         } else {
//           setSelectedCarModel(null);
//         }
//       }}
//       placeholder={GetPlaceHolder('MODEL') ?? t('select_car_model')}
//       value={models && models.find((item) => parseInt(item.value) === selectedCarModel ?? defaultMSID)}
//       isClearable={true}
//     />
//   }

//   const SelectSeries = () => {
//     return <Select
//       srNo={'3'}
//       components={{ Control: CustomControl, DropdownIndicator: null }}
//       menuPortalTarget={document.body}
//       styles={customStyles}
//       className='w-100'
//       options={groupSeriesByFuelType(series) ?? []}
//       onChange={(e) => {
//         if (e) {
//           setSelectedPCID(e.value);
//         } else {
//           setSelectedPCID(null);
//         }
//       }}
//       placeholder={GetPlaceHolder('SERIES') ?? t('select_car_series')}
//       value={selectedPCID ? series.find((item) => item.value === selectedPCID) : null}
//       isClearable={true} />
//   }

//   if (isHorizontal) {
//     return (
//       <div dir={dir} style={{ backgroundColor: '#eeeeee', borderRadius: 0, paddingTop: '30px', paddingBottom: '20px', marginRight: '20px', marginLeft: '20px', paddingRight: '20px' }}>

//         <div className="" >

//           <div className='row' >
//             <div className='col-sm-1'>
//               <div style={{ marginTop: '-5px' }} className={`col-12 d-flex justify-content-center align-items-center col-md-12`} >
//                 <svg viewBox="0 0 32 32" className="sc-1k8rycc-0 huZjNT" style={{ marginLeft: "10px", padding: "5px", border: "2px solid #132531", borderRadius: "0", width: "50px", height: "50px", }} >
//                   <path d="M27.867 12.667h-1.733c-0.667-0.933-0.667-0.933-1.467-2.267-1.2-2-3.2-2.4-3.2-2.4l-5.333-0.133-5.467 0.133c0 0-2 0.533-3.333 2.533-0.933 1.333-0.667 0.8-1.467 2.133h-1.733c-0.533 0-0.933 0.4-0.933 0.933 0 0 0 0 0 0v0.133c0 0.533 0.4 0.933 0.933 0.933h1.067l-0.533 1.6c0 0-0.267 0.533-0.267 1.867v5.867c0 0.667 0.533 1.333 1.333 1.333h2.133c0.667 0 1.333-0.533 1.333-1.333v-0.8h13.867v0.8c0 0.667 0.533 1.333 1.333 1.333h2.133c0.667 0 1.333-0.533 1.333-1.333v-6c0-1.333-0.267-1.867-0.267-1.867l-0.667-1.467h1.067c0.533 0 0.933-0.4 0.933-0.933v-0.133c-0.133-0.533-0.533-0.933-1.067-0.933zM9.067 19.467l-2.8-0.133c-0.4-0.133-0.667-0.4-0.8-0.8s-0.133-1.067 0-1.467c0.267-0.8 1.2-0.4 1.733-0.133 0.8 0.267 1.6 0.667 2.4 0.933 0.533 0.133 0.8 0.533 0.8 1.067-0.133 0.667-0.933 0.533-1.333 0.533zM16 14.533c-4.133 0-8.667-0.8-8.667-0.8l1.333-2.667c0.533-1.467 2.667-1.6 2.667-1.6l4.667-0.133h4.667c0 0 2 0.133 2.533 1.6l1.333 2.667c0.133 0.133-4.4 0.933-8.533 0.933v0zM26.533 18.533c-0.133 0.4-0.4 0.667-0.8 0.8l-2.8 0.133c-0.533 0-1.2 0-1.333-0.533s0.267-0.933 0.8-1.067c0.8-0.267 1.6-0.667 2.4-0.933 0.533-0.133 1.467-0.533 1.733 0.133 0.133 0.4 0.133 1.067 0 1.467z" fill="#132531" ></path>
//                 </svg>
//               </div>
//             </div>
//             <div className='col-sm-3' >
//               <div className="row" >
//                 <div className='pb-2 col-2 d-flex col-sm-10  '>
//                   <div style={{ position: 'relative', width: '100%' }}>
//                     <input
//                       style={{ borderRadius: '0px', height: '38px', paddingRight: '30px' }}
//                       className="form-control"
//                       placeholder={t("enter_vin")}
//                       value={vin}
//                       onKeyUp={event => { if (event.key === 'Enter') { SaveCar() } }}
//                       onChange={(e) => setVIN(e.target.value.replaceAll(' ', ''))}
//                     />
//                     <img
//                       src="/assets/icons/credit-card.png"
//                       alt="Credit Card"
//                       style={{ position: 'absolute', right: '10px', top: '40%', transform: 'translateY(-50%)', width: '20px', height: '20px' }}
//                     />
//                   </div>
//                 </div>
//                 <div className='pb-2 col-12 d-flex col-sm-2  justify-content-center align-items-center '>
//                   <button className={`btn btn-outline-light pl-3 pr-3`} style={{ marginTop: '-10px', fontSize: "15px", borderRadius: "0px", fontWeight: "bold", padding: '0px', height: '43px', background: '#132531', color: '#eee' }} type='button' disabled={vinLoading} onClick={SaveCar} >{vinLoading ? <i className="fas fa-spinner fa-spin"></i> : t('go')} </button>
//                 </div>
//               </div>
//             </div>
//             <div className='col-sm-2 '>
//               <SelectMake />
//             </div>
//             <div className='col-sm-3'>
//               <SelectModel />
//             </div>
//             <div className='col-sm-2'>
//               <SelectSeries />
//             </div>
//             <div className='col-sm-1 '>
//               <button className={`btn btn-primary-light pull-right`} style={{ width: "100%", fontSize: "15px", borderRadius: "0px", fontWeight: "bold", height: '43px', padding: '0px', background: '#132531', color: '#eee' }} type='button' onClick={() => SaveCar()} >{!addCar ? t('search') : 'Add Car'} </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div dir={dir} className='uni-car-search-web-view' style={{ backgroundColor: '#eeeeee', borderRadius: 0 }}>
//       <div
//         className="row justify-content-center pl-4 pr-4 pt-3"
//         style={{
//           height: window.innerWidth <= 768 ? 'auto' : '361px',
//           margin: 0,
//           overflow: 'hidden'
//         }}
//       >

//         <div className="row" style={{ width: '100%', zIndex: 10 }}>
//           <div className='col-12 col-sm-12 d-flex '>
//             <label style={{ color: '#132531' }}>{t("search_car_parts_by_vin")}</label>
//           </div>
//           <div className='col-10' style={{ paddingRight: '0px', paddingLeft: dir === 'rtl' ? '0px' : '' }}>
//             <div style={{ position: 'relative', width: '100%' }}>
//               <input
//                 style={{ borderRadius: '0px', height: '43px', paddingRight: '30px', paddingRight: dir === 'rtl' ? '40px' : '', }}
//                 className="form-control"
//                 placeholder={t("enter_vin")}
//                 value={vin}
//                 onKeyUp={event => { if (event.key === 'Enter') { SaveCar() } }}
//                 onChange={(e) => setVIN(e.target.value.replaceAll(' ', ''))}
//               />
//               <img
//                 src="/assets/icons/credit-card.png"
//                 alt="Credit Card"
//                 style={{ position: 'absolute', right: '10px', top: '40%', transform: 'translateY(-50%)', width: '20px', height: '20px' }}
//               />
//             </div>

//           </div>
//           <div className='col-2 '>
//             <button className={`btn btn-outline-light pl-3 pr-3`} style={{ fontSize: "15px", borderRadius: "0px", fontWeight: "bold", padding: '0px', height: '43px', background: '#132531', color: '#eee' }} type='button' disabled={vinLoading} onClick={SaveCar} >{vinLoading ? <i className="fas fa-spinner fa-spin"></i> : t('go')} </button>
//           </div>
//         </div>


//         <h5 style={{ width: '100%', textAlign: 'center', borderBottom: '1px solid rgb(204 199 199)', lineHeight: '0.1em', margin: '10px 0 20px' }}><span style={{ background: '1px solid rgb(204 199 199)', padding: '10 0px', color: '#132531', backgroundColor: '#eeeeee' }}>{t('or')}</span></h5>
//         <div className='col-12 col-sm-12 d-flex justify-content-between align-items-center'>
//           <label style={{ color: '#132531' }}>{t("select_your_car_to_search_for_auto_parts")}</label>
//           <i
//             className="sicon-reload"
//             style={{
//               color: '#132531',
//               cursor: 'pointer',
//               fontSize: '16px',
//               marginTop: '-10px',
//               marginRight: '3px',
//               transform: 'rotate(90deg)'
//             }}
//             onClick={() => removeCar()}
//           />
//         </div>


//         <div className="col-12">
//           {/* <Tooltip
//             overlayClassName="custom-tooltip"
//             overlayStyle={{ opacity: 1 }}
//             visible={makeTip}
//             placement="right"
//             trigger={[]}
//             align={{
//               points: ['cl', 'cr'],
//               offset: [8, 0],
//               overflow: { adjustX: false, adjustY: false }
//             }}
//             overlay={
//               <div style={{ width: '220px', position: 'relative' }}>
//                 <div
//                   style={{
//                     color: '#fff',
//                     padding: '8px 12px',
//                     borderRadius: '6px',
//                     fontSize: '13px'
//                   }}
//                 >
//                   Add your vehicle information to find parts that fit
//                 </div>

//                 <i
//                   className="fas fa-times"
//                   style={{
//                     position: 'absolute',
//                     right: '8px',
//                     top: '6px',
//                     cursor: 'pointer',
//                     opacity: 0.8,
//                     color: '#fff'
//                   }}
//                   onClick={handleCloseTip}
//                 />
//               </div>
//             }
//           > */}
//           <SelectMake />
//           {/* </Tooltip> */}
//         </div>



//         <div className='col-12 mt-1'>
//           <SelectModel />
//         </div>

//         <div className='col-12 mt-1'>
//           <SelectSeries />
//         </div>

//         <div className='col-12 mt-2' style={{ paddingBottom: '25px' }}>
//           {<button
//             className={`btn btn-primary-light pull-right`}
//             style={{
//               width: "100%",
//               fontSize: "15px",
//               borderRadius: "0px",
//               fontWeight: "bold",
//               height: '43px',
//               padding: '0px',
//               background: '#132531',
//               color: '#eee'
//             }}
//             type='button'
//             onClick={() => SaveCar()}
//           >
//             {!addCar ? t('search') : 'Add Car'}
//           </button>
//           }
//         </div>
//       </div>
//     </div>
//   )
// }


// export default UniCarSearch;



// import React, { useContext, useEffect, useState } from 'react';
// import Select from 'react-select';
// import { components } from 'react-select';
// import { ConfigContext } from '../../Context/ConfigContext';
// import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import axios from 'axios';
// import { AddToGarage, GetGarages } from '../../Helper/MyCars';
// import { axiosGet } from '../../Apis/axiosMethods';

// const UniCarSearch = ({
//   setShowModalGarage,
//   defaultMake,
//   defaultMSID,
//   isHorizontal,
//   makeSection,
//   redirectURL,
//   redirectRemoveURL,
//   addCar
// }) => {
//   const { t } = useTranslation();
//   const {
//     setMyGarageCars,
//     gdcURL,
//     setContextMSID,
//     setContextPCID,
//     saveCarInformation,
//     makes,
//     setMakes,
//     handleCloseTip,
//     saveScrollPosition,
//     vehicleType
//   } = useContext(ConfigContext);

//   const isTruck = Number(vehicleType) === 1;
//   const vehicleStorageKey = isTruck ? 'cv_id' : 'pc_id';
//   const dir = localStorage.getItem('dir');
//   const locale = localStorage.getItem('lang');
//   const navigate = useNavigate();

//   const getStoredCarInfo = () => {
//     try {
//       const storedInfo = JSON.parse(localStorage.getItem('car_info') || 'null');
//       const vehicleInfo = Array.isArray(storedInfo) ? storedInfo[0] || null : storedInfo;

//       if (!vehicleInfo) return null;
//       if (isTruck && !vehicleInfo.CV_ID) return null;
//       if (!isTruck && !vehicleInfo.PC_ID) return null;

//       return vehicleInfo;
//     } catch (error) {
//       return null;
//     }
//   };

//   const getVehicleID = (vehicle) => isTruck ? vehicle?.CV_ID : vehicle?.PC_ID;
//   const getManufacturerID = (vehicle) => isTruck ? vehicle?.CV_MFA_ID : vehicle?.PC_MFA_ID;
//   const getModelSeriesID = (vehicle) => isTruck ? vehicle?.CV_MS_ID : vehicle?.PC_MS_ID;

//   const [selectedCarMake, setSelectedCarMake] = useState(null);
//   const [models, setModels] = useState([]);
//   const [selectedCarModel, setSelectedCarModel] = useState(null);
//   const [series, setSeries] = useState([]);
//   const [selectedVehicleID, setSelectedVehicleID] = useState(null);
//   const [vinLoading, setVINLoading] = useState(false);
//   const [vin, setVIN] = useState('');
//   const [carInfo, setCarInfo] = useState(getStoredCarInfo);

//   useEffect(() => {
//     setCarInfo(getStoredCarInfo());
//     setSelectedCarMake(null);
//     setSelectedCarModel(null);
//     setSelectedVehicleID(null);
//     setModels([]);
//     setSeries([]);
//   }, [vehicleType]);

//   const GetPlaceHolder = (type) => {
//     if (carInfo) {
//       if (type === 'MAKE') return carInfo.MFA_BRAND || null;
//       if (type === 'MODEL') return carInfo.model_label || carInfo.ms_label || null;
//       if (type === 'SERIES') {
//         return carInfo.sr_label || carInfo.TYPEL || carInfo.CV_MODEL_DES || null;
//       }
//     }

//     if (type === 'MAKE' && defaultMake) return defaultMake;
//     return null;
//   };

//   const handleResetModel = () => {
//     setSelectedCarModel(null);
//     setModels([]);
//     setSelectedVehicleID(null);
//     setSeries([]);
//   };

//   useEffect(() => {
//     const GetMakes = async () => {
//       try {
//         const { data } = await axiosGet(
//           `/Parts/${isTruck ? 'GetTrucksMakes' : 'GetMakes'}`
//         );
//         setMakes(data.data || []);
//         handleResetModel();
//       } catch (error) {
//         console.error('Error fetching makes:', error);
//       }
//     };

//     GetMakes();
//   }, [vehicleType]);

//   useEffect(() => {
//     if (!makes?.length) return;

//     if (defaultMake) {
//       const selectedMake = makes.find(item => item.MFA_BRAND === defaultMake);
//       if (selectedMake) setSelectedCarMake(selectedMake.MFA_ID);
//     }

//     if (defaultMSID) setSelectedCarModel(Number(defaultMSID));
//   }, [makes, defaultMake, defaultMSID]);

//   useEffect(() => {
//     const GetModels = async () => {
//       const defaultMakeID = makes?.find(item => item.MFA_BRAND === defaultMake)?.MFA_ID;
//       const mfa_id = selectedCarMake || getManufacturerID(carInfo) || defaultMakeID;

//       if (!mfa_id) return;

//       try {
//         const { data } = await axiosGet(
//           `/Parts/${isTruck ? 'GetTrucksUniModels' : 'GetUniModels'}`,
//           { MFAID: mfa_id, mfa_id }
//         );

//         setModels(data.data || []);
//         setSelectedVehicleID(null);
//         setSeries([]);
//       } catch (error) {
//         console.error('Error fetching models:', error);
//       }
//     };

//     GetModels();
//   }, [selectedCarMake, defaultMake, vehicleType, carInfo, makes]);

//   useEffect(() => {
//     const GetSeries = async () => {
//       const mfa_id = selectedCarMake || getManufacturerID(carInfo);
//       const ms_id = selectedCarModel || (!selectedCarMake ? getModelSeriesID(carInfo) : null);

//       if (!mfa_id || !ms_id) return;

//       try {
//         const { data } = await axiosGet(
//           `/Parts/${isTruck ? 'GetTrucksUniSeries' : 'GetUniSeries'}`,
//           { MFAID: mfa_id, MSID: ms_id, ms_id }
//         );

//         setSeries(data.data || []);
//       } catch (error) {
//         console.error('Error fetching series:', error);
//       }
//     };

//     GetSeries();
//   }, [selectedCarMake, selectedCarModel, carInfo, vehicleType]);

//   const GetCarInfo = async () => {
//     const vehicleID = localStorage.getItem(vehicleStorageKey);
//     if (!vehicleID) return null;

//     let response;

//     if (isTruck) {
//       response = await axiosGet(
//         `/Parts/GetTruckInfo?cv_id=${encodeURIComponent(vehicleID)}&lang=${encodeURIComponent(locale || '')}`
//       );
//     } else {
//       response = await axios.get(
//         `${gdcURL}/Cars/GetCarInfo?pc_id=${encodeURIComponent(vehicleID)}&lang=${encodeURIComponent(locale || '')}`
//       );
//     }

//     const data = response.data;
//     if (!data?.success || !data.data) return null;

//     // Passenger-car API may return an array; truck API returns an object.
//     const vehicleInfo = Array.isArray(data.data) ? data.data[0] : data.data;
//     if (!vehicleInfo) return null;

//     localStorage.setItem('car_info', JSON.stringify([vehicleInfo]));
//     setCarInfo(vehicleInfo);
//     setContextPCID(getVehicleID(vehicleInfo));
//     setContextMSID(getModelSeriesID(vehicleInfo));

//     return vehicleInfo;
//   };

//   const SaveCar = async () => {
//     if (vin.trim()) {
//       await GetVIN();
//       return;
//     }

//     if (selectedVehicleID) {
//       const manufacturerID = selectedCarMake || getManufacturerID(carInfo);
//       const modelSeriesID = selectedCarModel || getModelSeriesID(carInfo);

//       localStorage.setItem(vehicleStorageKey, selectedVehicleID);
//       localStorage.removeItem(isTruck ? 'pc_id' : 'cv_id');
//       if (manufacturerID) localStorage.setItem('mfa_id', manufacturerID);
//       if (modelSeriesID) localStorage.setItem('ms_id', modelSeriesID);

//       const vehicle = await GetCarInfo();
//       if (!vehicle) return;

//       await AddToGarage(vehicle);
//       setMyGarageCars(GetGarages());

//       if (redirectURL) {
//         window.location = redirectURL;
//       } else {
//         window.location.reload();
//       }

//       saveScrollPosition();
//       return;
//     }

//     if (GetPlaceHolder('SERIES')) {
//       navigate('/Spare-Parts/Catelog');
//     }

//     saveScrollPosition();
//   };

//   const removeCar = () => {
//     saveCarInformation('', '', '', '', '');
//     localStorage.removeItem('pc_id');
//     localStorage.removeItem('cv_id');
//     localStorage.removeItem('mfa_id');
//     localStorage.removeItem('ms_id');
//     localStorage.removeItem('car_info');

//     setCarInfo(null);
//     setSelectedCarMake(null);
//     setSelectedCarModel(null);
//     setSelectedVehicleID(null);
//     setModels([]);
//     setSeries([]);

//     setContextPCID(null);
//     setContextMSID(null);

//     if (redirectRemoveURL) {
//       window.history.replaceState(null, '', '/');
//       window.location = redirectRemoveURL;
//     } else {
//       window.location.reload();
//     }
//   };

//   const GetVIN = async () => {
//     if (isTruck) {
//       alert('Truck VIN decoding is not configured in this component. Please select the truck manually.');
//       return false;
//     }

//     if (vin.trim().length < 17) {
//       alert('Invalid VIN');
//       return false;
//     }

//     setVINLoading(true);

//     try {
//       const response = await fetch(
//         `${gdcURL}/Cars/GetVINDecode?vin=${encodeURIComponent(vin.trim())}`
//       );
//       const responseText = await response.text();
//       let vinData = JSON.parse(responseText);
//       if (typeof vinData === 'string') vinData = JSON.parse(vinData);

//       const decodedVehicleID = vinData?.result?.[0]?.carId;
//       if (vinData?.statusMsg !== 'Success' || !decodedVehicleID) {
//         alert('Not Found, Please select from above menu');
//         return false;
//       }

//       localStorage.setItem('pc_id', decodedVehicleID);
//       localStorage.removeItem('cv_id');

//       const vehicle = await GetCarInfo();
//       if (!vehicle) {
//         alert('Vehicle information not found');
//         return false;
//       }

//       await AddToGarage(vehicle);
//       setMyGarageCars(GetGarages());

//       if (setShowModalGarage) setShowModalGarage(false);

//       if (redirectURL) {
//         window.location = redirectURL;
//       } else {
//         window.location.reload();
//       }
//     } catch (error) {
//       console.error('Error decoding VIN:', error);
//       alert('Unable to decode VIN. Please select your vehicle manually.');
//     } finally {
//       setVINLoading(false);
//     }
//   };

//   const customStyles = {
//     menuPortal: base => ({ ...base, zIndex: 999999999999, textAlign: dir === 'rtl' ? 'right' : 'left', }),
//     control: base => ({ ...base, zIndex: setShowModalGarage ? 999999999999 : 1, textAlign: dir === 'rtl' ? 'right' : 'left', paddingLeft: '10px', paddingRight: dir === 'rtl' ? '10px' : '' }),
//     placeholder: base => ({ ...base, zIndex: setShowModalGarage ? 999999999999 : 1, textAlign: dir === 'rtl' ? 'right' : 'left' })
//   };

//   const CustomControl = ({ children, ...props }) => (
//     <components.Control {...props}>
//       <span style={{ backgroundColor: props.selectProps.isDisabled ? '#CCC' : '#cc000b', borderRadius: '50px', width: '20px', textAlign: 'center', color: '#FFF', fontSize: '10px', paddingTop: '3px', paddingBottom: '3px' }}>{props.selectProps.srNo}</span>
//       {children}
//     </components.Control>
//   );

//   const groupModels = (models) => {
//     const grouped = models.reduce((acc, model) => {
//       const groupName = model.label.split(' ')[0];
//       if (!acc[groupName]) {
//         acc[groupName] = {
//           label: groupName,
//           options: []
//         };
//       }
//       acc[groupName].options.push(model);
//       return acc;
//     }, {});

//     return Object.values(grouped);
//   };

//   const groupSeriesByFuelType = (series) => {
//     const grouped = series.reduce((acc, item) => {
//       const fuelType = item.FUEL_TYPE || 'Other Fuel Type';
//       if (!acc[fuelType]) {
//         acc[fuelType] = {
//           label: fuelType,
//           options: []
//         };
//       }
//       acc[fuelType].options.push(item);
//       return acc;
//     }, {});

//     return Object.values(grouped);
//   };

//   const SelectMake = () => {
//     return <Select
//       srNo={'1'}
//       components={{ Control: CustomControl, DropdownIndicator: null }}
//       menuPortalTarget={document.body}
//       styles={customStyles}
//       className='w-100'
//       options={makes ?? []}
//       onChange={(e) => {
//         setSelectedCarMake(e?.value || null);
//         handleResetModel();
//         handleCloseTip();
//         if (makeSection && e) {
//           window.location = `/Car-Brands/${e.label}`;
//         }
//       }}
//       placeholder={GetPlaceHolder('MAKE') ?? t('select_car_make')}
//       value={
//         selectedCarMake
//           ? (makes?.find(item => item.MFA_ID === selectedCarMake) || null)
//           : (makes?.find(item => item.MFA_BRAND === GetPlaceHolder('MAKE')) || null)
//       }
//     />
//   }

//   const SelectModel = () => {
//     return <Select
//       srNo={'2'}
//       components={{ Control: CustomControl, DropdownIndicator: null }}
//       menuPortalTarget={document.body}
//       styles={customStyles}
//       className='w-100'
//       options={groupModels(models) ?? []}
//       onChange={(e) => {
//         setSelectedCarModel(e ? Number(e.value) : null);
//         setSelectedVehicleID(null);
//         setSeries([]);
//       }}
//       placeholder={GetPlaceHolder('MODEL') ?? t('select_car_model')}
//       value={models?.find(item => Number(item.value) === Number(selectedCarModel || defaultMSID)) || null}
//       isClearable={true}
//     />
//   }

//   const SelectSeries = () => {
//     return <Select
//       srNo={'3'}
//       components={{ Control: CustomControl, DropdownIndicator: null }}
//       menuPortalTarget={document.body}
//       styles={customStyles}
//       className='w-100'
//       options={groupSeriesByFuelType(series) ?? []}
//       onChange={(e) => {
//         if (e) {
//           setSelectedVehicleID(e.value);
//         } else {
//           setSelectedVehicleID(null);
//         }
//       }}
//       placeholder={GetPlaceHolder('SERIES') ?? t('select_car_series')}
//       value={selectedVehicleID ? series.find((item) => item.value === selectedVehicleID) : null}
//       isClearable={true} />
//   }

//   if (isHorizontal) {
//     return (
//       <div dir={dir} style={{ backgroundColor: '#eeeeee', borderRadius: 0, paddingTop: '30px', paddingBottom: '20px', marginRight: '20px', marginLeft: '20px', paddingRight: '20px' }}>

//         <div className="" >

//           <div className='row' >
//             <div className='col-sm-1'>
//               <div style={{ marginTop: '-5px' }} className={`col-12 d-flex justify-content-center align-items-center col-md-12`} >
//                 <svg viewBox="0 0 32 32" className="sc-1k8rycc-0 huZjNT" style={{ marginLeft: "10px", padding: "5px", border: "2px solid #132531", borderRadius: "0", width: "50px", height: "50px", }} >
//                   <path d="M27.867 12.667h-1.733c-0.667-0.933-0.667-0.933-1.467-2.267-1.2-2-3.2-2.4-3.2-2.4l-5.333-0.133-5.467 0.133c0 0-2 0.533-3.333 2.533-0.933 1.333-0.667 0.8-1.467 2.133h-1.733c-0.533 0-0.933 0.4-0.933 0.933 0 0 0 0 0 0v0.133c0 0.533 0.4 0.933 0.933 0.933h1.067l-0.533 1.6c0 0-0.267 0.533-0.267 1.867v5.867c0 0.667 0.533 1.333 1.333 1.333h2.133c0.667 0 1.333-0.533 1.333-1.333v-0.8h13.867v0.8c0 0.667 0.533 1.333 1.333 1.333h2.133c0.667 0 1.333-0.533 1.333-1.333v-6c0-1.333-0.267-1.867-0.267-1.867l-0.667-1.467h1.067c0.533 0 0.933-0.4 0.933-0.933v-0.133c-0.133-0.533-0.533-0.933-1.067-0.933zM9.067 19.467l-2.8-0.133c-0.4-0.133-0.667-0.4-0.8-0.8s-0.133-1.067 0-1.467c0.267-0.8 1.2-0.4 1.733-0.133 0.8 0.267 1.6 0.667 2.4 0.933 0.533 0.133 0.8 0.533 0.8 1.067-0.133 0.667-0.933 0.533-1.333 0.533zM16 14.533c-4.133 0-8.667-0.8-8.667-0.8l1.333-2.667c0.533-1.467 2.667-1.6 2.667-1.6l4.667-0.133h4.667c0 0 2 0.133 2.533 1.6l1.333 2.667c0.133 0.133-4.4 0.933-8.533 0.933v0zM26.533 18.533c-0.133 0.4-0.4 0.667-0.8 0.8l-2.8 0.133c-0.533 0-1.2 0-1.333-0.533s0.267-0.933 0.8-1.067c0.8-0.267 1.6-0.667 2.4-0.933 0.533-0.133 1.467-0.533 1.733 0.133 0.133 0.4 0.133 1.067 0 1.467z" fill="#132531" ></path>
//                 </svg>
//               </div>
//             </div>
//             <div className='col-sm-3' >
//               <div className="row" >
//                 <div className='pb-2 col-2 d-flex col-sm-10  '>
//                   <div style={{ position: 'relative', width: '100%' }}>
//                     <input
//                       style={{ borderRadius: '0px', height: '38px', paddingRight: '30px' }}
//                       className="form-control"
//                       placeholder={t("enter_vin")}
//                       value={vin}
//                       onKeyUp={event => { if (event.key === 'Enter') { SaveCar() } }}
//                       onChange={(e) => setVIN(e.target.value.replaceAll(' ', ''))}
//                     />
//                     <img
//                       src="/assets/icons/credit-card.png"
//                       alt="Credit Card"
//                       style={{ position: 'absolute', right: '10px', top: '40%', transform: 'translateY(-50%)', width: '20px', height: '20px' }}
//                     />
//                   </div>
//                 </div>
//                 <div className='pb-2 col-12 d-flex col-sm-2  justify-content-center align-items-center '>
//                   <button className={`btn btn-outline-light pl-3 pr-3`} style={{ marginTop: '-10px', fontSize: "15px", borderRadius: "0px", fontWeight: "bold", padding: '0px', height: '43px', background: '#132531', color: '#eee' }} type='button' disabled={vinLoading} onClick={SaveCar} >{vinLoading ? <i className="fas fa-spinner fa-spin"></i> : t('go')} </button>
//                 </div>
//               </div>
//             </div>
//             <div className='col-sm-2 '>
//               <SelectMake />
//             </div>
//             <div className='col-sm-3'>
//               <SelectModel />
//             </div>
//             <div className='col-sm-2'>
//               <SelectSeries />
//             </div>
//             <div className='col-sm-1 '>
//               <button className={`btn btn-primary-light pull-right`} style={{ width: "100%", fontSize: "15px", borderRadius: "0px", fontWeight: "bold", height: '43px', padding: '0px', background: '#132531', color: '#eee' }} type='button' onClick={() => SaveCar()} >{!addCar ? t('search') : 'Add Car'} </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div dir={dir} className='uni-car-search-web-view' style={{ backgroundColor: '#eeeeee', borderRadius: 0 }}>
//       <div
//         className="row justify-content-center pl-4 pr-4 pt-3"
//         style={{
//           height: window.innerWidth <= 768 ? 'auto' : '361px',
//           margin: 0,
//           overflow: 'hidden'
//         }}
//       >

//         <div className="row" style={{ width: '100%', zIndex: 10 }}>
//           <div className='col-12 col-sm-12 d-flex '>
//             {/* <label style={{ color: '#132531' }}>{t("search_car_parts_by_vin")}</label> */}
//             <label style={{ color: '#132531' }}>
//               {isTruck ? "Search truck parts by VIN" : t("search_car_parts_by_vin")}
//             </label>
//           </div>
//           <div className='col-10' style={{ paddingRight: '0px', paddingLeft: dir === 'rtl' ? '0px' : '' }}>
//             <div style={{ position: 'relative', width: '100%' }}>
//               <input
//                 style={{ borderRadius: '0px', height: '43px', paddingRight: '30px', paddingRight: dir === 'rtl' ? '40px' : '', }}
//                 className="form-control"
//                 placeholder={t("enter_vin")}
//                 value={vin}
//                 onKeyUp={event => { if (event.key === 'Enter') { SaveCar() } }}
//                 onChange={(e) => setVIN(e.target.value.replaceAll(' ', ''))}
//               />
//               <img
//                 src="/assets/icons/credit-card.png"
//                 alt="Credit Card"
//                 style={{ position: 'absolute', right: '10px', top: '40%', transform: 'translateY(-50%)', width: '20px', height: '20px' }}
//               />
//             </div>

//           </div>
//           <div className='col-2 '>
//             <button className={`btn btn-outline-light pl-3 pr-3`} style={{ fontSize: "15px", borderRadius: "0px", fontWeight: "bold", padding: '0px', height: '43px', background: '#132531', color: '#eee' }} type='button' disabled={vinLoading} onClick={SaveCar} >{vinLoading ? <i className="fas fa-spinner fa-spin"></i> : t('go')} </button>
//           </div>
//         </div>


//         <h5 style={{ width: '100%', textAlign: 'center', borderBottom: '1px solid rgb(204 199 199)', lineHeight: '0.1em', margin: '10px 0 20px' }}><span style={{ background: '1px solid rgb(204 199 199)', padding: '10 0px', color: '#132531', backgroundColor: '#eeeeee' }}>{t('or')}</span></h5>
//         <div className='col-12 col-sm-12 d-flex justify-content-between align-items-center'>
//           {/* <label style={{ color: '#132531' }}>{t("select_your_car_to_search_for_auto_parts")}</label> */}
//           <label style={{ color: '#132531' }}>
//             {isTruck
//               ? "Select your truck to search for auto parts"
//               : t("select_your_car_to_search_for_auto_parts")}
//           </label>
//           <i
//             className="sicon-reload"
//             style={{
//               color: '#132531',
//               cursor: 'pointer',
//               fontSize: '16px',
//               marginTop: '-10px',
//               marginRight: '3px',
//               transform: 'rotate(90deg)'
//             }}
//             onClick={() => removeCar()}
//           />
//         </div>


//         <div className="col-12">
//           {/* <Tooltip
//             overlayClassName="custom-tooltip"
//             overlayStyle={{ opacity: 1 }}
//             visible={makeTip}
//             placement="right"
//             trigger={[]}
//             align={{
//               points: ['cl', 'cr'],
//               offset: [8, 0],
//               overflow: { adjustX: false, adjustY: false }
//             }}
//             overlay={
//               <div style={{ width: '220px', position: 'relative' }}>
//                 <div
//                   style={{
//                     color: '#fff',
//                     padding: '8px 12px',
//                     borderRadius: '6px',
//                     fontSize: '13px'
//                   }}
//                 >
//                   Add your vehicle information to find parts that fit
//                 </div>

//                 <i
//                   className="fas fa-times"
//                   style={{
//                     position: 'absolute',
//                     right: '8px',
//                     top: '6px',
//                     cursor: 'pointer',
//                     opacity: 0.8,
//                     color: '#fff'
//                   }}
//                   onClick={handleCloseTip}
//                 />
//               </div>
//             }
//           > */}
//           <SelectMake />
//           {/* </Tooltip> */}
//         </div>



//         <div className='col-12 mt-1'>
//           <SelectModel />
//         </div>

//         <div className='col-12 mt-1'>
//           <SelectSeries />
//         </div>

//         <div className='col-12 mt-2' style={{ paddingBottom: '25px' }}>
//           {<button
//             className={`btn btn-primary-light pull-right`}
//             style={{
//               width: "100%",
//               fontSize: "15px",
//               borderRadius: "0px",
//               fontWeight: "bold",
//               height: '43px',
//               padding: '0px',
//               background: '#132531',
//               color: '#eee'
//             }}
//             type='button'
//             onClick={() => SaveCar()}
//           >
//             {!addCar ? t('search') : 'Add Car'}
//           </button>
//           }
//         </div>
//       </div>
//     </div>
//   )
// }


// export default UniCarSearch;




// import React, { useContext, useEffect, useState } from 'react';
// import Select from 'react-select';
// import { components } from 'react-select';
// import { ConfigContext } from '../../Context/ConfigContext';
// import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import axios from 'axios';
// import { AddToGarage, GetGarages } from '../../Helper/MyCars';
// import { axiosGet } from '../../Apis/axiosMethods';
// import useIsMobile from '../../Helper/useIsMobile';

// const UniCarSearch = ({
//   setShowModalGarage,
//   defaultMake,
//   defaultMSID,
//   isHorizontal,
//   makeSection,
//   redirectURL,
//   redirectRemoveURL,
//   addCar
// }) => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const isMobile = useIsMobile(768);

//   const {
//     setMyGarageCars,
//     gdcURL,
//     setContextMSID,
//     setContextPCID,
//     saveCarInformation,
//     makes,
//     setMakes,
//     handleCloseTip,
//     saveScrollPosition,
//     vehicleType
//   } = useContext(ConfigContext);

//   const isTruck = Number(vehicleType) === 1;

//   const VEHICLE_STORAGE_KEY = 'pc_id';

//   const dir = localStorage.getItem('dir');
//   const locale = localStorage.getItem('lang');

//   const [selectedCarMake, setSelectedCarMake] = useState(null);
//   const [models, setModels] = useState([]);
//   const [selectedCarModel, setSelectedCarModel] = useState(null);
//   const [series, setSeries] = useState([]);
//   const [selectedVehicleID, setSelectedVehicleID] = useState(null);

//   const [vinLoading, setVINLoading] = useState(false);
//   const [vin, setVIN] = useState('');
//   const [carInfo, setCarInfo] = useState(null);

//   // Get vehicle information from localStorage.
//   const getStoredCarInfo = () => {
//     try {
//       const storedInfo = JSON.parse(
//         localStorage.getItem('car_info') || 'null'
//       );

//       const vehicleInfo = Array.isArray(storedInfo)
//         ? storedInfo[0] || null
//         : storedInfo;

//       if (!vehicleInfo) return null;

//       // Truck API can return CV_ID, but storage key remains pc_id.
//       if (isTruck && !vehicleInfo.CV_ID && !vehicleInfo.PC_ID) {
//         return null;
//       }

//       if (!isTruck && !vehicleInfo.PC_ID) {
//         return null;
//       }

//       return vehicleInfo;
//     } catch (error) {
//       return null;
//     }
//   };

//   // Vehicle IDs from API responses.
//   const getVehicleID = (vehicle) =>
//     isTruck
//       ? vehicle?.CV_ID || vehicle?.PC_ID
//       : vehicle?.PC_ID;

//   const getManufacturerID = (vehicle) =>
//     isTruck ? vehicle?.CV_MFA_ID : vehicle?.PC_MFA_ID;

//   const getModelSeriesID = (vehicle) =>
//     isTruck ? vehicle?.CV_MS_ID : vehicle?.PC_MS_ID;

//   const GetPlaceHolder = (type) => {
//     if (carInfo) {
//       if (type === 'MAKE') {
//         return carInfo.MFA_BRAND || null;
//       }

//       if (type === 'MODEL') {
//         return carInfo.model_label || carInfo.ms_label || null;
//       }

//       if (type === 'SERIES') {
//         return (
//           carInfo.sr_label ||
//           carInfo.TYPEL ||
//           carInfo.CV_MODEL_DES ||
//           null
//         );
//       }
//     }

//     if (type === 'MAKE' && defaultMake) {
//       return defaultMake;
//     }

//     return null;
//   };

//   const handleResetModel = () => {
//     setSelectedCarModel(null);
//     setModels([]);
//     setSelectedVehicleID(null);
//     setSeries([]);
//   };

//   // Load stored vehicle when vehicle type changes.
//   useEffect(() => {
//     setCarInfo(getStoredCarInfo());
//     setSelectedCarMake(null);
//     setSelectedCarModel(null);
//     setSelectedVehicleID(null);
//     setModels([]);
//     setSeries([]);
//   }, [vehicleType]);

//   // Fetch makes.
//   useEffect(() => {
//     const GetMakes = async () => {
//       try {
//         const { data } = await axiosGet(
//           `/Parts/${isTruck ? 'GetTrucksMakes' : 'GetMakes'}`
//         );

//         setMakes(data.data || []);
//         handleResetModel();
//       } catch (error) {
//         console.error('Error fetching makes:', error);
//       }
//     };

//     GetMakes();
//   }, [vehicleType]);

//   // Set default make and model.
//   useEffect(() => {
//     if (!makes?.length) return;

//     if (defaultMake) {
//       const selectedMake = makes.find(
//         (item) => item.MFA_BRAND === defaultMake
//       );

//       if (selectedMake) {
//         setSelectedCarMake(selectedMake.MFA_ID);
//       }
//     }

//     if (defaultMSID) {
//       setSelectedCarModel(Number(defaultMSID));
//     }
//   }, [makes, defaultMake, defaultMSID]);

//   // Fetch models.
//   useEffect(() => {
//     const GetModels = async () => {
//       const defaultMakeID = makes?.find(
//         (item) => item.MFA_BRAND === defaultMake
//       )?.MFA_ID;

//       const mfa_id =
//         selectedCarMake ||
//         getManufacturerID(carInfo) ||
//         defaultMakeID;

//       if (!mfa_id) return;

//       try {
//         const { data } = await axiosGet(
//           `/Parts/${isTruck ? 'GetTrucksUniModels' : 'GetUniModels'}`,
//           {
//             MFAID: mfa_id,
//             mfa_id
//           }
//         );

//         setModels(data.data || []);
//         setSelectedVehicleID(null);
//         setSeries([]);
//       } catch (error) {
//         console.error('Error fetching models:', error);
//       }
//     };

//     GetModels();
//   }, [selectedCarMake, defaultMake, vehicleType, carInfo, makes]);

//   // Fetch series.
//   useEffect(() => {
//     const GetSeries = async () => {
//       const mfa_id =
//         selectedCarMake || getManufacturerID(carInfo);

//       const ms_id =
//         selectedCarModel ||
//         (!selectedCarMake ? getModelSeriesID(carInfo) : null);

//       if (!mfa_id || !ms_id) return;

//       try {
//         const { data } = await axiosGet(
//           `/Parts/${isTruck ? 'GetTrucksUniSeries' : 'GetUniSeries'}`,
//           {
//             MFAID: mfa_id,
//             MSID: ms_id,
//             ms_id
//           }
//         );

//         setSeries(data.data || []);
//       } catch (error) {
//         console.error('Error fetching series:', error);
//       }
//     };

//     GetSeries();
//   }, [selectedCarMake, selectedCarModel, carInfo, vehicleType]);

//   // Fetch selected vehicle information.
//   const GetCarInfo = async () => {
//     const vehicleID = localStorage.getItem(VEHICLE_STORAGE_KEY);

//     if (!vehicleID) return null;

//     let response;

//     if (isTruck) {
//       response = await axiosGet(`/Parts/GetTruckInfo?pc_id=${encodeURIComponent(vehicleID)}&cv_id=${encodeURIComponent(vehicleID)}&lang=${encodeURIComponent(locale || '')}`);
//     } else {
//       response = await axios.get(`${gdcURL}/Cars/GetCarInfo?pc_id=${encodeURIComponent(vehicleID)}&lang=${encodeURIComponent(locale || '')}`);
//     }

//     const data = response.data;

//     if (!data?.success || !data.data) {
//       return null;
//     }

//     const vehicleInfo = Array.isArray(data.data) ? data.data[0] : data.data;

//     if (!vehicleInfo) return null;

//     localStorage.setItem('car_info', JSON.stringify([vehicleInfo]));

//     setCarInfo(vehicleInfo);

//     setContextPCID(getVehicleID(vehicleInfo));
//     setContextMSID(getModelSeriesID(vehicleInfo));

//     return vehicleInfo;
//   };

//   // Save selected vehicle.
//   const SaveCar = async () => {
//     if (vin.trim()) {
//       await GetVIN();
//       return;
//     }

//     if (selectedVehicleID) {
//       const manufacturerID = selectedCarMake || getManufacturerID(carInfo);
//       const modelSeriesID = selectedCarModel || getModelSeriesID(carInfo);
//       localStorage.setItem(VEHICLE_STORAGE_KEY, selectedVehicleID);

//       if (manufacturerID) {
//         localStorage.setItem('mfa_id', manufacturerID);
//       }

//       if (modelSeriesID) {
//         localStorage.setItem('ms_id', modelSeriesID);
//       }

//       const vehicle = await GetCarInfo();

//       if (!vehicle) return;

//       await AddToGarage(vehicle);
//       setMyGarageCars(GetGarages());

//       saveScrollPosition();

//       if (redirectURL) {
//         window.location = redirectURL;
//       } else {
//         window.location.reload();
//       }

//       return;
//     }

//     if (GetPlaceHolder('SERIES')) {
//       navigate('/Spare-Parts/Catelog');
//     }

//     saveScrollPosition();
//   };

//   // Remove selected vehicle.
//   const removeCar = () => {
//     saveCarInformation('', '', '', '', '');

//     localStorage.removeItem('pc_id');
//     localStorage.removeItem('cv_id');
//     localStorage.removeItem('mfa_id');
//     localStorage.removeItem('ms_id');
//     localStorage.removeItem('car_info');

//     setCarInfo(null);
//     setSelectedCarMake(null);
//     setSelectedCarModel(null);
//     setSelectedVehicleID(null);
//     setModels([]);
//     setSeries([]);

//     setContextPCID(null);
//     setContextMSID(null);

//     if (redirectRemoveURL) {
//       window.history.replaceState(null, '', '/');
//       window.location = redirectRemoveURL;
//     } else {
//       window.location.reload();
//     }
//   };

//   // VIN decoding is currently supported for CAR only.
//   const GetVIN = async () => {
//     if (isTruck) {
//       alert('Truck VIN decoding is not configured in this component. Please select the truck manually.');
//       return false;
//     }

//     if (vin.trim().length < 17) {
//       alert('Invalid VIN');
//       return false;
//     }

//     setVINLoading(true);

//     try {
//       const response = await fetch(
//         `${gdcURL}/Cars/GetVINDecode?vin=${encodeURIComponent(vin.trim())}`
//       );

//       const responseText = await response.text();

//       let vinData = JSON.parse(responseText);

//       if (typeof vinData === 'string') {
//         vinData = JSON.parse(vinData);
//       }

//       const decodedVehicleID = vinData?.result?.[0]?.carId;

//       if (
//         vinData?.statusMsg !== 'Success' ||
//         !decodedVehicleID
//       ) {
//         alert('Not Found, Please select from above menu');
//         return false;
//       }

//       localStorage.setItem('pc_id', decodedVehicleID);
//       localStorage.removeItem('cv_id');

//       const vehicle = await GetCarInfo();

//       if (!vehicle) {
//         alert('Vehicle information not found');
//         return false;
//       }

//       await AddToGarage(vehicle);
//       setMyGarageCars(GetGarages());

//       if (setShowModalGarage) {
//         setShowModalGarage(false);
//       }

//       saveScrollPosition();

//       if (redirectURL) {
//         window.location = redirectURL;
//       } else {
//         window.location.reload();
//       }
//     } catch (error) {
//       console.error('Error decoding VIN:', error);
//       alert(
//         'Unable to decode VIN. Please select your vehicle manually.'
//       );
//     } finally {
//       setVINLoading(false);
//     }
//   };

//   const customStyles = {
//     menuPortal: (base) => ({
//       ...base,
//       zIndex: 999999999999,
//       textAlign: dir === 'rtl' ? 'right' : 'left'
//     }),

//     control: (base, state) => ({
//       ...base,
//       zIndex: setShowModalGarage ? 999999999999 : 1,
//       textAlign: dir === 'rtl' ? 'right' : 'left',
//       paddingLeft: '10px',
//       paddingRight: dir === 'rtl' ? '10px' : ''
//     }),

//     placeholder: (base) => ({
//       ...base,
//       zIndex: setShowModalGarage ? 999999999999 : 1,
//       textAlign: dir === 'rtl' ? 'right' : 'left'
//     })
//   };

//   const CustomControl = ({ children, ...props }) => {
//           const controlIcons = {
//               "1": "fas fa-car",
//               "2": "fas fa-car-side",
//               "3": "far fa-calendar-alt",
//           };

//           return (
//               <components.Control {...props}>
//                   <i
//                       className={
//                           controlIcons[props.selectProps.srNo] || "fas fa-car"
//                       }
//                       style={{
//                           color: "#555",
//                           fontSize: "12px",
//                           marginLeft: "2px",
//                           flexShrink: 0,
//                       }}
//                   />
//                   {children}
//               </components.Control>
//           );
//       };

//   const groupModels = (modelList) => {
//     const grouped = modelList.reduce((acc, model) => {
//       const groupName = model.label.split(' ')[0];

//       if (!acc[groupName]) {
//         acc[groupName] = {
//           label: groupName,
//           options: []
//         };
//       }

//       acc[groupName].options.push(model);

//       return acc;
//     }, {});

//     return Object.values(grouped);
//   };

//   const groupSeriesByFuelType = (seriesList) => {
//     const grouped = seriesList.reduce((acc, item) => {
//       const fuelType = item.FUEL_TYPE || 'Other Fuel Type';

//       if (!acc[fuelType]) {
//         acc[fuelType] = {
//           label: fuelType,
//           options: []
//         };
//       }

//       acc[fuelType].options.push(item);

//       return acc;
//     }, {});

//     return Object.values(grouped);
//   };

//   // Make dropdown.
//   const SelectMake = () => (
//     <Select
//       srNo="1"
//       components={{
//         Control: CustomControl,
//         DropdownIndicator: null
//       }}
//       menuPortalTarget={document.body}
//       styles={customStyles}
//       className="w-100"
//       options={makes ?? []}
//       onChange={(e) => {
//         setSelectedCarMake(e?.value || null);
//         handleResetModel();
//         handleCloseTip();

//         if (makeSection && e) {
//           window.location = `/Car-Brands/${e.label}`;
//         }
//       }}
//       placeholder={
//         GetPlaceHolder('MAKE') ?? t('Car Make')
//       }
//       value={
//         selectedCarMake
//           ? makes?.find(
//             (item) => item.MFA_ID === selectedCarMake
//           ) || null
//           : makes?.find(
//             (item) =>
//               item.MFA_BRAND === GetPlaceHolder('MAKE')
//           ) || null
//       }
//     />
//   );

//   // Model dropdown.
//   const SelectModel = () => (
//     <Select
//       srNo="2"
//       components={{
//         Control: CustomControl,
//         DropdownIndicator: null
//       }}
//       menuPortalTarget={document.body}
//       styles={customStyles}
//       className="w-100"
//       options={groupModels(models) ?? []}
//       onChange={(e) => {
//         setSelectedCarModel(
//           e ? Number(e.value) : null
//         );

//         setSelectedVehicleID(null);
//         setSeries([]);
//       }}
//       placeholder={
//         GetPlaceHolder('MODEL') ?? t('Car Modal')
//       }
//       value={
//         models?.find(
//           (item) =>
//             Number(item.value) ===
//             Number(selectedCarModel || defaultMSID)
//         ) || null
//       }
//       isClearable
//     />
//   );

//   // Series dropdown.
//   const SelectSeries = () => (
//     <Select
//       srNo="3"
//       components={{
//         Control: CustomControl,
//         DropdownIndicator: null
//       }}
//       menuPortalTarget={document.body}
//       styles={customStyles}
//       className="w-100"
//       options={groupSeriesByFuelType(series) ?? []}
//       onChange={(e) => {
//         setSelectedVehicleID(e ? e.value : null);
//       }}
//       placeholder={
//         GetPlaceHolder('SERIES') ?? t('Car Series')
//       }
//       value={
//         selectedVehicleID
//           ? series.find(
//             (item) => item.value === selectedVehicleID
//           )
//           : null
//       }
//       isClearable
//     />
//   );

//   // Shared VIN input.
//   const VINInput = () => (
//     <div style={{ position: 'relative', width: '100%' }}>
//       <input
//         style={{
//           borderRadius: '0px',
//           height: '43px',
//           paddingRight: '30px',
//           paddingLeft: dir === 'rtl' ? '40px' : ''
//         }}
//         className="form-control"
//         placeholder={t('enter_vin')}
//         value={vin}
//         onKeyUp={(event) => {
//           if (event.key === 'Enter') {
//             SaveCar();
//           }
//         }}
//         onChange={(e) =>
//           setVIN(e.target.value.replaceAll(' ', ''))
//         }
//       />

//       <img
//         src="/assets/icons/credit-card.png"
//         alt="Credit Card"
//         style={{
//           position: 'absolute',
//           right: '10px',
//           top: '40%',
//           transform: 'translateY(-50%)',
//           width: '20px',
//           height: '20px'
//         }}
//       />
//     </div>
//   );

//   const SearchButton = () => (
//     <button
//        type="button"
//        className="uni-car-banner-search-button"
//       onClick={SaveCar}
//       style={{marginTop:"-20px"}}
//     >
//                                 <i className="fas fa-search" />
//       {!addCar ? t('search') : 'Add Car'}
//     </button>
//   );



//   // Default responsive layout.
//   return (
//     <div
//       dir={dir}
//       className="uni-car-search-web-view"
//       style={{
//         // backgroundColor: '#eeeeee',
//         backgroundColor: '#FFF',
//         border: "1px solid #eeeeee", 
//         height: '300px',
//       }}
//     >
//       <div
//         className="row justify-content-center"
//         style={{
//           minHeight: isMobile ? 'auto' : '351px',
//           height: 'auto',
//           margin: 0
//         }}
//       >
//         {/* <div className="row" style={{ width: '100%', zIndex: 10 }}>
//           <div className="col-12 col-sm-12 d-flex">
//             <label style={{ color: '#132531' }}>
//               {isTruck
//                 ? 'Search truck parts by VIN'
//                 : t('search_car_parts_by_vin')}
//             </label>
//           </div>

//           <div
//             className="col-10"
//             style={{
//               paddingRight: '0px',
//               paddingLeft: dir === 'rtl' ? '0px' : ''
//             }}
//           >
//             <VINInput />
//           </div>

//           <div className="col-2">
//             <button
//               className="btn btn-outline-light pl-3 pr-3"
//               style={{
//                 fontSize: '15px',
//                 borderRadius: '0px',
//                 fontWeight: 'bold',
//                 padding: '0px',
//                 height: '43px',
//                 background: '#132531',
//                 color: '#eee'
//               }}
//               type="button"
//               disabled={vinLoading}
//               onClick={SaveCar}
//             >
//               {vinLoading ? (
//                 <i className="fas fa-spinner fa-spin" />
//               ) : (
//                 t('go')
//               )}
//             </button>
//           </div>
//         </div> */}

//         {/* <h5
//           style={{
//             width: '100%',
//             textAlign: 'center',
//             borderBottom: '1px solid rgb(204 199 199)',
//             lineHeight: '0.1em',
//             margin: '10px 0 20px'
//           }}
//         >
//           <span
//             style={{
//               padding: '10 0px',
//               color: '#132531',
//               backgroundColor: '#eeeeee'
//             }}
//           >
//             {t('or')}
//           </span>
//         </h5> */}

//         <div className="col-12 d-flex justify-content-between align-items-center">
//     <div className="uni-car-banner-title d-flex justify-content-between align-items-center w-100">

//         <div className="uni-car-banner-title-left">
//             <i className="fas fa-car me-2" />
//             Find Parts
//         </div>

//         <i
//             className="sicon-reload"
//             style={{
//                 color: "#132531",
//                 cursor: "pointer",
//                 fontSize: "14px",
//                 transform: "rotate(90deg)",
//             }}
//             onClick={removeCar}
//         />

//     </div>
// </div>

//         <div className="col-12"

//       style={{marginTop:"-20px"}}


//         >
//           <SelectMake />
//         </div>

//         <div className="col-12"
//       style={{marginTop:"-20px"}}

//         >
//           <SelectModel />
//         </div>

//         <div className="col-12"
//       style={{marginTop:"-20px"}}
//         >
//           <SelectSeries />
//         </div>

//         <div
//           className="col-12"
//           style={{ paddingBottom: '25px' }}
//         >
//           <SearchButton />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UniCarSearch;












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

    // Backward compatibility with old storage format.
    const oldVehicle = storedInfo.find(
      (item) =>
        item?.PC_ID ||
        item?.CV_ID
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

          // Keep shared context makes updated for existing components.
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
    if (!vehicleMakes.length) {
      return;
    }

    if (defaultMake) {
      const selectedMake = vehicleMakes.find(
        (item) =>
          String(
            item.MFA_BRAND ||
            item.MFA_NAME ||
            item.CV_MFA_NAME ||
            item.label ||
            ""
          ).toLowerCase() ===
          String(defaultMake).toLowerCase()
      );

      if (selectedMake) {
        setSelectedCarMake(
          selectedMake.MFA_ID ||
          selectedMake.CV_MFA_ID ||
          selectedMake.value ||
          null
        );
      }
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
      ).toLowerCase() ===
      String(defaultMake || "").toLowerCase()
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

    const data = getResponseData(response);

    if (response?.data?.success === false) {
      return null;
    }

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
    if (savingVehicle) {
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

        if (redirectURL) {
          window.location = redirectURL;
        } else {
          window.location.reload();
        }
      } catch (error) {
        console.error("Save Vehicle Error:", error);
      } finally {
        setSavingVehicle(false);
      }

      return;
    }

    if (GetPlaceHolder("SERIES")) {
      navigate("/Spare-Parts/Catelog");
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

    // Remove only the current vehicle type.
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
      window.location = redirectRemoveURL;
    } else {
      window.location.reload();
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

      if (setShowModalGarage) {
        setShowModalGarage(false);
      }

      if (saveScrollPosition) {
        saveScrollPosition();
      }

      if (redirectURL) {
        window.location = redirectURL;
      } else {
        window.location.reload();
      }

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

          window.location = `/Car-Brands/${makeName}`;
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
          item ? Number(item.value || item.MS_ID || item.CV_MS_ID) : null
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
            ? item.value ||
            item.PC_ID ||
            item.CV_ID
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
