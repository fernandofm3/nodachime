"use client";

import { useRouter } from "next/navigation";

const Pagination = ({ links, pageNumberCurrent, filter }) => {
    const router = useRouter();

    // Função para extrair o número da página a partir do link
    const getPageNumber = (url) => {
        const urlParams = new URLSearchParams(url.split("?")[1]);
        return urlParams.get("page[number]");
    };

    const handleNavigation = (pageUrl) => {
        let pageNumber = getPageNumber(pageUrl);

        router.push(`?page=${pageNumber}&filter=${filter}`);
    };

    const lastPage = getPageNumber(links.last);

    if (!links) return null;

    return (
        <nav className="position-relative" aria-label="Pagination">
            <div className="d-flex justify-content-center align-items-center mb-5">
                <p className="m-0 me-3">
                    Page {pageNumberCurrent} de {lastPage}
                </p>
                {links && (
                    <button
                        className="btn btn-dark me-1"
                        style={{ borderRadius: "0" }}
                        onClick={() => handleNavigation(links.first)}
                        disabled={pageNumberCurrent === 1 ? "disabled" : ""}
                    >
                        <i className="bi bi-chevron-bar-left"></i>
                    </button>
                )}
                {links && (
                    <button
                        className="btn btn-dark me-1"
                        style={{ borderRadius: "0" }}
                        onClick={() => handleNavigation(links.prev)}
                        disabled={pageNumberCurrent === 1 ? "disabled" : ""}
                    >
                        <i className="bi bi-chevron-left"></i>
                    </button>
                )}
                {links && (
                    <button
                        className="btn btn-dark me-1"
                        style={{ borderRadius: "0" }}
                        onClick={() => handleNavigation(links.next)}
                        disabled={links.next ? "" : "disabled"}
                    >
                        <i className="bi bi-chevron-right"></i>
                    </button>
                )}
                {links && (
                    <button
                        className="btn btn-dark"
                        style={{ borderRadius: "0" }}
                        onClick={() => handleNavigation(links.last)}
                        disabled={links.next ? "" : "disabled"}
                    >
                        <i className="bi bi-chevron-bar-right"></i>
                    </button>
                )}
            </div>
        </nav>
    );
};

export default Pagination;
