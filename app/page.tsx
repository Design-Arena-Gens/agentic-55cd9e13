"use client";

import { useMemo, useState } from "react";
import { AgentOverview } from "@/components/AgentOverview";
import { CallDetails } from "@/components/CallDetails";
import { CallQueue } from "@/components/CallQueue";
import { type Call, getMockAgents, getMockCalls } from "@/lib/data";

export default function DashboardPage() {
  const [calls, setCalls] = useState(() => getMockCalls());
  const [agents] = useState(() => getMockAgents());
  const [search, setSearch] = useState("");
  const [selectedCallId, setSelectedCallId] = useState<string | null>(
    calls[0]?.id ?? null
  );

  const filteredCalls = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return calls;
    }
    return calls.filter((call) => {
      const fieldset = [
        call.callerName,
        call.company,
        call.topic,
        call.id,
        call.tags.join(" "),
        call.phoneNumber,
        call.email
      ]
        .join(" ")
        .toLowerCase();
      return fieldset.includes(query);
    });
  }, [calls, search]);

  const selectedCall = useMemo(
    () => calls.find((call) => call.id === selectedCallId) ?? null,
    [calls, selectedCallId]
  );

  const handleSelect = (callId: string) => {
    setSelectedCallId(callId);
  };

  const handleUpdateCall = (updatedCall: Call) => {
    setCalls((prev) =>
      prev.map((call) => (call.id === updatedCall.id ? updatedCall : call))
    );
    setSelectedCallId(updatedCall.id);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="logo-area">
          <div className="logo-badge">AC</div>
          <div>
            <strong>Agentic Contact</strong>
            <p style={{ color: "var(--text-muted)", marginTop: 4 }}>
              Digitale Leitstelle für Anrufe
            </p>
          </div>
        </div>
        <div className="nav-section">
          <button className="nav-button active">
            Warteschlange <span className="nav-badge">{calls.length}</span>
          </button>
          <button className="nav-button">Statistiken</button>
          <button className="nav-button">Berichte</button>
          <button className="nav-button">Automatisierung</button>
        </div>
        <div className="team-card">
          <h3>Teamleitung informiert</h3>
          <p style={{ color: "var(--text-muted)" }}>
            3 Anrufe benötigen Aufmerksamkeit. Eskalationen werden priorisiert.
          </p>
          <div className="avatar-stack">
            <div className="avatar" style={{ marginLeft: 0 }}>
              DV
            </div>
            <div className="avatar">LB</div>
            <div className="avatar">JM</div>
            <div className="avatar">SK</div>
          </div>
        </div>
      </aside>
      <main className="main">
        <div className="main-header">
          <h1>Kontaktleitstand</h1>
          <div className="main-actions">
            <input
              className="search-input"
              placeholder="Suchen nach Kund:innen, Themen oder IDs..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button
              className="primary-button"
              onClick={() => {
                const newCall: Call = {
                  id: `CALL-${Math.floor(Math.random() * 90000 + 10000)}`,
                  callerName: "Neuer Eingang",
                  company: "Unbekannt",
                  topic: "Anfrage",
                  status: "open",
                  priority: "low",
                  createdAt: new Date().toISOString(),
                  lastUpdate: new Date().toISOString(),
                  assignedAgent: undefined,
                  phoneNumber: "+49 000 000000",
                  email: "unbekannt@example.com",
                  tags: ["Neu"],
                  notes: [],
                  history: [
                    {
                      id: `H-${Date.now()}`,
                      timestamp: new Date().toISOString(),
                      actor: "System",
                      action: "Eingang",
                      detail: "Manuell erfasster Anruf."
                    }
                  ]
                };
                setCalls((prev) => [newCall, ...prev]);
                setSelectedCallId(newCall.id);
              }}
            >
              Anruf erfassen
            </button>
          </div>
        </div>
        <div className="dashboard-grid">
          <CallQueue
            calls={filteredCalls}
            selectedCallId={selectedCallId}
            onSelect={handleSelect}
          />
          <CallDetails
            call={selectedCall}
            agents={agents}
            onUpdate={handleUpdateCall}
          />
        </div>
        <AgentOverview agents={agents} />
      </main>
    </div>
  );
}
