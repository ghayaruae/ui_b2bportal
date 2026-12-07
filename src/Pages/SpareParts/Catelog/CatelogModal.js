import { useContext, useEffect, useState } from "react"
import { useTranslation } from "react-i18next";
import { ConfigContext } from "../../../Context/ConfigContext";
import { useNavigate } from "react-router-dom";
import slugify from "slugify";

const CatelogModal = ({ subs, title, STR_ID, parentItem, modalStatus }) => {
    const { t } = useTranslation();
    const { treeCategories} = useContext(ConfigContext);

    const [showModal, setShowModal] = useState(false);
    const handleClose = () => setShowModal(false);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedCategoryName, setSelectedCategoryName] = useState("...");
    const [selectedCategoryID, setSelectedCategoryID] = useState(0);

    const navigate = useNavigate();
    useEffect(() => {
        setSelectedCategoryName(title);
        setSelectedCategories(subs || []);
        setSelectedCategoryID(STR_ID);
        setShowModal(modalStatus);
    }, [subs, title, STR_ID, modalStatus]);

    const resolvedParentItem =
        parentItem ||
        treeCategories?.find((node) => Number(node.STR_ID) === Number(selectedCategoryID)) ||
        (selectedCategoryID ? { STR_ID: selectedCategoryID, STR_ID_PARENT: null, STR_LEVEL: 1 } : null);
    
    const GetSubMenu = ({parent, flag}) => {
        if(parent.children.length === 0){
          return <div className="row mb-3"> 
            <div className="col-md-12">
            <h5>{parent.STR_NODE_NAME}</h5>
            </div>
            <ItemTab item={parent} /> 
          </div>
        }
        return <div className="row mb-3">
          
          <div className="col-md-12">
            <h5  style={parent.children.length === 0 ? {color: 'blue', textDecoration: 'underline', cursor: 'pointer'}: {}} >{parent.STR_NODE_NAME}</h5>
          </div>
          {
            parent.children.length > 0 && parent.children.map((item) => {
              return <GetSubChilds childs={item} />
            })
          }
        </div>
      }
      const GetSubChilds = ({ childs }) => {
        if (childs.children && childs.children.length > 0) {
          
          return (
            <>
              {childs.children.map((item) => ( <ItemTab item={item} />
                
              ))}
            </>
          );
        } else {
          return ( <ItemTab item={childs} /> );
        }
      };
      const ItemTab = ({item}) => {
        return <div
          className="col-12 col-sm-6 col-md-4 submenutabforsection"
          onClick={() => navigate(
            localStorage.getItem('pc_id')
              ? `/Spare-Parts/${slugify(item.STR_NODE_NAME)}-${item.STR_ID}`
              : `/Spare-Parts/Spare-Parts-nocar/${item.STR_ID}/${slugify(item.STR_NODE_NAME)}`
          )}
        >
              <table>
                <tbody>
                  <tr>
                    <td width={60}>
                    <img
                        // src={getCategoryImageSrc(gdcURL, item.STR_ID, "placeholder")}
                        src={item?.str_image_url}
                        
                        className="img-fluid"
                        alt={item.STR_NODE_NAME} 
                        style={{borderRadius: '5px'}}
                        loading="lazy"
                        // onError={handlePlaceholderImageError}
                        />
                    </td>
                    <td>{item.STR_NODE_NAME}</td>
                  </tr>
                </tbody>
              </table>
            </div>
      }

      return (
        <div className={`modal fade ${showModal ? 'show d-block' : 'd-none'}`} id="subcatsModal" tabIndex="-1" role="dialog" aria-labelledby="subcatsModalLabel" aria-hidden="true" style={{backgroundColor: 'rgba(0, 0, 0, 0.5)', overflowY: 'auto'}}>
          <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h3 className="modal-title" id="subcatsModalLabel">
                  
                <table><tbody><tr><td width={50}>
                <img
                        // src={getDepartmentImageSrc(resolvedParentItem, gdcURL, "https://ghayar.ae/assets/images/prodefault.jpg")}
                        src={resolvedParentItem?.str_image_url}
                        className="img-fluid"
                        alt={selectedCategoryName} 
                        style={{borderRadius: '5px'}}
                        // onError={handleDepartmentImageError(resolvedParentItem, gdcURL, "https://ghayar.ae/assets/images/prodefault.jpg")}
                        />
                  </td><td>{selectedCategoryName}</td></tr></tbody></table>
                  </h3>
                <button type="button" className="close" aria-label="Close" onClick={handleClose}>
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
              <div className="modal-body" style={{minHeight: '300px'}}>
                <div className="container-fluid" >
                  <div className="row">
                  {
                    selectedCategories.map((item, idx) => {
                      return <div key={item.STR_ID || idx} className="col-md-12"><GetSubMenu flag={true} parent={item} /></div>
                     
                    })
                  }
                  </div>
                </div>
              </div>
              
            </div>
          </div>
        </div>
      )
}

export default CatelogModal;