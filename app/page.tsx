export default function Home() {
  const systems = [
    { name: "Core API", status: "Operational", uptime: "99.98%", ping: "12ms", ok: true },
    { name: "Auth Service", status: "Operational", uptime: "100%", ping: "8ms", ok: true },
    { name: "Data Pipeline", status: "Operational", uptime: "99.91%", ping: "34ms", ok: true },
    { name: "Edge Network", status: "Degraded", uptime: "97.40%", ping: "142ms", ok: false },
  ];

  return (
    <main className="min-h-screen bg-[#0a0c10] text-slate-200 flex flex-col items-center justify-center px-4 py-16">
      {/* Header */}
      <div className="mb-2 flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
        <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
          Live
        </span>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white text-center mb-4">
        Mission Control —{" "}
        <span className="text-emerald-400">Online</span>
      </h1>

      <p className="text-slate-400 text-base sm:text-lg text-center max-w-md mb-14 leading-relaxed">
        Systems operational. All agents reporting.
      </p>

      {/* Status Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
        {systems.map((sys) => (
          <div
            key={sys.name}
            className="rounded-xl border border-slate-800 bg-slate-900/60 backdrop-blur-sm px-5 py-4 flex items-start justify-between gap-4 hover:border-slate-700 transition-colors"
          >
            <div>
              <p className="text-sm font-semibold text-slate-100">{sys.name}</p>
              <p className="text-xs text-slate-500 mt-0.5 font-mono">
                Uptime {sys.uptime} &middot; {sys.ping}
              </p>
            </div>
            <span
              className={`mt-0.5 shrink-0 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                sys.ok
                  ? "bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/30"
                  : "bg-amber-500/10 text-amber-400 ring-1 ring-amber-500/30"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  sys.ok ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              {sys.status}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <p className="mt-16 text-xs text-slate-600 font-mono tracking-wide">
        LAST SYNC · {new Date().toUTCString().replace("GMT", "UTC")}
      </p>
    </main>
  );
}
