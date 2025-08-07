import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      navigate("/");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="p-8 bg-white rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <input type="text" placeholder="Username" className="w-full p-2 mb-3 border rounded" onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <input type="email" placeholder="Email" className="w-full p-2 mb-3 border rounded" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" className="w-full p-2 mb-3 border rounded" onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button onClick={handleRegister} className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600">Register</button>
        <p className="mt-4 text-sm">Already have an account? <a href="/" className="text-blue-600 underline">Login here</a></p>
      </div>
    </div>
  );
}
