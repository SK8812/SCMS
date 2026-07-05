import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import dashboardService from "../../services/dashboardService";

import "./RecentComplaintsTable.css";

function RecentComplaintsTable() {

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {

        try {

            const response = await dashboardService.getRecentComplaintsTable();

            console.log("Recent Complaints:", response);

            if (response.success) {

                setComplaints(response.complaints.slice(0, 5));

            }

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (
            <div className="recent-card">
                <h3>Loading...</h3>
            </div>
        );

    }

    return (

        <div className="recent-card">

            <div className="recent-header">

                <h3>Recent Complaints</h3>

                <Link
                    to="/user/complaints"
                    className="view-all"
                >
                    View All →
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

                complaints.map((item) => (

                    <div
                        className="complaint-item"
                        key={item._id}
                    >

                        <div>

                            <h4>{item.title}</h4>

                            <small>{item.complaintId}</small>

                        </div>

                        <div>

                            <span
                                className={`status ${item.status.replace(/\s+/g, "").toLowerCase()}`}
                            >
                                {item.status}
                            </span>

                        </div>

                    </div>

                ))

            }

        </div>

    );

}

export default RecentComplaintsTable;