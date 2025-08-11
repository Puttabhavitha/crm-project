import React from "react";
import Sidebar from "./components/Sidebar";
import ProjectTable from "./components/ProjectTable";
import "./App.css"; // ✅ Import CSS here
import "./components/ProjectTable.css";



function App() {
  return (
    <div className="app">
      <div className="sidebar">
        <Sidebar />
      </div>
      <div className="main-content">
        <ProjectTable />
      </div>
    </div>
  );
}

export default App;
