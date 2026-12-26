
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BlogDetail = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [blog, setBlog] = useState({});
    const [like, setLike] = useState(false);
    const [count, setCount] = useState(0);

    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    const url = `http://localhost:3000/blog/${id}`;

    const user = JSON.parse(localStorage.getItem('user') || 'null');

    // Get Blog start
    const getBlog = async () => {
        try {
            const res = await axios.get(url);

            setBlog(res.data);
            setComments(res.data.comments || []);

        } catch (error) {
            console.log(error);
        }
    };
    // Get Blog end

    // Edit Blog start
    const editBlog = () => {
        navigate('/writeBlog', {
            state: { editId: id }
        });
    };
    // Edit Blog end

    // Delete Blog start
    const deleteBlog = async () => {

        if (user?.email !== blog.ownerEmail) {
            alert("You cannot delete this blog!");
            return;
        }

        if (window.confirm("Are you sure you want to delete this blog?")) {
            try {
                await axios.delete(url);
                navigate('/home');
            } catch (error) {
                console.log(error);
            }
        }
    };
    // Delete Blog end

    useEffect(() => {
        getBlog();
    }, [id]);

    // Add and Update Comment start
    const handleComment = async () => {

        if (comment.trim() === "") {
            return;
        }

        if (!user) {
            alert("Please login first!");
            return;
        }

        try {

            let updatedComments;

            if (editIndex !== null) {

                updatedComments = [...comments];

                updatedComments[editIndex] = {
                    ...updatedComments[editIndex],
                    text: comment
                };

            } else {

                const newComment = {
                    id: Date.now(),
                    text: comment,
                    name: user.name,
                    email: user.email
                };

                updatedComments = [...comments, newComment];
            }

            const res = await axios.patch(url, {
                comments: updatedComments
            });

            console.log(res);

            setComments(updatedComments);
            setComment("");
            setEditIndex(null);

        } catch (error) {
            console.log(error);
        }
    };
    // Add and Update Comment end

    // Edit Comment start
    const handleEdit = (index) => {

        if (user && user.email === comments[index].email) {
            setComment(comments[index].text);
            setEditIndex(index);
        }
    };
    // Edit Comment end

    // Delete Comment start
    const handleDelete = async (index) => {

        if (!user || user.email !== comments[index].email) {
            return;
        }

        try {

            const updatedComments = comments.filter(
                (value, i) => i !== index
            );

            const res = await axios.patch(url, {
                comments: updatedComments
            });

            console.log(res);

            setComments(updatedComments);

        } catch (error) {
            console.log(error);
        }
    };
    // Delete Comment end

    return (
        <>
            <Navbar />

            <div className="container mt-5 mb-5">

                {/* Blog Image */}
                <img
                    src={blog.imageUrl}
                    alt={blog.title}
                    style={{
                        width: "600px",
                        height: "300px",
                        objectFit: "cover"
                    }}
                />

                {/* Blog Title */}
                <h1 className="mt-4">{blog.title}</h1>

                {/* Category */}
                <p>
                    <b className="bg-danger text-white ps-4 pe-4 p-2 rounded-5 fs-4">
                        {blog.category}
                    </b>
                </p>

                {/* Published Date */}
                <p className="mt-3">
                    <u className='text-info fw-semibold fs-5'>
                        Published: {blog.date}
                    </u>
                </p>

                {/* Description */}
                <p style={{
                    textAlign: "justify",
                    whiteSpace: "pre-line",
                    lineHeight: "1.8"
                }}>
                    {blog.description}
                </p>

                {/* Author */}
                <h5 className="fs-4 text-end fw-lighter mb-5">
                    <i>By: {blog.authorName}</i>
                </h5>

                <hr />

                {/* Like Button */}
                <div className="mt-4 mb-4">

                    <button
                        className={`btn ${like ? 'btn-danger' : 'btn-outline-danger'}`}
                        onClick={() => {
                            setLike(!like);
                            setCount(like ? count - 1 : count + 1);
                        }}
                    >
                        ❤️ Like
                    </button>

                    <span className="ms-3">{count} Likes</span>

                </div>

                <hr />

                {/* Comment Box */}
                <div className="mt-4 mb-5">

                    <h3>Comments</h3>

                    <textarea
                        className="form-control mb-3"
                        rows="1"
                        placeholder="Write your comment..."
                        value={comment}
                        style={{
                            resize: "none",
                            overflow: "hidden"
                        }}
                        onChange={(e) => setComment(e.target.value)}
                        onInput={(e) => {
                            e.target.style.height = "auto";
                            e.target.style.height = e.target.scrollHeight + "px";
                        }}
                    ></textarea>

                    <button
                        className="btn btn-primary"
                        onClick={handleComment}
                    >
                        {editIndex !== null ? "Update" : "Submit"}
                    </button>

                    {editIndex !== null && (
                        <button
                            className="btn btn-secondary ms-2"
                            onClick={() => {
                                setComment("");
                                setEditIndex(null);
                            }}
                        >
                            Cancel
                        </button>
                    )}

                    {/* Show Comments */}
                    <div className="mt-4">

                        {
                            comments.map((value, index) => {

                                return (
                                    <div className="mb-4" key={value.id}>

                                        <h6 className="fw-bold mb-1">
                                            {value.name}
                                        </h6>

                                        <p className="mb-2">
                                            {value.text}
                                        </p>

                                        {/* Only Comment Owner Can Edit/Delete */}
                                        {
                                            user && user.email === value.email && (
                                                <div>

                                                    <button
                                                        className="btn btn-sm btn-outline-primary me-2"
                                                        onClick={() => handleEdit(index)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() => handleDelete(index)}
                                                    >
                                                        Delete
                                                    </button>

                                                </div>
                                            )
                                        }

                                    </div>
                                );
                            })
                        }

                    </div>

                </div>

                <div>
                    {/* Blog Edit and Delete */}
                    {user && user.email === blog.ownerEmail && (
                        <div className="mb-4">

                            <button
                                className="btn btn-success me-2"
                                onClick={editBlog}
                            >
                                Edit Blog
                            </button>

                            <button
                                className="btn btn-danger"
                                onClick={deleteBlog}
                            >
                                Delete Blog
                            </button>

                        </div>
                    )}
                </div>

            </div>

            <Footer/>

        </>
    );
};

export default BlogDetail;
