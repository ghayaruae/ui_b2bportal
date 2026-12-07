
import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const useScrollRestoration = () => {
    const location = useLocation();
    const navigationType = useNavigationType();
    const restoringRef = useRef(false);

    useEffect(() => {
        window.history.scrollRestoration = "manual";

        const scrollKey = `scroll_${location.key}`;
        const savedPosition = sessionStorage.getItem(scrollKey);

        let observer;
        let restoring = false;

        const targetPosition =
            navigationType === "POP" && savedPosition !== null
                ? Number(savedPosition)
                : 0;

        const saveScroll = () => {
            if (!restoring) {
                sessionStorage.setItem(
                    scrollKey,
                    window.scrollY.toString()
                );
            }
        };

        const restoreScroll = () => {
            if (!restoring) return;

            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;

            if (maxScroll >= targetPosition) {
                window.scrollTo(0, targetPosition);

                if (Math.abs(window.scrollY - targetPosition) <= 2) {
                    restoring = false;
                    restoringRef.current = false;

                    observer?.disconnect();
                    return;
                }
            } else {
                window.scrollTo(0, maxScroll);
            }
        };

        const cancelRestoration = () => {
            if (!restoring) return;

            restoring = false;
            restoringRef.current = false;

            observer?.disconnect();
            saveScroll();
        };

        restoring = targetPosition > 0;
        restoringRef.current = restoring;

        if (restoring) {
            observer = new ResizeObserver(restoreScroll);

            observer.observe(document.documentElement);

            if (document.body) {
                observer.observe(document.body);
            }

            restoreScroll();
        } else {
            window.scrollTo(0, 0);
        }

        window.addEventListener("scroll", saveScroll, { passive: true });
        window.addEventListener("wheel", cancelRestoration, { passive: true });
        window.addEventListener("touchstart", cancelRestoration, { passive: true });
        window.addEventListener("pointerdown", cancelRestoration, { passive: true });

        return () => {
            if (!restoring) {
                saveScroll();
            }

            observer?.disconnect();

            window.removeEventListener("scroll", saveScroll);
            window.removeEventListener("wheel", cancelRestoration);
            window.removeEventListener("touchstart", cancelRestoration);
            window.removeEventListener("pointerdown", cancelRestoration);
        };

    }, [location.key, navigationType]);
};

export default useScrollRestoration;
