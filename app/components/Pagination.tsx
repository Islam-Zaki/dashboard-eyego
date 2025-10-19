"use client";

import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { setCurrentPage, selectCurrentPage, selectTotalUsers, selectPageSize } from '@/lib/features/users/usersSlice';

export const Pagination = () => {
  const dispatch = useAppDispatch();
  const currentPage = useAppSelector(selectCurrentPage);
  const totalUsers = useAppSelector(selectTotalUsers);
  const pageSize = useAppSelector(selectPageSize);

  const totalPages = Math.ceil(totalUsers / pageSize);

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex justify-center items-center mt-4">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 mx-1 border rounded disabled:opacity-50"
      >
        Previous
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => handlePageChange(page)}
          className={`p-2 mx-1 border rounded ${currentPage === page ? 'bg-red-500 text-white' : ''}`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 mx-1 border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};
