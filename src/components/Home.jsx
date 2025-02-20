import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [tasks, setTasks] = useState([]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {       
            const token = localStorage.getItem('token');
            const response = await axios.post('http://localhost:3000/api/v1/task/addtask', { title, desc }, { headers: { Authorization: `Bearer ${token}` } });
            console.log(response.data);
            setTitle('');
            setDesc('');
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        const fetchTasks = async () => {
            const token = localStorage.getItem('token');
            const response = await axios.get('http://localhost:3000/api/v1/task/alltask', { headers: { Authorization: `Bearer ${token}` } });
            setTasks(response.data.alltask);
        };
        fetchTasks();
    });

    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:3000/api/v1/task/removetask/${id}`, { headers: { Authorization: `Bearer ${token}` } });
            setTasks(tasks.filter((item) => item._id !== id));
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <section className="sm:p-8 p-4 bg-gray-900 min-h-screen text-white">
            <div className="max-w-lg mx-auto bg-gray-800 p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-semibold text-center mb-6">Add New Task</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                        type="text" 
                        placeholder="Task Title" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input 
                        type="text" 
                        placeholder="Task Description" 
                        value={desc} 
                        onChange={(e) => setDesc(e.target.value)} 
                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <input 
                        type="submit" 
                        value="Add Task" 
                        className="w-full bg-blue-500 text-white py-2 rounded-md cursor-pointer hover:bg-blue-600 transition duration-300"
                    />
                </form>
            </div>

            <div className="max-w-lg mx-auto mt-8 bg-gray-800 p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-semibold text-center mb-6">Your Tasks</h2>
                <ul className="space-y-4 ">
                    {tasks.map((task) => (
                        <li key={task._id} className="p-4 bg-gray-700 border border-gray-600 flex justify-between rounded-md shadow-md hover:shadow-lg transition duration-300 items-center max-sm:flex-wrap">
                            <div>
                                <h3 className="text-lg font-semibold">{task.title}</h3>
                                <p className="text-gray-300">{task.desc}</p>
                            </div>
                            <div className="flex gap-2 h-9 max-sm:pt-1">
                            <button 
                                className="bg-red-600 text-white rounded-lg px-5 py-1 hover:bg-red-700 transition"
                                onClick={() => handleDelete(task._id)}
                            >Delete</button>
                            <Link 
                                to={`/update/${task._id}`} 
                                className="bg-blue-600 text-white px-4 py-1 rounded-lg hover:bg-blue-700 transition"
                            >Update</Link>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Home;
