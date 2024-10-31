import Header from "../../components/Header";
import CoverImage from "../../components/CoverImage";
import PosterImage from "../../components/PosterImage";

// Função de delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default async function AnimeDetails({ params }) {
    // Simulando um atraso de 10 segundos
    await delay(0);

    const { id } = params;

    // Fetch de dados no lado do servidor
    const response = await fetch(`https://kitsu.io/api/edge/anime/${id}`);
    const { data: details } = await response.json(); // Desestruturando para pegar o array de animes

    //Outras informações
    const title = details.attributes?.canonicalTitle;
    const synopsis = details.attributes?.synopsis;

    return (
        <>
            <Header />
            <CoverImage anime={details} />

            <div className="container">
                <div className="row">
                    <div className="col-md-9">
                        <div>
                            <h1>{title}</h1>

                            <p>{synopsis}</p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <PosterImage anime={details} />
                    </div>
                </div>
            </div>
        </>
    );
}
