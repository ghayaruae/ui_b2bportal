import React, { useContext, useEffect, useState } from 'react'
import { ConfigContext } from '../../../../Context/ConfigContext';
import axios from 'axios';
import NoDataCard from '../NoDataCard';
import TablePagination from '../../../../Components/Table/TablePagination';
import PartsHorizontalCard from '../../../../Components/Cards/PartsHorizontalCard';
import slugify from "slugify";
import { Spinner } from '../../../../Components/Shimmers';
import { useLocation } from 'react-router-dom';

const OEMParts = ({ ART_NUMBER, activeTab }) => {

    const { gdcURL, currency, apiURL, apiB2BURL, business_type, apiHeaderJson } = useContext(ConfigContext);
    const [loading, setLoading] = useState(false);
    const headers = apiHeaderJson;
    const locale = localStorage.getItem("lang") ?? "en";

    const location = useLocation();

    /////////////////// pagination states ///////////////////
    const [next, setNext] = useState(false);
    const [prev, setPrev] = useState(false);
    const [page, setPage] = useState(1);
    const [limit] = useState(50);
    const [total_pages, settotal_pages] = useState(0);
    const [total_records, setTotalRecords] = useState(0);

    const [part, setPart] = useState([]);

    const CrossAFMPartList = async () => {
        try {
            setLoading(true);

            const response = await axios.get(`${apiB2BURL}/Customer/Parts/GetOECrossFitParts`, {
                params: {
                    oe_number: ART_NUMBER,
                    limit,
                    page,
                    currency: currency ?? 'aed',
                    lang: locale,
                    type: business_type
                }, headers
            })

            if (response?.data?.success) {

                const data = response?.data;

                setPage(data?.page);
                settotal_pages(data?.total_pages);
                setTotalRecords(data?.total_records);
                setPrev(data?.prev);
                setNext(data?.next);
                setPart(data?.data)
            }

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        CrossAFMPartList()
    }, [limit, page, ART_NUMBER, location, (activeTab === "OEM")])

    return (
        <>
            {
                loading ?
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            height: "70vh",
                            flexDirection: "column",
                        }}
                    >
                        <div className="row justify-content-center">
                            {loading && (
                                <div
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        height: "70vh",
                                        textAlign: "center",
                                    }}
                                >
                                    <Spinner />
                                    <p className="mt-3 text-muted" style={{ fontSize: "2rem" }}>
                                        This deep search may take a little longer than usual.
                                        Please hold on while we ensure the best results.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                    :

                    <div className='row'>

                        {
                            part?.length > 0 ?
                                <div className="col-md-12">
                                    <div className="row">
                                        <div className="container">
                                            {total_records} Items
                                        </div>


                                        {
                                            part?.map((part, index) => {
                                                const part_slug =
                                                    slugify(`${part.PRODUCT_GROUP}`.toLowerCase()) +
                                                    "-" +
                                                    slugify(`${part.ART_SEARCH_NUMBER}`.toLowerCase()) +
                                                    "-" +
                                                    part?.STR_ID +
                                                    "-" +
                                                    slugify(`${part.ART_ID}`.toLowerCase());
                                                const partImg = part.MEDIA_SOURCE ? `${gdcURL}/images/${part.MEDIA_SOURCE}` : `${apiURL}/public/placeholder_category.jpeg`
                                                return (
                                                    <PartsHorizontalCard
                                                        key={`r-part-id-${part.ART_ID}-${index}`}
                                                        partImg={partImg}
                                                        criteria={part.ARTICLE_CRITERIA}
                                                        url={part.ART_TYPE === 'OENumber' ? `/OE-Spare-Parts/${part.ART_SUP_BRAND}/${part_slug}` : `/Spare-Parts/Details/${part_slug}`}
                                                        id={part.ART_ID}
                                                        title={part.PRODUCT_GROUP_EN}
                                                        number={part.ART_ARTICLE_NR}

                                                        price={business_type === 1 ? part?.VD_BG_PRICE : part.VD_BB_PRICE ?? 0}
                                                        display_price={`AED ${business_type === 1
                                                            ? (part?.VD_BG_PRICE ? part.VD_BG_PRICE.toFixed(2) : 0)
                                                            : (part?.VD_BB_PRICE ? part.VD_BB_PRICE.toFixed(2) : 0)
                                                            }`}

                                                        mrp={part.VD_PRICE_MRP ?? 0}
                                                        display_price_mrp={`AED ${part.VD_PRICE_MRP ? part.VD_PRICE_MRP.toFixed(2) : 0}`}
                                                        qty={part.VD_QTY}
                                                        imgUrl={partImg}
                                                        action={true}
                                                        brand={part.ART_SUP_BRAND}
                                                        suplogo={part.SUP_LOGO_NAME}
                                                        supid={part.SUP_ID}
                                                        redLabel={3 === 3 ? `Aftermarket` : "Genuine"}
                                                        partInfo={part.ART_INFO}
                                                        pt_intl={part.PT_INTL}
                                                        art_type={part.ART_TYPE}
                                                        mfa_id={part.MFA_ID}
                                                        part={part}
                                                    />
                                                )
                                            })
                                        }


                                        <div className='w-75'>
                                            <TablePagination
                                                total_pages={total_pages}
                                                next={next}
                                                prev={prev}
                                                setPage={setPage}
                                                currentPage={page}
                                            />
                                        </div>

                                    </div>
                                </div>
                                : <NoDataCard />
                        }


                    </div>
            }
        </>
    )
}

export default OEMParts
