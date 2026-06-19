import Footer from "../components/common/Footer";
import Navbar from "../components/common/Navbar";
import HomePage from "../pages/HomePage";

function MainLayout() {
  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <HomePage />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
