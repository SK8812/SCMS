import AdminLayout from "../../layouts/AdminLayout";
import DashboardCard from "../../components/Cards/DashboardCard";

function Dashboard() {
  return (
    <AdminLayout>

      <h2>Admin Dashboard</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap"
        }}
      >

        <DashboardCard title="Total" value="0" />

        <DashboardCard title="Pending" value="0" />

        <DashboardCard title="Assigned" value="0" />

        <DashboardCard title="Resolved" value="0" />

        <DashboardCard title="Rejected" value="0" />

        <DashboardCard
          title="Overdue Pending"
          value="0"
        />

      </div>

    </AdminLayout>
  );
}

export default Dashboard;