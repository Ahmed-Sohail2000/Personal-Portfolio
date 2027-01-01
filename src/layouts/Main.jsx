import { Outlet, useLocation } from "react-router-dom";
import NavBar from "../components/common/navbar/NavBar";
import Footer from "../components/common/footer/Footer";
import ScrollToTop from "../components/common/scrollToTop/ScrollToTop";
import Stage from "../stage/Stage";

// Sections use h2, so a section opened as its own page needs a page title.
const PAGE_TITLES = {
  "/about": "About Ahmed Sohail",
  "/projects": "Projects by Ahmed Sohail",
  "/services": "Services",
  "/contact": "Contact Ahmed Sohail",
};

const Main = () => {
  const title = PAGE_TITLES[useLocation().pathname.replace(/\/$/, "")];

  return (
    <div className="relative min-h-screen">
      <Stage />
      <NavBar />
      <div className="relative z-10 flex min-h-svh flex-col">
        <main className="flex flex-1 flex-col">
          {title && <h1 className="sr-only">{title}</h1>}
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollToTop />
    </div>
  );
};

export default Main;
