import { useEffect, useState } from "react";
import { getMyComplaints } from "../../services/complaintService";
import { Link } from "react-router-dom";
import "./ComplaintList.css";

function ComplaintList() {

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchComplaints();

    }, []);

    const fetchComplaints = async () => {

        try {

            const response = await getMyComplaints();

            setComplaints(response.complaints);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="loading">

                Loading complaints...

            </div>

        );

    }

    return (

        <div className="complaint-list-container">

            <div className="complaint-list-card">

                <div className="header">

                    <h2>My Complaints</h2>

                    <Link
                        to="/user/create"
                        className="new-btn"
                    >
                        + New Complaint
                    </Link>

                </div>

                {
                    complaints.length === 0 ?

                        (

                            <div className="empty">

                                No complaints found.

                            </div>

                        )

                        :

                        (

                            <table>

                                <thead>

                                    <tr>

                                        <th>ID</th>

                                        <th>Title</th>

                                        <th>Category</th>

                                        <th>Priority</th>

                                        <th>Status</th>

                                        <th>Date</th>

                                        <th>Action</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {

                                        complaints.map((complaint) => (

                                            <tr key={complaint._id}>

                                                <td>

                                                    {complaint.complaintId}

                                                </td>

                                                <td>

                                                    {complaint.title}

                                                </td>

                                                <td>

                                                    {complaint.category}

                                                </td>

                                                <td>

                                                    <span className={`priority ${complaint.priority.toLowerCase()}`}>

                                                        {complaint.priority}

                                                    </span>

                                                </td>

                                                <td>

                                                    <span
                                                        className={`status ${complaint.status.toLowerCase().replace(/\s/g, "-")}`}
                                                    >

                                                        {complaint.status}

                                                    </span>

                                                </td>

                                                <td>

                                                    {
                                                        new Date(
                                                            complaint.createdAt
                                                        ).toLocaleDateString()
                                                    }

                                                </td>

                                                <td>

                                                    <Link
                                                        to={`/user/complaints/${complaint._id}`}
                                                        className="view-btn"
                                                    >
                                                        View
                                                    </Link>

                                                </td>

                                            </tr>

                                        ))

                                    }

                                </tbody>

                            </table>

                        )

                }

            </div>

        </div>

    );

}

export default ComplaintList;