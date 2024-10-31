import Header from "../../components/Header";
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import CoverImage from "../../components/CoverImage";
import styles from "../../styles/sort.module.css";
import Link from "next/link";

// Função de delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Componente assíncrono para renderização no lado do servidor
export default async function Sort({ params, searchParams }) {
    await delay(0);

    const { sort } = params;
    const decodeUriSort = decodeURIComponent(sort);
    const pageNumber = Number(searchParams.page) || 1;
    const filter = searchParams.filter || "";

    let title = "";

    //Verificando o nome do titulo
    if (decodeUriSort === "popularityRank") {
        title = (
            <h2 className="fs-1 mb-2">
                Most Popular{" "}
                <span className="text-white-50 fs-5">By Users</span>
            </h2>
        );
    }
    if (decodeUriSort === "ratingRank") {
        title = (
            <h2 className="fs-1 mb-2">
                Best Rated <span className="text-white-50 fs-5">By Users</span>
            </h2>
        );
    }
    if (decodeUriSort === "-startDate" && filter === "") {
        title = (
            <h2 className="fs-1 mb-2">
                Start Date{" "}
                <span className="text-white-50 fs-5">Latest Anime</span>
            </h2>
        );
    }
    if (decodeUriSort === "popularityRank" && filter === "futures") {
        title = (
            <h2 className="fs-1 mb-2">
                Future Anime{" "}
                <span className="text-white-50 fs-5">Most Popular</span>
            </h2>
        );
    }

    // Fetch de dados no lado do servidor
    let endPoint = "";

    if (decodeUriSort === "-startDate" && filter === "") {
        endPoint = `https://kitsu.io/api/edge/anime?sort=${decodeUriSort}&filter[status]=current,finished&page[number]=${pageNumber}&page[size]=20`;
    }

    if (decodeUriSort === "popularityRank" && filter === "futures") {
        endPoint = `https://kitsu.io/api/edge/anime?filter[status]=upcoming&sort=${decodeUriSort}&page[number]=${pageNumber}&page[size]=20`;
    }

    if (
        (decodeUriSort === "popularityRank" && filter === "") ||
        (decodeUriSort === "ratingRank" && filter === "")
    ) {
        endPoint = `https://kitsu.io/api/edge/anime?sort=${decodeUriSort}&page[number]=${pageNumber}&page[size]=20`;
    }

    const responseSort = await fetch(endPoint);
    const { data: animesSort, links: paginationLinks } =
        await responseSort.json();

    return (
        <>
            <Header />
            {animesSort.length !== 0 && (
                <>
                    <CoverImage anime={animesSort[0]} />
                    <div
                        className={`container position-relative pb-3 ${styles.div_main}`}
                    >
                        {title}

                        <div className="dropdown mb-4">
                            <button
                                className="btn btn-warning btn-sm dropdown-toggle"
                                type="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                Sort Anime &nbsp;
                            </button>
                            <ul className="dropdown-menu dropdown-menu-dark">
                                <li>
                                    <Link
                                        className="dropdown-item"
                                        href="/sort/popularityRank"
                                    >
                                        Most popular
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className="dropdown-item"
                                        href="/sort/ratingRank"
                                    >
                                        Best Rated
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className="dropdown-item"
                                        href="/sort/popularityRank?filter=futures"
                                    >
                                        Future Anime
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        className="dropdown-item"
                                        href="/sort/-startDate"
                                    >
                                        Start Date
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4 mb-4">
                            {animesSort.map((anime) => (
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
                filter={filter}
            />

            {animesSort.length === 0 && (
                <div
                    className="w-100 container pt-5"
                    style={{ height: "100vh" }}
                >
                    <div className="alert alert-light mt-5 fs-5" role="alert">
                        <i className="bi bi-info-circle"></i>&nbsp; No results
                        found!
                    </div>
                </div>
            )}
        </>
    );
}
