import keycloak from "../keycloak";

function AuthPage() {

  const handleLogin = () => {
    keycloak.login();
  };

  const handleRegister = () => {
    keycloak.register();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">

      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700 p-8 rounded-2xl shadow-2xl w-[380px] text-center">

        <h1 className="text-3xl font-bold mb-2">Helpdesk</h1>
        <p className="text-slate-400 mb-6 text-sm">
          Manage your tickets efficiently
        </p>

        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 py-2 rounded-lg shadow-md transition-all duration-200 mb-4"
        >
          Login
        </button>

        <button
          onClick={handleRegister}
          className="w-full bg-slate-800 hover:bg-slate-700 py-2 rounded-lg transition border border-slate-600"
        >
          Register
        </button>

      </div>

    </div>
  );
}

export default AuthPage;