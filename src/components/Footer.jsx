
import { Link } from 'react-router-dom';

const Footer = () => {

    return (
        <footer className="bg-dark text-white pt-5 pb-3 mt-5">

            <div className="container">

                <div className="row">

                    {/* About */}
                    <div className="col-md-4 mb-4">
                        <h3 className="fw-bold text-info">Blog Day</h3>

                        <p className="text-light mt-3">
                            Welcome to Blog Day! Explore interesting blogs,
                            discover new ideas, and share your thoughts
                            with the world.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3">Quick Links</h5>

                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link to="/home" className="text-white text-decoration-none">
                                    Home
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/writeBlog" className="text-white text-decoration-none">
                                    Write Blog
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/" className="text-white text-decoration-none">
                                    Login
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link to="/register" className="text-white text-decoration-none">
                                    Register
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold mb-3">Categories</h5>

                        <ul className="list-unstyled">
                            <li className="mb-2">Technology</li>
                            <li className="mb-2">Education</li>
                            <li className="mb-2">Programming</li>
                            <li className="mb-2">Lifestyle</li>
                            <li className="mb-2">Travel</li>
                        </ul>
                    </div>

                </div>

                <hr className="border-secondary" />

                {/* Copyright */}
                <div className="text-center pt-2">
                    <p className="mb-0 text-light">
                        © 2026 Blog Day. All Rights Reserved.
                    </p>
                </div>

            </div>

        </footer>
    );
};

export default Footer;
