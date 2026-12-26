
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {

    const navigate = useNavigate();
    const url = 'http://localhost:3000/users';

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState({});
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const validation = () => {

        let error = {};

        if (!user.email) error.email = "Email is Required!";
        if (!user.password) error.password = "Password is Required!";

        if (user.password && user.password.length < 6) {
            error.password = "Password must be at least 6 characters!";
        }

        setError(error);
        return Object.keys(error).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validation()) {
            try {
                const res = await axios.get(`${url}?email=${user.email}`);

                const oldUser = res.data.find(
                    (item) => item.password === user.password
                );

                if (oldUser) {
                    localStorage.setItem('user', JSON.stringify(oldUser));
                    setError({});
                    navigate('/home');
                } else {
                    setError({
                        email: "Invalid Email or Password!"
                    });
                }

            } catch (err) {
                console.log(err);
            }
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">Login</h2>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={user.email}
                                    onChange={handleChange}
                                />
                                {error.email && <span className="text-danger">{error.email}</span>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Password</label>

                                <div className="input-group">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        className="form-control"
                                        placeholder="Enter password"
                                        value={user.password}
                                        onChange={handleChange}
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>

                                {error.password && <span className="text-danger">{error.password}</span>}
                            </div>

                            <button type="submit" className="btn btn-primary w-100">
                                Login
                            </button>

                        </form>

                        <p className="text-center mt-3 mb-0">
                            Don't have an account?
                            <Link to="/register" className="ms-1">Register</Link>
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
