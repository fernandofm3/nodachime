import Link from "next/link";
import styles from "../styles/footer.module.css";

const Footer = () => {
    return (
        <>
            <footer className={`${styles.my_footer} footer`}>
                <div className="container">
                    <div className="p-5 pb-4">
                        <div className="footer-sections text-black mt-5">
                            <ul className="footer-nav nav justify-content-center mb-1 fs-5">
                                <li className="nav-item">
                                    <a
                                        className={`${styles.link_footer} nav-link text-white-50`}
                                        aria-current="page"
                                        href="#"
                                    >
                                        <b>Back to top</b>
                                    </a>
                                </li>
                                <li className="nav-item">
                                    <Link
                                        className={`${styles.link_footer} nav-link text-white-50`}
                                        href="https://kitsu.docs.apiary.io/#"
                                        target="_blank"
                                    >
                                        <b>Kitsu API</b>
                                    </Link>
                                </li>
                            </ul>

                            <hr className="border border-black opacity-25 mb-4" />

                            <div className="footer-about d-flex justify-content-center mb-3">
                                <div className="text-center w-75">
                                    <h3 className="mb-3 text-black">About</h3>
                                    <p className="text-black fs-5">
                                        Your favorite anime portal. Discover the
                                        most popular, best-rated titles and most
                                        anticipated releases. Track detailed
                                        analytics and see user ratings on our
                                        exclusive dashboard!
                                    </p>
                                </div>
                            </div>

                            <div className="footer-social d-flex justify-content-center mb-5">
                                <div className="text-center">
                                    <h3 className="mb-3 text-black">Social</h3>
                                    <div className="social-icons">
                                        <Link
                                            className="text-decoration-none"
                                            href="https://github.com/fernandofm3"
                                            target="_blank"
                                        >
                                            <i className="bi bi-github fs-2"></i>{" "}
                                            <br /> Fernandofm3
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="footer-legal text-center text-dark">
                            <p className="p-0 m-0 mb-2">
                                <b>V 1.0</b>
                            </p>
                            <p>&copy; 2024 Nodachime. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
