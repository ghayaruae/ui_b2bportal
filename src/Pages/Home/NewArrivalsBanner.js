
import React, {
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import Slider from "react-slick";
import { useNavigate } from "react-router-dom";

import { axiosGet } from "../../Apis/axiosMethods";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../../styles/NewArrivalsBanner.css";

import { ConfigContext } from "../../Context/ConfigContext";

const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "gif", "webp"];
const VIDEO_EXTENSIONS = ["mp4", "webm", "ogg"];

const NewArrivalsBanner = () => {
    const { vehicleType } = useContext(ConfigContext);

    const navigate = useNavigate();

    const sliderRef = useRef(null);
    const videoRefs = useRef([]);

    const [banners, setBanners] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0);

    // Fetch banners
    useEffect(() => {
        let cancelled = false;

        const getBanners = async () => {
            try {
                const response = await axiosGet(
                    "/Dashboard/GetHomeDashboardBanners",
                    {
                        status: 2,
                        vehicleType: Number(vehicleType),
                    }
                );

                if (cancelled) return;

                if (response?.data?.success) {
                    const data = Array.isArray(response.data.data)
                        ? response.data.data
                        : [];

                    setBanners(data);
                    setActiveIndex(0);
                }
            } catch (error) {
                if (!cancelled) {
                    console.error("New Arrivals Banner Error:", error);
                }
            }
        };

        getBanners();

        return () => {
            cancelled = true;
        };
    }, [vehicleType]);

    // Get file extension
    const getFileExtension = useCallback((url) => {
        if (!url) return "";

        return url.split("?")[0].split(".").pop().toLowerCase();
    }, []);

    // Check whether banners contain videos
    const hasVideo = useMemo(
        () =>
            banners.some((banner) =>
                VIDEO_EXTENSIONS.includes(
                    getFileExtension(
                        banner.business_home_banner_path_url
                    )
                )
            ),
        [banners, getFileExtension]
    );

    // Pause videos
    const pauseVideos = useCallback(() => {
        videoRefs.current.forEach((video) => {
            if (video) {
                video.pause();
            }
        });
    }, []);

    // Play active video and pause inactive videos
    useEffect(() => {
        videoRefs.current.forEach((video, index) => {
            if (!video) return;

            if (index === activeIndex) {
                video.play().catch(() => {});
            } else {
                video.pause();
                video.currentTime = 0;
            }
        });
    }, [activeIndex]);

    // Cleanup videos
    useEffect(() => {
        return () => {
            videoRefs.current.forEach((video) => {
                if (video) {
                    video.pause();
                    video.removeAttribute("src");
                    video.load();
                }
            });
        };
    }, []);

    // Slider settings
    const settings = useMemo(
        () => ({
            dots: banners.length > 1,
            infinite: banners.length > 1 && !hasVideo,
            autoplay: banners.length > 1,
            autoplaySpeed: 5000,
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            speed: 500,
            adaptiveHeight: false,
            pauseOnHover: true,
            pauseOnFocus: true,

            beforeChange: () => {
                pauseVideos();
            },

            afterChange: (index) => {
                setActiveIndex(
                    banners.length ? index % banners.length : 0
                );
            },
        }),
        [banners.length, hasVideo, pauseVideos]
    );

    // Handle banner click
    const handleBannerClick = useCallback(
        (link) => {
            if (!link) return;

            if (link.startsWith("/")) {
                navigate(link);
            } else {
                window.open(link, "_self");
            }
        },
        [navigate]
    );

    if (!banners.length) return null;

    const nextIndex = (activeIndex + 1) % banners.length;

    return (
        <section className="new-arrivals-banner-container">
            <Slider
                ref={sliderRef}
                {...settings}
            >
                {banners.map((banner, index) => {
                    const url = banner.business_home_banner_path_url;

                    const ext = getFileExtension(url);

                    const isActive = index === activeIndex;

                    const shouldLoadImage =
                        isActive || index === nextIndex;

                    const isImage = IMAGE_EXTENSIONS.includes(ext);
                    const isVideo = VIDEO_EXTENSIONS.includes(ext);

                    return (
                        <div
                            className="new-arrivals-banner-slide"
                            key={banner.business_home_banner_id}
                        >
                            {isVideo && (
                                <video
                                    ref={(element) => {
                                        videoRefs.current[index] = element;
                                    }}
                                    src={isActive ? url : undefined}
                                    autoPlay={isActive}
                                    muted
                                    loop
                                    playsInline
                                    preload={isActive ? "auto" : "none"}
                                    onClick={() =>
                                        handleBannerClick(
                                            banner.business_home_banner_link
                                        )
                                    }
                                />
                            )}

                            {isImage && (
                                <img
                                    src={shouldLoadImage ? url : undefined}
                                    alt={`New arrivals banner ${index + 1}`}
                                    loading={isActive ? "eager" : "lazy"}
                                    fetchPriority={isActive ? "high" : "auto"}
                                    decoding="async"
                                    onClick={() =>
                                        handleBannerClick(
                                            banner.business_home_banner_link
                                        )
                                    }
                                />
                            )}
                        </div>
                    );
                })}
            </Slider>
        </section>
    );
};

export default NewArrivalsBanner;
