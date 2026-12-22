
import { useEffect, useRef, useState } from "react";
import "./CarParallaxVideo.css";

const VIDEO_SRC =
    "/assets/images/resize/top_banner_car_animation_V001.mp4";

const DESKTOP_QUERY = "(min-width: 769px)";

const CarParallaxVideo = ({ enabled }) => {
    const videoRef = useRef(null);
    const zoneRef = useRef(null);

    const [isDesktop, setIsDesktop] = useState(
        () => window.matchMedia(DESKTOP_QUERY).matches
    );

    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const media = window.matchMedia(DESKTOP_QUERY);
        const update = () => setIsDesktop(media.matches);

        media.addEventListener("change", update);

        return () => media.removeEventListener("change", update);
    }, []);

    const show = enabled && isDesktop && !failed;

    useEffect(() => {
        const video = videoRef.current;
        const zone = zoneRef.current;

        if (!show || !video || !zone) return;

        const banner = zone.closest(".uni-car-banner");

        if (!banner) return;

        const finePointer = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let seekFrame = null;
        let pendingProgress = null;
        let isHovering = false;

        const clamp = (value) =>
            Math.max(0, Math.min(1, value));

        const seekToProgress = (progress) => {
            if (!Number.isFinite(video.duration) || !video.duration) {
                pendingProgress = progress;
                return;
            }

            const targetTime =
                progress * Math.max(0, video.duration - 0.05);

            if (Math.abs(video.currentTime - targetTime) < 0.03) {
                return;
            }

            video.currentTime = targetTime;
        };

        const handleMetadata = () => {
            if (pendingProgress !== null) {
                seekToProgress(pendingProgress);
                pendingProgress = null;
            }
        };

        const handleMove = (event) => {
            if (
                !finePointer.matches ||
                reducedMotion.matches ||
                event.pointerType === "touch"
            ) return;

            const rect = zone.getBoundingClientRect();

            const inside =
                event.clientX >= rect.left &&
                event.clientX <= rect.right &&
                event.clientY >= rect.top &&
                event.clientY <= rect.bottom;

            if (!inside) {
                if (isHovering) {
                    isHovering = false;
                    pendingProgress = null;
                    seekToProgress(0);
                }
                return;
            }

            isHovering = true;

            const progress = clamp(
                (event.clientX - rect.left) / rect.width
            );

            pendingProgress = progress;

            if (seekFrame !== null) {
                cancelAnimationFrame(seekFrame);
            }

            seekFrame = requestAnimationFrame(() => {
                seekToProgress(progress);
                seekFrame = null;
            });
        };

        const handleLeave = () => {
            isHovering = false;
            pendingProgress = null;

            if (seekFrame !== null) {
                cancelAnimationFrame(seekFrame);
                seekFrame = null;
            }

            seekToProgress(0);
        };

        video.addEventListener("loadedmetadata", handleMetadata);

        banner.addEventListener("pointermove", handleMove);
        banner.addEventListener("pointerleave", handleLeave);

        video.pause();

        return () => {
            video.removeEventListener("loadedmetadata", handleMetadata);

            banner.removeEventListener("pointermove", handleMove);
            banner.removeEventListener("pointerleave", handleLeave);

            if (seekFrame !== null) {
                cancelAnimationFrame(seekFrame);
            }

            video.pause();
        };
    }, [show]);

    if (!show) return null;

    return (
        <div className="uni-car-banner-visual">
            <video
                ref={videoRef}
                className="uni-car-banner-video"
                src={VIDEO_SRC}
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
                tabIndex={-1}
                onError={() => setFailed(true)}
            />

            <div
                ref={zoneRef}
                className="uni-car-banner-hover-zone"
                aria-hidden="true"
            />
        </div>
    );
};

export default CarParallaxVideo;
