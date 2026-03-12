import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { HeartPulse } from "lucide-react";

export default function SignupPage() {
  const [role, setRole] = useState("Patient");
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", dob: "", phone: "", gender: "Other",
    specialization: "", hospital: "", experience: "", licenseNumber: ""
  });
  const [error, setError] = useState("");
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const validatePassword = (pass) => {
    return pass.length >= 6;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!validatePassword(formData.password)) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {
      const payload = { ...formData, role };
      const user = await register(payload);
      navigate(user.role === "Doctor" ? "/doctor" : "/patient");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 p-4 py-12">
      <Link to="/" className="flex items-center gap-2 mb-8">
        <HeartPulse className="h-8 w-8 text-primary" />
        <span className="text-2xl font-bold bg-gradient-to-r from-primary to-[#8A5074] bg-clip-text text-transparent">
          CareVoice AI
        </span>
      </Link>
      
      <Card className="w-full max-w-xl shadow-xl border-slate-200">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <p className="text-sm text-slate-500 mt-2">Join CareVoice AI today</p>
        </CardHeader>
        <CardContent>
          {/* Role Toggle */}
          <div className="flex p-1 bg-slate-100 rounded-lg mb-6">
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === "Patient" ? "bg-white shadow-sm text-primary" : "text-slate-500 hover:text-slate-900"}`}
              onClick={() => setRole("Patient")}
            >
              Patient
            </button>
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === "Doctor" ? "bg-white shadow-sm text-primary" : "text-slate-500 hover:text-slate-900"}`}
              onClick={() => setRole("Doctor")}
            >
              Doctor
            </button>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md font-medium">{error}</div>}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" value={formData.password} onChange={handleChange} required />
              {formData.password && !validatePassword(formData.password) && (
                <p className="text-xs text-red-500">Password is too weak (min 6 chars).</p>
              )}
            </div>

            {role === "Patient" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input id="dob" name="dob" type="date" value={formData.dob} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" placeholder="+1234567890" value={formData.phone} onChange={handleChange} required />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="gender">Gender</Label>
                  <select 
                    id="gender" 
                    name="gender" 
                    value={formData.gender} 
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            )}

            {role === "Doctor" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="specialization">Specialization</Label>
                  <Input id="specialization" name="specialization" placeholder="Cardiologist" value={formData.specialization} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experience">Experience (Years)</Label>
                  <Input id="experience" name="experience" type="number" placeholder="5" value={formData.experience} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hospital">Hospital / Clinic Name</Label>
                  <Input id="hospital" name="hospital" placeholder="General Hospital" value={formData.hospital} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber">License Number</Label>
                  <Input id="licenseNumber" name="licenseNumber" placeholder="LIC12345" value={formData.licenseNumber} onChange={handleChange} required />
                </div>
              </div>
            )}
            
            <Button type="submit" className="w-full bg-primary hover:bg-[#8A5074] text-white mt-6">
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              Log in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
