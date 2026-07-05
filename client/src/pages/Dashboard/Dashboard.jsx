import { useEffect, useState } from "react";

import DashboardCard from "../../components/Cards/DashboardCard";
import StatusChart from "../../components/Charts/StatusChart";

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

            const response = await dashboardService.getDashboardStats();

            console.log("Dashboard Response:", response);

            if (response.success) {
                setStats(response.data);
            }

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }
    };

    if (loading) {
        return (
            <div className="dashboard-page">
                <h2>Loading Dashboard...</h2>
            </div>
        );
    }

    return (

        <div className="dashboard-page">

            {/* Dashboard Header */}

            <div className="dashboard-header">

                <h1>Welcome Back 👋</h1>

                <p>Here's a summary of your complaints.</p>

            </div>

            {/* Dashboard Statistics */}

            <div className="stats-grid">

                <DashboardCard
                    title="Total Complaints"
                    value={stats.totalComplaints}
                    color="#2196F3"
                    icon="📋"
                />

                <DashboardCard
                    title="Pending"
                    value={stats.pending}
                    color="#FF9800"
                    icon="⏳"
                />

                <DashboardCard
                    title="Assigned"
                    value={stats.assigned}
                    color="#3F51B5"
                    icon="👨‍💼"
                />

                <DashboardCard
                    title="Resolved"
                    value={stats.resolved}
                    color="#4CAF50"
                    icon="✅"
                />

            </div>

            {/* Complaint Status Chart */}

            <div className="dashboard-section">

                <StatusChart stats={stats} />

            </div>

        </div>

    );

}

export default Dashboard;