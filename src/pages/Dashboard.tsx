import { useAuth } from "../hooks/useAuth";
import { useTasks } from "../hooks/useTasks";
import TaskList from "../components/TaskList";
import AddTaskForm from "../components/AddTaskForm";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const { email, logout } = useAuth();
    const { tasks, loading, error, addTask, toggleComplete, removeTask } = useTasks();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const completedCount = tasks.filter((t) => t.completed).length;

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-surface to-purple-950">
            <header className="border-b border-indigo-500/15 backdrop-blur-sm bg-surface/50 sticky top-0 z-10">
                <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-white tracking-tight">TaskFlow</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-indigo-300/60 text-sm hidden sm:block">{email}</span>
                        <button
                            onClick={handleLogout}
                            className="text-sm text-indigo-300/60 hover:text-white transition-colors cursor-pointer"
                        >
                            Sign out
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-semibold text-white">Tasks</h2>
                        <p className="text-indigo-300/50 text-sm mt-1">
                            {completedCount} of {tasks.length} completed
                        </p>
                    </div>
                </div>

                {error && (
                    <div className="bg-danger/10 border border-danger/30 text-danger rounded-lg px-4 py-3 mb-4 text-sm">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <AddTaskForm onAdd={addTask} />

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="w-8 h-8 border-2 border-indigo-500/30 border-t-primary rounded-full animate-spin" />
                        </div>
                    ) : (
                        <TaskList
                            tasks={tasks}
                            onToggle={toggleComplete}
                            onDelete={removeTask}
                        />
                    )}
                </div>
            </main>
        </div>
    );
}
