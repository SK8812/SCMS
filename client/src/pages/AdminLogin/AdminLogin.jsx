import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

import { loginAdmin } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";

function AdminLogin() {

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

            const data = await loginAdmin(formData);

            if (data.success) {

                localStorage.setItem("token", data.token);

                localStorage.setItem(
                    "user",
                    JSON.stringify(data.admin)
                );

                await login();

                toast.success("Admin Login Successful");

                setTimeout(() => {

                    navigate("/admin/dashboard");

                }, 1000);

            }

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Admin Login Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container mt-5">

            <ToastContainer />

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-body">

                            <h2 className="text-center mb-4">

                                Admin Login

                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label>Email</label>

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

                                    <label>Password</label>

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
                                    className="btn btn-dark w-100"
                                    disabled={loading}
                                >

                                    {
                                        loading
                                            ? "Logging In..."
                                            : "Admin Login"
                                    }

                                </button>

                            </form>

                            <p className="text-center mt-3">

                                Back to

                                <Link to="/">

                                    Home

                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminLogin;