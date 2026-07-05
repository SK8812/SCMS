import MainLayout from "./MainLayout";
import Sidebar from "../components/Sidebar/Sidebar";

function AdminLayout({ children }) {
  return (
    <MainLayout sidebar={<Sidebar role="admin" />}>
      {children}
    </MainLayout>
  );
}

export default AdminLayout;