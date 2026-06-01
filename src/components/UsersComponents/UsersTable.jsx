import { useState } from "react";
import "./users.css";
import "../../index.css";

export default function UsersTable({ users, onEdit, onDelete }) {
  const [sortOrder, setSortOrder] = useState("asc");

  const sortedUsers = [...users].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  return (
    <div className="users-data">
      <div className="table-desktop">
        <table className="table users-table">
          <thead>
            <tr>
              <th onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")} style={{ cursor: "pointer" }}>
                Name {sortOrder === "asc" ? "↑" : "↓"}
              </th>
              <th>Email</th>
              <th>Phone</th>
              <th>Team</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {sortedUsers.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
                <td>{u.team}</td>
                <td>{u.role}</td>
                <td className="actions">
                  <button onClick={() => onEdit(u)}>Edit</button>
                  <button onClick={() => onDelete(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-mobile">
        {sortedUsers.map((u) => (
          <div className="user-card" key={u.id}>
            <div className="user-card-header">
              <h4>{u.name}</h4>
            </div>

            <div className="user-card-body">
              <p><strong>Email:</strong> {u.email}</p>
              <p><strong>Phone:</strong> {u.phone}</p>
              <p><strong>Team:</strong> {u.team}</p>
              <p><strong>Role:</strong> {u.role}</p>
            </div>

            <div className="user-card-actions">
              <button onClick={() => onEdit(u)}>Edit</button>
              <button onClick={() => onDelete(u.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}