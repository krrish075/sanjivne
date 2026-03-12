import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";

// Placeholders for Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DoctorDashboard from "./pages/DoctorDashboard";

// New Patient Pages
import PatientLayout from "./components/PatientLayout";
import Home from "./pages/Patient/Home";
import Consultation from "./pages/Patient/Consultation";
import Report from "./pages/Patient/Report";
import Appointments from "./pages/Patient/Appointments";


const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      
      {/* Patient Nested Routes using PatientLayout */}
      <Route 
        path="/patient" 
        element={<PatientLayout />} 
      >
        <Route index element={<Home />} />
        <Route path="consultation" element={<Consultation />} />
        <Route path="report" element={<Report />} />
        <Route path="appointments" element={<Appointments />} />
      </Route>
      
      <Route 
        path="/doctor/*" 
        element={
          <ProtectedRoute allowedRole="Doctor">
            <DoctorDashboard />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
