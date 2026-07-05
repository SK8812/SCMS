import "./Hero.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        {/* Left Side */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>
            Smart Complaint
            <span> Management System</span>
          </h1>

          <p>
            A modern platform to register, track and resolve complaints
            efficiently with complete transparency, analytics and
            real-time notifications.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started
            </Link>

            <a href="#features" className="secondary-btn">
              Learn More
            </a>
          </div>
        </motion.div>

        {/* Right Side */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="login-card user-card">
            <h2>User Portal</h2>

            <p>
              Register complaints, monitor progress,
              receive notifications.
            </p>

            <Link to="/login">
              <button>User Login</button>
            </Link>
          </div>

          <div className="login-card admin-card">
            <h2>Administrator</h2>

            <p>
              Manage complaints, assign departments,
              generate reports.
            </p>

            <Link to="/admin/login">
              <button>Admin Login</button>
            </Link>
          </div>

          <div className="login-card register-card">
            <h2>New User?</h2>

            <p>
              Create your account and start submitting
              complaints instantly.
            </p>

            <Link to="/register">
              <button>Create Account</button>
            </Link>
          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;