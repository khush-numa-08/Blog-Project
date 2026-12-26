
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const Home = () => {

    const url = 'http://localhost:3000/blog';

    const [list, setList] = useState([]);
    const [search, setSearch] = useState("");

    // Get Blog start
    const getBlog = async () => {
        try {
            const res = await axios.get(url);
            setList(res.data);
        } catch (error) {
            console.log(error);
        }
    };
    // Get Blog end

    useEffect(() => {
        getBlog();
    }, []);

    // Search Blog start
    const searchBlog = list.filter((value) =>
        value.title.toLowerCase().includes(search.toLowerCase())
    );
    // Search Blog end

    return (
        <>
            <Navbar />

            <div className="container mt-4 mb-5">


                {/* Search Bar */}
                <div className="row mb-5">
                    <div className="col-md-9 mx-auto">
                        <div className="input-group input-group-lg">
                            <span
                                className="input-group-text bg-white border-end-0"
                                style={{ borderRadius: "30px 0 0 30px" }}
                            >
                                🔍
                            </span>

                            <input
                                type="search"
                                className="form-control border-start-0 ps-2"
                                placeholder="Search your favorite blogs..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{
                                    borderRadius: "0 30px 30px 0",
                                    boxShadow: "none"
                                }}
                            />

                            {search && (
                                <button
                                    className="btn btn-danger ms-2 rounded-pill px-4"
                                    onClick={() => setSearch("")}
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                </div>


                {/* Blog Cards */}
                {
                    searchBlog.length > 0 ? (

                        searchBlog.map((value) => {
                            return (

                                <Link
                                    to={`/blog/${value.id}`}
                                    key={value.id}
                                    className="text-decoration-none text-dark"
                                >
                                    <div className="row">
                                        <div className="col-md-12 card mb-3 ps-0">
                                            <div className="d-flex">

                                                <div className="col-md-3">
                                                    <img
                                                        src={value.imageUrl}
                                                        className="rounded-2"
                                                        style={{
                                                            objectFit: "cover",
                                                            width: "100%",
                                                            height: "200px"
                                                        }}
                                                        alt={value.title}
                                                    />
                                                </div>

                                                <div className="col-md-8">
                                                    <div className="card-body">

                                                        <h3 className="card-title display-5">
                                                            {value.title}
                                                        </h3>

                                                        <p className="card-text mt-4">
                                                            <b className="bg-danger text-white ps-4 pe-4 p-2 rounded-5 fs-6">
                                                                {value.category}
                                                            </b>
                                                        </p>

                                                        <h5 className="fs-4 text-end fw-lighter">
                                                            <i>By: {value.authorName}</i>
                                                        </h5>

                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            )
                        })

                    ) : (

                        <div className="text-center mt-5">
                            <h3 className="text-danger">No Blog Found!</h3>
                            <p className="text-muted">
                                Try searching with another blog title.
                            </p>
                        </div>

                    )
                }

            </div>

            <Footer/>
        </>
    );
};

export default Home;
