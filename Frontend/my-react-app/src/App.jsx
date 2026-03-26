import { Routes, Route, BrowserRouter } from "react-router-dom";
import Login from "./components/Login";
import LandingPage from "./components/LandingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element ={<Logout/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;