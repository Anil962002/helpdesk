import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import keycloak from "../keycloak";
import api from "../services/api";

function Dashboard() {

  const [tickets, setTickets] = useState([]);

  const user = keycloak.tokenParsed;

  const roles = user?.realm_access?.roles || [];
  const isAdmin = roles.includes("ADMIN");

  const currentUser = user?.preferred_username?.trim();

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await api.get("/tickets/1");

        console.log("Tickets:", res.data);
        console.log("Current User:", currentUser);

        setTickets(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTickets();
  }, []);

  const myTickets = tickets.filter(
    (t) =>
      t.createdBy &&
      currentUser &&
      t.createdBy.trim().toLowerCase() === currentUser.toLowerCase()
  );

  // ADMIN → ALL, USER → ONLY THEIR TICKETS
  const data = isAdmin ? tickets : myTickets;

  const total = data.length;
  const open = data.filter((t) => t.status === "OPEN").length;
  const resolved = data.filter((t) => t.status === "RESOLVED").length;

  return (
    <Layout
      title={isAdmin ? "Admin Dashboard" : "User Dashboard"}
      subtitle={`Welcome back, ${user?.preferred_username}`}
    >

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* TOTAL */}
        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 p-6 rounded-xl hover:scale-[1.02] transition">
          <h3 className="text-slate-400">Total Tickets</h3>
          <p className="text-3xl font-bold text-blue-400 mt-2">
            {total}
          </p>
        </div>

        {/* OPEN */}
        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 p-6 rounded-xl hover:scale-[1.02] transition">
          <h3 className="text-slate-400">Open Tickets</h3>
          <p className="text-3xl font-bold text-yellow-400 mt-2">
            {open}
          </p>
        </div>

        {/* RESOLVED */}
        <div className="bg-slate-800/60 backdrop-blur border border-slate-700 p-6 rounded-xl hover:scale-[1.02] transition">
          <h3 className="text-slate-400">Resolved</h3>
          <p className="text-3xl font-bold text-green-400 mt-2">
            {resolved}
          </p>
        </div>

      </div>

    </Layout>
  );
}

export default Dashboard;