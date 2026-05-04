import { useState, useEffect, useRef } from "react";
import keycloak from "../keycloak";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Ticket,
  ChevronLeft,
  ChevronRight,
  User,
  LogOut,
  Settings
} from "lucide-react";

function Sidebar({ onEditProfile }) {

  const [collapsed, setCollapsed] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);

  const dropdownRef = useRef();
  const location = useLocation();
  const user = keycloak.tokenParsed;

  const roles = user?.realm_access?.roles || [];
  const isAdmin = roles.includes("ADMIN");

  const menu = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "Tickets", path: "/tickets", icon: <Ticket size={20} /> },

    ...(isAdmin
      ? [
        {
          name: "Users",
          path: "/users",
          icon: <User size={20} />,
        },
      ]
      : []),
  ];

  const logout = () => {
    keycloak.logout();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpenProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={`h-screen sticky top-0 bg-gradient-to-b from-slate-900 to-slate-800 border-r border-slate-700 flex flex-col transition-all duration-300 
  ${collapsed ? "w-20" : "w-64"}`}
    >

      
      <div className="flex items-center justify-between p-4">
        {!collapsed && (
          <h1 className="text-xl font-bold text-white tracking-wide">
            Helpdesk
          </h1>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-400 hover:text-white transition"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

     
      <div className="flex-1 mt-4 space-y-2 px-2">
        {menu.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200
              ${location.pathname === item.path
                ? "bg-blue-600 text-white shadow-lg"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
          >
            {item.icon}
            {!collapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </div>

      
      <div
        ref={dropdownRef}
        className="p-3 border-t border-slate-700 relative"
      >
        <div
          onClick={() => setOpenProfile(!openProfile)}
          className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 p-3 rounded-xl cursor-pointer transition"
        >
          <User size={20} />

          {!collapsed && (
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">
                {user?.preferred_username}
              </p>

              <p className="text-xs text-slate-400">
                {user?.email}
              </p>

              <p className="text-xs text-blue-400">
                {isAdmin ? "Admin" : "User"}
              </p>
            </div>
          )}
        </div>

        
        {openProfile && !collapsed && (
          <div className="absolute bottom-16 left-3 right-3 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden animate-fadeIn z-50">

           
            <button
              onClick={() => {
                onEditProfile();
                setOpenProfile(false);
              }}
              className="flex items-center gap-2 w-full px-4 py-3 text-sm text-white hover:bg-slate-800 transition font-medium"
            >
              <Settings size={16} className="text-blue-400" />
              Profile Settings
            </button>

          
            <button
              onClick={logout}
              className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-400 hover:bg-slate-800 transition font-medium"
            >
              <LogOut size={16} />
              Logout
            </button>

          </div>
        )}
      </div>

    </div>
  );
}

export default Sidebar;