import React from 'react';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
    const pageNumbers = [];

    const maxPagesToShow = 5;
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(i);
    }

    return (
        <div className="flex space-x-2 mt-6 justify-center items-center">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="
                    px-3 py-1 rounded
                    bg-white/10 text-white/70
                    transition-all duration-200
                    hover:bg-white/20
                    active:scale-95
                    disabled:opacity-40 disabled:cursor-not-allowed
                "
            >
                Previous
            </button>

            {pageNumbers.map((num) => (
                <button
                    key={num}
                    onClick={() => onPageChange(num)}
                    className={`
                        px-4 py-1 rounded
                        transition-all duration-200
                        active:scale-95
                        ${
                            num === currentPage
                                ? 'bg-emerald-400 text-black'
                                : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }
                    `}
                >
                    {num}
                </button>
            ))}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="
                    px-3 py-1 rounded
                    bg-white/10 text-white/70
                    transition-all duration-200
                    hover:bg-white/20
                    active:scale-95
                    disabled:opacity-40 disabled:cursor-not-allowed
                "
            >
                Next
            </button>
        </div>
    );
}
