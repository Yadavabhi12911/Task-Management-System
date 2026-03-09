import { useState, type FormEvent } from "react";

interface AddTaskFormProps {
    onAdd: (title: string, description: string) => Promise<void>;
}

export default function AddTaskForm({ onAdd }: AddTaskFormProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        setLoading(true);
        try {
            await onAdd(title.trim(), description.trim());
            setTitle("");
            setDescription("");
            setIsOpen(false);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-full py-3 border-2 border-dashed border-indigo-500/30 rounded-xl text-indigo-300/60 hover:text-white hover:border-primary transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add Task
            </button>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-surface-card/60 backdrop-blur-sm border border-indigo-500/20 rounded-xl p-4 space-y-3"
        >
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Task title"
                autoFocus
                required
                className="w-full px-3 py-2.5 bg-surface-light/50 border border-indigo-500/30 rounded-lg text-white placeholder-indigo-400/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
            />
            <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description (optional)"
                className="w-full px-3 py-2.5 bg-surface-light/50 border border-indigo-500/30 rounded-lg text-white placeholder-indigo-400/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
            />
            <div className="flex gap-2">
                <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-primary hover:bg-primary-dark text-white text-sm font-medium rounded-lg transition-all duration-200 disabled:opacity-50 cursor-pointer"
                >
                    {loading ? "Adding..." : "Add"}
                </button>
                <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 text-indigo-300/60 hover:text-white text-sm transition-colors cursor-pointer"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}
