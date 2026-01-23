import logo from './logo.svg';
import './App.css';
import LandingPage from './Pages/LandingPage';
import EstimationPage from './Pages/EstimationPage';
import MetalPage from './Pages/MetalPage';
import { BrowserRouter, Routes, Route } from "react-router-dom"


const App = () => {

  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/estimate" element={<EstimationPage />} />
         <Route path="/metal" element={<MetalPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;