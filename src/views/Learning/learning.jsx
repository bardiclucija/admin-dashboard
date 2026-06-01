import { useEffect, useState } from "react";
import './learning.css'
import '../../index.css'
export default function Learning() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrainingRecords = async () => {
      try {
        setLoading(true);
        setError(null);

        await new Promise((resolve) => setTimeout(resolve, 1000));

        throw new Error("Failed to fetch training records (API 500)");

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTrainingRecords();
  }, []);

  if (loading) {
    return (
      <div className="card">
        <h3>Training Records</h3>
        <p>Loading data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card error-card">
        <h3>Unable to load training records. Check again later.</h3>
        <p>{error}.</p>
      </div>
    );
  }

  return (
    <div>
      <div>
        <div className="card">
          <h1>h</h1>
        </div>
        <div className="card">
          <h1>h</h1>
        </div>
      </div>
      <div className="card">
        <h3>Training Records</h3>

        {data.length === 0 ? (
          <p>No training records found.</p>
        ) : (
          <ul>
            {data.map((item, index) => (
              <li key={index}>
                {item.title || "Untitled training"}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}