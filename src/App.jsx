import CoffeeHeader from "./components/layout/Header";
import Menu from "./components/menu/Menu";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <div className="page">
      <CoffeeHeader />
      <Menu />
      <Footer />
    </div>
  );
}

export default App;