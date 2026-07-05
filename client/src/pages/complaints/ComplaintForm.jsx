import { useState } from "react";
import { createComplaint } from "../../services/complaintService";
import "./ComplaintForm.css";

function ComplaintForm() {

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({

        title: "",

        description: "",

        category: "",

        priority: "Medium",

        department: "",

        location: "",

        latitude: "",

        longitude: ""

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };

    const getCurrentLocation = () => {

        if (!navigator.geolocation) {

            alert("Geolocation not supported.");

            return;

        }

        navigator.geolocation.getCurrentPosition(

            (position) => {

                setFormData((prev) => ({

                    ...prev,

                    latitude: position.coords.latitude,

                    longitude: position.coords.longitude

                }));

            },

            () => {

                alert("Unable to fetch location.");

            }

        );

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setError("");

        setMessage("");

        try {

            const response = await createComplaint(formData);

            setMessage(response.message);

            setFormData({

                title: "",

                description: "",

                category: "",

                priority: "Medium",

                department: "",

                location: "",

                latitude: "",

                longitude: ""

            });

        }

        catch (err) {

            setError(

                err.response?.data?.message ||

                "Complaint submission failed."

            );

        }

        finally {

            setLoading(false);

        }

    };
        return (

        <div className="complaint-container">

            <div className="complaint-card">

                <h2>Submit Complaint</h2>

                <p>
                    Fill in the details below to register your complaint.
                </p>

                {message &&

                    <div className="alert success">

                        {message}

                    </div>

                }

                {error &&

                    <div className="alert error">

                        {error}

                    </div>

                }

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Complaint Title</label>

                        <input

                            type="text"

                            name="title"

                            value={formData.title}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <div className="form-group">

                        <label>Category</label>

                        <select

                            name="category"

                            value={formData.category}

                            onChange={handleChange}

                            required
                        >

                            <option value="">

                                Select Category

                            </option>

                            <option>Electrical</option>

                            <option>Water</option>

                            <option>Road</option>

                            <option>Garbage</option>

                            <option>Street Light</option>

                            <option>Drainage</option>

                            <option>Maintenance</option>

                            <option>Others</option>

                        </select>

                    </div>

                    <div className="form-group">

                        <label>Priority</label>

                        <select

                            name="priority"

                            value={formData.priority}

                            onChange={handleChange}

                        >

                            <option>Low</option>

                            <option>Medium</option>

                            <option>High</option>

                        </select>

                    </div>

                    <div className="form-group">

                        <label>Department</label>

                        <select

                            name="department"

                            value={formData.department}

                            onChange={handleChange}

                        >

                            <option value="">

                                Select Department

                            </option>

                            <option>Electrical Department</option>

                            <option>Water Supply Department</option>

                            <option>Road & Transport Department</option>

                            <option>Sanitation Department</option>

                            <option>Public Works Department</option>

                            <option>Maintenance Department</option>

                            <option>Other</option>

                        </select>

                    </div>

                    <div className="form-group">

                        <label>Location</label>

                        <input

                            type="text"

                            name="location"

                            value={formData.location}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <div className="row">

                        <div className="form-group">

                            <label>Latitude</label>

                            <input

                                type="number"

                                name="latitude"

                                value={formData.latitude}

                                onChange={handleChange}

                            />

                        </div>

                        <div className="form-group">

                            <label>Longitude</label>

                            <input

                                type="number"

                                name="longitude"

                                value={formData.longitude}

                                onChange={handleChange}

                            />

                        </div>

                    </div>

                    <button

                        type="button"

                        className="location-btn"

                        onClick={getCurrentLocation}

                    >

                        Use Current Location

                    </button>

                    <div className="form-group">

                        <label>Description</label>

                        <textarea

                            rows="5"

                            name="description"

                            value={formData.description}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <button

                        type="submit"

                        className="submit-btn"

                        disabled={loading}

                    >

                        {

                            loading ?

                                "Submitting..." :

                                "Submit Complaint"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default ComplaintForm;