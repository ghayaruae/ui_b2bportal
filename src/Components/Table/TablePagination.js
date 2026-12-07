import React from 'react';

const TablePagination = ({ total_pages, prev, next, setPage, currentPage }) => {

    const handlePrev = () => {
        if (prev) setPage(currentPage - 1);
        window.scrollTo(0, 0)
    };

    const handleNext = () => {
        if (next) setPage(currentPage + 1);
        window.scrollTo(0, 0)
    };

    const handlePageClick = (page) => {
        setPage(page);
        window.scrollTo(0, 0)
    };

    return (
        <div className="d-flex justify-content-center align-items-center mt-3">
            <button
                className="btn btn-sm btn-outline-primary mx-1"
                style={{ cursor: "pointer" }}
                onClick={handlePrev}
                disabled={!prev}
            >
                Prev
            </button>

            {Array.from({ length: total_pages }, (_, i) => (
                <button
                    key={`page-${i}`}
                    className={`btn btn-sm mx-1 ${currentPage === i + 1 ? 'btn-primary text-white' : 'btn-outline-primary'}`}
                    onClick={() => handlePageClick(i + 1)}
                >
                    {i + 1}
                </button>
            ))}

            <button
                className="btn btn-sm btn-outline-primary mx-1"
                style={{ cursor: "pointer" }}
                onClick={handleNext}
                disabled={!next}
            >
                Next
            </button>
        </div>
    );
};

export default TablePagination;
