import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {

    const navigate = useNavigate();
    const url = 'http://localhost:3000/users';

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [error, setError] = useState({});

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const validation = () => {

        let error = {};

        if (!user.name) error.name = "Please fill all Required Details!";
        if (!user.email) error.email = "Please fill all Required Details!";
        if (!user.password) error.password = "Please fill all Required Details!";
        if (!user.confirmPassword) error.confirmPassword = "Please fill all Required Details!";

        if (user.password && user.password.length < 6) {
            error.password = "Password must be at least 6 characters!";
        }

        if (user.password && user.confirmPassword && user.password !== user.confirmPassword) {
            error.confirmPassword = "Password does not match!";
        }

        setError(error);
        return Object.keys(error).length === 0;
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validation()) {
            createUser();
            setError({});
        };
    }

    const createUser = async () => {
        try {
            const res = await axios.post(url, {
                name: user.name,
                email: user.email,
                password: user.password
            });

            console.log(res.data);
            localStorage.setItem('user', JSON.stringify(res.data));
            navigate('/home');

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">Create Account</h2>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="Enter your name"
                                    value={user.name}
                                    onChange={handleChange}
                                />
                                {error.name && <span className='text-danger'>{error.name}</span>}
                            </div>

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
                                {error.email && <span className='text-danger'>{error.email}</span>}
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
                                {error.password && <span className='text-danger'>{error.password}</span>} <br />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Confirm Password</label>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    className="form-control"
                                    placeholder="Confirm password"
                                    value={user.confirmPassword}
                                    onChange={handleChange}
                                />
                                {error.confirmPassword && <span className='text-danger'>{error.confirmPassword}</span>}
                            </div>

                            <button type="submit" className="btn btn-primary w-100">
                                Sign Up
                            </button>

                        </form>

                        <p className="text-center mt-3 mb-0">
                            Already have an account?
                            <Link to="/login" className="ms-1">Login</Link>
                        </p>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default Register;
