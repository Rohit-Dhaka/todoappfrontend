import axios from "axios";
import React, { useEffect, useState } from "react";


const Home = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [completed, setCompleted] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editTask, setEditTask] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://todoappbackend-3.onrender.com/api/v1/task/addtask",
        { title, desc, completed },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle("");
      setDesc("");
      setCompleted(false);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "https://todoappbackend-3.onrender.com/api/v1/task/alltask",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTasks(response.data.alltask);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  },[]);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`https://todoappbackend-3.onrender.com/api/v1/task/removetask/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(tasks.filter((item) => item._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleToggleCompleted = async (id, currentStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `https://todoappbackend-3.onrender.com/api/v1/task/updatetask/${id}`,
        { completed: !currentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const openEditModal = (task) => {
    setEditTask(task);
  };

  const handleUpdateTask = async () => {
    if (!editTask) return;
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `https://todoappbackend-3.onrender.com/api/v1/task/updatetask/${editTask._id}`,
        { title: editTask.title, desc: editTask.desc },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditTask(null);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="sm:p-8 p-4 bg-gray-900 min-h-screen text-white flex flex-col items-center">
      <div className="w-full max-w-md bg-gray-800 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">Add New Task</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-white"
          />
          <input
            type="text"
            placeholder="Task Description"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-white"
          />
          <input
            type="submit"
            value="Add Task"
            className="w-full bg-white text-gray-900 py-2 rounded-md cursor-pointer"
          />
        </form>
      </div>

    
      <div className="w-full mt-4">
        <input
          type="text"
          placeholder="Search tasks by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-white"
        />
      </div>

      <div className="w-full mt-8 bg-gray-800  rounded-lg shadow-lg pt-5">
        <h2 className="text-2xl font-semibold text-center mb-6">Your Tasks</h2>
        <ul className="mt-3 flex flex-row flex-wrap">
          {tasks
            .filter((task) =>
              task.title.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((task) => (
              <li key={task._id} className="w-full px-4 lg:w-[25%] md:w-[50%] py-4">
                <div className="bg-gray-700 p-4 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold">{task.title}</h3>
                  <p className="text-gray-300">{task.desc}</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() =>
                        handleToggleCompleted(task._id, task.completed)
                      }
                    />
                    <span
                      className={task.completed ? "text-green-600" : "text-red-600"}
                    >
                      {task.completed ? "Completed" : "Pending"}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button
                      className="bg-red-600 text-white rounded-lg px-5 py-1"
                      onClick={() => handleDelete(task._id)}
                    >
                      Delete
                    </button>
                    <button
                      className="bg-blue-500 text-white rounded-lg px-5 py-1"
                      onClick={() => openEditModal(task)}
                    >
                      Update
                    </button>
                  </div>
                </div>
              </li>
            ))}
        </ul>
      </div>

      
      {editTask && (
        <div className="fixed inset-0 flex items-center justify-center  bg-opacity-50 backdrop-blur-md bg-opacity-50 ">
          <div className="bg-gray-800 sm:p-6 p-3 rounded-lg shadow-lg mx-3">
            <h2 className="text-2xl font-semibold text-center mb-6">Update Task</h2>
            <input
              type="text"
              placeholder="Task Title"
              value={editTask.title}
              onChange={(e) => setEditTask({ ...editTask, title: e.target.value })}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white"
            />
            <input
              type="text"
              placeholder="Task Description"
              value={editTask.desc}
              onChange={(e) => setEditTask({ ...editTask, desc: e.target.value })}
              className="w-full p-3 bg-gray-700 border border-gray-600 rounded-md text-white mt-2"
            />
            <div className="flex justify-between mt-4">
              <button
                className="bg-green-500 text-white px-4 py-2 rounded-md"
                onClick={handleUpdateTask}
              >
                Save
              </button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded-md"
                onClick={() => setEditTask(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Home;
