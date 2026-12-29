import { useEffect, useState } from "react";
import { getHealth } from "../api/client";

type State = "checking" | "connected" | "failed";

const messages: Record<State, string> = {
  checking: "Checking the backend…",
  connected: "Backend and database are connected.",
  failed: "Can’t reach the backend or database. Check that both are running.",
};

export default function Dashboard() {
  const [state, setState] = useState<State>("checking");

  useEffect(() => {
    getHealth()
      .then(() => setState("connected"))
      .catch(() => setState("failed"));
  }, []);

  return (
    <>
      <h1 className="text-2xl font-semibold">Workflows</h1>
      <p className="mt-2 text-slate-600">You’ll create and manage workflows here.</p>
      <p role="status" className="mt-6 rounded-md border border-slate-200 bg-white p-4">
        {messages[state]}
      </p>
    </>
  );
}