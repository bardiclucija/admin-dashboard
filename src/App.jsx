import { useState, useEffect } from "react";
import './App.css'
import './index.css'
import Login from './views/Login/login'
import Home from './views/Home/home'
import Learning from './views/Learning/learning'
import Tasks from './views/Tasks/tasks'
import Users from './views/Users/users'
import logo from './assets/logo_white.png'
import user from './assets/user.png'
import home from './assets/home_white.png'
import learning from './assets/projects_white.png'
import tasks from './assets/tasks_white.png'
import users from './assets/users_white.png'
import logout from './assets/logout_white.png'
import { NavLink, Routes, Route, useNavigate, Navigate } from "react-router-dom";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));
  const [search, setSearch] = useState("");
  const pages = [
    { name: "Home", path: "/home" },
    { name: "Learning", path: "/learning" },
    { name: "Tasks", path: "/tasks" },
    { name: "Users", path: "/users" },
  ];
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuth(false);
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const match = pages.find(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );

    if (match) {
      navigate(match.path);
      setSearch("");
    }
  };

  return (
    <Routes>

      <Route
        path="/"
        element={
          isAuth ? <Navigate to="/home" /> : <Navigate to="/login" />
        }
      />

       <Route
        path="/login"
        element={
          !isAuth ? (
            <Login setIsAuth={setIsAuth} />
          ) : (
            <Navigate to="/home" />
          )
        }
      />

       <Route
          path="/*"
          element={
            isAuth ? (
              <div className="app-layout">
                <header className="top-navbar">
                  <div className="left-nav">
                    <div className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
                      ☰
                    </div>

                    <NavLink to="/home" className="nav-home-link">
                      <img className="logo" src={logo} alt="App logo" />
                      <div className="nav-text">Admin Dashboard</div>
                    </NavLink>
                  </div>

                  <form className="search-bar" onSubmit={handleSearch}>
                    <input
                      type="text"
                      placeholder="Search pages..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </form>

                  <img className="user-icon" src={user} alt="User icon" />
                </header>

              <div className="dashboard-container">
                <aside className={sidebarOpen ? "open" : ""}>
                  <NavLink to="/home" className="sidebar-lines">
                    <img className="sidebar-lines-img" src={home} alt="Home icon" />
                    <span>Home</span>
                  </NavLink>

                  <NavLink to="/tasks" className="sidebar-lines">
                    <img className="sidebar-lines-img" src={tasks} alt="Tasks icon" />
                    <span>Tasks</span>
                  </NavLink>

                  <NavLink to="/learning" className="sidebar-lines">
                    <img className="sidebar-lines-img" src={learning} alt="Learning icon" />
                    <span>Learning</span>
                  </NavLink>

                  <NavLink to="/users" className="sidebar-lines">
                    <img className="sidebar-lines-img" src={users} alt="Users icon" />
                    <span>User management</span>
                  </NavLink>

                  <button className="btn logout-btn sidebar-lines" onClick={handleLogout}>
                    <img className="sidebar-lines-img" src={logout} alt="Logout icon" />
                    Logout
                  </button>

                </aside>

                <main>
                  <Routes>
                    <Route path="/home" element={<Home />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/learning" element={<Learning />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="*" element={<Navigate to="/home" />} />
                  </Routes>
                </main>
              </div>
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;