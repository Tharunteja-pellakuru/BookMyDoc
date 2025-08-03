import Header from "./components/Header.js";
import Footer from "./components/Footer.js";
import { Outlet } from "react-router-dom";

const App = () => {
  return (
    <div className="flex flex-col h-screen">
      {" "}
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default App;
