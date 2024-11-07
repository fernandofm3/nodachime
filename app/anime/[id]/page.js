import Header from "../../components/Header";
import CoverImage from "../../components/CoverImage";
import PosterImage from "../../components/PosterImage";
import RatingChart from "../../components/RatingChart";
import Card from "../../components/Card";
import styles from "../../styles/anime.module.css";

// Função de delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

//######################################################################################
// Função para buscar todos os media-relationships considerando paginação
const fetchMediaRelationships = async (animeId) => {
    let relationships = [];
    let nextPageUrl = `https://kitsu.io/api/edge/anime/${animeId}/media-relationships?page[size]=20`;

    while (nextPageUrl) {
        const response = await fetch(nextPageUrl);
        const { data, links } = await response.json();

        relationships = relationships.concat(data);

        // Atualiza nextPageUrl para o próximo link ou null, finalizando o loop se não houver próximo
        nextPageUrl = links.next || null;
    }

    return relationships;
};

// Função para buscar o destino de cada media-relationship (anime ou mangá relacionado)
const fetchDestinationDetails = async (relationshipId) => {
    const response = await fetch(
        `https://kitsu.io/api/edge/media-relationships/${relationshipId}/relationships/destination`
    );
    const { data } = await response.json();

    return data; // Retorna o objeto com `type` e `id` do destino
};

// Função principal para buscar e processar todos os dados da franquia
const fetchFranchise = async (animeId) => {
    // Passo 1: Busca todos os media-relationships
    const relationships = await fetchMediaRelationships(animeId);

    // Passo 2: Busca os detalhes de cada destino dos relationships
    const franchiseDetails = await Promise.all(
        relationships.map(async (relationship) => {
            const destination = await fetchDestinationDetails(relationship.id);
            if (destination.type === "anime") {
                // Filtra apenas animes, se necessário
                // Passo 3: Busca os detalhes do anime relacionado
                const animeResponse = await fetch(
                    `https://kitsu.io/api/edge/anime/${destination.id}`
                );
                const { data } = await animeResponse.json();

                return data;

                // return {
                //     title: data.attributes.canonicalTitle,
                // };
            }
            return null;
        })
    );

    // Remove valores nulos (que podem ser mangás ou tipos não desejados)
    return franchiseDetails.filter(Boolean);
};

//######################################################################################

export default async function AnimeDetails({ params }) {
    // Simulando um atraso de 10 segundos
    await delay(0);

    const { id } = params;

    // Fetch de dados no lado do servidor - informações da franquia do anime
    const franchise = await fetchFranchise(id);

    // Fetch de dados no lado do servidor - informações do Anime
    const response = await fetch(`https://kitsu.io/api/edge/anime/${id}`);
    const { data: details } = await response.json(); // Desestruturando para pegar o array de animes

    // Fetch de dados no lado do servidor - Genres
    const responseGenres = await fetch(
        `https://kitsu.io/api/edge/anime/${id}/genres`
    );
    const { data: genres } = await responseGenres.json(); // Desestruturando para pegar o array de animes

    //Outras informações
    const title = details.attributes?.canonicalTitle;
    const synopsis = details.attributes?.synopsis;
    const animeStatus = details.attributes.status;
    const userCount = details.attributes.userCount;
    const favoritesCount = details.attributes.favoritesCount;
    const popularityRank = details.attributes.popularityRank;
    const ratingRank = details.attributes.ratingRank;
    const titles = details.attributes.titles;
    const youtubeVideoId = details.attributes.youtubeVideoId;
    const ratingFrequencies = details.attributes.ratingFrequencies;

    const subType =
        details.attributes?.subtype !== "" ? (
            <span>&nbsp;&nbsp;{details.attributes?.subtype}</span>
        ) : (
            ""
        );

    const episodeCount =
        details.attributes.episodeCount !== null &&
        details.attributes?.subtype !== "movie" &&
        details.attributes?.subtype !== "music" ? (
            <span>
                &nbsp;&nbsp;|&nbsp;&nbsp;{details.attributes.episodeCount}{" "}
                episode<span className="text-lowercase">(s)</span>
            </span>
        ) : details.attributes.episodeCount !== null &&
          details.attributes?.subtype === "movie" ? (
            ""
        ) : details.attributes.episodeCount !== null &&
          details.attributes?.subtype === "music" ? (
            <span>
                &nbsp;&nbsp;|&nbsp;&nbsp;{details.attributes.episodeCount} song
                <span className="text-lowercase">(s)</span>
            </span>
        ) : (
            <span>&nbsp;&nbsp;|&nbsp;&nbsp;Episodes in progress</span>
        );

    const episodeLength =
        details.attributes?.episodeLength !== null ? (
            <span>
                &nbsp;&nbsp;|&nbsp;&nbsp;{details.attributes?.episodeLength} min
            </span>
        ) : (
            ""
        );

    //Avaliação media
    const averageRating = parseFloat(
        (details.attributes.averageRating * 0.1).toFixed(1)
    );

    let averageRatingColor = "";
    if (averageRating <= 3) {
        averageRatingColor = "badge text-bg-danger fs-5"; // Muito baixo
    } else if (averageRating <= 5) {
        averageRatingColor = "badge text-bg-warning fs-5"; // Baixo
    } else if (averageRating <= 7) {
        averageRatingColor = "badge text-bg-info fs-5"; // Médio
    } else if (averageRating <= 8.5) {
        averageRatingColor = "badge text-bg-primary fs-5"; // Bom
    } else if (averageRating <= 10) {
        averageRatingColor = "badge text-bg-success fs-5"; // Excelente
    }

    //Classificação Etária
    const ageRating = details.attributes.ageRating;
    const ageRatingGuide = details.attributes.ageRatingGuide;

    let ageRatingColor = "";
    if (ageRating === "G") {
        ageRatingColor = "badge text-bg-success fs-6";
    }
    if (ageRating === "PG") {
        ageRatingColor = "badge text-bg-primary fs-6";
    }
    if (ageRating === "R") {
        ageRatingColor = "badge text-bg-warning fs-6";
    }
    if (ageRating === "R18") {
        ageRatingColor = "badge text-bg-danger fs-6";
    }

    //Converte a data para xx/xx/xxxx
    const startDate = details.attributes.startDate
        ? details.attributes.startDate.split("-").reverse().join("/")
        : "Data não disponível";
    const endDate = details.attributes.endDate
        ? "- " + details.attributes.endDate.split("-").reverse().join("/")
        : "";

    return (
        <>
            <Header />
            <CoverImage anime={details} />

            <div
                className={`container position-relative pb-5 ${styles.div_main}`}
            >
                <div className="row">
                    <div className="col-md-4 ">
                        <div className={`${styles.div_anime_poster} mb-3`}>
                            <h1 className={`${styles.h1_title_mobile} mb-2`}>
                                {title}
                            </h1>
                            <PosterImage anime={details} />
                            <div className="mt-2 fs-6 mb-4">
                                <p className="m-0 mb-1">
                                    <i className="bi bi-calendar3"></i>
                                    &nbsp;&nbsp;
                                    {startDate} {endDate}
                                </p>

                                <p className="m-0 fs-5">
                                    Status &nbsp;&nbsp;
                                    <span
                                        className={
                                            animeStatus === "finished"
                                                ? "text-capitalize text-danger"
                                                : "text-capitalize text-primary"
                                        }
                                    >
                                        <b>{animeStatus}</b>
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-8">
                        <ul
                            className="nav nav-underline mb-4"
                            id="myTab"
                            role="tablist"
                        >
                            <li className="nav-item" role="presentation">
                                <button
                                    className={`nav-link pb-3 active ${styles.link_nav_information_anime}`}
                                    id="informations-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#informations-tab-pane"
                                    type="button"
                                    role="tab"
                                    aria-controls="informations-tab-pane"
                                    aria-selected="true"
                                >
                                    Main
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className={`nav-link pb-3 ${styles.link_nav_information_anime}`}
                                    id="dashbord-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#dashbord-tab-pane"
                                    type="button"
                                    role="tab"
                                    aria-controls="dashbord-tab-pane"
                                    aria-selected="false"
                                >
                                    Dashbord
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className={`nav-link pb-3 ${styles.link_nav_information_anime}`}
                                    id="franchise-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#franchise-tab-pane"
                                    type="button"
                                    role="tab"
                                    aria-controls="franchise-tab-pane"
                                    aria-selected="false"
                                >
                                    Franchise
                                </button>
                            </li>
                        </ul>

                        <div className="tab-content" id="myTabContent">
                            <div
                                className="tab-pane fade show active"
                                id="informations-tab-pane"
                                role="tabpanel"
                                aria-labelledby="informations-tab"
                                tabIndex="0"
                            >
                                <h1 className={`${styles.h1_title} mb-2`}>
                                    {title}
                                </h1>

                                <div className="mb-3">
                                    {/* <h3 className="text-warning">
                                        Titles in different languages
                                    </h3> */}
                                    <ul className="list-group text-white-50">
                                        {Object.entries(titles).map(
                                            ([lang, title]) => (
                                                <li
                                                    style={{
                                                        listStyleType: "none",
                                                    }}
                                                    key={lang}
                                                >
                                                    <strong>{lang}:</strong>{" "}
                                                    &nbsp;&nbsp;{title}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div>

                                {genres.length > 0 && (
                                    <div className="mb-3">
                                        {/* <h3 className="mb-3">Genres</h3> */}
                                        {genres.length > 0 &&
                                            genres.map((genre) => {
                                                return (
                                                    <span
                                                        className="badge text-bg-secondary me-2 mb-2"
                                                        key={genre.id}
                                                    >
                                                        {genre.attributes.name}
                                                    </span>
                                                );
                                            })}
                                    </div>
                                )}

                                <div className="d-flex justify-content-between align-items-end mb-3">
                                    <p className="p-0 m-0">
                                        <span className={averageRatingColor}>
                                            <i className="bi bi-star-fill"></i>
                                            &nbsp;
                                            {averageRating}
                                        </span>
                                        <small className="text-white text-capitalize fs-6">
                                            {subType}
                                            {episodeCount}
                                            {episodeLength}
                                        </small>
                                    </p>
                                </div>

                                <div className="mb-4">
                                    <span className={ageRatingColor}>
                                        {ageRating}
                                    </span>{" "}
                                    <span className="ms-2 text-white">
                                        {ageRatingGuide}
                                    </span>
                                </div>

                                <div className="mb-4">
                                    <p className={`${styles.synopsis} fs-5`}>
                                        {synopsis}
                                    </p>
                                </div>

                                {/* <div className="mb-5">
                                    <h3 className="text-warning">
                                        Titles in different languages
                                    </h3>
                                    <ul className="list-group text-white-50">
                                        {Object.entries(titles).map(
                                            ([lang, title]) => (
                                                <li
                                                    style={{
                                                        listStyleType: "none",
                                                    }}
                                                    key={lang}
                                                >
                                                    <strong>{lang}:</strong>{" "}
                                                    &nbsp;&nbsp;{title}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </div> */}

                                {youtubeVideoId && (
                                    <div className="ratio ratio-16x9">
                                        <iframe
                                            src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                                            title={title}
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                )}
                            </div>

                            <div
                                className="tab-pane fade"
                                id="dashbord-tab-pane"
                                role="tabpanel"
                                aria-labelledby="dashbord-tab"
                                tabIndex="0"
                            >
                                <div>
                                    <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4 mb-5">
                                        {userCount !== undefined &&
                                            userCount !== null && (
                                                <div className="col">
                                                    <div className="card text-bg-dark">
                                                        <div className="card-header text-center">
                                                            <h6 className="m-0">
                                                                <i className="bi bi-people-fill"></i>
                                                                &nbsp; Following
                                                            </h6>
                                                        </div>
                                                        <div className="card-body text-center">
                                                            <p className="card-text fs-1">
                                                                <b>
                                                                    {userCount}
                                                                </b>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                        {favoritesCount !== undefined &&
                                            favoritesCount !== null && (
                                                <div className="col">
                                                    <div className="card text-bg-dark">
                                                        <div className="card-header text-center">
                                                            <h6 className="m-0">
                                                                <i className="bi bi-person-heart"></i>
                                                                &nbsp; Favorite
                                                            </h6>
                                                        </div>
                                                        <div className="card-body text-center">
                                                            <p className="card-text fs-1">
                                                                <b>
                                                                    {
                                                                        favoritesCount
                                                                    }
                                                                </b>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                        {popularityRank !== undefined &&
                                            popularityRank !== null && (
                                                <div className="col">
                                                    <div className="card text-bg-dark">
                                                        <div className="card-header text-center">
                                                            <h6 className="m-0">
                                                                <i className="bi bi-stars"></i>
                                                                &nbsp;
                                                                Popularity
                                                                Ranking
                                                            </h6>
                                                        </div>
                                                        <div className="card-body text-center">
                                                            <p className="card-text fs-1">
                                                                <b>
                                                                    {
                                                                        popularityRank
                                                                    }
                                                                </b>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                        {ratingRank !== undefined &&
                                            ratingRank !== null && (
                                                <div className="col">
                                                    <div className="card text-bg-dark">
                                                        <div className="card-header text-center">
                                                            <h6 className="m-0">
                                                                <i className="bi bi-star-fill"></i>
                                                                &nbsp; Rating
                                                                Rank
                                                            </h6>
                                                        </div>
                                                        <div className="card-body text-center">
                                                            <p className="card-text fs-1">
                                                                <b>
                                                                    {ratingRank}
                                                                </b>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                    </div>

                                    <RatingChart
                                        ratingFrequencies={ratingFrequencies}
                                    />
                                </div>
                            </div>

                            <div
                                className="tab-pane fade"
                                id="franchise-tab-pane"
                                role="tabpanel"
                                aria-labelledby="franchise-tab"
                                tabIndex="0"
                            >
                                {franchise.length !== 0 && (
                                    <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4 mb-4">
                                        {franchise.map((anime) => (
                                            <div key={anime.id} className="col">
                                                <Card
                                                    anime={anime}
                                                    franchise={true}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
