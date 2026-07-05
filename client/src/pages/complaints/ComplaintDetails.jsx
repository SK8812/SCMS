import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getComplaintById } from "../../services/complaintService";
import "./ComplaintDetails.css";

function ComplaintDetails() {

    const { id } = useParams();

    const [complaint, setComplaint] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchComplaint();

    }, []);

    const fetchComplaint = async () => {

        try {

            const response = await getComplaintById(id);

            setComplaint(response.complaint);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (
            <div className="loading">
                Loading...
            </div>
        );

    }

    if (!complaint) {

        return (
            <div className="loading">
                Complaint Not Found
            </div>
        );

    }

    return (

        <div className="details-container">

            <div className="details-card">

                <div className="details-header">

                    <h2>Complaint Details</h2>

                    <Link
                        to="/user/complaints"
                        className="back-btn"
                    >
                        Back
                    </Link>

                </div>

                <div className="details-grid">

                    <div>

                        <strong>Complaint ID</strong>

                        <p>{complaint.complaintId}</p>

                    </div>

                    <div>

                        <strong>Status</strong>

                        <p>{complaint.status}</p>

                    </div>

                    <div>

                        <strong>Category</strong>

                        <p>{complaint.category}</p>

                    </div>

                    <div>

                        <strong>Priority</strong>

                        <p>{complaint.priority}</p>

                    </div>

                    <div>

                        <strong>Department</strong>

                        <p>{complaint.department || "Not Assigned"}</p>

                    </div>

                    <div>

                        <strong>Assigned To</strong>

                        <p>{complaint.assignedTo || "Not Assigned"}</p>

                    </div>

                    <div>

                        <strong>Assigned Email</strong>

                        <p>{complaint.assignedEmail || "-"}</p>

                    </div>

                    <div>

                        <strong>Location</strong>

                        <p>{complaint.location}</p>

                    </div>

                    <div>

                        <strong>Latitude</strong>

                        <p>{complaint.latitude || "-"}</p>

                    </div>

                    <div>

                        <strong>Longitude</strong>

                        <p>{complaint.longitude || "-"}</p>

                    </div>

                    <div>

                        <strong>Created</strong>

                        <p>
                            {new Date(
                                complaint.createdAt
                            ).toLocaleString()}
                        </p>

                    </div>

                    <div>

                        <strong>Updated</strong>

                        <p>
                            {new Date(
                                complaint.updatedAt
                            ).toLocaleString()}
                        </p>

                    </div>

                    <div>

                        <strong>Due Date</strong>

                        <p>

                            {
                                complaint.dueDate
                                    ? new Date(
                                          complaint.dueDate
                                      ).toLocaleDateString()
                                    : "-"
                            }

                        </p>

                    </div>

                    <div>

                        <strong>Resolved Date</strong>

                        <p>

                            {
                                complaint.resolvedAt
                                    ? new Date(
                                          complaint.resolvedAt
                                      ).toLocaleString()
                                    : "-"
                            }

                        </p>

                    </div>

                </div>

                <div className="description">

                    <h3>Description</h3>

                    <p>{complaint.description}</p>

                </div>

                <div className="remarks">

                    <h3>Remarks</h3>

                    <p>{complaint.remarks || "No remarks available."}</p>

                </div>

                <div className="evidence">

                    <h3>Evidence</h3>

                    {

                        complaint.evidence &&
                        complaint.evidence.length > 0 ?

                            complaint.evidence.map((file, index) => (

                                <div key={index}>

                                    <a
                                        href={file.fileUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        {file.fileName}
                                    </a>

                                </div>

                            ))

                            :

                            <p>No evidence uploaded.</p>

                    }

                </div>

            </div>

        </div>

    );

}

export default ComplaintDetails;