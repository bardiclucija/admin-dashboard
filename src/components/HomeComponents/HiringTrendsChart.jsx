import {BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,} from "recharts";

const data = [
  {month: "Aug", HR: 0, "HR plan": 1, Dev: 3, "Dev plan": 4, QA: 2, "QA plan": 3, "UX/UI": 2, "UX/UI plan": 3},
  {month: "Sep", HR: 2, "HR plan": 2, Dev: 2, "Dev plan": 3, QA: 0, "QA plan": 2, "UX/UI": 1, "UX/UI plan": 2},
  {month: "Oct", HR: 1, "HR plan": 2, Dev: 2, "Dev plan": 3, QA: 1, "QA plan": 2, "UX/UI": 2, "UX/UI plan": 3},
  {month: "Nov", HR: 0, "HR plan": 1, Dev: 1, "Dev plan": 2, QA: 1, "QA plan": 2, "UX/UI": 2, "UX/UI plan": 2},
  {month: "Dec", HR: 1, "HR plan": 2, Dev: 0, "Dev plan": 2, QA: 1, "QA plan": 2, "UX/UI": 0, "UX/UI plan": 1},
  {month: "Jan", HR: 1, "HR plan": 2, Dev: 3, "Dev plan": 4, QA: 2, "QA plan": 3, "UX/UI": 0, "UX/UI plan": 1},
  {month: "Feb", HR: 1, "HR plan": 2, Dev: 2, "Dev plan": 3, QA: 0, "QA plan": 2, "UX/UI": 0, "UX/UI plan": 1},
  {month: "Mar", HR: 1, "HR plan": 2, Dev: 1, "Dev plan": 2, QA: 0, "QA plan": 1, "UX/UI": 1, "UX/UI plan": 2},
  {month: "Apr", HR: 2, "HR plan": 3, Dev: 1, "Dev plan": 2, QA: 1, "QA plan": 2, "UX/UI": 2, "UX/UI plan": 3},
  {month: "May", HR: 0, "HR plan": 1, Dev: 3, "Dev plan": 4, QA: 1, "QA plan": 2, "UX/UI": 1, "UX/UI plan": 2},
];

const departmentColors = {
  HR: "#dda15e",
  Dev: "#606c38",
  QA: "#bc6c25",
  "UX/UI": "#E9C46A",
};

const CustomLegend = () => {
  return (
    <div style={{ display: "flex", gap: "20px", marginBottom: "10px", flexWrap: "wrap" }}>
      {Object.entries(departmentColors).map(([dept, color]) => (
        <div key={dept} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div
            style={{
              width: 12,
              height: 12,
              background: color,
              borderRadius: 2,
            }}
          />
          <span>{dept}</span>
        </div>
      ))}
    </div>
  );
};

export default function HiringTrendsChart() {
  return (
    <div className="card">
      <h3>Hiring Trends (Actual vs Planned)</h3>
      <CustomLegend />

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="1 1" />
          <XAxis dataKey="month" />
          <YAxis width={30}/>
          <Tooltip />
          <Bar dataKey="HR" name="HR (Actual)" stackId="Hired" fill="#dda15e" />
          <Bar dataKey="HR plan" name="HR (Planned)" stackId="Planned" fill="#dda15e"/>

          <Bar dataKey="Dev" name="Dev (Actual)" stackId="Hired" fill="#606c38" />
          <Bar dataKey="Dev plan" name="Dev (Planned)" stackId="Planned" fill="#606c38"/>

          <Bar dataKey="QA" name="QA (Actual)" stackId="Hired" fill="#bc6c25" />
          <Bar dataKey="QA plan" name="QA (Planned)" stackId="Planned" fill="#bc6c25"/>

          <Bar dataKey="UX/UI" name="UX/UI (Actual)" stackId="Hired" fill="#E9C46A" />
          <Bar dataKey="UX/UI plan" name="UX/UI (Planned)" stackId="Planned" fill="#E9C46A"/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}