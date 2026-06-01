import { PieChart, Pie, Tooltip, Cell, Legend } from "recharts";
import './tasks.css';

export default function TaskStatusPieChart() {
  const data = [
    { name: "Not Started", value: 15 },
    { name: "In Progress", value: 29 },
    { name: "Completed", value: 61 },
  ];

  const colours = ["#bc6c25", "#dda15e", "#E9C46A"];

  return (
    <div className="card pie-card">
      <h3>Task Status (last 30 days)</h3>
     
      <div className="pie-center">
        <PieChart width={270} height={270}>
          <Pie data={data} dataKey="value" innerRadius={70} outerRadius={90} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={index} fill={colours[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}