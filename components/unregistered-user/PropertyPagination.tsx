'use client';

import ReactPaginate from 'react-paginate';

interface PropertyPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (selectedItem: { selected: number }) => void;
}

export default function PropertyPagination({
  currentPage,
  totalPages,
  onPageChange,
}: PropertyPaginationProps) {
  return (
    <div className="flex justify-center items-center mt-8 md:mt-12">
      <ReactPaginate
        previousLabel={
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg border border-gray-300 flex items-center justify-center hover:border-primary-500 transition-colors">
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </div>
        }
        nextLabel={
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg border border-gray-300 flex items-center justify-center hover:border-primary-500 transition-colors">
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        }
        breakLabel={'...'}
        pageCount={totalPages}
        marginPagesDisplayed={1}
        pageRangeDisplayed={3}
        onPageChange={onPageChange}
        forcePage={currentPage}
        containerClassName="flex items-center gap-2"
        previousClassName=""
        nextClassName=""
        previousLinkClassName=""
        nextLinkClassName=""
        disabledClassName="opacity-50 cursor-not-allowed"
        pageClassName="w-10 h-10 md:w-12 md:h-12"
        pageLinkClassName="w-full h-full flex items-center justify-center rounded-lg border border-gray-300 hover:border-primary-500 transition-colors text-gray-700 font-medium"
        activeClassName=""
        activeLinkClassName="!bg-primary-500 !text-white !border-primary-500"
        breakClassName="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-gray-500"
        breakLinkClassName="w-full h-full flex items-center justify-center"
      />
    </div>
  );
}
