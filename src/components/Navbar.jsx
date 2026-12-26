import { Link } from 'react-router-dom';

const Navbar = () => {

    return (
        <header className="container mt-3">
            <nav className="navbar navbar-expand-lg bg-body-tertiary rounded-5 p-3">
                <div className="container">

                    {/* heading start */}
                    <Link className="navbar-brand fw-bolder fs-1" to="/home">
                        Blog<span className="text-success fs-6 fw-medium">Day.</span>
                    </Link>
                    {/* heading end */}

                    {/* navbar-toggler button start */}
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    {/* navbar-toggler button end */}

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">

                        {/* title start */}
                        <ul className="navbar-nav ms-auto me-5 mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link" to="/home">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link me-3" to="/writeBlog">Write</Link>
                            </li>
                        </ul>
                        {/* title end */}

                        {/* search start */}

                        {/* <form className="d-flex" role="search">
                                <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                                <button className="btn btn-outline-success" type="submit">Search</button>
                            </form> */}
                        {/* search end */}

                    </div>
                </div>
            </nav>

        </header>
    );

};

export default Navbar;