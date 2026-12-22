import React, { useContext, useEffect, useRef, useState } from "react";
import { axiosPost } from "../../Apis/axiosMethods";
import { ConfigContext } from "../../Context/ConfigContext";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PartsHorizontalCard from "../../Components/Cards/PartsHorizontalCard";
import { default_image } from "../../Images";
import slugify from "slugify";
import * as XLSX from "xlsx";

import {
    saveMultiplePartFile,
    getMultiplePartFile,
    deleteMultiplePartFile
} from "../../Helper/MultiplePartSearchStorage";

const API_ENDPOINT = "/Parts/UploadMultiplePartSearch";
const LIMIT = 50;

const MultiPartSearch = () => {
    const fileInputRef = useRef(null);
    const hasRestoredScroll = useRef(false);
    const hasStartedFileRestore = useRef(false);

    const {
        apiHeaderFile,
        vehicleType,
        business_type
    } = useContext(ConfigContext);

    const { t } = useTranslation();
    const location = useLocation();

    const queryParams = new URLSearchParams(location.search);
    const pageFromUrl = Math.max(1, Number(queryParams.get("page")) || 1);

    const [totalParts, setTotalParts] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [totalUploaded, setTotalUploaded] = useState(0);
    const [totalFound, setTotalFound] = useState(0);
    const [totalNotFound, setTotalNotFound] = useState(0);

    const [notFoundParts, setNotFoundParts] = useState([]);

    const [page, setPage] = useState(pageFromUrl);
    const [next, setNext] = useState(false);
    const [prev, setPrev] = useState(false);

    const [parts, setParts] = useState([]);

    const [selectedFile, setSelectedFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isLoadingParts, setIsLoadingParts] = useState(false);

    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // Download Sample
    const downloadSample = () => {
        const csvContent = [
            "PART NUMBER",
            "33526764418",
            "17127799184"
        ].join("\r\n");

        const blob = new Blob(["\uFEFF" + csvContent], {
            type: "text/csv;charset=utf-8;"
        });

        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "Multiple_Part_Search_Sample.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.URL.revokeObjectURL(url);
    };

    // Update URL Page
    const updatePageUrl = (currentPage) => {
        const params = new URLSearchParams(location.search);

        params.set("page", currentPage);

        window.history.replaceState(
            {},
            "",
            `${location.pathname}?${params.toString()}${location.hash}`
        );
    };

    // Validate Excel / CSV Part Numbers
    const validatePartNumbers = async (file) => {
        try {
            const buffer = await file.arrayBuffer();

            const workbook = XLSX.read(buffer, {
                type: "array"
            });

            const sheetName = workbook.SheetNames[0];

            if (!sheetName) {
                return {
                    valid: false,
                    message: "Excel sheet not found."
                };
            }

            const worksheet = workbook.Sheets[sheetName];

            const rows = XLSX.utils.sheet_to_json(worksheet, {
                header: 1,
                defval: "",
                raw: false
            });

            if (!rows.length) {
                return {
                    valid: false,
                    message: "Uploaded file is empty."
                };
            }

            const headerIndex = rows[0].findIndex(
                value =>
                    String(value).replace(/^\uFEFF/, "").trim().toUpperCase() ===
                    "PART NUMBER"
            );

            if (headerIndex === -1) {
                return {
                    valid: false,
                    message: "PART NUMBER column not found in uploaded file."
                };
            }

            const emptyRows = [];

            rows.slice(1).forEach((row, index) => {
                const hasData = row.some(
                    value => String(value ?? "").trim() !== ""
                );

                if (!hasData) return;

                const partNumber = String(
                    row[headerIndex] ?? ""
                ).trim();

                if (!partNumber) {
                    emptyRows.push(index + 2);
                }
            });

            if (emptyRows.length > 0) {
                return {
                    valid: false,
                    message: `PART NUMBER is required in Excel row(s): ${emptyRows.join(", ")}. Please fill all empty part numbers.`
                };
            }

            return {
                valid: true,
                message: ""
            };

        } catch (error) {
            console.error("Part Number Validation Error:", error);

            return {
                valid: false,
                message: "Unable to read uploaded file. Please check your file."
            };
        }
    };

    // Reset Search Data
    const resetSearchData = () => {
        setParts([]);

        setTotalParts(0);
        setTotalPages(0);

        setTotalUploaded(0);
        setTotalFound(0);
        setTotalNotFound(0);

        setNotFoundParts([]);

        setPage(1);
        setNext(false);
        setPrev(false);

        setError("");
        setSuccessMessage("");
    };

    // Upload / Pagination API
    const fetchParts = async (
        file,
        requestedPage = 1,
        isNewUpload = false,
        scrollToTop = true
    ) => {
        if (!file || isUploading || isLoadingParts) return;

        if (isNewUpload) {
            const saved = await saveMultiplePartFile(file);

            if (!saved) {
                setError("Unable to save uploaded file. Please try again.");
                return;
            }

            setIsUploading(true);
            setSelectedFile(file);

            resetSearchData();

            hasRestoredScroll.current = true;
            sessionStorage.removeItem("no_car_page_scroll");

        } else {
            setIsLoadingParts(true);
            setError("");
        }

        const formData = new FormData();

        formData.append("file", file);
        formData.append("vehicleType", vehicleType);
        formData.append("business_type", business_type);
        formData.append("page", requestedPage);
        formData.append("limit", LIMIT);

        try {
            const response = await axiosPost(
                API_ENDPOINT,
                formData,
                apiHeaderFile
            );

            const result = response?.data;

            if (result?.success) {
                setParts(result?.data || []);

                setTotalUploaded(Number(result?.total_uploaded || 0));
                setTotalFound(Number(result?.total_found || 0));
                setTotalNotFound(Number(result?.total_not_found || 0));

                setNotFoundParts(result?.not_found_parts || []);

                setTotalParts(Number(result?.total_records || 0));
                setTotalPages(Number(result?.total_pages || 0));

                setPage(Number(result?.page || requestedPage));

                setNext(Boolean(result?.next));
                setPrev(Boolean(result?.prev));

                setSuccessMessage(
                    isNewUpload
                        ? "File uploaded and parts processed successfully."
                        : ""
                );

                updatePageUrl(Number(result?.page || requestedPage));

                if (scrollToTop) {
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });
                }

            } else {
                setError(
                    result?.message || "Failed to load parts."
                );
            }

        } catch (err) {
            console.error("Multiple Part Search Error:", err);

            setError(
                err?.response?.data?.message ||
                "Something went wrong while processing your file."
            );

        } finally {
            setIsUploading(false);
            setIsLoadingParts(false);
        }
    };

    // Validate File and Upload
    const validateFile = async (file) => {
        setError("");
        setSuccessMessage("");

        if (!file || isUploading || isLoadingParts) return;

        const allowedExtensions = [".xlsx", ".xls", ".csv"];

        const extension = file.name
            .substring(file.name.lastIndexOf("."))
            .toLowerCase();

        if (!allowedExtensions.includes(extension)) {
            setSelectedFile(null);

            setError(
                "Please upload only Excel (.xlsx, .xls) or CSV files."
            );

            return;
        }

        const validation = await validatePartNumbers(file);

        if (!validation.valid) {
            setError(validation.message);
            return;
        }

        fetchParts(file, 1, true);
    };

    // Browse File
    const handleFileChange = (e) => {
        validateFile(e.target.files?.[0]);
        e.target.value = "";
    };

    // Drag & Drop
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        validateFile(e.dataTransfer.files?.[0]);
    };

    // Remove File
    const removeFile = async () => {
        if (isUploading || isLoadingParts) return;

        await deleteMultiplePartFile();

        setSelectedFile(null);

        resetSearchData();

        updatePageUrl(1);

        sessionStorage.removeItem("no_car_page_scroll");

        hasRestoredScroll.current = false;
    };

    // File Size
    const formatFileSize = (bytes) => {
        return bytes < 1024 * 1024
            ? `${(bytes / 1024).toFixed(1)} KB`
            : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    // Pagination
    const handlePageChange = (newPage) => {
        if (
            !selectedFile ||
            newPage < 1 ||
            newPage > totalPages ||
            newPage === page ||
            isUploading ||
            isLoadingParts
        ) {
            return;
        }

        fetchParts(selectedFile, newPage, false);
    };

    // Pagination Numbers
    const getPageNumbers = () => {
        const pages = [];
        const firstVisible = 10;

        if (totalPages <= firstVisible) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }

            return pages;
        }

        for (let i = 1; i <= firstVisible; i++) {
            pages.push(i);
        }

        if (page > firstVisible + 2) {
            pages.push("...");
        }

        const start = Math.max(firstVisible + 1, page - 1);
        const end = Math.min(totalPages - 1, page + 1);

        for (let i = start; i <= end; i++) {
            if (!pages.includes(i)) {
                pages.push(i);
            }
        }

        if (end < totalPages - 1) {
            pages.push("...");
        }

        pages.push(totalPages);

        return pages;
    };

    // Save Scroll Position
    const saveScrollPosition = () => {
        sessionStorage.setItem(
            "no_car_page_scroll",
            window.scrollY.toString()
        );
    };

    // Restore Previously Uploaded File
    useEffect(() => {
        if (hasStartedFileRestore.current) return;

        hasStartedFileRestore.current = true;

        const restoreFile = async () => {
            const savedFile = await getMultiplePartFile();

            if (!savedFile) return;

            setSelectedFile(savedFile);

            fetchParts(
                savedFile,
                pageFromUrl,
                false,
                false
            );
        };

        restoreFile();
    }, []);

    // Restore Scroll Position
    useEffect(() => {
        if (isLoadingParts || !selectedFile) return;

        const savedPosition = sessionStorage.getItem("no_car_page_scroll");

        if (savedPosition === null) return;

        const targetPosition = Number(savedPosition);

        let attempts = 0;
        let animationFrame;

        const restoreScroll = () => {
            window.scrollTo(0, targetPosition);

            attempts++;

            const reachedPosition =
                Math.abs(window.scrollY - targetPosition) <= 2;

            if (reachedPosition || attempts >= 30) {
                hasRestoredScroll.current = true;

                sessionStorage.removeItem("no_car_page_scroll");

                return;
            }

            animationFrame = requestAnimationFrame(restoreScroll);
        };

        animationFrame = requestAnimationFrame(restoreScroll);

        return () => {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [isLoadingParts, selectedFile, parts.length]);

    return (
        <div className="main-container mt-5">
            <div className="container-fluid">

                <div className="row justify-content-center">
                    <div className="col-10">

                        <div className="card shadow-sm border-0">

                            {/* Card Header */}
                            <div className="card-header bg-light py-3">

                                <div className="d-flex justify-content-between align-items-center flex-wrap w-100">

                                    <div>
                                        <h5 className="card-title font-weight-bold mb-0">
                                            ALL YOUR LIST OF REQUIRED ITEMS
                                        </h5>
                                    </div>

                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="card-body">

                                <div className="row justify-content-center">
                                    <div className="col-12">

                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept=".xlsx,.xls,.csv"
                                            className="d-none"
                                            onChange={handleFileChange}
                                            disabled={isUploading || isLoadingParts}
                                        />

                                        {/* Drag & Drop */}
                                        <div
                                            className="rounded text-center p-4 p-md-5"
                                            style={{
                                                border: `2px dashed ${isDragging ? "#cc000b" : "#ced4da"}`,
                                                backgroundColor: isDragging ? "#fff5f5" : "#fff",
                                                cursor: isUploading || isLoadingParts ? "not-allowed" : "pointer",
                                                opacity: isUploading || isLoadingParts ? 0.7 : 1,
                                                transition: "all 0.2s ease",
                                                minHeight: "250px"
                                            }}
                                            onDragOver={(e) => {
                                                e.preventDefault();

                                                if (!isUploading && !isLoadingParts) {
                                                    setIsDragging(true);
                                                }
                                            }}
                                            onDragLeave={(e) => {
                                                e.preventDefault();
                                                setIsDragging(false);
                                            }}
                                            onDrop={handleDrop}
                                            onClick={() => {
                                                if (!isUploading && !isLoadingParts) {
                                                    fileInputRef.current?.click();
                                                }
                                            }}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => {
                                                if (
                                                    !isUploading &&
                                                    !isLoadingParts &&
                                                    (e.key === "Enter" || e.key === " ")
                                                ) {
                                                    e.preventDefault();
                                                    fileInputRef.current?.click();
                                                }
                                            }}
                                        >

                                            <div className="mb-1">
                                                <i
                                                    className="fas fa-cloud-upload-alt text-success"
                                                    style={{
                                                        fontSize: "55px",
                                                    }}
                                                ></i>
                                            </div>

                                            <h5 className="font-weight-bold mb-1">
                                                Drag & Drop your Excel file here
                                            </h5>

                                            <p className="text-muted mb-1">
                                                or click below to browse files
                                            </p>

                                            <button
                                                type="button"
                                                className="btn mb-1 btn-sm btn-primary mr-2"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    downloadSample();
                                                }}
                                            >
                                                <i className="fas fa-download mr-2"></i>
                                                Download Sample
                                            </button>

                                            <div>
                                                <small className="text-muted">
                                                    Supported formats: XLSX, XLS, CSV
                                                </small>
                                            </div>

                                        </div>

                                        {/* Selected File */}
                                        {selectedFile && (
                                            <div className="d-flex align-items-center justify-content-between flex-wrap border rounded p-3 mt-3">

                                                <div className="d-flex align-items-center">
                                                    <i className="fas fa-file-excel text-success fa-2x mr-3"></i>

                                                    <div>
                                                        <div className="font-weight-bold">
                                                            {selectedFile.name}
                                                        </div>

                                                        <small className="text-muted">
                                                            {formatFileSize(selectedFile.size)}
                                                        </small>
                                                    </div>
                                                </div>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger mt-2 mt-md-0"
                                                    disabled={isUploading || isLoadingParts}
                                                    onClick={removeFile}
                                                >
                                                    <i className="fas fa-trash-alt mr-1"></i>
                                                    Remove
                                                </button>

                                            </div>
                                        )}

                                        {/* Uploading */}
                                        {isUploading && (
                                            <div className="alert alert-info mt-3 mb-0">
                                                <span className="spinner-border spinner-border-sm mr-2"></span>
                                                Uploading and processing {selectedFile?.name}...
                                            </div>
                                        )}

                                        {/* Pagination Loading */}
                                        {isLoadingParts && (
                                            <div className="alert alert-info mt-3 mb-0">
                                                <span className="spinner-border spinner-border-sm mr-2"></span>
                                                Loading page {page}...
                                            </div>
                                        )}

                                        {/* Error */}
                                        {error && (
                                            <div className="alert alert-danger mt-3 mb-0">
                                                <i className="fas fa-exclamation-circle mr-2"></i>
                                                {error}
                                            </div>
                                        )}

                                        {/* Success */}
                                        {successMessage && (
                                            <div className="alert alert-success mt-3 mb-0">
                                                <i className="fas fa-check-circle mr-2"></i>
                                                {successMessage}
                                            </div>
                                        )}

                                    </div>
                                </div>

                                {/* Upload Summary */}
                                {selectedFile && !isUploading && totalUploaded > 0 && (
                                    <div className="row justify-content-center mt-1">
                                        <div className="col-12">

                                            <div className="card border-0 shadow-sm">
                                                <div className="card-body">

                                                    <h6 className="font-weight-bold mb-1">
                                                        <i className="fas fa-chart-pie mr-2 text-primary"></i>
                                                        Upload Summary
                                                    </h6>

                                                    <div className="row mb-1">

                                                        {/* Total Uploaded */}
                                                        <div className="col-12 col-md-4">
                                                            <div className="border rounded p-3">
                                                                <div className="text-muted small">
                                                                    Total Uploaded
                                                                </div>

                                                                <h3 className="font-weight-bold mb-0">
                                                                    {totalUploaded}
                                                                </h3>
                                                            </div>
                                                        </div>

                                                        {/* Found */}
                                                        <div className="col-12 col-md-4">
                                                            <div
                                                                className="border rounded p-3"
                                                                style={{
                                                                    background: "#f0fff5",
                                                                    borderColor: "#c3e6cb"
                                                                }}
                                                            >
                                                                <div className="text-success small">
                                                                    Parts Found
                                                                </div>

                                                                <h3 className="font-weight-bold text-success mb-0">
                                                                    {totalFound}
                                                                </h3>
                                                            </div>
                                                        </div>

                                                        {/* Not Found */}
                                                        <div className="col-12 col-md-4">
                                                            <div
                                                                className="border rounded p-3"
                                                                style={{
                                                                    background: "#fff5f5",
                                                                    borderColor: "#f5c6cb"
                                                                }}
                                                            >
                                                                <div className="text-danger small">
                                                                    Parts Not Found
                                                                </div>

                                                                <h3 className="font-weight-bold text-danger mb-0">
                                                                    {totalNotFound}
                                                                </h3>
                                                            </div>
                                                        </div>

                                                    </div>

                                                    {/* Missing Part Numbers */}
                                                    {notFoundParts.length > 0 ? (

                                                        <div
                                                            className="rounded p-3"
                                                            style={{
                                                                background: "#fff8f8",
                                                                border: "1px solid #f5c6cb"
                                                            }}
                                                        >

                                                            <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">

                                                                <h6 className="font-weight-bold text-danger mb-0">
                                                                    <i className="fas fa-exclamation-circle mr-2"></i>
                                                                    Not Found Part Numbers
                                                                </h6>

                                                                <span className="badge badge-danger">
                                                                    {notFoundParts.length} Missing
                                                                </span>

                                                            </div>

                                                            <div
                                                                className="d-flex flex-wrap"
                                                                style={{
                                                                    gap: "8px",
                                                                    maxHeight: "180px",
                                                                    overflowY: "auto"
                                                                }}
                                                            >

                                                                {notFoundParts.map((partNumber, index) => (
                                                                    <span
                                                                        key={`${partNumber}-${index}`}
                                                                        className="badge badge-light border text-danger p-2"
                                                                        style={{
                                                                            fontSize: "12px",
                                                                            fontWeight: 600
                                                                        }}
                                                                    >
                                                                        {partNumber}
                                                                    </span>
                                                                ))}

                                                            </div>

                                                        </div>

                                                    ) : (

                                                        <div className="alert alert-success mb-0 mt-2">
                                                            <i className="fas fa-check-circle mr-2"></i>
                                                            All uploaded part numbers have matching parts.
                                                        </div>

                                                    )}

                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                )}

                                {/* Parts Section */}
                                {selectedFile && !isUploading && (
                                    <div className="row justify-content-center">

                                        <div className="col-12 pt-4">

                                            {totalParts > 0 && (
                                                <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">

                                                    <h6 className="font-weight-bold mb-2">
                                                        {t("total_items", {
                                                            total: totalParts
                                                        })}
                                                    </h6>

                                                </div>
                                            )}

                                            <div className="row no-car-products-row">
                                                <div className="col-12">

                                                    {parts.length > 0 ? (

                                                        parts.map((part, index) => {

                                                            const partImg = part.MEDIA_SOURCE || default_image;

                                                            const productSlug = slugify((part?.ART_PRODUCT_NAME || "-").replace(/,/g, "").toLowerCase());
                                                            const oePartSlug = `${slugify(productSlug.toLowerCase())}-` + `${slugify(`${part.ART_SEARCH_NUMBER}`.toLowerCase())}/` + `${part?.ART_SUP_BRAND}`;

                                                            const partSlug = `${productSlug}-${part.ART_SEARCH_NUMBER}-${part?.ART_SUP_ID}`;
                                                            const price = business_type === 1 ? Number(part?.stock_bg_price ?? 0).toFixed(2) : Number(part?.stock_bb_price ?? 0).toFixed(2);

                                                            return (
                                                                <div
                                                                    key={`part-${part.ART_ID}-${index}`}
                                                                >
                                                                    <PartsHorizontalCard
                                                                        partImg={partImg}
                                                                        criteria={part.ARTICLE_CRITERIA_JSON}
                                                                        url={part.ART_TYPE === "OENumber" ? `/OE-Spare-Parts/Details/${oePartSlug}` : `/Spare-Parts/Details/${partSlug}`}
                                                                        id={part.ART_ID}
                                                                        title={part?.ART_PRODUCT_NAME}
                                                                        number={part.ART_ARTICLE_NR}
                                                                        price={price}
                                                                        display_price={part.display_price ?? 0}
                                                                        mrp={part.stock_price_mrp ?? 0}
                                                                        display_price_mrp={part.stock_price_mrp ?? 0}
                                                                        qty={part.stock_available_qty}
                                                                        imgUrl={partImg}
                                                                        action
                                                                        brand={part.ART_SUP_BRAND}
                                                                        suplogo={part.SUP_LOGO_NAME}
                                                                        supid={part.SUP_ID}
                                                                        redLabel="Aftermarket"
                                                                        partInfo={part.ART_INFO}
                                                                        pt_intl={part.PT_INTL}
                                                                        art_type={part.ART_TYPE}
                                                                        mfa_id={part.E_MFA_ID}
                                                                        part={part}
                                                                        SUP_WARRANTY={part?.SUP_WARRANTY ? part.SUP_WARRANTY : part?.stock_warranty}
                                                                        stock_delivery_days={part?.stock_delivery_days}
                                                                        saveScrollPosition={saveScrollPosition}
                                                                        index={index}
                                                                        isMultiSearch={true}
                                                                    />
                                                                </div>
                                                            );
                                                        })

                                                    ) : !isLoadingParts && totalParts === 0 ? (

                                                        <div className="col-12">
                                                            <div className="no-car-empty-card">

                                                                <div className="no-car-empty-icon">
                                                                    <i className="fas fa-exclamation-circle" />
                                                                </div>

                                                                <div className="no-car-empty-title">
                                                                    No Matching Parts Found
                                                                </div>

                                                                <div className="no-car-empty-text">
                                                                    No matching parts were found in the uploaded file.
                                                                    Please check your part numbers and try again.
                                                                </div>

                                                            </div>
                                                        </div>

                                                    ) : null}

                                                    {/* Pagination */}
                                                    {totalPages > 1 && (
                                                        <div className="no-car-pagination">

                                                            <nav>
                                                                <ul className="selected-pagination">

                                                                    {/* Previous */}
                                                                    <li
                                                                        className={`selected-page-btn ${!prev || isLoadingParts ? "disabled" : ""}`}
                                                                        onClick={() => {
                                                                            if (prev && !isLoadingParts) {
                                                                                handlePageChange(page - 1);
                                                                            }
                                                                        }}
                                                                    >
                                                                        ‹
                                                                    </li>

                                                                    {/* Page Numbers */}
                                                                    {getPageNumbers().map((item, index) => (
                                                                        <li
                                                                            key={`${item}-${index}`}
                                                                            className={`selected-page-btn ${item === page ? "active" : ""
                                                                                } ${item === "..." ? "dots" : ""
                                                                                } ${isLoadingParts ? "disabled" : ""
                                                                                }`}
                                                                            onClick={() => {
                                                                                if (
                                                                                    item !== "..." &&
                                                                                    !isLoadingParts
                                                                                ) {
                                                                                    handlePageChange(item);
                                                                                }
                                                                            }}
                                                                        >
                                                                            {item}
                                                                        </li>
                                                                    ))}

                                                                    {/* Next */}
                                                                    <li
                                                                        className={`selected-page-btn ${!next || isLoadingParts ? "disabled" : ""}`}
                                                                        onClick={() => {
                                                                            if (next && !isLoadingParts) {
                                                                                handlePageChange(page + 1);
                                                                            }
                                                                        }}
                                                                    >
                                                                        ›
                                                                    </li>

                                                                </ul>
                                                            </nav>

                                                        </div>
                                                    )}

                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                )}

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default MultiPartSearch;