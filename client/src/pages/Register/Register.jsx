import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { registerUser } from "../../services/authService";

import { toast, ToastContainer } from "react-toastify";

function Register() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({

        name: "",

        email: "",

        password: "",

        phone: ""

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

            await registerUser(formData);

            toast.success("Registration Successful");

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Registration Failed"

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

                <div className="col-md-6">

                    <div className="card shadow">

                        <div className="card-body">

                            <h2 className="text-center">

                                Register

                            </h2>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label>Name</label>

                                    <input

                                        type="text"

                                        name="name"

                                        className="form-control"

                                        onChange={handleChange}

                                        required

                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Email</label>

                                    <input

                                        type="email"

                                        name="email"

                                        className="form-control"

                                        onChange={handleChange}

                                        required

                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Phone</label>

                                    <input

                                        type="text"

                                        name="phone"

                                        className="form-control"

                                        onChange={handleChange}

                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Password</label>

                                    <input

                                        type="password"

                                        name="password"

                                        className="form-control"

                                        onChange={handleChange}

                                        required

                                    />

                                </div>

                                <button

                                    className="btn btn-success w-100"

                                    disabled={loading}

                                >

                                    {

                                        loading ?

                                            "Registering..." :

                                            "Register"

                                    }

                                </button>

                            </form>

                            <p className="mt-3 text-center">

                                Already have an account?

                                <Link to="/login">

                                    Login

                                </Link>

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Register;