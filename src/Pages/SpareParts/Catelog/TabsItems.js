
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import slugify from "slugify";
import { handleCategoryImageError } from "../../../Helper/imageUtils";
import "./TabsItems.css";

const TabsItems = ({ subs = [], title, STR_ID, modalStatus }) => {
    const [selectedCategories, setSelectedCategories] = useState([]);

    const dir = localStorage.getItem("dir");
    const navigate = useNavigate();

    useEffect(() => {
        setSelectedCategories(subs || []);
    }, [subs, title, STR_ID, modalStatus]);

    const removeDuplicates = (arr = []) => {
        const seen = new Set();

        return arr.filter((item) => {
            const key = item.STR_ID || item.STR_NODE_NAME;

            if (seen.has(key)) return false;

            seen.add(key);
            return true;
        });
    };

    const getCategoryItems = (parent) => {
        const children = removeDuplicates(parent.children || []);

        if (!children.length) {
            return [parent];
        }

        return children.flatMap((child) => {
            const subChildren = removeDuplicates(child.children || []);

            return subChildren.length ? subChildren : [child];
        });
    };

    const SectionHeader = ({ text }) => (
        <div className="tabs-section-header" dir={dir}>
            <span className="tabs-section-accent" />

            <h4 title={text}>
                {text}
            </h4>

            <span className="tabs-section-line" />
        </div>
    );

    const ItemTab = ({ item, sectionTitle }) => (
        <div
            className="tabs-category-item"
            dir={dir}
            onClick={() => {
                window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                });

                navigate(
                    localStorage.getItem("pc_id")
                        ? `/Spare-Parts/${slugify(item.STR_NODE_NAME)}-${item.STR_ID}`
                        : `/Spare-Parts/Spare-Parts-nocar/${item.STR_ID}/${slugify(item.STR_NODE_NAME)}`
                );
            }}
        >
            {/* Title space is reserved for every card */}
            <div className="tabs-category-title-slot">
                {sectionTitle ? (
                    <SectionHeader text={sectionTitle} />
                ) : null}
            </div>

            <div className="tabs-category-card">
                <div className="tabs-category-image">
                    <img
                        src={
                            item?.str_image_url ||
                            "https://placehold.co/100x100/FFFFFF/FFFFFF/png"
                        }
                        alt={item.STR_NODE_NAME}
                        loading="lazy"
                        onError={handleCategoryImageError}
                    />
                </div>

                <p title={item.STR_NODE_NAME}>
                    {item.STR_NODE_NAME}
                </p>
            </div>
        </div>
    );

    // Flatten all parent categories into one global card list.
    const allCategories = removeDuplicates(selectedCategories).flatMap(
        (parent) => {
            const items = getCategoryItems(parent);

            return items.map((item, index) => ({
                item,
                sectionTitle:
                    index === 0 ? parent.STR_NODE_NAME : "",
            }));
        }
    );

    return (
        <div className="container-fluid tabs-items-container">
            <div className="tabs-parent-grid">
                {allCategories.map(({ item, sectionTitle }, index) => (
                    <ItemTab
                        key={item.STR_ID || `${item.STR_NODE_NAME}-${index}`}
                        item={item}
                        sectionTitle={sectionTitle}
                    />
                ))}
            </div>
        </div>
    );
};

export default TabsItems;
