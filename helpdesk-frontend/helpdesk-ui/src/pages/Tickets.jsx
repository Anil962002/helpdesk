// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import keycloak from "../keycloak";
// import api from "../services/api";
// import { toast } from "react-toastify";

// function Tickets() {
//   const [tickets, setTickets] = useState([]);
//   const [filter, setFilter] = useState("ALL");

//   const navigate = useNavigate();

//   const roles = keycloak.tokenParsed?.realm_access?.roles || [];
//   const isAdmin = roles.includes("ADMIN"); // change to MSP_ADMIN if needed

//   const currentUser = keycloak.tokenParsed?.preferred_username?.trim();

//   const fetchTickets = async () => {
//     try {
//       const res = await api.get("/tickets/1");
//       setTickets(res.data);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load tickets ");
//     }
//   };

//   useEffect(() => {
//     fetchTickets();
//   }, []);

//   const visibleTickets = isAdmin
//     ? tickets
//     : tickets.filter(
//         (t) =>
//           t.createdBy &&
//           currentUser &&
//           t.createdBy.trim().toLowerCase() === currentUser.toLowerCase()
//       );

//   const filteredTickets = visibleTickets.filter((t) =>
//     filter === "ALL" ? true : t.status === filter
//   );

//   const resolveTicket = async (id) => {
//     try {
//       await api.put(`/tickets/${id}/resolve`);
//       toast.success("Ticket resolved successfully ");
//       fetchTickets();
//     } catch (err) {
//       console.error(err);
//       toast.error("Error resolving ticket ");
//     }
//   };

//   const assignTicket = async (id) => {
//     try {
//       await api.put(`/tickets/${id}/assign`, null, {
//         params: { userId: currentUser },
//       });
//       toast.success("Ticket assigned successfully");
//       fetchTickets();
//     } catch (err) {
//       console.error(err);
//       toast.error("Error assigning ticket");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6">


//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-semibold">
//           {isAdmin ? "All Tickets" : "My Tickets"}
//         </h2>

//         <button
//           onClick={() => navigate("/create-ticket")}
//           className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
//         >
//           + Create Ticket
//         </button>
//       </div>

//       <div className="flex gap-3 mb-6">
//         {["ALL", "OPEN", "RESOLVED"].map((f) => (
//           <button
//             key={f}
//             onClick={() => setFilter(f)}
//             className={`px-3 py-1 rounded ${
//               filter === f ? "bg-blue-600" : "bg-slate-700"
//             }`}
//           >
//             {f}
//           </button>
//         ))}
//       </div>


//       {filteredTickets.length === 0 && (
//         <p className="text-slate-400">No tickets found</p>
//       )}


//       {filteredTickets.map((ticket) => (
//         <div key={ticket.id} className="bg-slate-800 p-5 mb-4 rounded">

//           <h3 className="font-bold">{ticket.title}</h3>
//           <p className="text-gray-400">{ticket.description}</p>


//           <div className="mt-2">
//             <span
//               className={`text-xs px-2 py-1 rounded ${
//                 ticket.status === "OPEN"
//                   ? "bg-red-500/20 text-red-400"
//                   : "bg-green-500/20 text-green-400"
//               }`}
//             >
//               {ticket.status}
//             </span>
//           </div>

//           <p className="text-xs text-slate-400 mt-2">
//             Created By:{" "}
//             {ticket.createdBy?.trim().toLowerCase() ===
//             currentUser?.toLowerCase()
//               ? "You"
//               : ticket.createdBy || "Unknown"}
//           </p>


//           <p className="text-xs text-slate-400">
//             Assigned To:{" "}
//             {!ticket.assignedTo
//               ? "Not Assigned"
//               : ticket.assignedTo === currentUser
//               ? "You"
//               : ticket.assignedTo}
//           </p>


//           <div className="mt-3 flex gap-3">
//             {isAdmin && (
//               <button
//                 disabled={ticket.status === "RESOLVED"}
//                 onClick={() => resolveTicket(ticket.id)}
//                 className="bg-green-600 px-3 py-1 rounded disabled:bg-gray-600"
//               >
//                 Resolve
//               </button>
//             )}

//             {/* Optional Assign */}
//             {/*
//             {isAdmin && (
//               <button
//                 disabled={ticket.assignedTo !== null}
//                 onClick={() => assignTicket(ticket.id)}
//                 className="bg-yellow-500 px-3 py-1 rounded disabled:bg-gray-600"
//               >
//                 Assign
//               </button>
//             )}
//             */}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Tickets;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import keycloak from "../keycloak";
import api from "../services/api";
import { toast } from "react-toastify";

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [openDesc, setOpenDesc] = useState(null);

  const navigate = useNavigate();

  const roles = keycloak.tokenParsed?.realm_access?.roles || [];
  const isAdmin = roles.includes("ADMIN"); // adjust if needed

  const currentUser = keycloak.tokenParsed?.preferred_username?.trim();

  const fetchTickets = async () => {
    try {
      const res = await api.get("/tickets/1");
      setTickets(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load tickets");
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const visibleTickets = isAdmin
    ? tickets
    : tickets.filter(
      (t) =>
        t.createdBy &&
        currentUser &&
        t.createdBy.trim().toLowerCase() === currentUser.toLowerCase()
    );

  const filteredTickets = visibleTickets.filter((t) =>
    filter === "ALL" ? true : t.status === filter
  );

  const resolveTicket = async (id) => {
    try {
      await api.put(`/tickets/${id}/resolve`);
      toast.success("Ticket resolved successfully");
      fetchTickets();
    } catch (err) {
      console.error(err);
      toast.error("Error resolving ticket");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6">


      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">
          {isAdmin ? "All Tickets" : "My Tickets"}
        </h2>

        <button
          onClick={() => navigate("/create-ticket")}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
        >
          + Create Ticket
        </button>
      </div>


      <div className="flex gap-3 mb-6">
        {["ALL", "OPEN", "RESOLVED"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded ${filter === f ? "bg-blue-600" : "bg-slate-700"
              }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filteredTickets.length === 0 && (
        <p className="text-slate-400">No tickets found</p>
      )}


      {filteredTickets.map((ticket) => (
        <div key={ticket.id} className="bg-slate-800 p-5 mb-4 rounded">

          <h3 className="font-bold">{ticket.title}</h3>


          <div className="mt-3">
            <button
              onClick={() =>
                setOpenDesc(openDesc === ticket.id ? null : ticket.id)
              }
              className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition"
            >
              {openDesc === ticket.id ? "Hide Description" : "View Description"}
            </button>

            {openDesc === ticket.id && (
              <div className="mt-3 p-3 bg-slate-900 rounded border border-slate-700">
                <p className="text-gray-300">{ticket.description}</p>
              </div>
            )}
          </div>


          <div className="mt-2">
            <span
              className={`text-xs px-2 py-1 rounded ${ticket.status === "OPEN"
                  ? "bg-red-500/20 text-red-400"
                  : "bg-green-500/20 text-green-400"
                }`}
            >
              {ticket.status}
            </span>
          </div>


          <p className="text-xs text-slate-400 mt-2">
            Created By:{" "}
            {ticket.createdBy?.trim().toLowerCase() ===
              currentUser?.toLowerCase()
              ? "You"
              : ticket.createdBy || "Unknown"}
          </p>


          <p className="text-xs text-slate-400">
            Assigned To:{" "}
            {!ticket.assignedTo
              ? "Not Assigned"
              : ticket.assignedTo === currentUser
                ? "You"
                : ticket.assignedTo}
          </p>


          <div className="mt-3 flex gap-3">
            {isAdmin && (
              <button
                disabled={ticket.status === "RESOLVED"}
                onClick={() => resolveTicket(ticket.id)}
                className="bg-green-600 px-3 py-1 rounded disabled:bg-gray-600"
              >
                Resolve
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Tickets;