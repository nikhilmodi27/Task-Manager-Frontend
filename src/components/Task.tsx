/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import { useEffect, useState } from "react";
import { API_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import {
  addTask,
  setTasks,
  removeTask,
  toggleTaskCompletion,
} from "../utils/taskSlice";

const Task = () => {
  const dispatch = useDispatch();
  const taskData = useSelector((store: { task: any }) => store.task);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const result = await axios.get(`${API_URL}/task/list`, {
        withCredentials: true,
      });

      dispatch(setTasks(result.data.tasks));
    } catch (err) {
      setError("Failed to fetch tasks. Please try again.");
      console.error("Task fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e: any) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      setError("Title and Description are required.");
      return;
    }

    try {
      const newTask = { title, description, status };

      const result = await axios.post(`${API_URL}/task/create`, newTask, {
        withCredentials: true,
      });

      dispatch(addTask([result.data.task]));

      setTitle("");
      setDescription("");
      setError("");
      setStatus("pending");
    } catch (err) {
      setError("Failed to add task. Please try again.");
      console.error("Add task error:", err);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await axios.delete(`${API_URL}/task/delete/${taskId}`, {
        withCredentials: true,
      });
      dispatch(removeTask(taskId));
    } catch (err) {
      setError("Failed to delete task. Please try again.");
      console.error("Delete task error:", err);
    }
  };

  const handleToggleComplete = async (task: any) => {
    const newStatus = task.status === "completed" ? "pending" : "completed";
    try {
      await axios.put(
        `${API_URL}/task/update/${task._id}`,
        { title: task.title, description: task.description, status: newStatus },
        { withCredentials: true }
      );
      dispatch(toggleTaskCompletion(task._id));
    } catch (err) {
      setError("Failed to update task. Please try again.");
      console.error("Toggle complete error:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Task Management
        </h1>

        <form onSubmit={handleAddTask} className="mb-6 space-y-4">
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            placeholder="Enter task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Add Task
          </button>
        </form>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded mb-4">
            {error}
          </div>
        )}

        {loading && <p className="text-gray-500">Loading tasks...</p>}

        {!loading && (!taskData || taskData.length === 0) && (
          <p className="text-gray-500 text-center">
            No tasks available. Add one!
          </p>
        )}

        <div className="space-y-4">
          {taskData &&
            taskData.map((task: any, index: number) => (
              <div
                key={task._id || index}
                className={`border p-4 rounded-lg shadow-sm hover:shadow-md transition ${task.status === "completed"
                    ? "bg-green-50 border-green-300"
                    : "bg-white"
                  }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2
                      className={`text-lg font-semibold ${task.status === "completed"
                          ? "text-gray-400 line-through"
                          : "text-gray-800"
                        }`}
                    >
                      {task.title}
                    </h2>
                    <p
                      className={`mt-2 ${task.status === "completed"
                          ? "text-gray-400 line-through"
                          : "text-gray-600"
                        }`}
                    >
                      {task.description}
                    </p>
                    <span
                      className={`inline-block mt-2 text-xs font-medium px-2 py-1 rounded-full ${task.status === "completed"
                          ? "bg-green-200 text-green-800"
                          : "bg-yellow-200 text-yellow-800"
                        }`}
                    >
                      {task.status}
                    </span>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleToggleComplete(task)}
                      className={`px-3 py-1 text-sm rounded-lg transition ${task.status === "completed"
                          ? "bg-yellow-500 hover:bg-yellow-600 text-white"
                          : "bg-green-600 hover:bg-green-700 text-white"
                        }`}
                    >
                      {task.status === "completed"
                        ? "Undo"
                        : "Complete"}
                    </button>
                    <button
                      onClick={() => handleDeleteTask(task._id)}
                      className="px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Task;
