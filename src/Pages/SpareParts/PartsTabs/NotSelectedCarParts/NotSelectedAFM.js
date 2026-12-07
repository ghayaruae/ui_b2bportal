import React, { useContext, useEffect, useState } from 'react'
import { ConfigContext } from '../../../../Context/ConfigContext';
import axios from 'axios';
import { Spinner } from '../../../../Components/Shimmers';
import slugify from "slugify";
import PartsHorizontalCard from '../../../../Components/Cards/PartsHorizontalCard';
import TablePagination from '../../../../Components/Table/TablePagination';
import NoDataCard from '../NoDataCard';

const NotSelectedAFM = ({ activeTab, str_id }) => {

    const { gdcURL, currency, apiURL, apiB2BURL, business_type, apiHeaderJson } = useContext(ConfigContext);
    const headers = apiHeaderJson;
    const [loading, setLoading] = useState(false);

    /////////////////// pagination states ///////////////////
    const [next, setNext] = useState(false);
    const [prev, setPrev] = useState(false);
    const [page, setPage] = useState(1);
    const [limit] = useState(50);
    const [total_pages, settotal_pages] = useState(0);
    const [total_records, setTotalRecords] = useState(0);

    const [data, setData] = useState([]);
    const [positions, setPositions] = useState([]);
    const [selectedPositions, setSelectedPositions] = useState([]);

    const NotSelectedAFMPartList = async () => {
        try {
            setLoading(true);

            const response = await axios.get(`${apiB2BURL}/Customer/Parts/${business_type === 1 ? "GetGaragePartsByNoCar" : "GetPartsByNoCar"}`, {
                params: {
                    limit,
                    page,
                    currency: currency ?? 'aed',
                    str_id,
                    lang: "en",
                    selectedPositions: selectedPositions ? JSON.stringify(selectedPositions) : ""
                }, headers
            })

            if (response?.data?.success) {

                const data = response?.data;

                setPage(data?.page);
                settotal_pages(data?.total_pages);
                setTotalRecords(data?.total_records);
                setPrev(data?.prev);
                setNext(data?.next);
                setData(data?.data)
            }

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const GetBrakePositions = async () => {
        try {
            const response = await axios.get(`${apiB2BURL}/Customer/Parts/GetPositionsNoCar`, {
                params: {
                    limit,
                    page,
                    str_id,
                    lang: "en",
                    currency
                }
            })

            console.log(response?.data, "data")
            if (response?.data?.sucess) {
                setPositions(response?.data?.data)
            }

        } catch (error) {
            console.log(error)
        }
    }

    const togglePosition = (Position) => {
        setSelectedPositions((prevSelectedPositions) => {
            if (prevSelectedPositions.includes(Position)) {
                return prevSelectedPositions.filter((pos) => pos !== Position);
            } else {
                return [...prevSelectedPositions, Position];
            }
        });
    };

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, []);

    useEffect(() => {
        NotSelectedAFMPartList()
    }, [limit, page, (activeTab === "OEM"), str_id, selectedPositions])

    useEffect(() => {
        GetBrakePositions()
    }, [(activeTab === "OEM"), str_id])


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
                    <div className="row">
                        {
                            data?.length > 0 ?
                                <div className='col-md-12'>
                                    <div className="row">

                                        {positions && positions.length > 0 &&
                                            <div className="col-lg-12 mt-2">
                                                <span style={{ fontWeight: 500 }}>Fitting Position</span>
                                                <div className="mt-2" style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                                                    {positions.map((position, index) => (
                                                        <div
                                                            key={index}
                                                            style={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                                gap: "15px",
                                                                background: "#f8f9fa",
                                                                borderRadius: "10px",
                                                                padding: "8px 8px",
                                                                minWidth: "220px",
                                                                border: selectedPositions.includes(position.position) ? "2px solid #007bff" : "none",
                                                                cursor: "pointer"
                                                            }}
                                                            onClick={() => togglePosition(position.position)}
                                                        >
                                                            {/* Image */}
                                                            <img
                                                                src={position.image}
                                                                alt={position.position}
                                                                style={{ width: "60px", height: "auto", objectFit: "contain" }}
                                                            />

                                                            {/* Position name */}
                                                            <span style={{ fontSize: "12px", fontWeight: "500", color: "#0d1f2a" }}>
                                                                {position.position}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        }

                                        <div className="container pt-5">
                                            {total_records} Items
                                        </div>



                                        <div className="row pb-4">
                                            {data.map((part, index) => {
                                                var part_slug =
                                                    slugify(`${part.PRODUCT_GROUP}`.toLowerCase()) +
                                                    "-" +
                                                    slugify(`${part.ART_SEARCH_NUMBER}`.toLowerCase()) +
                                                    "-" +
                                                    str_id +
                                                    "-" +
                                                    slugify(`${part.ART_SUP_ID}`.toLowerCase()) +
                                                    "-" +
                                                    slugify(`${part.ART_ID}`.toLowerCase());
                                                var partImg = part.MEDIA_SOURCE ? `${gdcURL}/images/${part.MEDIA_SOURCE}` : `${apiURL}/public/placeholder_category.jpeg`
                                                return (
                                                    <div><PartsHorizontalCard
                                                        key={`r-part-id-${part.ART_ID}-${index}`}
                                                        partImg={partImg}
                                                        criteria={part.ARTICLE_CRITERIA}
                                                        url={part.ART_TYPE === 'OENumber' ? `/OE-Spare-Parts/Details/${part_slug}` : `/Spare-Parts/Details/${part_slug}`}
                                                        id={part.ART_ID}
                                                        title={part.PRODUCT_GROUP}
                                                        number={part.ART_ARTICLE_NR}
                                                        price={business_type === 1 ? Number(part?.VD_BG_PRICE ?? 0).toFixed(2) : Number(part?.VD_BB_PRICE ?? 0).toFixed(2)}
                                                        display_price={part.display_price ?? 0}
                                                        mrp={part.VD_PRICE_MRP ?? 0}
                                                        display_price_mrp={part.display_price_mrp ?? 0}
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
                                                    /></div>
                                                );
                                            })}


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
                                </div>
                                : <NoDataCard />
                        }
                    </div>
            }
        </>
    )
}

export default NotSelectedAFM
