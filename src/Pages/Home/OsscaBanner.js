import {
    useEffect,
    useState,
    useMemo,
    useCallback,
    useRef,
    useContext,
} from "react";

import { useNavigate } from "react-router-dom";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { axiosGet } from "../../Apis/axiosMethods";
import "../../styles/OsscaBanner.css";
import { ConfigContext } from "../../Context/ConfigContext";

const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "gif", "webp"];
const VIDEO_EXTENSIONS = ["mp4", "webm", "ogg"];

const OsscaBanner = () => {
    const navigate = useNavigate();

    const { vehicleType } = useContext(ConfigContext);

    const sliderRef = useRef(null);
    const videoRefs = useRef({});

    const [banner, setBanner] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0);

    // Fetch banners
    const getBanners = useCallback(async (signal) => {
        try {
            const response = await axiosGet(
                "/Dashboard/GetHomeDashboardBanners",
                {
                    status: 1,
                    vehicleType: Number(vehicleType),
                },
                { signal }
            );

            if (response?.data?.success) {
                setBanner(
                    Array.isArray(response?.data?.data)
                        ? response.data.data
                        : []
                );
            }
        } catch (error) {
            if (
                error?.name !== "CanceledError" &&
                error?.name !== "AbortError"
            ) {
                console.error("Banner Error:", error);
            }
        }
    }, [vehicleType]);

    useEffect(() => {
        const controller = new AbortController();

        getBanners(controller.signal);

        return () => {
            controller.abort();
        };
    }, [getBanners]);

    // Get file extension
    const getFileExtension = (url) => {
        if (!url) return "";

        return url
            .split("?")[0]
            .split(".")
            .pop()
            .toLowerCase();
    };

    // Handle banner click
    const handleBannerClick = (link) => {
        if (!link) return;

        if (link.startsWith("/")) {
            navigate(link);
        } else {
            window.open(link, "_self");
        }
    };

    // Pause inactive videos
    const pauseInactiveVideos = useCallback((currentIndex) => {
        Object.entries(videoRefs.current).forEach(
            ([index, video]) => {
                if (!video) return;

                if (Number(index) !== currentIndex) {
                    video.pause();
                    video.currentTime = 0;
                }
            }
        );
    }, []);

    // Slider settings
    const settings = useMemo(
        () => ({
            dots: true,
            infinite: banner.length > 1,
            autoplay: banner.length > 1,
            autoplaySpeed: 14000,
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            speed: 500,
            waitForAnimate: true,
            adaptiveHeight: false,
            pauseOnHover: true,
            pauseOnFocus: true,

            beforeChange: (oldIndex, newIndex) => {
                pauseInactiveVideos(newIndex);
            },

            afterChange: (index) => {
                setActiveIndex(index);
                pauseInactiveVideos(index);
            },
        }),
        [banner.length, pauseInactiveVideos]
    );

    // Reset slider when banners change
    useEffect(() => {
        setActiveIndex(0);

        if (sliderRef.current) {
            sliderRef.current.slickGoTo(0, true);
        }
    }, [banner.length]);

    // Play active video and pause inactive videos
    useEffect(() => {
        const activeVideo = videoRefs.current[activeIndex];

        Object.entries(videoRefs.current).forEach(
            ([index, video]) => {
                if (!video) return;

                if (Number(index) !== activeIndex) {
                    video.pause();
                }
            }
        );

        if (activeVideo) {
            activeVideo.play().catch(() => {});
        }
    }, [activeIndex, banner]);

    // Cleanup videos
    useEffect(() => {
        return () => {
            Object.values(videoRefs.current).forEach((video) => {
                if (video) {
                    video.pause();
                    video.removeAttribute("src");
                    video.load();
                }
            });
        };
    }, []);

    if (!banner.length) return null;

    return (
        <section className="container-fluid ossca-banner-container">
            <Slider
                ref={sliderRef}
                {...settings}
            >
                {banner.map((item, index) => {
                    const url = item.business_home_banner_path_url;

                    const ext = getFileExtension(url);

                    const isActive = index === activeIndex;

                    const isImage = IMAGE_EXTENSIONS.includes(ext);

                    const isVideo = VIDEO_EXTENSIONS.includes(ext);

                    return (
                        <div
                            key={item.business_home_banner_id}
                            className="ossca-banner-slide"
                        >
                            {isImage && (
                                <img
                                    src={url}
                                    alt={`Ghayar banner ${index + 1}`}
                                    loading={isActive ? "eager" : "lazy"}
                                    fetchPriority={isActive ? "high" : "auto"}
                                    decoding="async"
                                    width="1920"
                                    height="250"
                                    onClick={() =>
                                        handleBannerClick(
                                            item.business_home_banner_link
                                        )
                                    }
                                />
                            )}

                            {isVideo && (
                                <video
                                    ref={(element) => {
                                        if (element) {
                                            videoRefs.current[index] = element;
                                        } else {
                                            delete videoRefs.current[index];
                                        }
                                    }}
                                    src={isActive ? url : undefined}
                                    autoPlay={isActive}
                                    muted
                                    loop
                                    playsInline
                                    preload="none"
                                    width="1920"
                                    height="250"
                                    onClick={() =>
                                        handleBannerClick(
                                            item.business_home_banner_link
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

export default OsscaBanner;
