import { useState } from "react";
import UserForm from "../../components/UsersComponents/UserForm";
import UsersTable from "../../components/UsersComponents/UsersTable"
import './users.css'
import '../../index.css'

const initialUsers = [
  {id: 1, name: "John Smith", email: "john.smith@company.com", phone: "+385 91 111 1111", team: "HR", role: "HR Manager"},
  {id: 2, name: "Emma Johnson", email: "emma.johnson@company.com", phone: "+385 91 111 1112", team: "Software Development", role: "Senior Frontend Developer"},
  {id: 3, name: "Michael Brown", email: "michael.brown@company.com", phone: "+385 91 111 1113", team: "QA", role: "Mid QA Engineer"},
  {id: 4, name: "Olivia Davis", email: "olivia.davis@company.com", phone: "+385 91 111 1114", team: "UX/UI", role: "UX Designer"},
  {id: 5, name: "William Wilson", email: "william.wilson@company.com", phone: "+385 91 111 1115", team: "Purchasing", role: "Procurement Manager"},
  {id: 6, name: "Sophia Martinez", email: "sophia.martinez@company.com", phone: "+385 91 111 1116", team: "Facilities", role: "Facilities Manager"},
  {id: 7, name: "James Anderson", team: "Software Development", role: "Mid Backend Developer", email: "james.anderson@company.com", phone: "+385 91 111 1117"},
  {id: 8, name: "Isabella Taylor", team: "QA", role: "Junior QA Engineer", email: "isabella.taylor@company.com", phone: "+385 91 111 1118"},
  {id: 9, name: "Benjamin Thomas", team: "HR", role: "HR Specialist", email: "benjamin.thomas@company.com", phone: "+385 91 111 1119"},
  {id: 10, name: "Mia Moore", team: "UX/UI", role: "Senior UI Designer", email: "mia.moore@company.com", phone: "+385 91 111 1120"},
  {id: 11, name: "Ethan Jackson", team: "Software Development", role: "Senior Backend Developer", email: "ethan.jackson@company.com", phone: "+385 91 111 1121"},
  {id: 12, name: "Ava White", team: "Purchasing", role: "Buyer", email: "ava.white@company.com", phone: "+385 91 111 1122"},
  {id: 13, name: "Daniel Harris", team: "Facilities", role: "Maintenance Technician", email: "daniel.harris@company.com", phone: "+385 91 111 1123"},
  {id: 14, name: "Emily Martin", team: "QA", role: "Senior QA Engineer", email: "emily.martin@company.com", phone: "+385 91 111 1124"},
  {id: 15, name: "Alexander Thompson", team: "UX/UI", role: "UX Designer", email: "alex.thompson@company.com", phone: "+385 91 111 1125"},
  {id: 16, name: "Charlotte Garcia", team: "HR", role: "HR Manager", email: "charlotte.garcia@company.com", phone: "+385 91 111 1126"},
  {id: 17, name: "Matthew Martinez", team: "Software Development", role: "Junior Frontend Developer", email: "matthew.martinez@company.com", phone: "+385 91 111 1127"},
  {id: 18, name: "Amelia Robinson", team: "QA", role: "Mid QA Engineer", email: "amelia.robinson@company.com", phone: "+385 91 111 1128"},
  {id: 19, name: "David Clark", team: "Purchasing", role: "Procurement Manager", email: "david.clark@company.com", phone: "+385 91 111 1129"},
  {id: 20, name: "Harper Rodriguez", team: "Facilities", role: "Facilities Manager", email: "harper.rodriguez@company.com", phone: "+385 91 111 1130"},
  {id: 21, name: "Joseph Lewis", team: "Software Development", role: "Mid Frontend Developer", email: "joseph.lewis@company.com", phone: "+385 91 111 1131"},
  {id: 22, name: "Evelyn Lee", team: "UX/UI", role: "Senior UI Designer", email: "evelyn.lee@company.com", phone: "+385 91 111 1132"},
  {id: 23, name: "Samuel Walker", team: "HR", role: "HR Specialist", email: "samuel.walker@company.com", phone: "+385 91 111 1133"},
  {id: 24, name: "Abigail Hall", team: "QA", role: "Junior QA Engineer", email: "abigail.hall@company.com", phone: "+385 91 111 1134"},
  {id: 25, name: "Andrew Allen", team: "Software Development", role: "Senior Backend Developer", email: "andrew.allen@company.com", phone: "+385 91 111 1135"},
  {id: 26, name: "Victoria Young", team: "Facilities", role: "Maintenance Technician", email: "victoria.young@company.com", phone: "+385 91 111 1136"},
  {id: 27, name: "Christopher Hernandez", team: "Purchasing", role: "Buyer", email: "chris.hernandez@company.com", phone: "+385 91 111 1137"},
  {id: 28, name: "Grace King", team: "UX/UI", role: "UX Designer", email: "grace.king@company.com", phone: "+385 91 111 1138"},
  {id: 29, name: "Joshua Wright", team: "QA", role: "Senior QA Engineer", email: "joshua.wright@company.com", phone: "+385 91 111 1139"},
  {id: 30, name: "Lily Lopez", team: "Software Development", role: "Junior Backend Developer", email: "lily.lopez@company.com", phone: "+385 91 111 1140"},
  {id: 48, name: "Riley Stewart", team: "Software Development", role: "Mid Frontend Developer", email: "riley.stewart@company.com", phone: "+385 91 111 1158"}
];

export default function Users() {
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem("users");
    return stored ? JSON.parse(stored) : initialUsers;
  });

  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const saveToStorage = (data) => {
    localStorage.setItem("users", JSON.stringify(data));
  };

  const addUser = (user) => {
    const updated = [...users, { ...user, id: Date.now() }];
    setUsers(updated);
    saveToStorage(updated);
    setShowForm(false);
  };

  const updateUser = (updatedUser) => {
    const updated = users.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    );
    setUsers(updated);
    saveToStorage(updated);
    setEditingUser(null);
    setShowForm(false);
  };

  const deleteUser = (id) => {
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated);
    saveToStorage(updated);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleAddClick = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const filteredUsers = useMemo(() => {
    return users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredUsers.slice(start, start + pageSize);
  }, [filteredUsers, currentPage]);

  const changePage = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="users-page">
      <div className="users-header">
        <h2>User Management</h2>
        <div className="users-toolbar">
            <input type="text" placeholder="Search by name..." value={search}
            onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
            }}
            />
        <button className="btn" onClick={handleAddClick}>
          + Add User
        </button>
      </div>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <UserForm
                addUser={addUser}
                updateUser={updateUser}
                editingUser={editingUser}
                onClose={() => setShowForm(false)}
            />
            </div>
        </div>
        )}

      <div className="card table-card">
        <div className="table-wrapper">
            <UsersTable
            users={paginatedUsers}
            onEdit={handleEdit}
            onDelete={deleteUser}
            />
        </div>

        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => changePage(currentPage - 1)}
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => changePage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => changePage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}