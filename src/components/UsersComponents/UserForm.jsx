import { useState, useEffect } from "react";

const team_roles = {
  "Software Development": ["Junior Frontend Developer", "Mid Frontend Developer", "Senior Frontend Developer", "Junior Backend Developer", "Mid Backend Developer", "Senior Backend Developer", "Fullstack Developer"],
  QA: ["Junior QA Engineer", "Mid QA Engineer", "Senior QA Engineer"],
  HR: ["HR Specialist", "HR Manager", "HR Lead"],
  "UX/UI": ["UX Designer", "UI Designer", "Senior UX/UI Designer"],
  Purchasing: ["Buyer", "Procurement Manager"],
  Facilities: ["Maintenance Technician", "Facilities Manager"]
};

export default function UserForm({addUser, updateUser, editingUser, onClose}) {
  const [form, setForm] = useState({name: "", email: "", phone: "", team: "", role: ""});

  useEffect(() => {
    if (editingUser) {
      setForm(editingUser);
    } else {
      setForm({name: "", email: "", phone: "", team: "", role: ""});
    }
  }, [editingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "team") {
      setForm({ ...form, team: value, role: "" });
      return;
    }

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingUser) updateUser(form);
    else addUser(form);
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h3>{editingUser ? "Edit User" : "Create User"}</h3>
      </div>

      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />

      <select name="team" value={form.team} onChange={handleChange}>
        <option value="">Select Team</option>
        {Object.keys(team_roles).map((team) => (
          <option key={team} value={team}>
            {team}
          </option>
        ))}
      </select>

      <select name="role" value={form.role} onChange={handleChange} disabled={!form.team}>
        <option value="">Select Role</option>
        {(team_roles[form.team] || []).map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>

      <div className="form-actions">
        <button type="button" className="btn cancel-btn" onClick={onClose}>
          Cancel
        </button>

        <button className="btn" type="submit" style={{marginLeft: "4px"}}>
          {editingUser ? "Update" : "Add"}
        </button>
      </div>
    </form>
  );
}