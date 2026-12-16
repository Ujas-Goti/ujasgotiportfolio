import { HashRouter } from "react-router-dom";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <HashRouter>
      <Navbar />
      <Home />
      <Footer />
    </HashRouter>
  );
};

export default App;
