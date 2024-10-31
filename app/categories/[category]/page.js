import Header from "../../components/Header";
import Card from "../../components/Card";
import Pagination from "../../components/Pagination";
import CoverImage from "../../components/CoverImage";
import styles from "../../styles/categories.module.css";
import Link from "next/link";

// Função de delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Componente assíncrono para renderização no lado do servidor
export default async function Categories({ params, searchParams }) {
    await delay(0);

    const { category } = params;
    const decodeUriCategory = decodeURIComponent(category);
    const pageNumber = Number(searchParams.page) || 1;
    const filter = searchParams.filter || "";

    // let title = "";

    //Verificando o nome do titulo
    // if (decodeUriSort === "popularityRank") {
    //     title = (
    //         <h2 className="fs-1 mb-2">
    //             Most Popular{" "}
    //             <span className="text-white-50 fs-5">By Users</span>
    //         </h2>
    //     );
    // }
    // if (decodeUriSort === "ratingRank") {
    //     title = (
    //         <h2 className="fs-1 mb-2">
    //             Best Rated <span className="text-white-50 fs-5">By Users</span>
    //         </h2>
    //     );
    // }
    // if (decodeUriSort === "-startDate" && filter === "") {
    //     title = (
    //         <h2 className="fs-1 mb-2">
    //             Start Date{" "}
    //             <span className="text-white-50 fs-5">Latest Anime</span>
    //         </h2>
    //     );
    // }
    // if (decodeUriSort === "popularityRank" && filter === "futures") {
    //     title = (
    //         <h2 className="fs-1 mb-2">
    //             Future Anime{" "}
    //             <span className="text-white-50 fs-5">Most Popular</span>
    //         </h2>
    //     );
    // }

    // Fetch de dados no lado do servidor
    // let endPoint = "";

    // if (decodeUriSort === "-startDate" && filter === "") {
    //     endPoint = `https://kitsu.io/api/edge/anime?sort=${decodeUriSort}&filter[status]=current,finished&page[number]=${pageNumber}&page[size]=20`;
    // }

    const responseAnimesCategory = await fetch(
        `https://kitsu.io/api/edge/anime?filter[categories]=${decodeUriCategory}&page[number]=${pageNumber}&page[size]=20`
    );
    const { data: animesCategoy, links: paginationLinks } =
        await responseAnimesCategory.json();

    const responseCategory = await fetch(
        `https://kitsu.io/api/edge/categories?filter[slug]=${decodeUriCategory}`
    );
    const { data: infoCategoy } = await responseCategory.json();

    return (
        <>
            <Header />
            {animesCategoy.length !== 0 && infoCategoy !== 0 && (
                <>
                    <CoverImage anime={animesCategoy[0]} />
                    <div
                        className={`container position-relative pb-3 ${styles.div_main}`}
                    >
                        <div className="border-bottom border-warning border-5 pb-3 mb-5">
                            <h2 className="fs-1 mb-4 text-capitalize">
                                Category{" "}
                                <span className="text-danger">
                                    {infoCategoy[0].attributes.title}{" "}
                                </span>
                                <span className="text-white-50 fs-5">
                                    Most Popular
                                </span>
                            </h2>

                            <p className="fs-5">
                                {infoCategoy[0].attributes.description}
                            </p>
                        </div>

                        <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4 mb-4">
                            {animesCategoy.map((anime) => (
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

            {animesCategoy.length === 0 && (
                <div className="w-100 container" style={{ height: "100vh" }}>
                    <div className="alert alert-light mt-5 fs-5" role="alert">
                        <i className="bi bi-info-circle"></i>&nbsp; No results
                        found for the "{decodeUriCategory}" category.
                    </div>
                </div>
            )}
        </>
    );
}
