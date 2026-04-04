import { Suspense } from "react";
import Pagination from ".";

interface PaginationWrapperProps {
  currentPage: number;
  totalPages: number;
}

export default function PaginationWrapper(props: PaginationWrapperProps) {
  return (
    <Suspense fallback={<div className="h-16" />}>
      <Pagination {...props} />
    </Suspense>
  );
}
