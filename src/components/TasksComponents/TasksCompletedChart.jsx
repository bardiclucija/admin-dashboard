import './tasks.css';

import {LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid} from "recharts";

const data = [
  {month: "Jul", Completed: 65, Total: 65},
  {month: "Aug", Completed: 63, Total: 65},
  {month: "Sep", Completed: 72, Total: 77},
  {month: "Oct", Completed: 77, Total: 84},
  {month: "Nov", Completed: 68, Total: 72},
  {month: "Dec", Completed: 55, Total: 68},
  {month: "Jan", Completed: 90, Total: 90},
  {month: "Feb", Completed: 81, Total: 82},
  {month: "Mar", Completed: 74, Total: 79},
  {month: "Apr", Completed: 71, Total: 82},
];

export default function AvailabilityChart() {
  return (
    <div className="card">
      <h3>Task Completion vs Total Number of Tasks</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="1 1" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} interval={0} angle={-30} textAnchor="end" height={50} dy={10}/>
          <YAxis width={30} domain={["dataMin - 5", "dataMax + 5"]} tick={{ fontSize: 10 }}/>
          <Tooltip />
          <Line
            type="monotone"
            dataKey="Completed"
            stroke="#2b562d"
            strokeWidth={4}
          />
          <Line
            type="monotone"
            dataKey="Total"
            stroke="#bc6c25"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}