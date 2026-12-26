
import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const WriteBlog = () => {

    const url = 'http://localhost:3000/blog';

    const navigate = useNavigate();
    const location = useLocation();

    const user = JSON.parse(localStorage.getItem('user') || 'null');

    const [blog, setBlog] = useState({});
    const [list, setList] = useState([]);
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");
    const [error, setError] = useState({});

    // validation start
    const validation = () => {
        let error = {};

        if (!blog.title) error.title = "Title is Required.";
        if (!blog.authorName) error.authorName = "Author Name is Required.";
        if (!blog.date) error.date = "Date is Required.";
        if (!blog.category) error.category = "Category is Required.";
        if (!blog.imageUrl) error.imageUrl = "Image Url is Required.";
        if (!blog.description) error.description = "Description is Required.";

        setError(error);
        return Object.keys(error).length === 0;
    };
    // validation end

    // handleChange start
    const handleChange = (e) => {
        const { name, value } = e.target;
        setBlog({ ...blog, [name]: value });
    };
    // handleChange end

    // handleSubmit start
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            alert("Please login first!");
            return;
        }

        if (validation()) {

            if (editId == null) {
                await createBlog({
                    ...blog,
                    ownerEmail: user.email
                });
            } else {
                await updateBlog(editId, blog);
                setEditId(null);
                navigate('/home');
            }

            setBlog({});
            setError({});
        }
    };
    // handleSubmit end

    // create Blog start
    const createBlog = async (blog) => {
        try {
            const res = await axios.post(url, blog);
            console.log(res);
            await getBlog();
        } catch (error) {
            console.log(error);
        }
    };
    // create Blog end

    // get Blog start
    const getBlog = async () => {
        try {
            const res = await axios.get(`${url}?title_contains=${search}`);
            setList(res.data);
        } catch (error) {
            console.log(error);
        }
    };
    // get Blog end

    // delete Blog start
    const deleteBlog = async (id) => {
        try {
            const data = list.find(val => val.id === id);

            if (!user || data?.ownerEmail !== user.email) {
                alert("You can delete only your own blog!");
                return;
            }

            if (!window.confirm("Are you sure you want to delete this blog?")) {
                return;
            }

            const res = await axios.delete(`${url}/${id}`);
            console.log(res);

            await getBlog();

        } catch (error) {
            console.log(error);
        }
    };
    // delete Blog end

    // update Blog start
    const updateBlog = async (id, blog) => {
        try {
            const res = await axios.patch(`${url}/${id}`, blog);
            console.log(res);
            await getBlog();
        } catch (error) {
            console.log(error);
        }
    };
    // update Blog end

    // edit Blog start
    const editBlog = (id) => {
        const data = list.find(val => val.id === id);

        if (!user || data?.ownerEmail !== user.email) {
            alert("You can edit only your own blog!");
            return;
        }

        setBlog(data);
        setEditId(id);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    // edit Blog end

    // Open Blog For Editing From BlogDetail
    useEffect(() => {

        const id = location.state?.editId;

        if (id) {
            const getEditBlog = async () => {
                try {
                    const res = await axios.get(`${url}/${id}`);

                    if (!user || res.data.ownerEmail !== user.email) {
                        alert("You can edit only your own blog!");
                        navigate('/home');
                        return;
                    }

                    setBlog(res.data);
                    setEditId(id);

                } catch (error) {
                    console.log(error);
                }
            };

            getEditBlog();
        }

    }, [location.state]);

    useEffect(() => {
        getBlog();
    }, [search]);

    return (
        <div className="container">

            <Navbar />

            <main>

                {/* form start */}
                <form onSubmit={handleSubmit}>

                    <div className="row mt-5">
                        <div className="d-flex mb-3">

                            <div className="col-md-6 me-3">
                                <label htmlFor="title">Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter blog title..."
                                    onChange={handleChange}
                                    value={blog.title || ''}
                                    name="title"
                                    id="title"
                                />
                                {error.title && <span className="text-danger">{error.title}</span>}
                            </div>

                            <div className="col-md-6 ms-3">
                                <label htmlFor="authorName">Author Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter author name..."
                                    onChange={handleChange}
                                    value={blog.authorName || ''}
                                    name="authorName"
                                    id="authorName"
                                />
                                {error.authorName && <span className="text-danger">{error.authorName}</span>}
                            </div>

                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className="d-flex mb-3">

                            <div className="col-md-6 me-3">
                                <label htmlFor="date">Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    onChange={handleChange}
                                    value={blog.date || ''}
                                    name="date"
                                    id="date"
                                />
                                {error.date && <span className="text-danger">{error.date}</span>}
                            </div>

                            <div className="col-md-6 ms-3">
                                <label htmlFor="category">Category</label>
                                <select
                                    className="form-select"
                                    name="category"
                                    id="category"
                                    onChange={handleChange}
                                    value={blog.category || ''}
                                >
                                    <option disabled value="">Select blog category...</option>
                                    <option value="Technology">Technology</option>
                                    <option value="Education">Education</option>
                                    <option value="Programming">Programming</option>
                                    <option value="Lifestyle">Lifestyle</option>
                                    <option value="Travel">Travel</option>
                                    <option value="Food">Food</option>
                                </select>
                                {error.category && <span className="text-danger">{error.category}</span>}
                            </div>

                        </div>
                    </div>

                    <div className="row mt-3">
                        <div className="d-flex mb-3">

                            <div className="col-md-6 me-3">
                                <label htmlFor="imageUrl">Image Url</label>
                                <input
                                    type="url"
                                    className="form-control"
                                    placeholder="Enter image URL..."
                                    name="imageUrl"
                                    id="imageUrl"
                                    onChange={handleChange}
                                    value={blog.imageUrl || ''}
                                />
                                {error.imageUrl && <span className="text-danger">{error.imageUrl}</span>}
                            </div>

                            <div className="col-md-6 ms-3">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    name="description"
                                    placeholder="Write your blog description..."
                                    rows={1}
                                    style={{ fieldSizing: "content", resize: "none" }}
                                    className="form-control"
                                    id="description"
                                    onChange={handleChange}
                                    value={blog.description || ''}
                                ></textarea>
                                {error.description && <span className="text-danger">{error.description}</span>}
                            </div>

                        </div>
                    </div>

                    <div className="text-end mb-5">
                        <button type="submit" className="btn btn-light">
                            {editId == null ? "Submit" : "Update"}
                        </button>
                    </div>

                </form>

            </main>
        </div>
    );
};

export default WriteBlog;
