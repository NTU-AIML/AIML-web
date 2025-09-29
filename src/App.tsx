
import './globals.css';
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./Navbar"

import Home from "./Home"
import About from "./About"
import Events from "./Events"
import Cactus from "./Cactus"


function App() {
  return (
    <div className="min-h-screen bg-primary">
      <Navbar />
      
      <main className="main-content">
        <Routes>
          <Route path="/Home" element={<Home/>} />
          <Route path="/About" element={<About/>} />
          <Route path="/Events" element={<Events/>} />
          <Route path="/Cactus" element={<Cactus/>} />
          <Route path="/" element={<Navigate to="/Home" />} />
          <Route path="*" element={<Navigate to="/Home" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
