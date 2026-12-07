import { FiChevronDown, FiChevronUp, FiCheck, FiFilter } from "react-icons/fi";
import "../CarBatteries/Batteries.css";

const FILTER_OPTIONS = [
    { key: "capacity", title: "Capacity" },
    { key: "viscosity", title: "Grade" },
    { key: "specification", title: "Specification" },
    { key: "manufacture_brands", title: "Manufacture Brands" },
];

const getApiFilterValue = (item) => {
    if (item === null || item === undefined) return "";
    if (typeof item === "object") {
        return item?.value?.toString()?.trim() || "";
    }
    return item?.toString()?.trim();
};

const getFilterOptions = (apiFilters, key) => {
    const values = apiFilters?.[key] || [];
    return [...new Set(values.map(getApiFilterValue).filter(Boolean))];
};

const FilterAccordion = ({ title, openAccordion, toggleAccordion, children }) => {
    const isOpen = openAccordion === title;

    return (
        <div className="filter-accordion">
            <div
                className="filter-accordion-header"
                onClick={() => toggleAccordion(title)}
            >
                <span>{title}</span>
                {isOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
            </div>

            {isOpen && <div className="filter-accordion-body">{children}</div>}
        </div>
    );
};

const FilterOption = ({ label, checked, onChange, stock }) => {
    const hasStock =
        stock !== null && stock !== undefined && stock !== "" && stock !== false;

    return (
        <label className="filter-option">
            <input type="checkbox" checked={checked} onChange={onChange} />
            <span title={label}>
                {label}
                {hasStock && (
                    <span className="ml-1 text-muted">({stock})</span>
                )}
            </span>
            {checked && <FiCheck size={12} className="filter-option-check" />}
        </label>
    );
};

const OilLubesFilters = ({
    products,
    apiFilters,
    tempFilters,
    openAccordion,
    filtersLoading,
    getProductName,
    getProductId,
    toggleAccordion,
    toggleFilter,
    toggleSidebarBrand,
    applyFilters,
    clearFilters,
}) => {
    const hasProducts = Array.isArray(products) && products.length > 0;
    const hasBrands =
        Array.isArray(apiFilters?.brands) && apiFilters.brands.length > 0;

    return (
        <div className="mt-2 border p-4">
            <h5 className="d-flex align-items-center mb-3">
                <FiFilter className="mr-2" /> Filters
            </h5>

            {hasProducts && (
                <FilterAccordion
                    title="Product"
                    openAccordion={openAccordion}
                    toggleAccordion={toggleAccordion}
                >
                    {products.map((product, idx) => {
                        const productName = getProductName(product);
                        const productId = getProductId(product);

                        if (!productName || productId === null) return null;

                        const isSelected = (
                            tempFilters.product_names || []
                        ).includes(productName);

                        const stock =
                            product?.total_stock ??
                            product?.TOTAL_STOCK ??
                            product?.VD_QTY ??
                            product?.STOCK_QTY;

                        return (
                            <FilterOption
                                key={`product-${productId}-${idx}-${productName}`}
                                label={productName}
                                checked={isSelected}
                                onChange={() =>
                                    toggleFilter("product_names", productName)
                                }
                                stock={stock}
                            />
                        );
                    })}
                </FilterAccordion>
            )}

            {hasBrands && (
                <FilterAccordion
                    title="Brands"
                    openAccordion={openAccordion}
                    toggleAccordion={toggleAccordion}
                >
                    {apiFilters.brands.map((brand, idx) => {
                        const brandName = brand.BRAND_NAME;
                        const supId = Number(brand.SUP_ID);

                        if (!brandName) return null;

                        const isChecked = (tempFilters.brands || []).some(
                            (b) =>
                                Number(b?.SUP_ID) === supId &&
                                b?.BRAND_NAME === brandName
                        );

                        return (
                            <FilterOption
                                key={`brand-${supId}-${brandName}-${idx}`}
                                label={brandName}
                                checked={isChecked}
                                onChange={() => toggleSidebarBrand(brand)}
                                stock={brand?.total_stock}
                            />
                        );
                    })}
                </FilterAccordion>
            )}

            {FILTER_OPTIONS.map((opt) => {
                const values = getFilterOptions(apiFilters, opt.key);
                if (!values || values.length === 0) return null;

                return (
                    <FilterAccordion
                        key={opt.key}
                        title={opt.title}
                        openAccordion={openAccordion}
                        toggleAccordion={toggleAccordion}
                    >
                        {values.map((val) => (
                            <FilterOption
                                key={`${opt.key}-${val}`}
                                label={val}
                                checked={(tempFilters[opt.key] || []).includes(
                                    val
                                )}
                                onChange={() => toggleFilter(opt.key, val)}
                            />
                        ))}
                    </FilterAccordion>
                );
            })}

            <div className="mt-3">
                <button
                    className="btn btn-primary btn-block"
                    onClick={applyFilters}
                    disabled={filtersLoading}
                >
                    Apply Filters
                </button>
                <button
                    className="btn btn-outline-secondary btn-block mt-2"
                    onClick={clearFilters}
                    disabled={filtersLoading}
                >
                    Clear Filters
                </button>
            </div>
        </div>
    );
};

export default OilLubesFilters;