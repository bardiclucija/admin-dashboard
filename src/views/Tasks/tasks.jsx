import TasksCompletedChart from "../../components/TasksComponents/TasksCompletedChart";
import TaskStatusChart from "../../components/TasksComponents/TaskStatusChart";
import TaskColumn from "../../components/TasksComponents/TaskColumn";
import "./tasks.css";

export default function Tasks() {
  return (
    <div className="home-page">

      <div className="home-top">
        <div className="home-left">
          <TasksCompletedChart />
        </div>

        <div className="home-right">
          <TaskStatusChart />
        </div>
      </div>
      <div className="board-title">
        <h2>Today's task status</h2>
      </div>
      <div className="tasks-board">
        <TaskColumn title="Pending Tasks" />
        <TaskColumn title="In Progress" />
        <TaskColumn title="Completed" />
      </div>

    </div>
  );
}