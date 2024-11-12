import Footer from "./components/Footer.js";
import Card from "./components/Card.js";
import Image from "next/image";
import Link from "next/link";
import styles from "./styles/home.module.css";

// Função de delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Componente assíncrono para renderização no lado do servidor
export default async function Home() {
    // Simulando um atraso de 10 segundos
    await delay(0);

    // Fetch de dados no lado do servidor
    // sort=TrendingNow: Para listar os animes em alta.
    const responseTrendingNow = await fetch(
        "https://kitsu.io/api/edge/trending/anime"
    );
    const { data: animesTrendingNow } = await responseTrendingNow.json();

    // sort=popularityRank: Para listar os animes mais populares.
    const responsePopular = await fetch(
        "https://kitsu.io/api/edge/anime?sort=popularityRank&page[limit]=4&page[offset]=0"
    );
    const { data: animesPopular } = await responsePopular.json(); // Desestruturando para pegar o array de animes

    // sort=ratingRank: Para listar os animes mais bem avaliados.
    const responseRatingRank = await fetch(
        "https://kitsu.io/api/edge/anime?sort=ratingRank&page[limit]=4&page[offset]=0"
    );
    const { data: animesRatingRank } = await responseRatingRank.json();

    // sort=ratingRank: Para listar os animes populares futuros.
    const responseFutures = await fetch(
        // "https://kitsu.io/api/edge/anime?sort=ratingRank&page[limit]=4&page[offset]=0"
        "https://kitsu.io/api/edge/anime?filter[status]=upcoming&sort=popularityRank&page[limit]=4&page[offset]=0"
    );
    const { data: animesFuture } = await responseFutures.json();

    return (
        <>
            <Image
                className="w-100 object-fit-cover opacity-25"
                src={"/cover-image.jpg"}
                width={4400}
                height={1048}
                alt="Cover image."
                priority={true}
            />

            <div
                className={`container position-relative pb-5 ${styles.div_main}`}
            >
                <div
                    className={`p-4 pt-5 pb-5 mb-4 ${styles.div_main_title_text}`}
                >
                    <div className="row">
                        <div className="col-sm-3 col-md-2 mb-3">
                            <div className="d-flex h-100 flex-column justify-content-center">
                                <Image
                                    className="img-fluid"
                                    src="/nodachime-logo.png"
                                    width={1469}
                                    height={1339}
                                    alt="Image logo."
                                />
                            </div>
                        </div>
                        <div className="col">
                            <div className="d-flex h-100 flex-column justify-content-center">
                                <p className="fs-5 mb-4">
                                    Explore a vast world of incredible stories,
                                    thrilling adventures, and captivating
                                    characters. Here, you’ll find a special
                                    selection of the most popular anime of the
                                    moment, the top-rated shows by fans, and
                                    timeless classic favorites.
                                </p>
                                <p className="fs-5 m-0">
                                    <span className="text-white-50">
                                        Powered by the{" "}
                                    </span>
                                    <Link
                                        className="text-decoration-none"
                                        href="https://kitsu.docs.apiary.io/#"
                                        target="_blank"
                                    >
                                        Kitsu API
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-5 ">
                    <h2 className="fs-1 mb-4">
                        Most Popular{" "}
                        <span className="text-white-50 fs-5">Trending Now</span>
                    </h2>
                    <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4 mb-4">
                        {animesTrendingNow.length > 0 &&
                            animesTrendingNow.map((anime) => (
                                <div key={anime.id} className="col">
                                    <Card anime={anime} />
                                </div>
                            ))}
                    </div>
                </div>
                <hr className="border border-danger border-2 opacity-50 mb-5" />
                <div className="mb-5">
                    <h2 className="fs-1 mb-4">
                        Most Popular{" "}
                        <span className="text-white-50 fs-5">By Users</span>
                    </h2>
                    <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4 mb-5">
                        {animesPopular.length > 0 &&
                            animesPopular.map((anime) => (
                                <div key={anime.id} className="col">
                                    <Card anime={anime} />
                                </div>
                            ))}
                    </div>
                    <Link
                        href="sort/popularityRank"
                        className="btn btn-outline-danger w-100"
                    >
                        See More...
                    </Link>
                </div>

                <div className="mb-5">
                    <h2 className="fs-1 mb-4">
                        Best Rated{" "}
                        <span className="text-white-50 fs-5">By Users</span>
                    </h2>
                    <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4 mb-5">
                        {animesRatingRank.length > 0 &&
                            animesRatingRank.map((anime) => (
                                <div key={anime.id} className="col">
                                    <Card anime={anime} />
                                </div>
                            ))}
                    </div>
                    <Link
                        href="sort/ratingRank"
                        className="btn btn-outline-danger w-100"
                    >
                        See More...
                    </Link>
                </div>

                <div className="mb-5">
                    <h2 className="fs-1 mb-4">
                        Future Anime{" "}
                        <span className="text-white-50 fs-5">Most Popular</span>
                    </h2>
                    <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4 mb-5">
                        {animesFuture.length > 0 &&
                            animesFuture.map((anime) => (
                                <div key={anime.id} className="col">
                                    <Card anime={anime} />
                                </div>
                            ))}
                    </div>
                    <Link
                        href="/sort/popularityRank?filter=futures"
                        className="btn btn-outline-danger w-100"
                    >
                        See More...
                    </Link>
                </div>
            </div>
            <Footer />
        </>
    );
}
