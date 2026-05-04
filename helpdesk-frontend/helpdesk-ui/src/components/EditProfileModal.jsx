import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { User, Mail, X } from "lucide-react";

function EditProfileModal({ isOpen, onClose, user }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [original, setOriginal] = useState({ name: "", email: "" });

  useEffect(() => {
    if (user) {
      const newName = user.preferred_username || "";
      const newEmail = user.email || "";

      setName(newName);
      setEmail(newEmail);
      setOriginal({ name: newName, email: newEmail });
    }
  }, [user]);

  if (!isOpen) return null;

  const isChanged = name !== original.name || email !== original.email;

  const handleClose = () => {
    if (isChanged) {
      const confirmClose = window.confirm("Discard changes?");
      if (!confirmClose) return;
    }
    onClose();
  };


  const handleSave = () => {
    if (!isChanged) return;

    // simulate update (frontend only)
    user.preferred_username = name;
    user.email = email;

    toast.success("Profile updated successfully 🚀");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50"
      onClick={handleClose}
    >

      
      <div
        className="relative bg-slate-900/90 backdrop-blur-xl border border-slate-700 w-[420px] rounded-2xl shadow-2xl p-6 text-white animate-[fadeIn_0.25s_ease]"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
        >
          <X size={18} />
        </button>


        <div className="flex items-center gap-2 mb-6">
          <User className="text-blue-400" />
          <h2 className="text-xl font-semibold">Edit Profile</h2>
        </div>


        <div className="mb-4">
          <label className="text-sm text-slate-400">Name</label>

          <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg px-3 mt-1 focus-within:ring-2 focus-within:ring-blue-500 transition">
            <User size={16} className="text-slate-400 mr-2" />

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
              className="w-full p-2 bg-transparent text-white outline-none"
            />
          </div>
        </div>

   
        <div className="mb-6">
          <label className="text-sm text-slate-400">Email</label>

          <div className="flex items-center bg-slate-800 border border-slate-700 rounded-lg px-3 mt-1 focus-within:ring-2 focus-within:ring-blue-500 transition">
            <Mail size={16} className="text-slate-400 mr-2" />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
              className="w-full p-2 bg-transparent text-white outline-none"
            />
          </div>
        </div>


        <div className="flex justify-end gap-3">

          <button
            onClick={handleClose}
            className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
          >
            Cancel
          </button>

          <button
            disabled={!isChanged}
            onClick={handleSave}
            className={`px-4 py-2 rounded-lg transition shadow-md
              ${isChanged
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-slate-700 cursor-not-allowed"
              }`}
          >
            Save Changes
          </button>

        </div>

      </div>
    </div>
  );
}

export default EditProfileModal;