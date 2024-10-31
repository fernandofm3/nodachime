import Header from "../../components/Header";
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import CoverImage from "../../components/CoverImage";
import styles from "../../styles/search.module.css";

// Função de delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Componente assíncrono para renderização no lado do servidor
export default async function Search({ params, searchParams }) {
    await delay(0);

    const { search } = params;
    const decodeUriSearch = decodeURIComponent(search);
    const pageNumber = Number(searchParams.page) || 1;

    // Fetch de dados no lado do servidor
    const responseSearch = await fetch(
        `https://kitsu.io/api/edge/anime?filter[text]=${decodeUriSearch}&page[number]=${pageNumber}&page[size]=20`
    );
    const { data: animesSearch, links: paginationLinks } =
        await responseSearch.json();

    return (
        <>
            <Header />
            {animesSearch.length !== 0 && (
                <>
                    <CoverImage anime={animesSearch[0]} />
                    <div
                        className={`container position-relative pb-3 ${styles.div_main}`}
                    >
                        <h2 className="border-bottom border-dark-subtle rounded p-3 fs-1 mb-5">
                            <i className="bi bi-search"></i>&nbsp; Results for:{" "}
                            <span className="text-white-50">
                                "{decodeUriSearch}"
                            </span>
                        </h2>
                        <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4 mb-4">
                            {animesSearch.map((anime) => (
                                <div key={anime.id} className="col">
                                    <Card anime={anime} />
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}

            <Pagination
                links={paginationLinks}
                pageNumberCurrent={pageNumber}
            />

            {animesSearch.length === 0 && (
                <div className="w-100 container" style={{ height: "100vh" }}>
                    <div className="alert alert-light mt-5 fs-5" role="alert">
                        <i className="bi bi-info-circle"></i>&nbsp; No results
                        found!
                    </div>
                </div>
            )}
        </>
    );
}
