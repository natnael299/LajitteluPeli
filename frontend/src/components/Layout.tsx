import { Outlet } from "react-router-dom";
import Header from "./shared/Header";
import Footer from "./shared/Footer";

function Layout() {
  return (
    <div>
      <Header />
      <main className="bodyMain">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
