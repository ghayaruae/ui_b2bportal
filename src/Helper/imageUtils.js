// const DEFAULT_IMAGE_URL = "https://business.ghayar.com/assets/images/Logo/coming_soon.jpeg";
// const PLACEHOLDER_IMAGE_URL = "https://placehold.co/100x100/FFFFFF/FFFFFF/png";

// const failedUrls = new Set();

// const preloadImage = new Image();
// preloadImage.src = DEFAULT_IMAGE_URL;

// const preloadPlaceholder = new Image();
// preloadPlaceholder.src = PLACEHOLDER_IMAGE_URL;

// export const handleCategoryImageError = ({ currentTarget }) => {
//     currentTarget.onerror = null;
//     failedUrls.add(currentTarget.src);
//     currentTarget.src = DEFAULT_IMAGE_URL;
// };

// export const handlePlaceholderImageError = ({ currentTarget }) => {
//     currentTarget.onerror = null;
//     failedUrls.add(currentTarget.src);
//     currentTarget.src = PLACEHOLDER_IMAGE_URL;
// };

// const getFallbackUrl = (fallback) => {
//     if (fallback === 'default') return DEFAULT_IMAGE_URL;
//     if (fallback === 'placeholder') return PLACEHOLDER_IMAGE_URL;
//     return fallback || PLACEHOLDER_IMAGE_URL;
// };

// /**
//  * Determines whether a category node is a top-level B2B department.
//  * Sub-categories (STR_ID_PARENT !== null or STR_LEVEL > 1) use GDC images.
//  */
// export const isTopLevelDepartment = (item) => {
//     if (!item) return false;
//     const isRootParent = item.STR_ID_PARENT === null || item.STR_ID_PARENT === undefined;
//     const isLevelOne = item.STR_LEVEL === undefined || item.STR_LEVEL === null || Number(item.STR_LEVEL) === 1;
//     return isRootParent && isLevelOne;
// };

// /**
//  * Returns the image src for a category, checking our failure cache first.
//  * If the URL has previously failed, returns the fallback immediately
//  * (avoiding a 404 + onError round-trip entirely).
//  *
//  * @param {string} gdcURL - Base URL for the category images API
//  * @param {string|number} strId - Category STR_ID
//  * @param {string} fallback - Which fallback to use: 'default', 'placeholder', or custom URL
//  * @returns {string} The image URL to use
//  */
// export const getCategoryImageSrc = (gdcURL, strId, fallback = 'default') => {
//     if (!strId) {
//         return getFallbackUrl(fallback);
//     }
//     const originalUrl = `${gdcURL}/category-images/600x600/${strId}`;
//     if (failedUrls.has(originalUrl)) {
//         return getFallbackUrl(fallback);
//     }
//     return originalUrl;
// };

// /**
//  * Resolves the appropriate image source for a category node:
//  * - Top-level B2B departments use their B2B str_image_url if valid, falling back to GDC.
//  * - Sub-categories always use GDC category images directly.
//  */
// export const getDepartmentImageSrc = (item, gdcURL, fallback = 'placeholder') => {
//     if (!item?.STR_ID) {
//         return getFallbackUrl(fallback);
//     }
//     if (isTopLevelDepartment(item) && item.str_image_url && !failedUrls.has(item.str_image_url)) {
//         return item.str_image_url;
//     }
//     return getCategoryImageSrc(gdcURL, item.STR_ID, fallback);
// };

// /**
//  * Error handler for top-level department images:
//  * caches the failed B2B department URL and falls back to GDC first before placeholder/default.
//  */
// export const handleDepartmentImageError = (item, gdcURL, fallback = 'placeholder') => ({ currentTarget }) => {
//     const failedSrc = currentTarget.src;
//     if (failedSrc) {
//         failedUrls.add(failedSrc);
//     }

//     const gdcSrc = item?.STR_ID ? `${gdcURL}/category-images/600x600/${item.STR_ID}` : null;
//     if (gdcSrc && failedSrc !== gdcSrc && !failedUrls.has(gdcSrc)) {
//         currentTarget.src = gdcSrc;
//         return;
//     }

//     currentTarget.onerror = null;
//     currentTarget.src = getFallbackUrl(fallback);
// };

// export { DEFAULT_IMAGE_URL, PLACEHOLDER_IMAGE_URL };





const DEFAULT_IMAGE_URL ="https://business.ghayar.com/assets/images/Logo/coming_soon.jpeg";
const PLACEHOLDER_IMAGE_URL ="https://placehold.co/100x100/FFFFFF/FFFFFF/png";

const failedUrls = new Set();

const preloadImage = new Image();
preloadImage.src = DEFAULT_IMAGE_URL;

const preloadPlaceholder = new Image();
preloadPlaceholder.src = PLACEHOLDER_IMAGE_URL;


// --------------------------------------------------
// Image Error Handlers
// --------------------------------------------------

export const handleCategoryImageError = ({ currentTarget }) => {
    if (!currentTarget) return;

    const failedSrc = currentTarget.src;

    if (failedSrc) {
        failedUrls.add(failedSrc);
    }

    currentTarget.onerror = null;
    currentTarget.src = DEFAULT_IMAGE_URL;
};


export const handlePlaceholderImageError = ({ currentTarget }) => {
    if (!currentTarget) return;

    const failedSrc = currentTarget.src;

    if (failedSrc) {
        failedUrls.add(failedSrc);
    }

    currentTarget.onerror = null;
    currentTarget.src = PLACEHOLDER_IMAGE_URL;
};


// --------------------------------------------------
// Fallback Resolver
// --------------------------------------------------

const getFallbackUrl = (fallback) => {
    if (fallback === "default") {
        return DEFAULT_IMAGE_URL;
    }

    if (fallback === "placeholder") {
        return PLACEHOLDER_IMAGE_URL;
    }

    return fallback || PLACEHOLDER_IMAGE_URL;
};


// --------------------------------------------------
// Category Helpers
// --------------------------------------------------

export const isTopLevelDepartment = (item) => {
    if (!item) return false;

    const isRootParent =
        item.STR_ID_PARENT === null ||
        item.STR_ID_PARENT === undefined;

    const isLevelOne =
        item.STR_LEVEL === undefined ||
        item.STR_LEVEL === null ||
        Number(item.STR_LEVEL) === 1;

    return isRootParent && isLevelOne;
};


// --------------------------------------------------
// Get Category Image
// All categories use str_image_url
// --------------------------------------------------

export const getCategoryImageSrc = (
    gdcURL,
    strId,
    fallback = "default",
    item = null
) => {
    const fallbackUrl = getFallbackUrl(fallback);

    const imageUrl =
        item?.str_image_url ||
        item?.STR_IMAGE_URL ||
        null;

    if (!imageUrl) {
        return fallbackUrl;
    }

    if (failedUrls.has(imageUrl)) {
        return fallbackUrl;
    }

    return imageUrl;
};


// --------------------------------------------------
// Get Department Image
// Uses str_image_url for parent and child categories
// --------------------------------------------------

export const getDepartmentImageSrc = (
    item,
    gdcURL,
    fallback = "placeholder"
) => {
    const fallbackUrl = getFallbackUrl(fallback);

    if (!item) {
        return fallbackUrl;
    }

    const imageUrl =
        item.str_image_url ||
        item.STR_IMAGE_URL ||
        null;

    if (!imageUrl) {
        return fallbackUrl;
    }

    if (failedUrls.has(imageUrl)) {
        return fallbackUrl;
    }

    return imageUrl;
};


// --------------------------------------------------
// Department Image Error Handler
// No GDC fallback; uses configured fallback directly
// --------------------------------------------------

export const handleDepartmentImageError = (
    item,
    gdcURL,
    fallback = "placeholder"
) => ({ currentTarget }) => {
    if (!currentTarget) return;

    const failedSrc = currentTarget.src;

    if (failedSrc) {
        failedUrls.add(failedSrc);
    }

    currentTarget.onerror = null;
    currentTarget.src = getFallbackUrl(fallback);
};


// --------------------------------------------------
// Exports
// --------------------------------------------------

export {
    DEFAULT_IMAGE_URL,
    PLACEHOLDER_IMAGE_URL,
};
