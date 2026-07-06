import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "80vh",
          paddingTop: "90px",
          background: "#f8fafc",
        }}
      >
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;