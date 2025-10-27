import React, { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./Components/Navbar";

const App = () => {

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis();

    // Smooth scroll update
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <div>
      <Navbar />
    </div>
  );
};

export default App;
