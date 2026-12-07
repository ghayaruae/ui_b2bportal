import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ConfigContext } from '../../../Context/ConfigContext';
import { Helmet } from 'react-helmet';
import RecentViews from '../../Home/RecentViews';
import CarInfoBox from '../../Cars/CarInfoBox';
import Offers from "../../Home/Offers";

const AllMakesList = () => {
  const { t } = useTranslation();
  const { saveCarInformation, makes, vehicleType } = useContext(ConfigContext);
  const navigate = useNavigate();
  
  const dir = localStorage.getItem('dir');
  const [cars, setCars] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    var totalPCS = 0;
    for (var i = 0; i < makes.length; i++) {
      totalPCS += makes[i].TOTAL_PCS;
    }

    setCars(totalPCS);
  }, []);

  const removeCar = (MFA_BRAND) => {
    saveCarInformation('', '', '', '', '');
    localStorage.setItem('pc_id', '');
    localStorage.setItem('ms_id', '');
    localStorage.setItem('car_info', '');

    navigate(`/Car-Brands/${MFA_BRAND}`); window.scrollTo(0, 0);
  }

  return (
    <main className="main" style={{ marginTop: '-10px', textAlign: dir === 'rtl' ? 'right' : '' }} dir={dir}>
      <Helmet>
        <title>{t('spare_parts_catelogue')}</title>

      </Helmet>
      {/* <UniCarSearch isHorizontal={true} /> */}

      <CarInfoBox />
      <div className="parts p-2 p-md-4 p-xl-5">
        <div className="container-fluid" >
          {/* {loading === true && <div><center className='mt-5 pt-5'><Spinner/>Please wait...</center></div>} */}
          <h3 style={{ fontWeight: 500 }}>
            {/* {t('vehicle_parts_car_brands', { makes: makes ? makes.length : 0, cars: cars })}</h3> */}
            {Number(vehicleType) === 1 ? `Vehicle parts for ${makes.length} trucks brands and ${cars} trucks` :`Vehicle parts for ${makes.length} car brands and ${cars} cars`}</h3>

          <div className='row'>
            {
              makes && makes.map((make, idx) => {
                return <div key={make.MFA_ID || idx} style={{ cursor: 'pointer' }} className='col-12 col-sm-6 col-md-4 col-lg-3' onClick={() => { removeCar(make.MFA_BRAND); }}>
                  <span className='alert alert-default d-flex justify-content-between align-items-center'>
                    {make.MFA_BRAND}
                    <span style={{ backgroundColor: '#EEE' }} className="badge bg-gray-100">{`${make.TOTAL_PCS}`}</span>
                  </span>
                </div>
              })
            }
          </div>
          {/* <Offers />
          <RecentViews /> */}

        </div>
      </div>

    </main>

  )

}

export default AllMakesList;