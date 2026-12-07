// import Slider from "./Slider";
// import CustomerSupport from "../../Components/Home/CustomerSupport/CustomerSupport";
// import Makes from "./Makes";
// import Sections from "../SpareParts/Catelog/Sections";
// import useIsMobile from "../../Helper/useIsMobile";
// import MobSection from "../SpareParts/Catelog/MobSection";
// import { Helmet } from "react-helmet";
// import ShopByBrands from "./ShopByBrands";
// import MembershipPolicy from "./MembershipPolicy";
// import RedeemOfferSlider from "./RedeemOfferSlider";
// import NewArrivalsBanner from "./NewArrivalsBanner";
// import OsscaBanner from "./OsscaBanner";
// import ShopByOEBrands from "./ShopByOEBrands";
// import { useContext, useEffect } from "react";
// import { ConfigContext } from "../../Context/ConfigContext";
// import UpcomingRedeemOffer from "./UpcomingRedeemOffer/UpcomingRedeemOffer";
// import { useParams } from "react-router-dom";

// const Home = () => {
//     const isMobile = useIsMobile();
//     const { currency, setVehicleType, setShowLoginPopup } = useContext(ConfigContext);

//     const { type } = useParams();

//     useEffect(() => {
//         const vehicleType = type === "1" ? 1 : 0;

//         localStorage.removeItem("vehicle_type");
//         setVehicleType(vehicleType);
//         localStorage.setItem("vehicle_type", String(vehicleType));
//     }, [type, setVehicleType]);


//     useEffect(() => {
//         const navigationEntry =
//             performance.getEntriesByType("navigation")[0];

//         if (navigationEntry?.type === "reload") {
//             const token = localStorage.getItem("token");
//             const businessId = Number(
//                 localStorage.getItem("business_id")
//             );

//             if (
//                 token &&
//                 Number.isInteger(businessId) &&
//                 businessId > 0
//             ) {
//                 setShowLoginPopup(true);
//             }
//         }
//     }, [setShowLoginPopup]);

//     return (
//         <div>
//             <Helmet>
//                 <title>Ghayar Spare Parts - Your Trusted Auto Parts Supplier in UAE</title>
//                 <meta charset="UTF-8" />
//                 <meta name="viewport" content="width=device-width, initial-scale=1" />
//                 <meta name="format-detection" content="telephone=no" />
//                 <meta name="csrf-token" content="VeV893Poy3i5QHyNChCCGZVxaFTw34sv7Rd61d3X" />
//                 <meta name="robots" content="index, follow" />
//                 <meta name="description" content="Ghayar LLC - Leading supplier of genuine car parts in UAE. Fast delivery across Dubai, Abu Dhabi & KSA. Shop now for quality spare parts with flexible returns." />
//                 <meta name="keywords" content="car parts UAE, spare parts Dubai, auto parts Abu Dhabi, vehicle parts KSA, genuine car parts, auto components UAE, car maintenance parts, car repair parts" />
//                 <meta property="og:image" content="https://business.ghayar.com/assets/images/Logo/car7_transparent_powered_by.png" />
//                 <meta property="og:title" content="Ghayar LLC - Your Trusted Auto Parts Supplier in UAE" />
//                 <meta property="og:description" content="Ghayar LLC - Leading supplier of genuine car parts in UAE. Fast delivery across Dubai, Abu Dhabi & KSA. Shop now for quality spare parts with flexible returns." />
//                 <meta property="og:url" content="https://ghayar.com/" />
//                 <meta name="google-site-verification" content="sqbHPE0JL6KdK0P-oI0unVHXTA2jxGM9cebO3qfkyqE" />
//                 <meta property="twitter:title" content="Ghayar LLC - Your Trusted Auto Parts Supplier in UAE" />
//                 <meta property="twitter:description" content="Ghayar LLC - Leading supplier of genuine car parts in UAE. Fast delivery across Dubai, Abu Dhabi & KSA. Shop now for quality spare parts with flexible returns." />
//                 <meta property="twitter:url" content="https://ghayar.com/" />
//                 <link rel="canonical" href="https://ghayar.com/" />
//             </Helmet>

//             <Slider />
//             <OsscaBanner />
//             <ShopByBrands />

//             {(currency || "").toLowerCase() !== "usd" && (
//                 <UpcomingRedeemOffer />
//             )}
//             <NewArrivalsBanner />
//             <ShopByOEBrands />

//             {isMobile ? (<MobSection />) : (
//                 <Sections from={true} />
//             )}

//             <section className="f">
//                 <Makes />
//             </section>

//             <CustomerSupport />

//             {(currency || "").toLowerCase() !== "usd" && (
//                 <>
//                     <MembershipPolicy />
//                     <RedeemOfferSlider />
//                 </>
//             )}
//         </div>
//     );
// };

// export default Home;



import Slider from "./Slider";
import CustomerSupport from "../../Components/Home/CustomerSupport/CustomerSupport";
import Makes from "./Makes";
import Sections from "../SpareParts/Catelog/Sections";
import useIsMobile from "../../Helper/useIsMobile";
import MobSection from "../SpareParts/Catelog/MobSection";
import { Helmet } from "react-helmet";
import ShopByBrands from "./ShopByBrands";
import MembershipPolicy from "./MembershipPolicy";
import RedeemOfferSlider from "./RedeemOfferSlider";
import NewArrivalsBanner from "./NewArrivalsBanner";
import OsscaBanner from "./OsscaBanner";
import ShopByOEBrands from "./ShopByOEBrands";
import { useContext, useEffect } from "react";
import { ConfigContext } from "../../Context/ConfigContext";
import UpcomingRedeemOffer from "./UpcomingRedeemOffer/UpcomingRedeemOffer";
import { useParams, useLocation } from "react-router-dom";
import HeroSection from "./HeroSection/HeroSection";
import BannerSlider from "./Banners/BannerSlider";
import DiscountBanner from "./DiscountBanners/DiscountBanner";

const Home = () => {
    const isMobile = useIsMobile();

    const {
        currency,
        setShowLoginPopup,
        setVehicleType
    } = useContext(ConfigContext);

    const { type } = useParams();
    const location = useLocation();

    // Vehicle Type
    // useEffect(() => {
    //     const vehicleType = type === "1" ? 1 : 0;

    //     localStorage.removeItem("vehicle_type");
    //     setVehicleType(vehicleType);
    //     localStorage.setItem("vehicle_type", String(vehicleType));
    // }, [type, setVehicleType]);

    // Login popup on home page refresh
    useEffect(() => {
        const navigationEntry =
            performance.getEntriesByType("navigation")[0];

        if (navigationEntry?.type === "reload") {
            const token = localStorage.getItem("token");
            const businessId = Number(
                localStorage.getItem("business_id")
            );

            if (
                token &&
                Number.isInteger(businessId) &&
                businessId > 0
            ) {
                setShowLoginPopup(true);
            }
        }
    }, [setShowLoginPopup]);

    // Check popup whenever user enters Home page
    useEffect(() => {
        const token = localStorage.getItem("token");
        const businessId = Number(
            localStorage.getItem("business_id")
        );

        if (
            token &&
            Number.isInteger(businessId) &&
            businessId > 0
        ) {
            setShowLoginPopup(true);
        }
    }, [location.pathname, setShowLoginPopup]);

    return (
        <div>
            <Helmet>
                <title>Ghayar Spare Parts - Your Trusted Auto Parts Supplier in UAE</title>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="format-detection" content="telephone=no" />
                <meta name="csrf-token" content="VeV893Poy3i5QHyNChCCGZVxaFTw34sv7Rd61d3X" />
                <meta name="robots" content="index, follow" />
                <meta name="description" content="Ghayar LLC - Leading supplier of genuine car parts in UAE. Fast delivery across Dubai, Abu Dhabi & KSA. Shop now for quality spare parts with flexible returns." />
                <meta name="keywords" content="car parts UAE, spare parts Dubai, auto parts Abu Dhabi, vehicle parts KSA, genuine car parts, auto components UAE, car maintenance parts, car repair parts" />
                <meta property="og:image" content="https://business.ghayar.com/assets/images/Logo/car7_transparent_powered_by.png" />
                <meta property="og:title" content="Ghayar LLC - Your Trusted Auto Parts Supplier in UAE" />
                <meta property="og:description" content="Ghayar LLC - Leading supplier of genuine car parts in UAE. Fast delivery across Dubai, Abu Dhabi & KSA. Shop now for quality spare parts with flexible returns." />
                <meta property="og:url" content="https://ghayar.com/" />
                <meta name="google-site-verification" content="sqbHPE0JL6KdK0P-oI0unVHXTA2jxGM9cebO3qfkyqE" />
                <meta property="twitter:title" content="Ghayar LLC - Your Trusted Auto Parts Supplier in UAE" />
                <meta property="twitter:description" content="Ghayar LLC - Leading supplier of genuine car parts in UAE. Fast delivery across Dubai, Abu Dhabi & KSA. Shop now for quality spare parts with flexible returns." />
                <meta property="twitter:url" content="https://ghayar.com/" />
                <link rel="canonical" href="https://ghayar.com/" />
            </Helmet>

            <DiscountBanner />

            {/* <HeroSection /> */}
            <BannerSlider />

            {/* <Slider /> */}
            <ShopByBrands />
            <OsscaBanner />

            {(currency || "").toLowerCase() !== "usd" && (<UpcomingRedeemOffer />)}

            <ShopByOEBrands />
            {isMobile ? (<MobSection />) : (<Sections from={true} />)}
            <NewArrivalsBanner />
            <section className="f"><Makes />            </section>
            <CustomerSupport />
            {(currency || "").toLowerCase() !== "usd" && (
                <>
                    <MembershipPolicy />
                    <RedeemOfferSlider />
                </>
            )}
        </div>
    );
};

export default Home;
