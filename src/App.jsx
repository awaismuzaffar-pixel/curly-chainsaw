import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import VideoGrid from "./components/VideoGrid";
import "./App.css";

function App() {
  const [category, setCategory] = useState("home");
  return (
    <div className="app">
      <Navbar />
      <div className="main">
        <Sidebar onSelectCategory={setCategory} /> {/* prass handler*/}
        <div className="content">
          <VideoGrid category={category} />
         
        </div>
      </div>
    </div>
  );
}

export default App;
