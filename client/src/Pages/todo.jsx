import React from "react";
import { useState, useEffect } from "react";
import { getTasks, createTask, deleteTask, updateTask } from "../API/todoapi";

const Todo = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // Add Task
  const handleAddTask = async () => {
    if (!title || !description) {
      alert("Please fill the fields");
      return;
    }

    await createTask({
      title,
      description,
    });

    const res = await getTasks();
    setTasks(res.data);

    setTitle("");
    setDescription();
  };

  // Fetch tasks
  useEffect(() => {
    const fetchTasks = async () => {
      const res = await getTasks();
      setTasks(res.data);
    };

    fetchTasks();
  }, []);

  // Delete Task
  const handleDelete = async (id) => {
    await deleteTask(id);

    const res = await getTasks();
    setTasks(res.data);
  };

  // Start Edit
  const handleEdit = (task) => {
    setEditId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  // Update Task
  const handleUpdate = async () => {
    await updateTask(editId, {
      title: editTitle,
      description: editDescription,
    });

    const res = await getTasks();
    setTasks(res.data);

    setEditId(null);
    setEditTitle("");
    setEditDescription("");
  };

  // Toggle Complete
  const toggleComplete = async (task) => {
    await updateTask(task._id, {
      completed: !task.completed,
    });

    const res = await getTasks();
    setTasks(res.data);
  };

  return (
    <div className="min-h-screen bg-[#FFF5D9] flex justify-center items-start pt-8 px-4">
      <div className="w-full max-w-lg bg-[#FFF5D9] p-6 rounded-3xl shadow-[0_20px_47px_rgba(0,0,0,0.15)] border-2 border-[#F3CCA9]">
        <h1 className="text-5xl font-extrabold text-center mb-7 tracking-widest text-[#AF4A33]">
          TO-DO LIST
        </h1>

        {/* Input Section */}
        <div className="mb-8 space-y-4">
          <input
            type="text"
            placeholder="Enter task title"
            className="w-full bg-[#F4D49F] border-0 rounded-2xl px-5 py-3 text-[#6C3A2A] placeholder-[#7F513E] focus:outline-none focus:ring-4 focus:ring-[#F3CAA7]/50 transition duration-200"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter task description"
            rows="4"
            className="w-full bg-[#F6B87A] border-0 rounded-2xl px-5 py-3 text-[#5B2F23] placeholder-[#7F513E] focus:outline-none focus:ring-4 focus:ring-[#f8b687]/50 transition duration-200 resize-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            onClick={handleAddTask}
            className="w-full bg-[#DE7A3F] hover:bg-[#cf6f38] text-white font-bold px-6 py-3 rounded-full transition duration-200 transform hover:scale-105"
          >
            Add Task
          </button>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="group relative bg-[#FBDCBB] p-4 rounded-2xl shadow-lg hover:shadow-2xl transition duration-200 border border-[#F4B279]"
            >
              {editId === task._id ? (
                <div className="flex flex-col gap-3 w-full">
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="border border-[#F3CCA9] bg-[#F4D49F] rounded-xl px-3 py-2 text-[#6C3A2A] focus:outline-none focus:ring-3 focus:ring-[#F3CAA7] transition duration-200"
                  />

                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="border border-[#F3CCA9] bg-[#F4D49F] rounded-xl px-3 py-2 text-[#6C3A2A] focus:outline-none focus:ring-3 focus:ring-[#F3CAA7] transition duration-200 resize-none"
                    rows="3"
                  />

                  <button
                    onClick={handleUpdate}
                    className="bg-[#DE7A3F] hover:bg-[#cf6f38] text-white font-semibold px-4 py-2 rounded-full transition duration-200"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task)}
                    className="mt-1 w-5 h-5 text-[#AF4A33] bg-[#F3CCA9] border-[#DE7A3F] rounded focus:ring-[#DE9663] focus:ring-2"
                  />

                  <div className="flex-1">
                    <span
                      className={`font-semibold block ${
                        task.completed
                          ? "line-through text-[#A66A56]"
                          : "text-[#5B2F23]"
                      }`}
                    >
                      {task.title}
                    </span>

                    <p
                      className={`text-sm mt-1 ${
                        task.completed
                          ? "line-through text-[#A66A56]"
                          : "text-[#8A523A]"
                      }`}
                    >
                      {task.description}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(task)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-md transition duration-200 flex items-center justify-center"
                      title="Edit"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </button>

                    <button
                      onClick={() => handleDelete(task._id)}
                      className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-md transition duration-200 flex items-center justify-center"
                      title="Delete"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              {/* Hover Card */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Todo;
