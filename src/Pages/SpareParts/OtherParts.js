import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ConfigContext } from "../../Context/ConfigContext";
import slugify from "slugify";
import { getCategoryImageSrc, handlePlaceholderImageError } from "../../Helper/imageUtils";

const OtherParts = ({ STR_ID }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { gdcURL, categories } = useContext(ConfigContext);
    const [STR_ID_PARENT, setPARENTSTRID] = useState(0);
    useEffect(() => {
        var obj = categories.find((item) => item.STR_ID === Number(STR_ID));
        if (obj && obj.STR_ID_PARENT !== undefined) {
            setPARENTSTRID(obj.STR_ID_PARENT);
        }
    }, [STR_ID, categories]);
    const LoadRelatedCategories = (STRIDPARENT) => {
        var rows = [];
        for (var i = 0; i < categories.length; i++) {
            if (categories[i].STR_ID_PARENT === STRIDPARENT) {
                rows.push(categories[i]);
            }
        }

        const uniqueRows = rows.filter((row => {
            const seen = new Set();
            return row => seen.has(row.STR_NODE_NAME) ? false : seen.add(row.STR_NODE_NAME);
        })());
        return uniqueRows;
    }
    return (
        <div className="row">
            {
                categories && categories.length > 0 && LoadRelatedCategories(STR_ID_PARENT).map((item) => {

                    return <div key={item.STR_ID} className="col-6 col-sm-4 col-md-3 col-lg-2 mb-3" style={{ cursor: "pointer" }} onClick={() => { navigate(`/Spare-Parts/${slugify(item.STR_NODE_NAME)}-${item.STR_ID}`); window.scrollTo(0, 0) }}>
                        <div className="card border-0 shadow-hover"  >
                            <div className="card-body d-flex flex-column justify-content-center align-items-center">
                                <img
                                    src={getCategoryImageSrc(gdcURL, item.STR_ID, "placeholder")}
                                    className="img-fluid"
                                    alt={item.STR_NODE_NAME}
                                    loading="lazy"
                                    onError={handlePlaceholderImageError}
                                />
                            </div>
                            <div className="card-text text-center pl-2 pr-2 mb-1">
                                <h6>{item.STR_NODE_NAME}</h6>
                            </div>
                        </div>
                    </div>


                })
            }
        </div>
    )
}

export default OtherParts;