import "./home.css";
import '../../index.css'
const data = [
  {
    interviewee: "John Doe",
    interviewers: "HR - Anna, Dev -Mark",
    round: "3/3",
    datetime: "2.6.2026. 10:00",
    position: "SeniorFrontend",
    location: "On site - Room 1",
  },
  {
    interviewee: "Sara Lee",
    interviewers: "QA - Tom, Eva",
    round: "2/3",
    datetime: "3.6.2026. 13:30",
    position: "QA Engineer",
    location: "Zoom",
  },
  {
    interviewee: "Michael Brown",
    interviewers: "UX/UI - Chris",
    round: "1/3",
    datetime: "4.6.2026. 09:00",
    position: "UX Designer",
    location: "On site - Room 105",
  },
];

export default function UpcomingInterviews() {
  return (
    <div className="card interviews-card">
      <h3>Upcoming Interviews</h3>

      <div className="table-desktop">
        <div className="table-wrapper">
          <table className="table interview-table">
            <thead>
              <tr>
                <th>Interviewee</th>
                <th>Interviewers</th>
                <th>Round</th>
                <th>Date & Time</th>
                <th>Position</th>
                <th>Location</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, index) => (
                <tr key={index}>
                  <td>{item.interviewee}</td>
                  <td>{item.interviewers}</td>
                  <td>{item.round}</td>
                  <td>{item.datetime}</td>
                  <td>{item.position}</td>
                  <td>{item.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="table-mobile">
        {data.map((item, index) => (
          <div className="interview-card" key={index}>
            <div className="interview-card-header">
              <h4>{item.interviewee}</h4>
              <span>{item.round}</span>
            </div>

            <div className="interview-card-body">
              <p><strong>Interviewers:</strong> {item.interviewers}</p>
              <p><strong>Date:</strong> {item.datetime}</p>
              <p><strong>Position:</strong> {item.position}</p>
              <p><strong>Location:</strong> {item.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}