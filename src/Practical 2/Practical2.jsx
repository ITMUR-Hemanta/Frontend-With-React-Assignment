
import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";

import {
    Routes,
    Route,
    NavLink,
    useNavigate,
    useParams,
} from "react-router-dom";

import "./Practical2.css";

// Shared task context
const TaskContext = createContext();

const initialTasks = [
    {
        id: 1,
        title: "Complete React Assignment",
        subject: "Frontend Development",
        priority: "High",
        dueDate: "2026-12-22",
        completed: false,
        description: "Complete the React practical assignment and test all components.",
    },
    {
        id: 2,
        title: "Prepare Database Notes",
        subject: "Database Management",
        priority: "Medium",
        dueDate: "2026-12-24",
        completed: false,
        description: "Revise SQL queries, normalization and database concepts.",
    },
    {
        id: 3,
        title: "JavaScript Practice",
        subject: "Programming",
        priority: "Low",
        dueDate: "2026-12-20",
        completed: true,
        description: "Practice ES6 features and JavaScript fundamentals.",
    },
];

function TaskProvider({ children }) {
    const [tasks, setTasks] = useState(initialTasks);

    const addTask = (task) => {
        setTasks((previous) => [
            { ...task, id: Date.now(), completed: false },
            ...previous,
        ]);
    };

    const updateTask = (id, updatedTask) => {
        setTasks((previous) =>
            previous.map((task) =>
                task.id === id ? { ...task, ...updatedTask } : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasks((previous) => previous.filter((task) => task.id !== id));
    };

    const toggleTask = (id) => {
        setTasks((previous) =>
            previous.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    };

    return (
        <TaskContext.Provider
            value={{ tasks, addTask, updateTask, deleteTask, toggleTask }}
        >
            {children}
        </TaskContext.Provider>
    );
}

function useTasks() {
    return useContext(TaskContext);
}

function TaskStats({ tasks }) {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

    const stats = [
        { label: "Total Tasks", value: total, icon: "▤", color: "blue" },
        { label: "Completed", value: completed, icon: "✓", color: "green" },
        { label: "Pending", value: pending, icon: "◷", color: "orange" },
        { label: "Progress", value: `${progress}%`, icon: "↗", color: "purple" },
    ];

    return (
        <div className="task-stats">
            {stats.map((stat) => (
                <div className="task-stat-card" key={stat.label}>
                    <div className={`task-stat-icon ${stat.color}`}>{stat.icon}</div>
                    <div>
                        <h3>{stat.value}</h3>
                        <p>{stat.label}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function TaskForm({ existingTask, onSave, onCancel }) {
    const titleRef = useRef(null);

    const [formData, setFormData] = useState({
        title: existingTask?.title || "",
        subject: existingTask?.subject || "",
        priority: existingTask?.priority || "Medium",
        dueDate: existingTask?.dueDate || "",
        description: existingTask?.description || "",
    });

    useEffect(() => {
        titleRef.current?.focus();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!formData.title.trim() || !formData.subject.trim()) {
            return;
        }

        onSave(formData);
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-grid">
                <label>
                    Task Title *
                    <input
                        ref={titleRef}
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter task title"
                        required
                    />
                </label>

                <label>
                    Subject *
                    <input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter subject"
                        required
                    />
                </label>

                <label>
                    Priority
                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>
                </label>

                <label>
                    Due Date
                    <input
                        type="date"
                        name="dueDate"
                        value={formData.dueDate}
                        onChange={handleChange}
                    />
                </label>
            </div>

            <label>
                Description
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Add task details..."
                    rows="4"
                />
            </label>

            <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={onCancel}>
                    Cancel
                </button>
                <button type="submit" className="primary-btn">
                    {existingTask ? "Update Task" : "Create Task"}
                </button>
            </div>
        </form>
    );
}

function TaskCard({ task, onEdit }) {
    const { deleteTask, toggleTask } = useTasks();
    const navigate = useNavigate();

    return (
        <article className={`task-card ${task.completed ? "completed-task" : ""}`}>
            <button
                className={`task-check ${task.completed ? "checked" : ""}`}
                onClick={() => toggleTask(task.id)}
                aria-label="Toggle task completion"
            >
                {task.completed ? "✓" : ""}
            </button>

            <div className="task-card-content">
                <div className="task-title-row">
                    <h3>{task.title}</h3>
                    <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
                </div>

                <p className="task-subject">{task.subject}</p>

                <div className="task-meta">
                    <span>◷ {task.dueDate || "No due date"}</span>
                    <span>{task.completed ? "Completed" : "In Progress"}</span>
                </div>

                <div className="task-actions">
                    <button onClick={() => navigate(`task/${task.id}`)}>View Details</button>
                    <button onClick={() => onEdit(task)}>Edit</button>
                    <button className="delete-action" onClick={() => deleteTask(task.id)}>
                        Delete
                    </button>
                </div>
            </div>
        </article>
    );
}

function Dashboard() {
    const { tasks, addTask, updateTask } = useTasks();

    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");

    const handleSave = (data) => {
        if (editingTask) {
            updateTask(editingTask.id, data);
            setEditingTask(null);
        } else {
            addTask(data);
        }

        setShowForm(false);
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setShowForm(true);
    };

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch =
            task.title.toLowerCase().includes(search.toLowerCase()) ||
            task.subject.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" ||
            (filter === "Pending" && !task.completed) ||
            (filter === "Completed" && task.completed);

        return matchesSearch && matchesFilter;
    });

    return (
        <>
            <section className="task-welcome">
                <div>
                    <span className="task-eyebrow">YOUR PRODUCTIVITY SPACE</span>
                    <h2>Welcome back, Student! 👋</h2>
                    <p>Organize your studies. Stay focused. Achieve more.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => {
                        setEditingTask(null);
                        setShowForm(!showForm);
                    }}
                >
                    + Add New Task
                </button>
            </section>

            <TaskStats tasks={tasks} />

            {showForm && (
                <section className="task-panel">
                    <div className="task-panel-heading">
                        <h2>{editingTask ? "Edit Task" : "Create New Task"}</h2>
                    </div>

                    <TaskForm
                        existingTask={editingTask}
                        onSave={handleSave}
                        onCancel={() => {
                            setShowForm(false);
                            setEditingTask(null);
                        }}
                    />
                </section>
            )}

            <section className="task-panel">
                <div className="task-panel-heading">
                    <div>
                        <span className="task-eyebrow">TASK MANAGEMENT</span>
                        <h2>My Tasks</h2>
                    </div>

                    <span className="task-count">{tasks.length} tasks</span>
                </div>

                <div className="task-toolbar">
                    <input
                        type="search"
                        placeholder="Search tasks or subjects..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                    <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                        <option>All</option>
                        <option>Pending</option>
                        <option>Completed</option>
                    </select>
                </div>

                <div className="task-list">
                    {filteredTasks.length > 0 ? (
                        filteredTasks.map((task) => (
                            <TaskCard key={task.id} task={task} onEdit={handleEdit} />
                        ))
                    ) : (
                        <div className="empty-tasks">
                            <span>✓</span>
                            <h3>No tasks found</h3>
                            <p>Try changing your search or create a new task.</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}

function TaskDetails() {
    const { taskId } = useParams();
    const { tasks } = useTasks();
    const navigate = useNavigate();

    const task = tasks.find((item) => item.id === Number(taskId));

    if (!task) {
        return (
            <div className="empty-tasks">
                <h2>Task Not Found</h2>
                <button className="primary-btn" onClick={() => navigate("/practical-2")}>
                    Back to Dashboard
                </button>
            </div>
        );
    }

    return (
        <section className="task-panel detail-page">
            <button className="back-btn" onClick={() => navigate("/practical-2")}>
                ← Back to Dashboard
            </button>

            <span className="task-eyebrow">TASK DETAILS / #{task.id}</span>
            <h2>{task.title}</h2>
            <p className="task-subject">{task.subject}</p>

            <div className="details-grid-task">
                <div>
                    <span>Priority</span>
                    <strong>{task.priority}</strong>
                </div>
                <div>
                    <span>Due Date</span>
                    <strong>{task.dueDate || "Not specified"}</strong>
                </div>
                <div>
                    <span>Status</span>
                    <strong>{task.completed ? "Completed" : "Pending"}</strong>
                </div>
            </div>

            <h3>Description</h3>
            <p className="task-description">
                {task.description || "No description provided."}
            </p>
        </section>
    );
}

function TaskLayout() {
    const { tasks } = useTasks();

    return (
        <main className="practical2-page">
            <header className="practical2-header">
                <div>
                    <span className="task-eyebrow">UNIT 02 / REACT HOOKS & ROUTING</span>
                    <h1>Student Task Manager</h1>
                    <p>Your personal academic productivity dashboard.</p>
                </div>

                <div className="task-header-badge">PRACTICAL 02</div>
            </header>

            <nav className="task-navigation">
                <NavLink to="/practical-2" end>Dashboard</NavLink>
                <NavLink to="/practical-2/tasks">All Tasks ({tasks.length})</NavLink>
            </nav>

            <Routes>
                <Route index element={<Dashboard />} />
                <Route path="tasks" element={<Dashboard />} />
                <Route path="task/:taskId" element={<TaskDetails />} />
            </Routes>

            <footer className="task-footer">
                STUDENT TASK MANAGEMENT SYSTEM <span>POWERED BY REACT</span>
            </footer>
        </main>
    );
}

function Practical2() {
    return (
        <TaskProvider>
            <TaskLayout />
        </TaskProvider>
    );
}

export default Practical2;
