// import ListGroup from "./components/ListGroup";

// function App() {
//  return <div>
//    <ListGroup />
//  </div>
// }

import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Footer from "./components/Footer";

function App() {
  return (
    <div style={{ backgroundColor: "#f8f0ff" }}>
      <Navbar />
      <Hero />
      <Products />
      <Footer />
    </div>
  );
}

export default App;