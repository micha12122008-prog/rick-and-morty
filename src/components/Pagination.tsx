import { Link } from "react-router-dom";

interface PaginationProps {
    prev: string | null;
    next: string | null;
    basePath: string;
    currentPage: number;
    totalPages: number;
}


const Pagination = ({ prev, next, basePath, currentPage, totalPages }: PaginationProps) => {
    const getPageNumber = (url: string | null): string | null => {
        if (!url) return null;
        const params = new URL(url).searchParams;
        return params.get("page");
    };

    const prevPage = getPageNumber(prev);
    const nextPage = getPageNumber(next);

    return (
        <div className="flex flex-col items-center mt-10 gap-4">

            <p className="text-gray-300 text-lg font-medium">
                Page{" "}
                <span className="text-white font-bold">{currentPage}</span>{" "}
                /{" "}
                <span className="text-white font-bold">{totalPages}</span>
            </p>

            <div className="flex gap-6">
                {prevPage ? (
                    <Link
                        to={`${basePath}?page=${prevPage}`}
                        className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-white transition border border-slate-600"
                    >
                        ← Prev
                    </Link>
                ) : (
                    <button
                        className="px-6 py-3 bg-slate-900 rounded-xl text-gray-500 border border-slate-700 cursor-not-allowed"
                    >
                        ← Prev
                    </button>
                )}

                {nextPage ? (
                    <Link
                        to={`${basePath}?page=${nextPage}`}
                        className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-white transition border border-slate-600"
                    >
                        Next →
                    </Link>
                ) : (
                    <button
                        className="px-6 py-3 bg-slate-900 rounded-xl text-gray-500 border border-slate-700 cursor-not-allowed"
                    >
                        Next →
                    </button>
                )}
            </div>
        </div>
    );
};

export default Pagination;
