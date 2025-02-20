import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const Update = () => {
    const { id } = useParams(); 
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    
    useEffect(() => {
        const fetchTask = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`http://localhost:3000/api/v1/task/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });                
                setTitle(response.data.task.title);
                setDesc(response.data.task.desc);
            } catch (error) {
                console.error("Error fetching task:", error);
            }
        };
        fetchTask();
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            const token = localStorage.getItem('token');
            const response = await axios.put(
                `http://localhost:3000/api/v1/task/updatetask/${id}`,
                { title, desc },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            console.log(response.data);
            alert('Task updated successfully!');
            navigate('/home'); 
        } catch (error) {
            console.error(error);
            setError('Failed to update task. Please try again.');
        }
    };

    return (
        <section className="flex justify-center items-center h-screen bg-gray-950">
            <form
                onSubmit={handleUpdate}
                className="bg-gray-900 shadow-lg rounded-lg p-8 w-96 flex flex-col gap-4 border border-gray-700"
            >
                <h2 className="text-2xl font-semibold text-center text-gray-300">Update Task</h2>
                {error && <p className="text-red-400 text-center">{error}</p>}
                
                <input
                    type="text"
                    placeholder="New Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="p-2 border border-gray-600 rounded-md outline-none focus:ring-2 focus:ring-blue-400 bg-gray-800 text-white placeholder-gray-400 transition duration-300"
                />
                <textarea
                    placeholder="New Description"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    className="p-2 border border-gray-600 rounded-md outline-none focus:ring-2 focus:ring-blue-400 bg-gray-800 text-white placeholder-gray-400 transition duration-300"
                />
                <button
                    type="submit"
                    className="bg-blue-500 text-white py-2 rounded-md cursor-pointer hover:bg-blue-600 transition duration-300 shadow-md hover:shadow-blue-500/50"
                >
                    Update Task
                </button>
            </form>
        </section>
    );
};

export default Update;
