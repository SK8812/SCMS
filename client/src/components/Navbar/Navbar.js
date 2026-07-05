import "./Navbar.css";

import { Link } from "react-router-dom";
import { useContext } from "react";
import { FaBars } from "react-icons/fa";

import { AuthContext } from "../../context/AuthContext";

function Navbar() {

    const {

        user,

        logout

    } = useContext(AuthContext);

    return (

        <nav className="navbar">

            <div className="container nav-container">

                <div className="logo">

                    <Link
                        to="/"
                        className="logo-link"
                    >

                        SCMS

                    </Link>

                </div>

                <ul className="nav-links">

                    <li>

                        <Link to="/">Home</Link>

                    </li>

                    <li>

                        <a href="#features">

                            Features

                        </a>

                    </li>

                    <li>

                        <a href="#about">

                            About

                        </a>

                    </li>

                    <li>

                        <a href="#contact">

                            Contact

                        </a>

                    </li>

                </ul>

                <div className="nav-buttons">

                    {

                        user ?

                        (

                            <>

                                <Link
                                    to={
                                        user.role === "admin"

                                            ?

                                            "/admin/dashboard"

                                            :

                                            "/user/dashboard"
                                    }
                                >

                                    <button className="login-btn">

                                        Dashboard

                                    </button>

                                </Link>

                                <button
                                    className="register-btn"
                                    onClick={logout}
                                >

                                    Logout

                                </button>

                            </>

                        )

                        :

                        (

                            <>

                                <Link to="/login">

                                    <button className="login-btn">

                                        User Login

                                    </button>

                                </Link>

                                <Link to="/admin/login">

                                    <button className="login-btn">

                                        Admin Login

                                    </button>

                                </Link>

                                <Link to="/register">

                                    <button className="register-btn">

                                        Register

                                    </button>

                                </Link>

                            </>

                        )

                    }

                </div>

                <div className="mobile-menu">

                    <FaBars />

                </div>

            </div>

        </nav>

    );

}

export default Navbar;