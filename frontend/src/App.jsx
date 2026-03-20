import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/todos';

function App() {
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState({ title: '', description: '' });

    useEffect(() => { fetchTodos(); }, []);

    const fetchTodos = async () => {
        const res = await axios.get(API_URL);
        setTodos(res.data);
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!task.title) return;
        await axios.post(API_URL, task);
        setTask({ title: '', description: '' });
        fetchTodos();
    };

   const toggleStatus = async (todo) => {
    
    await axios.put(`${API_URL}/${todo._id}`, { completed: !todo.completed });
    fetchTodos();
};

    const deleteTodo = async (id) => {
        await axios.delete(`${API_URL}/${id}`);
        fetchTodos();
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-slate-800 mb-8">My Tasks</h1>

                {/* Create Task Form */}
                <form onSubmit={handleAdd} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
                    <div className="flex flex-col gap-4">
                        <input 
                            className="text-lg font-medium outline-none border-b focus:border-blue-500 py-1"
                            placeholder="What needs to be done?"
                            value={task.title}
                            onChange={(e) => setTask({...task, title: e.target.value})}
                        />
                        <textarea 
                            className="text-slate-500 outline-none resize-none"
                            placeholder="Add description (optional)..."
                            value={task.description}
                            onChange={(e) => setTask({...task, description: e.target.value})}
                        />
                        <button className="bg-blue-600 text-white font-bold py-2 rounded-lg hover:bg-blue-700 transition">
                            Add Task
                        </button>
                    </div>
                </form>

                {/* Todo List */}
                <div className="space-y-4">
                    {todos.map(todo => (
                        <div key={todo._id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between group">
                            <div className="flex items-start gap-4">
                                <button 
    onClick={() => toggleStatus(todo)}
    className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${todo.completed ? 'bg-green-500 border-green-500' : 'border-slate-300'}`}
>
    {todo.completed && <span className="text-white text-xs">✓</span>}
</button>
                                <div>
                                    <h3 className={`text-lg font-semibold ${todo.status === 'Completed' ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                                        {todo.title}
                                    </h3>
                                    <p className="text-slate-500 text-sm">{todo.description}</p>
                                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                                        {new Date(todo.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                            <button 
                                onClick={() => deleteTodo(todo._id)}
                                className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition"
                            >
                                Delete
                            </button>
                        </div>
                    ))}
                    {todos.length === 0 && <p className="text-center text-slate-400 mt-10">No tasks found. Enjoy your day!</p>}
                </div>
            </div>
        </div>
    );
}

export default App;