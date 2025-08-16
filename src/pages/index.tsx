import { useEffect, useState } from 'react';
import axios from 'axios';

interface IStudent {
  id?: string;
  name: string;
  email: string;
  address: string;
  date: string;
  image?: string;
}

const initialState: IStudent = {
  name: '',
  email: '',
  address: '',
  date: '',
};

const API_URL = 'https://689c84f058a27b18087e814a.mockapi.io/student';

const Students = () => {
  const [formData, setFormData] = useState<IStudent>(initialState);
  const [students, setStudents] = useState<IStudent[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchStudents = async () => {
    const res = await axios.get(API_URL);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, formData);
      setEditingId(null);
    } else {
      await axios.post(API_URL, formData);
    }

    setFormData(initialState);
    fetchStudents();
  };

  const handleDelete = async (id?: string) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchStudents();
  };

  const handleEdit = (student: IStudent) => {
    setFormData(student);
    setEditingId(student.id || null);
  };

  return (
    <div className=" min-h-screen bg-gradient-to-br from-white via-gray-100 to-gray-200 p-6 text-gray-900">
      <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-800">Students CRUD</h1>

      <div className="max-w-lg mx-auto bg-white shadow-md rounded-xl p-6 mb-10 border border-gray-200">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            value={formData.name}
            onChange={handleChange}
            name="name"
            placeholder="Name"
            className="border border-gray-300 bg-white text-gray-900 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            value={formData.email}
            onChange={handleChange}
            name="email"
            placeholder="Email"
            className="border border-gray-300 bg-white text-gray-900 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            value={formData.address}
            onChange={handleChange}
            name="address"
            placeholder="Address"
            className="border border-gray-300 bg-white text-gray-900 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            value={formData.date}
            onChange={handleChange}
            name="date"
            type="date"
            className="border border-gray-300 bg-white text-gray-900 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="bg-blue-500 hover:bg-blue-600 transition-all py-3 rounded-lg font-semibold text-white">
            {editingId ? 'Update' : 'Create'}
          </button>
        </form>
      </div>

      <div className=" container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {students.map((st: IStudent) => (
          <div
            key={st.id}
            className="bg-white border border-gray-200 h-[300px] w-[350px] rounded-xl shadow-md hover:shadow-lg transition"
          >
            <img
              src={st.image || `https://i.pravatar.cc/150?u=${st.id}`}
              alt={st.name}
              className="w-24 h-24 mx-auto mt-4 rounded-full object-cover border border-gray-300"
            />
            <h2 className="text-lg font-bold text-center mt-4 text-gray-800">{st.name}</h2>
            <p className="text-gray-600 text-center">{st.email}</p>
            <p className="text-gray-500 text-center">{st.address}</p>
            <p className="text-gray-400 text-center text-sm">{st.date}</p>

            <div className="flex justify-center gap-4 mt-5">
              <button
                onClick={() => handleEdit(st)}
                className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-sm font-semibold text-white"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(st.id)}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg text-sm font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Students;
