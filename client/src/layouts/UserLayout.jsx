import MainLayout from "./MainLayout";
import Sidebar from "../components/Sidebar/Sidebar";

function UserLayout({ children }) {
  return (
    <MainLayout sidebar={<Sidebar role="user" />}>
      {children}
    </MainLayout>
  );
}

export default UserLayout;