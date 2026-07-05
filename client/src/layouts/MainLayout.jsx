import Navbar from "../components/Navbar/Navbar";

function MainLayout({ sidebar, children }) {
  return (
    <>
      <Navbar />

      <div
        style={{
          display: "flex",
          minHeight: "100vh"
        }}
      >
        {sidebar}

        <main
          style={{
            flex: 1,
            padding: "20px",
            background: "#f5f5f5"
          }}
        >
          {children}
        </main>
      </div>
    </>
  );
}

export default MainLayout;