import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts';

export default function Dashboard() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post("http://localhost:5000/api/upload", formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "multipart/form-data",
      },
    });
    setData(res.data.data);
  };

  return (
    <div>
      <Navbar />
      <div className="p-4 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Upload Excel File</h2>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} className="mb-4" />
        <button onClick={handleUpload} className="bg-blue-600 text-white px-4 py-2 rounded">Upload</button>

        {data.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xl font-bold mb-2">Excel Data</h3>
            <div className="overflow-x-auto border rounded">
              <table className="table-auto w-full border-collapse border">
                <thead className="bg-gray-200">
                  <tr>{Object.keys(data[0]).map((key, idx) => <th key={idx} className="p-2 border">{key}</th>)}</tr>
                </thead>
                <tbody>
                  {data.map((row, i) => (
                    <tr key={i}>
                      {Object.values(row).map((val, j) => <td key={j} className="p-2 border">{val}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-bold mb-2">Bar Chart</h4>
              <BarChart width={500} height={300} data={data}>
                <XAxis dataKey={Object.keys(data[0])[0]} />
                <YAxis />
                <Tooltip />
                <Bar dataKey={Object.keys(data[0])[1]} fill="#8884d8" />
              </BarChart>
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-bold mb-2">Pie Chart</h4>
              <PieChart width={400} height={300}>
                <Pie
                  data={data}
                  dataKey={Object.keys(data[0])[1]}
                  nameKey={Object.keys(data[0])[0]}
                  cx="50%" cy="50%" outerRadius={100} fill="#82ca9d" label
                >
                  {data.map((entry, index) => (
                    <Cell key={index} fill={["#0088FE", "#00C49F", "#FFBB28", "#FF8042"][index % 4]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
