import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ViewDoctors from "./pages/ViewDoctorPage";
import EditDoctor from "./pages/EditDoctor";
import ViewSpecializations from "./pages/ViewSpecializations";
import ViewDoctorSpec from "./pages/DoctorSpecPage";
import ViewTodaySurgery from "./pages/TodaySurgeryPage";
import HomePage from "./pages/HomePage";
import AddDoctorPage from "./pages/AddDoctorPage";
import DoctorSpecPage from "./pages/DoctorSpecPage";
import TodaySurgeryPage from "./pages/TodaySurgeryPage";
import AddSurgeryPage from "./pages/AddSurgeryPage";
import EditDoctorPage from "./pages/EditDoctor";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
    <BrowserRouter>
    {/* <div class ="container">
      <h2>Cure Well</h2>
      </div> 
       */}
  

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/view-doctors" element={<ViewDoctors />} />
        <Route path="/add" element={<AddDoctorPage />} />
        <Route path="/edit/:id" element={<EditDoctorPage />} />
        <Route path="/docspec" element={<ViewSpecializations />} />
        <Route path="spec" element={<DoctorSpecPage />} />
        <Route path="/surgery" element={<TodaySurgeryPage />} />
        <Route path="/add-surgery" element={<AddSurgeryPage />}/>
        <Route path="/about" element={<AboutPage />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;