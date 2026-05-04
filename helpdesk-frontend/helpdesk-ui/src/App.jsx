import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Users from "./components/Users";
import Tickets from "./pages/Tickets";
import CreateTicket from "./components/CreateTicket";
import Sidebar from "./components/Sidebar";
import EditProfileModal from "./components/EditProfileModal";
import keycloak from "./keycloak";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [openProfileModal, setOpenProfileModal] = useState(false);

  const roles = keycloak.tokenParsed?.realm_access?.roles || [];
  const isAdmin = roles.includes("ADMIN");

  return (
    <BrowserRouter>

      <ToastContainer position="top-right" autoClose={3000} theme="dark" />


      <div className="flex min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">

        <Sidebar onEditProfile={() => setOpenProfileModal(true)} />


        <div className="flex-1 h-screen overflow-y-auto">

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/tickets" element={<Tickets />} />

            <Route path="/create-ticket" element={<CreateTicket />} />

            <Route
              path="/users"
              element={
                isAdmin ? <Users /> : <Navigate to="/" />
              }
            />


            <Route path="*" element={<Navigate to="/" />} />

          </Routes>

        </div>
      </div>


      <EditProfileModal
        isOpen={openProfileModal}
        onClose={() => setOpenProfileModal(false)}
        user={keycloak.tokenParsed}
      />
    </BrowserRouter>
  );
}

export default App;