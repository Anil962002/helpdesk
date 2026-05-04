import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Layout from "./Layout";
import keycloak from "../keycloak";
import { toast } from "react-toastify";

function CreateTicket() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const username = keycloak.tokenParsed?.preferred_username?.trim();

  
      if (!username) {
        toast.error("User not logged in ");
        return;
      }

      if (!title.trim()) {
        toast.warning("Title is required ");
        return;
      }

      await api.post("/tickets", {
        title: title.trim(),
        description: description.trim(),
        createdBy: username,
      });

      toast.success("Ticket created successfully ");

      setTitle("");
      setDescription("");


      navigate("/tickets");

    } catch (err) {
      console.error("Create Ticket Error:", err);
      toast.error("Error creating ticket ");
    }
  };

  return (
    <Layout title="Create Ticket" subtitle="Raise a new issue">
      <div className="max-w-xl bg-slate-900/80 backdrop-blur border border-slate-700 p-6 rounded-xl shadow-lg">


        <div className="mb-4">
          <label className="text-sm text-slate-400">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter ticket title"
            className="w-full mt-1 p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-6">
          <label className="text-sm text-slate-400">Description</label>     
          <textarea
            value={description}     
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your issue"
            className="w-full mt-1 p-3 rounded-lg bg-slate-800 border border-slate-700 text-white h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition shadow-md"
        >
          Submit Ticket
        </button>

      </div>
    </Layout>
  );
}

export default CreateTicket;


