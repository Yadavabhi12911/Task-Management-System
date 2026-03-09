import { type Task } from "../api/taskApi";

interface TaskItemProps {
    task: Task;
    onToggle: (id: string, completed: boolean) => void;
    onDelete: (id: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
    return (
        <div className="group bg-surface-card/60 backdrop-blur-sm border border-indigo-500/15 rounded-xl p-4 hover:border-indigo-500/30 transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/5">
            <div className="flex items-start gap-3">
                <button
                    onClick={() => onToggle(task.id, task.completed)}
                    className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-200 cursor-pointer ${task.completed
                        ? "bg-success border-success"
                        : "border-indigo-500/40 hover:border-primary"
                        }`}
                >
                    {task.completed && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    )}
                </button>

                <div className="flex-1 min-w-0">
                    <h3
                        className={`font-medium transition-all duration-200 ${task.completed ? "text-indigo-400/50 line-through" : "text-white"
                            }`}
                    >
                        {task.title}
                    </h3>
                    {task.description && (
                        <p
                            className={`text-sm mt-1 transition-all duration-200 ${task.completed ? "text-indigo-400/30 line-through" : "text-indigo-300/60"
                                }`}
                        >
                            {task.description}
                        </p>
                    )}
                </div>

                <button
                    onClick={() => onDelete(task.id)}
                    className="opacity-0 group-hover:opacity-100 text-indigo-400/40 hover:text-danger transition-all duration-200 p-1 cursor-pointer"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
