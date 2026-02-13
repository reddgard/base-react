import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";
import { useSearchParams } from "react-router";

interface Props {
  totalPages: number;
  limit?: number;
}

export const CustomPagination = ({ totalPages, limit = 5 }: Props) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryPage = searchParams.get("page") ?? 1;
  const page = isNaN(+queryPage) ? 1 : +queryPage;

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    searchParams.set("page", page.toString());
    setSearchParams(searchParams);
  };

  const clampedLimit = Math.max(1, limit);
  const half = Math.floor(clampedLimit / 2);
  let startPage = Math.max(1, page - half);
  const endPage = Math.min(totalPages, startPage + clampedLimit - 1);
  startPage = Math.max(1, endPage - clampedLimit + 1);
  const pageRange = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index,
  );

  return (
    <div className="m-5">
      <Pagination>
        <PaginationContent>
          <PaginationItem
            onClick={() => handlePageChange(page - 1)}
            className={cn({ hidden: page === 1 })}
          >
            <PaginationPrevious className="cursor-pointer" />
          </PaginationItem>
          {startPage > 1 && (
            <PaginationItem>
              <PaginationLink
                className="cursor-pointer"
                onClick={() => handlePageChange(1)}
              >
                1
              </PaginationLink>
            </PaginationItem>
          )}
          {startPage > 2 && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}
          {pageRange.map((pageNumber) => (
            <PaginationItem key={pageNumber}>
              <PaginationLink
                className="cursor-pointer"
                isActive={pageNumber === page}
                onClick={() => handlePageChange(pageNumber)}
              >
                {pageNumber}
              </PaginationLink>
            </PaginationItem>
          ))}
          {endPage < totalPages - 1 && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}
          {endPage < totalPages && (
            <PaginationItem>
              <PaginationLink
                className="cursor-pointer"
                onClick={() => handlePageChange(totalPages)}
              >
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          )}
          <PaginationItem
            className={cn({ hidden: page === totalPages })}
            onClick={() => handlePageChange(page + 1)}
          >
            <PaginationNext className="cursor-pointer" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};
