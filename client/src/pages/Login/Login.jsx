import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

import { loginUser } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login } = useContext(AuthContext);

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const data = await loginUser(formData);

            if (data.success) {

                // Store JWT Token
                localStorage.setItem(
                    "token",
                    data.token
                );

                // Store User Details
                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );

                // Update Auth Context
                await login();

                toast.success("User Login Successful");

                setTimeout(() => {

                    navigate("/user/dashboard");

                }, 1000);

            }

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Login Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container mt-5">

            <ToastContainer
                position="top-right"
                autoClose={3000}
            />

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-body">

                            <h2 className="text-center mb-4">

                                User Login

                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Email

                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">

                                        Password

                                    </label>

                                    <input
                                        type="password"
                                        name="password"
                                        className="form-control"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >

                                    {

                                        loading

                                            ? "Logging In..."

                                            : "User Login"

                                    }

                                </button>

                            </form>

                            <p className="text-center mt-3">

                                Don't have an account?{" "}

                                <Link to="/register">

                                    Register

                                </Link>

                            </p>

                            <p className="text-center">

                                Admin?

                                {" "}

                                <Link to="/admin/login">

                                    Login Here

                                </Link>

                            </p>

                            <p className="text-center">

                                <Link to="/">

                                    ← Back to Home

                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;