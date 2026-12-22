import { useContext, useEffect, useState } from "react";
import { ConfigContext } from "../../../Context/ConfigContext";
import slugify from "slugify";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { axiosGet } from "../../../Apis/axiosMethods";


const OEGroupsSection = ({ ART_ID, part }) => {
    const { apiB2BURL, apiHeaderJson } = useContext(ConfigContext);

    const [crosses, setCrosses] = useState([]);
    const [loadingCrosses, setLoadingCrosses] = useState(false);
    const locale = localStorage.getItem('lang');
    const dir = localStorage.getItem('dir');
    const { t } = useTranslation();

    const GetCrossOEParts = async () => {
        try {
            setLoadingCrosses(true);

            const part_number = part.ART_SEARCH_NUMBER;
            const sup_id = part.ART_SUP_ID;

            const { data } = await axiosGet(`/Parts/GetOENumbersByParts`, {
                lang: locale,
                part_number: part_number,
                sup_id: sup_id,
                group_id: part?.ART_OE_GROUP_ID
            });

            // if (data?.success) {
            //     const uniqueParts = Array.from(
            //         new Map(
            //             (data.data || []).map(item => [
            //                 `${item.ARL_SEARCH_NUMBER?.trim().toUpperCase()}_${item.ART_SUP_BRAND?.trim().toUpperCase()}`,
            //                 item
            //             ])
            //         ).values()
            //     );

            //     setCrosses(uniqueParts);
            // } else {
            //     setCrosses([]);
            // }

            if (data?.success) {
                const uniqueParts = Array.from(
                    new Map(
                        (data.data || [])
                            .filter(item =>
                                String(item.ARL_SEARCH_NUMBER || "").trim().toUpperCase() !==
                                String(part_number || "").trim().toUpperCase()
                            )
                            .map(item => [
                                `${item.ARL_SEARCH_NUMBER?.trim().toUpperCase()}_${item.ART_SUP_BRAND?.trim().toUpperCase()}`,
                                item
                            ])
                    ).values()
                );

                setCrosses(uniqueParts);
            } else {
                setCrosses([]);
            }
            
        } catch (error) {
            console.error("Error fetching cross OE parts:", error);
        } finally {
            setLoadingCrosses(false);
        }
    };

    useEffect(() => {
        GetCrossOEParts();
    }, [part.ART_SEARCH_NUMBER, part.ART_SUP_ID]);

    const [showAll, setShowAll] = useState(false);

    return (
        <div className="container-fluid">
            {
                crosses?.length > 0 &&
                <div className="pb-5 mt-5" dir={dir} style={{ textAlign: dir === 'rtl' ? 'right' : 'left' }}>
                    <h4>TEST OE Number</h4>
                    <div className="row">
                        {
                            crosses && (showAll ? crosses : crosses.slice(0, 12)).map((cross, index) => {

                                const productSlug = slugify(
                                    (cross?.ART_PRODUCT_NAME || "-")
                                        .replace(/,/g, "")
                                        .toLowerCase()
                                );

                                const part_slug = `${productSlug}-${slugify(
                                    `${cross.ARL_SEARCH_NUMBER}`.toLowerCase()
                                )}`;
                                return <div className="col-md-3" key={`OENumber-${index}`}>

                                    <NavLink to={`/Spare-Parts/OEM/${part_slug}`}>{cross.ART_SUP_BRAND} - {cross.ART_ARTICLE_NR}</NavLink>
                                </div>
                            })
                        }

                    </div>
                    {crosses && crosses.length > 12 && (
                        <div className="mt-2" style={{ textAlign: 'center' }}>
                            {
                                showAll === false ?
                                    <span className="btn-link" onClick={() => setShowAll(true)} style={{ fontWeight: 'bold', cursor: 'pointer' }}>{t('show_more')}</span>
                                    : <span className="btn-link" onClick={() => setShowAll(false)} style={{ fontWeight: 'bold', cursor: 'pointer' }}>{t('show_less')}</span>
                            }
                        </div>
                    )}

                </div>
            }
        </div>
    )
}
export default OEGroupsSection;