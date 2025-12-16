import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import All from "./project/All";
import ITinfoform from "./project/ITinfoform";
import CivilInfoForm from "./project/CivilInfoForm";
import ArtsInfoForm from "./project/ArtsInfoForm";
import Ece from "./project/Ece";
import CSE from "./project/CSE";
import Science from "./project/Science";
import Mba from "./project/Mba";
import Law from "./project/Law";
import MedicalInfoForm from "./project/MedicalInfoForm";
import McaInfoForm from "./project/McaInfoForm";
import Mec from "./project/Mec";
import EeeInfoForm from "./project/EeeInfoForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<All />} />
        <Route path="/it" element={<ITinfoform />} />
        <Route path="/civil" element={<CivilInfoForm />} />
        <Route path="/arts" element={<ArtsInfoForm />} />
        <Route path="/ece" element={<Ece />} />
        <Route path="/cse" element={<CSE />} />
        <Route path="/science" element={<Science />} />
        <Route path="/mba" element={<Mba />} />
        <Route path="/law" element={<Law />} />
        <Route path="/medical" element={<MedicalInfoForm />} />
        <Route path="/mca" element={<McaInfoForm />} />
        <Route path="/mec" element={<Mec />} />
        <Route path="/eee" element={<EeeInfoForm />} />
        
      </Routes>
    </Router>
  );
}

export default App;
