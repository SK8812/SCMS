import { useEffect, useState } from "react";

import UserLayout from "../../layouts/UserLayout";

import DashboardCard from "../../components/Cards/DashboardCard";
import StatusChart from "../../components/Charts/StatusChart";
import RecentComplaintsTable from "../../components/Tables/RecentComplaintsTable";

import dashboardService from "../../services/dashboardService";

import "./Dashboard.css";

function Dashboard() {

    const [stats, setStats] = useState({

        totalComplaints: 0,

        pending: 0,

        assigned: 0,

        resolved: 0

    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const response =
                await dashboardService.getDashboardStats();

            console.log(response);

            if (response.success) {

                setStats(response.data);

            }

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <UserLayout>

                <h2>Loading Dashboard...</h2>

            </UserLayout>

        );

    }

    return (

        <UserLayout>

            <div className="dashboard-page">

                <div className="dashboard-header">

                    <h1>

                        Welcome Back 👋

                    </h1>

                    <p>

                        Here's a summary of your complaints.

                    </p>

                </div>

                <div className="stats-grid">

                    <DashboardCard

                        title="Total Complaints"

                        value={stats.totalComplaints}

                        icon="📋"

                        color="#2196F3"

                    />

                    <DashboardCard

                        title="Pending"

                        value={stats.pending}

                        icon="⏳"

                        color="#FF9800"

                    />

                    <DashboardCard

                        title="Assigned"

                        value={stats.assigned}

                        icon="👨‍💼"

                        color="#3F51B5"

                    />

                    <DashboardCard

                        title="Resolved"

                        value={stats.resolved}

                        icon="✅"

                        color="#4CAF50"

                    />

                </div>

                <div className="dashboard-content">

                    <div className="left-panel">

                        <RecentComplaintsTable />

                    </div>

                    <div className="right-panel">

                        <StatusChart

                            stats={stats}

                        />

                    </div>

                </div>

            </div>

        </UserLayout>

    );

}

export default Dashboard;