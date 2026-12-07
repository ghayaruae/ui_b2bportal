import React, { useContext, useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';

import { NavLink } from "react-router-dom";
import { ConfigContext } from "../../../Context/ConfigContext";
import CatelogModal from "./CatelogModal";
import { getDepartmentImageSrc, handleDepartmentImageError } from "../../../Helper/imageUtils";

const MobSection = ({ showAll }) => {
  const { t } = useTranslation();
  const { gdcURL, vehicleType, fetchDepartmentCategories, treeCategories } = useContext(ConfigContext);
  const dir = localStorage.getItem('dir');
  const pc_id = localStorage.getItem('pc_id');

  useEffect(() => {
    if (!treeCategories || treeCategories.length === 0) {
      fetchDepartmentCategories({ pc_id, vehicleType }).catch(() => {});
    }
  }, [pc_id, vehicleType, fetchDepartmentCategories, treeCategories?.length]);

  const [showModal, setShowModal] = useState(false);

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedCategoryName, setSelectedCategoryName] = useState("...");
  const [selectedCategoryID, setSelectedCategoryID] = useState(0);
  const [selectedCategoryItem, setSelectedCategoryItem] = useState(null);
  const handleShowMenu = (subs, title, STR_ID, item) => {
    setSelectedCategoryName(title);
    setSelectedCategories(subs);
    setSelectedCategoryID(STR_ID);
    setSelectedCategoryItem(item);
    setShowModal(true);
  }
  return (<>
    <section className="feature-boxes-container" style={{ background: '#f7f7f7' }}>

      <div className="container-fluid" data-animation-name="fadeInUpShorter" >
        <div className="row">
          {treeCategories && treeCategories.slice(0, showAll === true ? 10000 : 12).map((item) => (
            <div onClick={() => handleShowMenu(item.children, item.STR_NODE_NAME, item.STR_ID, item)} key={item.STR_ID} className="col-6 col-sm-4 col-md-3" style={{ backgroundColor: '#f5f5f5', border: '5px solid rgb(247, 247, 247)', cursor: 'pointer' }}>
              <img
                alt={item.STR_NODE_NAME}
                style={{ margin: 'auto', display: 'block', maxWidth: '100%', objectFit: 'contain' }}
                src={getDepartmentImageSrc(item, gdcURL, 'placeholder')}
                onError={handleDepartmentImageError(item, gdcURL, 'placeholder')}
              />
              <div style={{ position: 'relative' }}>
                <hr style={{ lineHeight: 0, margin: 0 }} />
                <div style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#cc000a'
                }}></div>
              </div>
              <div className="card-text text-center pl-2 pr-2 mb-1 mt-1" style={{ minHeight: 70 }}>
                <span
                  style={{
                    fontFamily: "Montserrat, Arial, sans-serif",
                    fontSize: 17,
                    fontWeight: 500,
                    color: "rgb(3, 47, 74)"
                  }}
                >
                  {item.STR_NODE_NAME}
                </span>
              </div>
            </div>
          ))}
        </div>


      </div>
      {showAll === false && <center style={{ direction: dir === 'rtl' ? 'ltr' : '' }}><NavLink to={`/Spare-Parts/Catelog`}>{t('all_spare_parts_catelogue')} <i className="fas fa-chevron-right"></i></NavLink></center>}
      <br />
      <CatelogModal subs={selectedCategories} title={selectedCategoryName} STR_ID={selectedCategoryID} parentItem={selectedCategoryItem} modalStatus={showModal} />
    </section>
  </>)

}

export default MobSection