import { IpadFrame } from "./components/IpadFrame";
import { VaultShell } from "./components/VaultShell";
import { MSLView } from "./components/MSLView";

export default function App() {
  const role = "msl" as const;

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-6">
      <header className="w-full max-w-6xl mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-databricks-orange font-semibold">
              Databricks · Life Sciences Medical · MSL
            </div>
            <h1 className="text-2xl font-semibold text-databricks-navy">
              Embedded App + Genie inside Veeva Vault CRM Medical — MSL
            </h1>
            <p className="text-sm text-slate-500 mt-1 max-w-2xl">
              Same lakehouse as the rep app. Different governed slice — the MSL persona binds to msl_view: KOL publications, trial roles, emergence trajectory, and prior interactions. Prescribing data and competitor payments are walled off.
            </p>
          </div>
          <PersonaPill />
        </div>
      </header>

      <IpadFrame>
        <VaultShell role={role}>
          <MSLView />
        </VaultShell>
      </IpadFrame>

      <footer className="w-full max-w-6xl mt-6 text-[11px] text-slate-500 flex items-center justify-between">
        <div>
          <span className="font-semibold text-databricks-navy">Compliance envelope:</span> Medical view is firewalled from prescribing and Open Payments data. Every Genie query audited in Unity Catalog.
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-databricks-mint rounded-full animate-pulse" />
          <span>Lakehouse connected · Medical governed view</span>
        </div>
      </footer>
    </div>
  );
}

function PersonaPill() {
  return (
    <div className="bg-white rounded-full border border-slate-200 p-1 flex shadow-sm">
      <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-databricks-navy text-white shadow">
        MSL
      </span>
    </div>
  );
}
