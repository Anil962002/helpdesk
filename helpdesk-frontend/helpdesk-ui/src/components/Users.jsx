import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "./Layout";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/users/1")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <Layout title="Users" subtitle="Manage your users">

    
      <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-xl p-6 shadow-lg">

       
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">User List</h3>
          <p className="text-sm text-slate-400">
            All users in your tenant
          </p>
        </div>

      
        {users.length === 0 && (
          <p className="text-slate-400 text-center py-6">
            No users found
          </p>
        )}

    
        {users.length > 0 && (
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 border-b border-slate-700">
                <th className="py-3">User</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-slate-700 hover:bg-slate-800/60 transition"
                >
                  {/* USER NAME + AVATAR */}
                  <td className="py-3 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                      {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <span>{user.name || "Unknown User"}</span>
                  </td>

                  
                  <td className="text-slate-300">{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>

    </Layout>
  );
}

export default Users;