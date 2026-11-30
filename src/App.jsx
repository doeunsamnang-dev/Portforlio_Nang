import Menu_page from "./components/header";
import Home from "./page/home";
import Skill from "./page/skill";
import Project from "./page/project";
import Experience from "./page/exp";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Menu_page />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skill" element={<Skill />} />
        <Route path="/project" element={<Project />} />
        <Route path="/experience" element={<Experience />} />
      </Routes>
    </>
  );
}

export default App;
