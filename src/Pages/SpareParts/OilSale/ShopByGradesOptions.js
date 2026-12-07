import React, { useEffect, useRef } from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "./ShopByGradesOptions.css";

let lastCarouselSlide = 0;

const ShopByGradesOptions = ({
    shopByGrades = [],
    onGradeSelect,
    selectedGrades = [],
}) => {
    const carouselRef = useRef(null);
    const hasRestoredSlide = useRef(false);
    const isRestoring = useRef(false);

    const prevGradesCountRef = useRef(Array.isArray(selectedGrades) ? selectedGrades.length : 0);

    const responsive = {
        ultrawide: {
            breakpoint: { max: 10000, min: 1600 },
            items: 11,
            slidesToSlide: 3,
        },
        desktop: {
            breakpoint: { max: 1599, min: 1024 },
            items: 8,
            slidesToSlide: 3,
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 4,
            slidesToSlide: 2,
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 3,
            slidesToSlide: 1,
        },
    };

    const grades = Array.isArray(shopByGrades) ? shopByGrades : [];

    const handleAfterChange = (previousSlide, carouselState) => {
        if (!hasRestoredSlide.current) return;
        if (isRestoring.current) return;

        const slide =
            typeof carouselState === "number"
                ? carouselState
                : carouselState?.currentSlide;

        if (typeof slide === "number") {
            lastCarouselSlide = slide;
        }
    };

    // Restore slide on (re)mount.
    useEffect(() => {
        if (hasRestoredSlide.current) return;

        const maxSlide = Math.max(0, grades.length - 1);
        const targetSlide = Math.min(lastCarouselSlide, maxSlide);

        hasRestoredSlide.current = true;

        if (targetSlide <= 0) return;

        isRestoring.current = true;

        let rafId;
        let attempts = 0;
        const MAX_ATTEMPTS = 30;

        const finish = () => {
            setTimeout(() => {
                isRestoring.current = false;
            }, 60);
        };

        const restore = () => {
            const carousel = carouselRef.current;
            if (carousel && typeof carousel.goToSlide === "function") {
                try {
                    carousel.goToSlide(targetSlide, { dontAnimate: true });
                } catch {
                    try {
                        carousel.goToSlide(targetSlide);
                    } catch {
                        /* ignore */
                    }
                }
                finish();
                return;
            }
            attempts += 1;
            if (attempts < MAX_ATTEMPTS) {
                rafId = requestAnimationFrame(restore);
            } else {
                isRestoring.current = false;
            }
        };

        rafId = requestAnimationFrame(restore);

        return () => {
            cancelAnimationFrame(rafId);
            isRestoring.current = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // ✅ Reset the carousel back to slide 0 whenever filters are cleared
    // (brand selected / clear-all-filters → selectedGrades becomes empty).
    // User's requirement: "reset hoga agar filter tu starting me hi rehna".
    useEffect(() => {
        const wasSelected = prevGradesCountRef.current > 0;
        const isNowEmpty = selectedGrades.length === 0;

        if (wasSelected && isNowEmpty) {
            lastCarouselSlide = 0;
            const carousel = carouselRef.current;
            if (carousel && typeof carousel.goToSlide === "function") {
                try {
                    carousel.goToSlide(0, { dontAnimate: true });
                } catch {
                    try {
                        carousel.goToSlide(0);
                    } catch {
                        /* ignore */
                    }
                }
            }
        }

        prevGradesCountRef.current = selectedGrades.length;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedGrades.length]);

    const ButtonGroup = ({ next, previous, ...rest }) => {
        const {
            carouselState: { currentSlide },
        } = rest;

        return (
            <div className="carousel-button-group">
                <button
                    type="button"
                    style={{
                        padding: "2px 6px",
                        position: "absolute",
                        left: 0,
                        top: "12px",
                        marginLeft: "-40px",
                    }}
                    className={`btn btn-outline-dark btn-sm ${currentSlide === 0 ? "disable" : ""
                        }`}
                    onClick={() => previous()}
                >
                    <i className="fas fa-chevron-left" />
                </button>

                <button
                    type="button"
                    style={{
                        padding: "2px 6px",
                        position: "absolute",
                        right: 0,
                        top: "12px",
                        marginRight: "-30px",
                    }}
                    className="btn btn-outline-dark btn-sm"
                    onClick={() => next()}
                >
                    <i className="fas fa-chevron-right" />
                </button>
            </div>
        );
    };

    if (!grades.length) return null;

    return (
        <div className="grade-carousel-wrapper prevent-select">
            <Carousel
                ref={carouselRef}
                afterChange={handleAfterChange}
                arrows={false}
                renderButtonGroupOutside={grades.length > 8}
                customButtonGroup={<ButtonGroup />}
                responsive={responsive}
                swipeable
                draggable
                showDots={false}
                infinite={false}
                autoPlay={false}
                keyBoardControl
                customTransition="transform 800ms cubic-bezier(0.22, 1, 0.36, 1)"
                transitionDuration={800}
                containerClass="grade-carousel-container"
                itemClass="grade-carousel-item-padding"
            >
                {grades.map((grade, index) => (
                    <div
                        key={`${grade.value}-${index}`}
                        className="grade-carousel-item-wrapper"
                    >
                        {/* <button
                            type="button"
                            className={`grade-carousel-item ${selectedGrades?.includes(grade.value) ? "active" : ""
                                }`}
                            onClick={() => onGradeSelect?.(grade.value)}
                        >
                            {grade.value} ({grade.stock_available_qty || 0})
                        </button> */}

                        <button
                            type="button"
                            className={`grade-carousel-item ${selectedGrades?.includes(grade.value) ? "active" : ""
                                }`}
                            onClick={() => onGradeSelect?.(grade.value)}
                        >
                            {grade.value?.match(/^\d+\s*&\s*\d+/)?.[0] || grade.value} ({grade.stock_available_qty ?? 0})
                        </button>

                    </div>
                ))}
            </Carousel>
        </div>
    );
};

export default ShopByGradesOptions;