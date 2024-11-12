"use client";

import Link from "next/link";
import Loading from "./Loading";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const Header = () => {
    const router = useRouter();
    const [categories, setCategories] = useState([]);
    const [filteredCategories, setFilteredCategories] = useState([]);
    const [filterText, setFilterText] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        const searchQuery = e.target.elements.search.value;
        if (searchQuery.trim()) {
            router.push(`/search/${encodeURIComponent(searchQuery)}`);
        }
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch(
                    "https://kitsu.io/api/edge/categories?page%5Blimit%5D=200&page%5Boffset%5D=0"
                );
                const { data: animesCategories } = await response.json();

                const sortedCategories = animesCategories.sort((a, b) => {
                    const titleA = a.attributes.title.toLowerCase();
                    const titleB = b.attributes.title.toLowerCase();
                    return titleA.localeCompare(titleB);
                });

                setCategories(sortedCategories);
                setFilteredCategories(sortedCategories); // Inicialmente mostra todas as categorias
                setIsLoading(false);
            } catch (error) {
                console.error("Erro ao buscar categorias:", error);
            }
        };

        fetchCategories();
    }, []);

    const handleFilterChange = (e) => {
        const text = e.target.value.toLowerCase();
        setFilterText(text);

        // Filtra as categorias conforme o texto digitado
        const filtered = categories.filter((category) =>
            category.attributes.title.toLowerCase().includes(text)
        );

        setFilteredCategories(filtered);
    };

    return (
        <>
            {isLoading && <Loading />}
            <nav
                className="navbar navbar-expand-lg bg-dark border-bottom border-body fixed-top"
                data-bs-theme="dark"
            >
                <div className="container-fluid">
                    <Link className="navbar-brand p-0 pt-2" href="/">
                        <Image
                            src="/nodachime-image.png"
                            width={150}
                            height={45}
                            alt="Logo."
                        />
                    </Link>
                    <button
                        className="navbar-toggler text-light"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div
                        className="collapse navbar-collapse"
                        id="navbarSupportedContent"
                    >
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link
                                    className="nav-link"
                                    aria-current="page"
                                    href="/"
                                >
                                    Home
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link
                                    className="nav-link"
                                    data-bs-toggle="offcanvas"
                                    href="#categories"
                                    role="button"
                                    aria-controls="offcanvasExample"
                                >
                                    Categories
                                </Link>
                            </li>
                            <li className="nav-item dropdown">
                                <Link
                                    className="nav-link dropdown-toggle"
                                    href="#"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Sort Anime
                                </Link>
                                <ul className="dropdown-menu">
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
                            </li>
                        </ul>
                        <form
                            className="d-flex"
                            role="search"
                            onSubmit={handleSearchSubmit}
                        >
                            <input
                                className="form-control me-2"
                                type="search"
                                name="search"
                                placeholder="Search"
                                aria-label="Search"
                            />
                            <button
                                className="btn btn-outline-light"
                                type="submit"
                            >
                                Search
                            </button>
                        </form>
                    </div>
                </div>
            </nav>
            <div
                className="offcanvas offcanvas-end text-bg-dark"
                tabIndex="-1"
                id="categories"
                aria-labelledby="offcanvasDarkLabel"
                data-bs-scroll="true"
                data-bs-backdrop="false"
            >
                <div className="offcanvas-header">
                    <h5 className="offcanvas-title" id="offcanvasRightLabel">
                        Anime Categories
                    </h5>
                    <button
                        type="button"
                        className="btn-close btn-close-white"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                    ></button>
                </div>
                <div className="offcanvas-body">
                    <input
                        type="text"
                        className="form-control mb-3"
                        placeholder="Filter categories"
                        value={filterText}
                        onChange={handleFilterChange}
                    />
                    <div className="list-group">
                        {filteredCategories.map((category) => (
                            <Link
                                href={`/categories/${category.attributes.slug}`}
                                className="list-group-item list-group-item-action"
                                key={category.id}
                            >
                                {category.attributes.title}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;
