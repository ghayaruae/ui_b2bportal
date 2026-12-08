// import { useContext, useEffect, useRef, useState } from "react";
// import { ConfigContext } from "../../../Context/ConfigContext";
// import TabsItems from "./TabsItems";
// import { getCategoryImageSrc, handlePlaceholderImageError } from "../../../Helper/imageUtils";

// const Tabs = ({ p_subs, p_title, p_STR_ID, p_index, from, }) => {

//     var fromi = 0;
//     var itemIndex = 0;

//     const { treeCategories } = useContext(ConfigContext);

//     const divRef = useRef(null);
//     const [showModal, setShowModal] = useState(false);
//     const [limit] = useState(from ? true : false);

//     const scrollToTop = (event) => {
//         const element = event.currentTarget;
//         window.scrollTo({
//             top: element.offsetTop,
//             behavior: "smooth",
//         });
//     };

//     useEffect(() => {
//         if (p_subs !== null && p_title !== null && p_STR_ID) {
//             handleShowMenu(p_subs, p_title, p_STR_ID, p_index);
//             const section = document.getElementById('sec-' + p_STR_ID);
//             if (section) {
//                 section.scrollIntoView({ behavior: 'smooth' });
//             }
//         }
//     }, [p_STR_ID])

//     const handleShowMenu = (subs, title, STR_ID, index) => {
//         setSelectedCategoryName(title);
//         setSelectedCategories(subs);
//         setSelectedCategoryID(STR_ID)
//         setShowModal(false);
//         toggleActiveTab(STR_ID, index);
//     }

//     const [selectedCategories, setSelectedCategories] = useState([]);
//     const [selectedCategoryName, setSelectedCategoryName] = useState("...");
//     const [selectedCategoryID, setSelectedCategoryID] = useState(0);
//     const [activeTab, setActiveTab] = useState("")
//     const [activeTabMenu, setActiveTabMenu] = useState("")
//     const dir = localStorage.getItem('dir');

//     const toggleActiveTab = (tabName, tabitemindex) => {
//         if (activeTab === tabName) {
//             setActiveTab("")
//             setActiveTabMenu("")
//         } else {
//             setActiveTab(tabName)
//             setActiveTabMenu(tabitemindex)
//         }
//     }

//     const handleClickOutside = (event) => {
//         if (divRef.current && !divRef.current.contains(event.target)) {
//             setActiveTab("")
//             setActiveTabMenu("")
//         }
//     };

//     useEffect(() => {
//         document.addEventListener('mousedown', handleClickOutside);
//         return () => {
//             document.removeEventListener('mousedown', handleClickOutside);
//         };
//     }, []);

//     return (
//         <div ref={divRef} >
//             {
//                 treeCategories &&
//                 treeCategories.length > 0
//                 &&
//                 Array.from({ length: limit ? 2 : Math.ceil(treeCategories.length / 6) }).map((_, index) => {
//                     fromi = fromi + 6;

//                     return <div className="row justify-content-center" dir={dir} key={`pp-${Math.random() * 6000}`}>
//                         <ul className="nav nav-tabs nav-border-top nav-border-top-primary" role="tablist">
//                             {
//                                 treeCategories && Array.from({ length: 6 }).map((_, ii) => {

//                                     if (!treeCategories[itemIndex]) {
//                                         itemIndex++;
//                                         return <div></div>;
//                                     }

//                                     var item = treeCategories[itemIndex];
//                                     itemIndex++;

//                                     return <div
//                                         className="text-center sectiontab"
//                                         style={{
//                                             width: '200px',
//                                             textAlign: 'center',
//                                             zIndex: 90
//                                         }}
//                                         key={`section-tabs-${item.STR_ID}-${Math.random() * 1000}`}
//                                         id={`sec-${item.STR_ID}`}
//                                     >
//                                         <li
//                                             onClick={scrollToTop}
//                                             style={activeTab === item.STR_ID ?
//                                                 {
//                                                     borderTop: '1px solid #cc000b',
//                                                     borderLeft: '1px solid #cc000b',
//                                                     borderRight: '1px solid #cc000b',
//                                                     borderBottom: '1px solid #FFF',
//                                                     backgroundColor: '#FFFFFF',
//                                                     zIndex: 100
//                                                 }
//                                                 :
//                                                 {}
//                                             }
//                                             role="presentation"
//                                         >
//                                             <a
//                                                 onClick={() => handleShowMenu(item.children, item.STR_NODE_NAME, item.STR_ID, index)}
//                                                 data-bs-toggle="tab"
//                                                 href="#nav-border-top-home"
//                                                 role="tab"
//                                                 aria-selected="false"
//                                                 tabIndex={-1}
//                                             >
//                                                 <div style={{ height: '200px', width: '200px', }}>
//                                                     <img
//                                                         alt={item.STR_NODE_NAME}
//                                                         loading="lazy"
//                                                         onError={handlePlaceholderImageError}
//                                                         src={item?.str_image_url ? item?.str_image_url : "https://placehold.co/100x100/FFFFFF/FFFFFF/png"}
//                                                         style={{ margin: 'auto', width: '400px' }} />
//                                                 </div>
//                                                 <div className="card-text text-center pl-2 pr-2 mb-1" style={{ height: '70px' }}>
//                                                     <span style={{ fontFamily: 'Montserrat,Arial,sans-serif', fontSize: '17px', fontWeight: 500, color: '#032f4a' }}>{item.STR_NODE_NAME}  </span>
//                                                 </div>
//                                             </a>
//                                         </li>
//                                     </div>
//                                 })
//                             }
//                         </ul>
//                         <div
//                             className="w-100"
//                             style={activeTabMenu === index ?
//                                 {
//                                     marginTop: '-5px',
//                                     border: '1px solid #cc000b',
//                                     zIndex: 10,
//                                     backgroundColor: '#FFF',
//                                     padding: '20px'
//                                 }
//                                 :
//                                 { display: 'none' }}
//                         >
//                             <TabsItems
//                                 subs={selectedCategories}
//                                 title={selectedCategoryName}
//                                 STR_ID={selectedCategoryID}
//                                 modalStatus={showModal}
//                             />
//                         </div>
//                     </div>
//                 })
//             }
//         </div>
//     )
// }

// export default Tabs



import { useContext, useEffect, useRef, useState } from "react";
import { ConfigContext } from "../../../Context/ConfigContext";
import TabsItems from "./TabsItems";

const Tabs = ({ p_subs, p_title, p_STR_ID, p_index, from }) => {
    const { treeCategories, gdcURL } = useContext(ConfigContext);

    const divRef = useRef(null);

    const [showModal, setShowModal] = useState(false);
    const [limit] = useState(from ? true : false);
    const [itemsPerRow, setItemsPerRow] = useState(6);

    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedCategoryName, setSelectedCategoryName] = useState("...");
    const [selectedCategoryID, setSelectedCategoryID] = useState(0);
    const [activeTab, setActiveTab] = useState("");
    const [activeTabMenu, setActiveTabMenu] = useState("");

    const dir = localStorage.getItem("dir");

    // Responsive category count
    useEffect(() => {
        const updateItemsPerRow = () => {
            const width = window.innerWidth;

            if (width >= 1920) {
                setItemsPerRow(8);
            } else if (width >= 1600) {
                setItemsPerRow(7);
            } else if (width >= 1200) {
                setItemsPerRow(6);
            } else if (width >= 992) {
                setItemsPerRow(5);
            } else if (width >= 768) {
                setItemsPerRow(4);
            } else if (width >= 576) {
                setItemsPerRow(3);
            } else {
                setItemsPerRow(2);
            }
        };

        updateItemsPerRow();

        window.addEventListener("resize", updateItemsPerRow);

        return () => {
            window.removeEventListener("resize", updateItemsPerRow);
        };
    }, []);

    const scrollToTop = (event) => {
        const element = event.currentTarget;

        window.scrollTo({
            top: element.offsetTop,
            behavior: "smooth",
        });
    };

    useEffect(() => {
        if (p_subs !== null && p_title !== null && p_STR_ID) {
            handleShowMenu(p_subs, p_title, p_STR_ID, p_index);

            const section = document.getElementById("sec-" + p_STR_ID);

            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }
    }, [p_STR_ID]);

    const toggleActiveTab = (tabName, tabitemindex) => {
        if (activeTab === tabName) {
            setActiveTab("");
            setActiveTabMenu("");
        } else {
            setActiveTab(tabName);
            setActiveTabMenu(tabitemindex);
        }
    };

    const handleShowMenu = (subs, title, STR_ID, index) => {
        setSelectedCategoryName(title);
        setSelectedCategories(subs);
        setSelectedCategoryID(STR_ID);
        setShowModal(false);
        toggleActiveTab(STR_ID, index);
    };

    const handleClickOutside = (event) => {
        if (divRef.current && !divRef.current.contains(event.target)) {
            setActiveTab("");
            setActiveTabMenu("");
        }
    };

    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    if (!treeCategories || treeCategories.length === 0) {
        return null;
    }

    const totalRows = limit
        ? 2
        : Math.ceil(treeCategories.length / itemsPerRow);

    return (
        <div ref={divRef}>
            {Array.from({ length: totalRows }).map((_, index) => {
                const startIndex = index * itemsPerRow;

                const rowItems = treeCategories.slice(
                    startIndex,
                    startIndex + itemsPerRow
                );

                return (
                    <div
                        className="row justify-content-center"
                        dir={dir}
                        key={`pp-${index}`}
                        style={{ margin: "10px" }}
                    >
                        <ul className="nav nav-tabs nav-border-top nav-border-top-primary w-100 justify-content-center">
                            {rowItems.map((item) => (
                                <div
                                    className="text-center sectiontab"
                                    style={{
                                        flex: `0 0 ${100 / itemsPerRow}%`,
                                        maxWidth: `${100 / itemsPerRow}%`,
                                        textAlign: "center",
                                        zIndex: 90,
                                    }}
                                    key={`section-tabs-${item.STR_ID}`}
                                    id={`sec-${item.STR_ID}`}
                                >
                                    <li
                                        onClick={scrollToTop}
                                        style={
                                            activeTab === item.STR_ID
                                                ? {
                                                    borderTop: "1px solid #cc000b",
                                                    borderLeft: "1px solid #cc000b",
                                                    borderRight: "1px solid #cc000b",
                                                    borderBottom: "1px solid #FFF",
                                                    backgroundColor: "#FFFFFF",
                                                    zIndex: 100,
                                                }
                                                : {}
                                        }
                                        role="presentation"
                                    >
                                        <a
                                            onClick={() =>
                                                handleShowMenu(
                                                    item.children,
                                                    item.STR_NODE_NAME,
                                                    item.STR_ID,
                                                    index
                                                )
                                            }
                                            data-bs-toggle="tab"
                                            href="#nav-border-top-home"
                                            role="tab"
                                            aria-selected="false"
                                            tabIndex={-1}
                                        >
                                            <div
                                                style={{
                                                    height: "200px",
                                                    width: "100%",
                                                }}
                                            >
                                                <img
                                                    alt={item.STR_NODE_NAME}
                                                    loading="lazy"
                                                    // src={item?.str_image_url}
                                                    src={localStorage.getItem("pc_id") ? `${gdcURL}/category-images/600x600/${item?.STR_ID}` : item?.str_image_url}
                                                    style={{
                                                        margin: "auto",
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "contain",
                                                    }}
                                                />
                                            </div>

                                            <div
                                                className="card-text text-center pl-2 pr-2 mb-1"
                                                style={{
                                                    height: "70px",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        fontFamily: "Montserrat,Arial,sans-serif",
                                                        fontSize: "17px",
                                                        fontWeight: 500,
                                                        color: "#032f4a",
                                                    }}
                                                >
                                                    {item.STR_NODE_NAME}
                                                </span>
                                            </div>
                                        </a>
                                    </li>
                                </div>
                            ))}
                        </ul>

                        <div
                            className="w-100"
                            style={
                                activeTabMenu === index
                                    ? {
                                        marginTop: "-5px",
                                        border: "1px solid #cc000b",
                                        zIndex: 10,
                                        backgroundColor: "#FFF",
                                        padding: "20px",
                                    }
                                    : { display: "none" }
                            }
                        >
                            <TabsItems
                                subs={selectedCategories}
                                title={selectedCategoryName}
                                STR_ID={selectedCategoryID}
                                modalStatus={showModal}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Tabs;
