import { Outlet } from "react-router-dom";
import NavBar from "../components/common/navbar/NavBar";
import Footer from "../components/common/footer/Footer";
import ScrollToTop from "../components/common/scrollToTop/ScrollToTop";
import Stage from "../stage/Stage";

const Main = () => (
  <div className="relative min-h-screen">
    <Stage />
    <NavBar />
    <div className="relative z-10">
      <Outlet />
      <Footer />
    </div>
    <ScrollToTop />
  </div>
);

export default Main;
