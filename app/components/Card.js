import CoverImage from "../components/PosterImage";
import Image from "next/image";
import Link from "next/link";
import styles from "../styles/card.module.css";

const Card = (props) => {
    const animeId = props.anime.id;

    //Outras informações
    const title = props.anime.attributes.canonicalTitle;
    const synopsis = props.anime.attributes.synopsis?.slice(0, 120);

    //Avaliação media
    const averageRating = parseFloat(
        (props.anime.attributes.averageRating * 0.1).toFixed(1)
    );

    let averageRatingColor = "";
    if (averageRating <= 3) {
        averageRatingColor = "badge text-bg-danger fs-6"; // Muito baixo
    } else if (averageRating <= 5) {
        averageRatingColor = "badge text-bg-warning fs-6"; // Baixo
    } else if (averageRating <= 7) {
        averageRatingColor = "badge text-bg-info fs-6"; // Médio
    } else if (averageRating <= 8.5) {
        averageRatingColor = "badge text-bg-primary fs-6"; // Bom
    } else if (averageRating <= 10) {
        averageRatingColor = "badge text-bg-success fs-6"; // Excelente
    }

    const subType = props.anime.attributes?.subtype;
    const episodeCount =
        props.anime.attributes.episodeCount && subType === "TV" ? (
            <span>
                |&nbsp;&nbsp;{props.anime.attributes.episodeCount} episodes
            </span>
        ) : !props.anime.attributes.episodeCount && subType === "TV" ? (
            <span>|&nbsp;&nbsp; Episodes in progress</span>
        ) : (
            ""
        );

    //Converte a data para xx/xx/xxxx
    const startDate = props.anime.attributes.startDate
        ? props.anime.attributes.startDate.split("-").reverse().join("/")
        : "Data não disponível";
    const endDate = props.anime.attributes.endDate
        ? "- " + props.anime.attributes.endDate.split("-").reverse().join("/")
        : "";

    const animeStatus = props.anime.attributes.status;

    //Classificação Etária
    const ageRating = props.anime.attributes.ageRating;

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

    return (
        <Link className="text-decoration-none" href={`/anime/${animeId}`}>
            <div className={`card h-100 text-bg-dark p-3 ${styles.my_card}`}>
                <div className="row g-0">
                    <div className={props.franchise ? "col-md-12" : "col-md-4"}>
                        <CoverImage anime={props.anime} />

                        {props.franchise && (
                            <>
                                <h5 className="card-title mt-2 m-0">
                                    {title}{" "}
                                </h5>
                                <small className="text-white-50 text-capitalize">
                                    {subType}
                                    &nbsp;&nbsp;
                                    {episodeCount}
                                </small>
                                <br />
                                <small className="text-white-50 text-capitalize">
                                    {startDate}
                                </small>
                            </>
                        )}
                    </div>

                    {props.franchise !== true && (
                        <div className="col-md-8">
                            <div className="card-body">
                                <h5 className="card-title mb-3">{title} </h5>

                                <div className="d-flex justify-content-between align-items-end">
                                    <p className="p-0 m-0">
                                        <span className={averageRatingColor}>
                                            <i className="bi bi-star-fill"></i>
                                            &nbsp;
                                            {averageRating}
                                        </span>
                                        <small className="text-white-50 text-capitalize">
                                            &nbsp;&nbsp;
                                            {subType}
                                            &nbsp;&nbsp;
                                            {episodeCount}
                                        </small>
                                    </p>

                                    <div>
                                        <span className={ageRatingColor}>
                                            {ageRating}
                                        </span>
                                    </div>
                                </div>

                                <hr />
                                <p className="card-text">{synopsis}...</p>
                                <p className="card-text">
                                    <small className="text-white-50">
                                        <span>
                                            {startDate} {endDate}
                                        </span>{" "}
                                        &nbsp; | &nbsp;
                                        <span>
                                            <span className="text-white-50 text-capitalize">
                                                {animeStatus}
                                            </span>
                                        </span>
                                    </small>
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default Card;
