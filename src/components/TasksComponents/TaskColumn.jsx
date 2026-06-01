import "./tasks.css";
import TaskCard from "./TaskCard";

const tasks = [
  {
    id: 1,
    name: "Typography change",
    status: "Pending Tasks",
    priority: "Low",
    description: "Update font styles across dashboard for consistency.",
    author: "Alice",
    project: "Design System",
    assignee: "Bob",
  },
  {
    id: 2,
    name: "Bug in chat",
    status: "In Progress",
    priority: "High",
    description: "Fix message duplication issue in chat module.",
    author: "Charlie",
    project: "Messaging App",
    assignee: "Diana",
  },
  {
    id: 3,
    name: "Check documentation",
    status: "Completed",
    priority: "Medium",
    description: "Review API docs and update outdated endpoints.",
    author: "Eve",
    project: "Backend API",
    assignee: "Frank",
  },
  {
    id: 4,
    name: "Add login feature",
    status: "In Progress",
    priority: "High",
    description: "Implement authentication with JWT.",
    author: "Grace",
    project: "Web App",
    assignee: "Heidi",
  },
  {
    id: 5,
    name: "UI review",
    status: "Pending Tasks",
    priority: "Medium",
    description: "Review UI for responsiveness and accessibility.",
    author: "Ivan",
    project: "Frontend",
    assignee: "Judy",
  },
  {
    id: 6,
    name: "Optimize images",
    status: "Completed",
    priority: "Low",
    description: "Compress and optimize images for faster load times.",
    author: "Kevin",
    project: "Website",
    assignee: "Laura",
  },
  {
    id: 7,
    name: "Database cleanup",
    status: "In Progress",
    priority: "High",
    description: "Remove redundant records and optimize queries.",
    author: "Mallory",
    project: "Database",
    assignee: "Niaj",
  },
  {
    id: 8,
    name: "Accessibility audit",
    status: "Completed",
    priority: "Medium",
    description: "Ensure app meets accessibility standards (WCAG).",
    author: "Quentin",
    project: "Frontend",
    assignee: "Ruth",
  },
];

export default function TaskColumn({ title }) {
    const filteredTasks = tasks.filter(task => task.status === title);

    return (
    <div className="task-column">
      <h3>{title}</h3>

      <div className="task-list">
        {filteredTasks.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}