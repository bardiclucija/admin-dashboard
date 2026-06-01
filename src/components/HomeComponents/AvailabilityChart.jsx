import './home.css';

import {LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid} from "recharts";

const data = [
  {day: "18th May", available: 98},
  {day: "19th May", available: 96},
  {day: "20th May", available: 99},
  {day: "21st May", available: 100},
  {day: "22nd May", available: 100},
  {day: "23rd May", available: 99},
  {day: "24th May", available: 100},
  {day: "25th May", available: 94},
  {day: "26th May", available: 97},
  {day: "27th May", available: 98},
];

export default function AvailabilityChart() {
  return (
    <div className="card">
      <h3>Employees Availability</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="1 1" />
          <XAxis dataKey="day" tick={{ fontSize: 10 }} interval={0} angle={-30} textAnchor="end" height={50} dy={10}/>
          <YAxis width={30} domain={["dataMin - 5", "dataMax + 5"]} tick={{ fontSize: 10 }}/>
          <Tooltip />
          <Line
            type="monotone"
            dataKey="available"
            stroke="#2b562d"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}