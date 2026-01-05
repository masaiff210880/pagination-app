import React, { useState } from 'react'

function Pagination() {
    const [currentPage, setCurrentPage] = useState(1)



    const handleReversePage = () => {
        setCurrentPage((prePage) => {
            if (prePage <= 1) return 1
            return prePage - 1
        })
    }

    const handleNextPage = () => {
        setCurrentPage((prevPage) => (prevPage + 1))
    }


    const renderPageNumbers = () => {
        const pages = []
        for (let i = 1; i <= 3; i++) {
            pages.push(i)
        }
        if (currentPage >= 4 && currentPage <= 7) {
            pages.push('ellipsis');
            pages.push(currentPage);
            pages.push('ellipsis');
        } else {
            pages.push('ellipsis');
        }
        for (let i = 8; i <= 10; i++) {
            pages.push(i)
        }
        return pages
    }

    
    


    return (
        <div className="flex items-center justify-center gap-4 mt-8">
            {/* Left Arrow Button */}
            <button
                className="flex items-center text-red-950 justify-center w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                aria-label="Previous page"
                disabled={currentPage === 1}
                onClick={handleReversePage}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
            </button>

            {/* Circle Button (Page Number) */}
            {renderPageNumbers()?.map((item) => (



                <>
                    {item === 'ellipsis' ? (
                        <span className="flex items-center justify-center w-10 h-10 text-gray-500">
                            ...
                        </span>
                    ) : (
                        <button
                            className={`flex items-center ${currentPage === item ? 'text-white' : 'text-black'} justify-center w-10 h-10 rounded-full ${currentPage === item ? 'bg-blue-800' : "bg-gray-100"} hover:text-white   hover:bg-blue-800 transition-colors font-semibold`}
                            aria-label="Current page"
                            onClick={() => setCurrentPage(item)}
                        >
                            {item}
                        </button>
                    )}

                </>
            ))}
            <button
                className="flex items-center text-red-950 justify-center w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                aria-label="Next page"
                disabled={currentPage === 10}
                onClick={handleNextPage}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
            </button>
        </div>
    )
}

export default Pagination
