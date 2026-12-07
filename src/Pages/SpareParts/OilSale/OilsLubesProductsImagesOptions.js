
// import React from "react";

// const getProductPTId = (product) => {
//     if (!product || typeof product !== "object") return null;

//     const raw = product?.PT_ID;

//     if (raw === null || raw === undefined || raw === "") return null;

//     const numeric = Number(raw);
//     return Number.isNaN(numeric) ? null : numeric;
// };

// const OilsLubesProductsImagesOptions = ({
//     products = [],
//     onProductSelect,
//     selectedProductName = "",
//     selectedProductId = null,
// }) => {
//     const productList = Array.isArray(products) ? products : [];

//     if (!productList.length) return null;

//     return (
//         <div
//             className="prevent-select"
//             style={{
//                 display: "grid",
//                 gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
//                 gap: "6px",
//                 width: "100%",
//             }}
//         >
//             {productList.slice(0, 14).map((product, index) => {
//                 const productId = getProductPTId(product);

//                 const isSelected =
//                     (
//                         selectedProductId !== null &&
//                         selectedProductId !== undefined &&
//                         productId === Number(selectedProductId)
//                     ) ||
//                     (
//                         selectedProductName &&
//                         selectedProductName === product.ART_PRODUCT_NAME
//                     );

//                 return (
//                     <div
//                         key={productId ?? index}
//                         onClick={() => onProductSelect?.(product)}
//                         style={{
//                             display: "flex",
//                             alignItems: "center",
//                             gap: "4px",
//                             background: isSelected ? "#fff5f5" : "#f8f9fa",
//                             border: isSelected
//                                 ? "1.5px solid #cc000b"
//                                 : "1px solid #e5e5e5",
//                             borderRadius: "5px",
//                             padding: "4px",
//                             minWidth: 0,
//                             height: "40px",
//                             cursor: "pointer",
//                             boxSizing: "border-box",
//                         }}
//                     >
//                         <img
//                             src={product.image}
//                             alt={product.position || ""}
//                             style={{
//                                 width: "28px",
//                                 height: "28px",
//                                 objectFit: "contain",
//                                 flexShrink: 0,
//                             }}
//                         />

//                         <span
//                             style={{
//                                 fontSize: "9px",
//                                 fontWeight: "500",
//                                 color: "#0d1f2a",
//                                 lineHeight: "12px",
//                                 overflow: "hidden",
//                                 minWidth: 0,
//                             }}
//                         >
//                             {product.position}
//                         </span>
//                     </div>
//                 );
//             })}
//         </div>
//     );
// };

// export default OilsLubesProductsImagesOptions;


import React from "react";
import "./OilsLubesProductsImagesOptions.css";

const getProductPTId = (product) => {
    if (!product || typeof product !== "object") return null;
    const raw = product?.PT_ID;
    if (raw === null || raw === undefined || raw === "") return null;
    const numeric = Number(raw);
    return Number.isNaN(numeric) ? null : numeric;
};

const OilsLubesProductsImagesOptions = ({
    products = [],
    onProductSelect,
    selectedProductName = "",
    selectedProductId = null,
}) => {
    const productList = Array.isArray(products) ? products : [];
    if (!productList.length) return null;

    return (
        <div className="products-grid prevent-select">
            {productList.slice(0, 14).map((product, index) => {
                const productId = getProductPTId(product);
                const isSelected =
                    (selectedProductId !== null &&
                        selectedProductId !== undefined &&
                        productId === Number(selectedProductId)) ||
                    (selectedProductName &&
                        selectedProductName === product.ART_PRODUCT_NAME);

                return (
                    <div
                        key={productId ?? index}
                        onClick={() => onProductSelect?.(product)}
                        className={`product-option ${isSelected ? "selected" : ""}`}
                    >
                        <img src={product.image} alt={product.position || ""} />
                        <span>{product.position}</span>
                    </div>
                );
            })}
        </div>
    );
};

export default OilsLubesProductsImagesOptions;