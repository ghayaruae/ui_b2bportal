import React, { useContext, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next';
import { ConfigContext } from '../../../../Context/ConfigContext';
import { useLocation } from 'react-router-dom';
import Carousel from "react-multi-carousel";
import 'react-multi-carousel/lib/styles.css';
import { Spinner } from "../../../../Components/Shimmers";
import PartsHorizontalCard from "../../../../Components/Cards/PartsHorizontalCard";
import slugify from "slugify";

const SelectedCarAFM = ({ car_info, slug, str_id, activeTab }) => {

    const { t } = useTranslation();


    const [limit] = useState(50);
    const [page, setPage] = useState(0);
    const { gdcURL, apiURL, currency, business_type, apiB2BURL, token } = useContext(ConfigContext);


    const [loading, setLoading] = useState(false);
    const [TotalOEParts, setTotalOEParts] = useState(0);
    const [TotalParts, setTotalParts] = useState(0);


    const [isSticky, setSticky] = useState(false);
    const [ProductGroups, setProductGroups] = useState([]);
    const [parts, setParts] = useState([]);

    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedBrandsArray, setSelectedBrandsArray] = useState([]);
    const [selectedBrandTags, setSelectedBrandTags] = useState([]);
    const [selectedPositions, setSelectedPositions] = useState([]);
    const [positions, setPositions] = useState([]);

    const [TotalPages, setTotalPages] = useState(0);

    const [responsive] = useState({
        ultrawide: {
            breakpoint: { max: 10000, min: 1600 },
            items: 12,
            slidesToSlide: 3,
        },
        desktop: {
            breakpoint: { max: 1600, min: 1024 },
            items: 10,
            slidesToSlide: 3, // optional, default to 1.
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 4,
            slidesToSlide: 2, // optional, default to 1.
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 3,
            slidesToSlide: 1, // optional, default to 1.
        },
    });

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const selectedPTID = queryParams.get('group');



    const [brands, setBrands] = useState([]);

    useEffect(() => {
        if (localStorage.getItem("pc_id")) {
            fetch(`${gdcURL}/Parts/GetBrands?pc_id=${localStorage.getItem("pc_id")}&str_id=${str_id}&lang=en&currency=aed&limit=${limit}&page=${page}&pt_id=${selectedPTID}&brands=${selectedBrands}`)
                .then((res) => res.json())
                .then((data) => {
                    setBrands(data.data);
                })
        }
    }, [(activeTab === "AFM")])

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location])

    useEffect(() => {
        fetch(`${gdcURL}/Parts/GetPositions?pc_id=${localStorage.getItem("pc_id")}&str_id=${str_id}&lang=en&currency=${currency}&limit=${limit}&page=${page}&pt_id=${selectedPTID}&brands=${selectedBrands}`)
            .then((res) => res.json())
            .then((data) => {
                setPositions(data.data);
            });
    }, [(activeTab === "AFM")]);

    useEffect(() => {
        if (localStorage.getItem("pc_id")) {

            fetch(`${gdcURL}/Parts/GetProductGroups?pc_id=${localStorage.getItem("pc_id")}&str_id=${str_id}&lang=en&currency=${currency}&limit=${limit}&page=${page}&pt_id=${selectedPTID}&brand=${localStorage.getItem('make')}`)
                .then((res) => res.json())
                .then((data) => {
                    setProductGroups(data.data);
                })
            setSelectedBrands([]);
            setSelectedBrandTags([]);
            setProductGroups([]);

            setParts([])
            if (!queryParams.get('supplier')) {
                console.log("!query", queryParams.get('supplier'))
                LoadParts();

            } else {
                console.log("query", queryParams.get('supplier'))
            }

        }
    }, [location]);

    const LoadParts = () => {

        if (localStorage.getItem("pc_id")) {
            const business_id = localStorage.getItem("business_id");
            const business_user_id = localStorage.getItem("business_user_id");

            setLoading(true);
            fetch(`${apiB2BURL}/Customer/Parts/${business_type === 1 ? "GetGaragePartsByCar" : "GetPartsByCar"}?pc_id=${localStorage.getItem("pc_id")}&str_id=${str_id}&lang=${'en'}&currency=${currency ?? 'aed'}&limit=${limit}&page=${page}&pt_id=${selectedPTID}&brands=${selectedBrands}&selectedBrands=${selectedBrandsArray ? JSON.stringify(selectedBrandsArray) : ''}&selectedPositions=${selectedPositions ? JSON.stringify(selectedPositions) : ''}`, {
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'token': token,
                    'businessid': business_id,
                    'businessuserid': business_user_id
                }
            })
                .then((res) => res.json())
                .then((data) => {
                    setParts(data.data);
                    const hasOENumber = data.data.some(part => part.ART_TYPE === 'OENumber');
                    // setOEEnable(hasOENumber);
                    setTotalPages(data.paggination.pages);
                    setTotalParts(data.paggination.counts);
                    setTotalOEParts(data.oe_count);
                    setLoading(false);
                })
                .catch((error) => {
                    console.error("Fetch error:", error);
                    setLoading(false);
                });

        }
    }

    const LoadMoreParts = () => {
        if (localStorage.getItem("pc_id")) {
            fetch(`${gdcURL}/Parts/${business_type === 1 ? "GetGaragePartsByCar" : "GetPartsByCar"}?pc_id=${localStorage.getItem("pc_id")}&str_id=${str_id}&lang=en&currency=${currency}&limit=${limit}&page=${page + 1}&pt_id=${selectedPTID}&brands=${selectedBrands}`)
                .then((res) => res.json())
                .then((data) => {
                    setParts(prevParts => [...prevParts, ...data.data]);
                    setPage(prevPage => prevPage + 1);
                })
                .catch((error) => {
                    console.error("Fetch error:", error);
                });
        }
    }

    const ButtonGroup = ({ next, previous, goToSlide, ...rest }) => {
        const { carouselState: { currentSlide } } = rest;
        return (
            <div className="carousel-button-group">
                <button style={{ padding: '2px 6px', position: 'absolute', left: 0, top: '8px', marginLeft: '-40px' }} className={currentSlide === 0 ? 'btn btn-outline-dark btn-sm disable' : 'btn btn-outline-dark btn-sm '} onClick={() => previous()} > <i className="fas fa-chevron-left"></i> </button>
                <button style={{ padding: '2px 6px', position: 'absolute', right: 0, top: '8px', marginRight: '-30px' }} className="btn btn-outline-dark btn-sm" onClick={() => next()} ><i className="fas fa-chevron-right"></i></button>
            </div>
        );
    };

    const toggleBrand = (SUP_ID, SUP_BRAND, ART_TYPE) => {
        setSelectedBrands((prevSelectedBrands) => {
            if (prevSelectedBrands.includes(SUP_ID)) {
                // Remove SUP_ID if it is already in the array
                return prevSelectedBrands.filter((id) => id !== SUP_ID);
            } else {
                // Add SUP_ID if it is not in the array
                return [...prevSelectedBrands, SUP_ID];
            }
        });

        // Update selectedBrandsArray
        setSelectedBrandsArray((prevArray) => {
            const index = prevArray.findIndex((item) => item.SUP_ID === SUP_ID);
            if (index === -1) {
                // If not found, add new item
                var clearBrand = SUP_BRAND;
                const newArray = [...prevArray, { SUP_ID, SUP_BRAND, ART_TYPE }];
                console.log('Added to selectedBrandsArray:', newArray);

                return newArray;
            } else {
                // If found, remove the item
                const newArray = prevArray.filter((item) => item.SUP_ID !== SUP_ID);
                console.log('Removed from selectedBrandsArray:', newArray);
                return newArray;
            }
        });

        let setSelectedBTs = [...selectedBrandTags];
        const index = selectedBrandTags.findIndex((tag) => tag.SUP_ID === SUP_ID);
        if (index === -1) {
            setSelectedBTs.push({ SUP_ID, SUP_BRAND, ART_TYPE });
        } else {
            setSelectedBTs.splice(index, 1);
        }

        setSelectedBrandTags(setSelectedBTs);
        setPage(0);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
        LoadParts();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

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
        LoadParts();
    }, [page, (activeTab === "AFM")]);

    const BrandsTags = () => {
        return parts && parts.length > 0 && localStorage.getItem("pc_id") &&
            selectedBrandTags && (
                <div>
                    <h6 style={{ lineHeight: 0, marginTop: "10px" }}>
                        {selectedBrandTags.length !== 0 && t("selected_filters")}
                    </h6>

                    {selectedBrandTags && selectedBrandTags.map((item, index) => {
                        return (
                            <span
                                onClick={() =>
                                    toggleBrand(item.SUP_ID, item.SUP_BRAND)
                                }
                                className="badge badge-pill  mr-4 pt-2 pb-2"
                                style={{ backgroundColor: "#e9e9e9" }}
                                key={`tags-${item.SUP_ID}`}>
                                {item.SUP_BRAND}{" "}
                                <i className="fas fa-times-circle lightColorText"></i>{" "}
                            </span>
                        );
                    })}
                </div>
            )

    }

    const BrandsOptions = () => {
        var divs = <div style={{ position: 'relative' }} className={`prevent-select ${selectedBrandTags && selectedBrandTags.length !== 0 && 'mt-2'}`}>

            <Carousel
                arrows={false}
                renderButtonGroupOutside={brands && brands.length > 7 ? true : false}
                customButtonGroup={<ButtonGroup />}
                responsive={responsive}
                swipeable={true}
                draggable={true}
                showDots={false}
                infinite={false}
                autoPlaySpeed={1000}
                keyBoardControl={true}
                customTransition="all .5"
                transitionDuration={500}
                containerClass="carousel-container"
                // removeArrowOnDeviceType={["tablet", "mobile"]}
                // deviceType={this.props.deviceType}
                dotListClass="custom-dot-list-style"
                itemClass="carousel-item-padding-40-px">
                {car_info && car_info[0] && car_info[0].PC_MFA_ID && TotalOEParts > 0 && selectedBrandsArray && (
                    <div
                        onClick={() => toggleBrand(car_info[0].PC_MFA_ID, car_info[0].MFA_BRAND, 'OE')}
                        key={`img-sup-brand-100288`}
                        style={{
                            cursor: "pointer",
                            height: "40px",
                            width: "80px",
                            textAlign: "center",
                            border:
                                selectedBrandsArray.find((item) => item.ART_TYPE === 'OE')
                                    ? "2px solid #cc000b" : "0px solid #CCC"
                            ,
                            marginLeft: "10px",
                        }}>
                        <ImageWithFallback
                            OE={true}
                            src={`${gdcURL}/make_logo/${car_info[0].PC_MFA_ID}.png`}
                            alt={car_info[0].MFA_BRAND}
                            index={101102}
                            fallbackText={car_info[0].MFA_BRAND}
                        />
                    </div>
                )}

                {brands &&
                    [...brands]
                        .sort((a, b) => selectedBrands.includes(b.SUP_ID) - selectedBrands.includes(a.SUP_ID))
                        .map((img, index) => {
                            return (
                                <div
                                    key={`img-sup-brand-${index}`}
                                    onClick={() => {
                                        toggleBrand(
                                            img.SUP_ID,
                                            img.ART_SUP_BRAND.trim().replace(/[\r\n]/g, '').replace(/&/g, '__AMP__'),
                                            'IAM'
                                        );
                                        window.scrollTo(0, 0);
                                    }}
                                    style={{
                                        cursor: 'pointer',
                                        height: '40px',
                                        width: '80px',
                                        textAlign: 'center',
                                        border: selectedBrands.includes(img.SUP_ID)
                                            ? '2px solid #cc000b'
                                            : '0px solid #CCC',
                                    }}
                                >
                                    <ImageWithFallback
                                        src={`${gdcURL}/sup-logo/${img.SUP_LOGO_NAME}`}
                                        alt={img.ART_SUP_BRAND}
                                        index={index}
                                        fallbackText={img.ART_SUP_BRAND}
                                        OE={false}
                                    />
                                </div>
                            );
                        })}

            </Carousel>
        </div>
        return divs;
    }

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 200) {
                setSticky(true);
            } else {
                setSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className='row'>

            <div className='col-md-12'>
                <h2 className="mt-2" style={{ color: '#132530', fontFamily: 'Montserrat, Arial, sans-serif', fontSize: '22px', fontWeight: '500', lineHeight: '24px' }}>
                    {slug && slug.split("-").slice(0, -1).join(" ")} {car_info && car_info[0] && car_info[0].TYPEL} {car_info && car_info[0] && car_info[0].sr_label}
                </h2>

                <span className="mt-2"
                    style={{
                        color: '#132530',
                        fontFamily: 'Montserrat, Arial, sans-serif',
                        fontSize: '14px',
                        fontWeight: '500',
                        lineHeight: '24px'
                    }}
                >
                    {t('best_department_for', { 'department': (slug && slug.split("-").slice(0, -1).join(" ")), 'car': car_info && car_info[0] && car_info[0].TYPEL })}
                </span>


                <div>

                    {/* {isSticky &&
                        <div className="row">
                            <div className="col-4" style={{
                                color: '#59666e',
                                fontFamily: 'Montserrat, Arial, sans-serif',
                                fontSize: '12px',
                                fontWeight: '500',
                                lineHeight: '2',
                                display: 'flex',
                                alignItems: 'center',
                                // justifyContent: 'flex-end',
                                width: '100%',
                                paddingRight: '3%'
                            }}>

                                {t('best_department_for', { 'department': (slug && slug.split("-").slice(0, -1).join(" ")), 'car': car_info && car_info[0] && car_info[0].TYPEL })}

                            </div>
                            <div className="col-8">
                                {brands && <BrandsOptions />}
                            </div>
                        </div>
                    } */}

                    <div className={""}>
                        {brands && <BrandsTags />}
                        {brands && <BrandsOptions />}
                    </div>

                    <div className="row justify-content-center">
                        {loading && (
                            <div className="mt-5">
                                <center>
                                    <Spinner />
                                </center>
                            </div>
                        )}
                    </div>



                    {localStorage.getItem("pc_id") && (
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
                                                    background: "#f8f9fa", // light gray background
                                                    borderRadius: "10px",
                                                    padding: "8px 8px",
                                                    minWidth: "220px",
                                                    border: selectedPositions.includes(position.position) ? "2px solid #007bff" : "none"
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
                                {parts.length > 0 && t('total_items', { total: TotalParts ? TotalParts : 0 })}
                            </div>
                            <div className="row pb-4">
                                {parts && parts.length > 0 && parts.map((part, index) => {

                                    var part_slug =
                                        slugify(`${part.PRODUCT_GROUP}`.toLowerCase()) +
                                        "-" +
                                        slugify(`${part.ART_SEARCH_NUMBER}`.toLowerCase()) +
                                        "-" +
                                        str_id +
                                        "-" +
                                        slugify(`${part.SUP_ID}`.toLowerCase()) +
                                        "-" +
                                        slugify(`${part.ART_ID}`.toLowerCase());
                                    var partImg = part.MEDIA_SOURCE ? `${gdcURL}/images/${part.MEDIA_SOURCE}` : `${apiURL}/public/placeholder_category.jpeg`
                                    return (part.VD_QTY > 0 &&
                                        <PartsHorizontalCard
                                            key={`r-part-id-${part.ART_ID}-${index}`}
                                            partImg={partImg}
                                            criteria={part.ARTICLE_CRITERIA}
                                            url={part.ART_TYPE === 'OENumber' ? `/OE-Spare-Parts/Details/${part_slug}` : `/Spare-Parts/Details/${part_slug}`}
                                            id={part.ART_ID}
                                            title={part.PRODUCT_GROUP}
                                            number={part.ART_ARTICLE_NR}
                                            price={part.VD_PRICE ?? 0}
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
                                        />
                                    );

                                })}
                            </div>
                        </div>
                    )}


                    <div className="w-75">
                        <div className="col-lg-12 d-flex justify-content-center">
                            {TotalPages > 1 &&
                                <div className="text-center mb-2">
                                    <button
                                        className="btn btn-dark pl-5 pr-5 pt-3 pb-3"
                                        style={{ fontSize: '12px' }}
                                        onClick={() => {
                                            LoadMoreParts();
                                        }}
                                    >
                                        <i className="fas fa-redo mr-2"></i> {t('load_more')}
                                    </button>
                                </div>
                            }

                            {TotalPages > 1 && (
                                <div className="pagination-container">
                                    <nav aria-label="Page navigation">
                                        <ul style={{ color: '#0d1f2a' }} className="pagination justify-content-center">

                                            <li className={`page-item ${page === 0 && 'disabled'}`}>
                                                <button
                                                    className="page-link"
                                                    onClick={() => handlePageChange(page - 1)}
                                                    disabled={page === 0}
                                                >
                                                    <i style={{ fontSize: '12px' }} className="fas fa-arrow-left"></i>
                                                </button>
                                            </li>

                                            {Array.from({ length: TotalPages }, (_, i) => (
                                                <li
                                                    key={i}
                                                    className={`page-item ${page === i && 'active'}`}
                                                >
                                                    <button
                                                        className="page-link"
                                                        onClick={() => handlePageChange(i)}
                                                    >
                                                        {i + 1}
                                                    </button>
                                                </li>
                                            ))}

                                            <li className={`page-item ${page === TotalPages - 1 && 'disabled'}`}>
                                                <button
                                                    className="page-link"
                                                    onClick={() => handlePageChange(page + 1)}
                                                    disabled={page === TotalPages - 1}
                                                >
                                                    <i style={{ fontSize: '12px' }} className="fas fa-arrow-right color-dark"></i>
                                                </button>
                                            </li>

                                        </ul>
                                    </nav>
                                </div>
                            )}
                        </div>
                    </div>



                </div>
            </div>

        </div>
    )
}

export default SelectedCarAFM


const ImageWithFallback = ({ src, index, alt, fallbackText, OE }) => {
    const [imgError, setImgError] = useState(false);

    const handleError = () => {
        setImgError(true);
    };
    const fallbackStyle = {
        textAlign: "center",
        fontSize: "10px",
        padding: "10px",
        wordBreak: "break-word",
        maxWidth: "90%",
    };

    const containerStyle = {
        position: "relative",
        width: "100%",
        height: "30px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    };
    return (
        <div style={containerStyle}>
            {imgError ? (
                <div style={fallbackStyle}>{fallbackText}</div>
            ) : (
                <img
                    draggable="false"
                    style={{
                        height: "30px",
                        margin: "auto",
                        float: "none",
                        marginTop: OE === false ? "5px" : 0,
                    }}
                    key={`img-part-${index}`}
                    src={src}
                    alt={alt}
                    onError={handleError}
                />
            )}
        </div>
    );
};