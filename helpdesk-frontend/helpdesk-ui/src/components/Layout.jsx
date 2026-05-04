function Layout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">

      
      <div className="max-w-7xl mx-auto p-6">

 
        <div className="mb-8 border-b border-slate-700 pb-4">
          <h1 className="text-3xl font-bold tracking-tight">
            {title}
          </h1>

          {subtitle && (
            <p className="text-slate-400 mt-1 text-sm">
              {subtitle}
            </p>
          )}
        </div>

        <div className="space-y-6">
          {children}
        </div>

      </div>

    </div>
  );
}

export default Layout;