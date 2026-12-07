import { useContext, useEffect, useState } from "react"
import axios from "axios";
import { ConfigContext } from "../../Context/ConfigContext";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import slugify from "slugify";
const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [suppliersLimit, setSuppliersLimit] = useState(24);
  const { gdcURL, apiB2BURL, token } = useContext(ConfigContext);
  const [car_info, setCarInfo] = useState(localStorage.getItem('car_info') ? JSON.parse(localStorage.getItem('car_info')) : []);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dir = localStorage.getItem("dir");
  useEffect(() => {

    const business_id = localStorage.getItem("business_id");
      const business_user_id = localStorage.getItem("business_user_id");
    var config = {
      method: 'get',
      url: `${apiB2BURL}/Customer/Dashboard/GetSupplierBrands?status=1&popular=1&lang=en&pc_id=${localStorage.getItem('pc_id')}`,
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'token': token,
        'businessid': business_id,
        'businessuserid': business_user_id
      }
    };
    axios(config)
      .then(function (response) {
        setSuppliers(response.data.data);

      })
      .catch(function (error) {

      });

  }, [car_info])
  return <section className="blog-section pb-0" >
    
    <div className="container" style={{borderTop: '1px solid #dedede', paddingTop:' 60px'}} data-animation-name="fadeInUpShorter" >
    <center >
        <h2 style={{ lineHeight: '0' }}>{t('popular_manufacturers')}</h2>
        
    </center>
      <div className="row justify-content-center">
        {
          suppliers && suppliers.length > 0 && suppliers.slice(0, suppliersLimit).map((sup, index) => {
            return sup.SUP_BRAND && <NavLink key={`supplier-logos-${index}`} to={`/Supplier-Catelog/${sup.SUP_ID}-${slugify(sup.SUP_BRAND)}`}>
              <div className="" style={{ margin: '5px' }}>
                
                <ImageWithFallback src={`${gdcURL}/sup-logo/${sup.SUP_LOGO_NAME}`} alt={sup.SUP_BRAND} index={index} fallbackText={sup.SUP_BRAND} />
              </div>
            </NavLink>
          })
        }
      </div>
      <br />
      <center style={{direction: dir === 'rtl'?'ltr': ''}}><NavLink to={`/Suppliers`}>{t('all_popular_manufacturers')} <i className="fas fa-chevron-right"></i></NavLink></center>
      {/* <center><button className="btn btn-outline-primary btn-sm" style={{ marginTop: '20px' }} type="button" onClick={() => { navigate('/Suppliers'); window.scrollTo(0, 0) }}>{t('show_more')}</button></center> */}
    </div>
  </section>
}

const ImageWithFallback = ({ src, index, alt, fallbackText }) => {
  const [imgError, setImgError] = useState(false);

  const handleError = () => {
    setImgError(true);
  };
  const fallbackStyle = {
    textAlign: 'center',
    fontSize: '10px',
    padding: '10px',
    textOverflow: 'ellipsis',
    fontSizeAdjust: '0.545s',
    // wordBreak: 'break-word',
    // maxWidth: '90%',

  };

  const containerStyle = {
    position: 'relative',
    width: '150px',
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    
    padding: '11px'
  };
  return (
    <div style={containerStyle}>
      {imgError ? (
        <div style={fallbackStyle}>{fallbackText}</div>
      ) : (
        <img style={{ height: '40px', float: 'none' }} key={`img-part-${index}`} src={src} alt={alt} onError={handleError} />

      )}
    </div>
  );
};
export default Suppliers;