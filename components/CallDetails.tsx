"use client";

import { useMemo, useState } from "react";
import { type Agent, type Call, callStatusSchema } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

type CallDetailsProps = {
  call: Call | null;
  agents: Agent[];
  onUpdate: (call: Call) => void;
};

export function CallDetails({ call, agents, onUpdate }: CallDetailsProps) {
  const [noteDraft, setNoteDraft] = useState("");

  const availableAgents = useMemo(
    () =>
      agents.filter((agent) => agent.availability !== "offline").sort((a, b) => {
        if (a.availability === b.availability) {
          return a.activeCalls - b.activeCalls;
        }
        if (a.availability === "available") return -1;
        if (b.availability === "available") return 1;
        return 0;
      }),
    [agents]
  );

  if (!call) {
    return (
      <div className="panel">
        <div className="detail-card">
          <h2>Kein Anruf ausgewählt</h2>
          <p>
            Wählen Sie einen Anruf aus der Warteschlange aus, um Details zu sehen
            und Aktionen durchzuführen.
          </p>
        </div>
      </div>
    );
  }

  const handleStatusChange = (nextStatus: string) => {
    const parsed = callStatusSchema.safeParse(nextStatus);
    if (!parsed.success || call.status === parsed.data) {
      return;
    }
    onUpdate({
      ...call,
      status: parsed.data,
      history: [
        {
          id: `H-${Date.now()}`,
          timestamp: new Date().toISOString(),
          actor: "Sie",
          action: "Status geändert",
          detail: `Status aktualisiert auf "${statusLabel(parsed.data)}".`
        },
        ...call.history
      ],
      lastUpdate: new Date().toISOString()
    });
  };

  const handleAssign = (agentId: string) => {
    const agent = agents.find((item) => item.id === agentId);
    if (!agent || call.assignedAgent === agentId) {
      return;
    }
    onUpdate({
      ...call,
      assignedAgent: agentId,
      history: [
        {
          id: `H-${Date.now()}`,
          timestamp: new Date().toISOString(),
          actor: "Sie",
          action: "Zuweisung",
          detail: `Anruf wurde ${agent.name} zugewiesen.`
        },
        ...call.history
      ],
      lastUpdate: new Date().toISOString()
    });
  };

  const handleNoteSubmit = () => {
    const trimmed = noteDraft.trim();
    if (!trimmed) {
      return;
    }
    onUpdate({
      ...call,
      notes: [
        {
          author: "Sie",
          timestamp: new Date().toISOString(),
          content: trimmed
        },
        ...call.notes
      ],
      history: [
        {
          id: `H-${Date.now()}`,
          timestamp: new Date().toISOString(),
          actor: "Sie",
          action: "Notiz erfasst",
          detail: trimmed
        },
        ...call.history
      ],
      lastUpdate: new Date().toISOString()
    });
    setNoteDraft("");
  };

  return (
    <div className="panel">
      <div className="detail-card">
        <div className="detail-header">
          <div className="detail-title">
            <h2>{call.callerName}</h2>
            <span>
              {call.company} · {call.phoneNumber} · {call.email}
            </span>
          </div>
          <StatusBadge status={call.status} />
        </div>
        <div className="tag-row">
          <span className="pill">{call.id}</span>
          <span className="pill">Priorität: {call.priority}</span>
          {call.tags.map((tag) => (
            <span key={tag} className="pill">
              {tag}
            </span>
          ))}
        </div>
        <div className="detail-content">
          <div className="info-block">
            <span className="info-label">Thema</span>
            <strong>{call.topic}</strong>
          </div>
          <div className="info-block">
            <span className="info-label">Zugewiesen</span>
            <strong>
              {call.assignedAgent
                ? agentName(call.assignedAgent, agents)
                : "Nicht zugewiesen"}
            </strong>
          </div>
          <div className="info-block">
            <span className="info-label">Letzte Aktualisierung</span>
            <strong>
              {new Date(call.lastUpdate).toLocaleString("de-DE", {
                hour: "2-digit",
                minute: "2-digit"
              })}
            </strong>
          </div>
          <div className="info-block">
            <span className="info-label">Eingang</span>
            <strong>
              {new Date(call.createdAt).toLocaleString("de-DE", {
                day: "2-digit",
                month: "2-digit",
                hour: "2-digit",
                minute: "2-digit"
              })}
            </strong>
          </div>
        </div>
        <div className="action-bar">
          <span>Status aktualisieren:</span>
          <button
            className="secondary-button"
            onClick={() => handleStatusChange("open")}
          >
            Offen
          </button>
          <button
            className="secondary-button"
            onClick={() => handleStatusChange("in-progress")}
          >
            In Bearbeitung
          </button>
          <button
            className="secondary-button"
            onClick={() => handleStatusChange("escalated")}
          >
            Eskalieren
          </button>
          <button
            className="secondary-button"
            onClick={() => handleStatusChange("completed")}
          >
            Abschließen
          </button>
        </div>
        <div className="action-bar">
          <span>Zuweisung:</span>
          <select
            className="secondary-button"
            value={call.assignedAgent ?? ""}
            onChange={(event) => handleAssign(event.target.value)}
          >
            <option value="">Zuweisung auswählen</option>
            {availableAgents.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.name} · {agent.availability === "available"
                  ? "Verfügbar"
                  : "Pause"}{" "}
                · {agent.activeCalls} aktive Anrufe
              </option>
            ))}
          </select>
        </div>
        <div className="notes-section">
          <h3>Notizen</h3>
          <textarea
            className="notes-input"
            placeholder="Neue Notiz hinzufügen..."
            value={noteDraft}
            onChange={(event) => setNoteDraft(event.target.value)}
          />
          <div>
            <button className="primary-button" onClick={handleNoteSubmit}>
              Notiz speichern
            </button>
          </div>
          <div className="activity-list">
            {call.notes.map((note) => (
              <div key={note.timestamp} className="activity-item">
                <div className="activity-meta">
                  {note.author} ·{" "}
                  {new Date(note.timestamp).toLocaleString("de-DE", {
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </div>
                <div>{note.content}</div>
              </div>
            ))}
          </div>
        </div>
        <span className="timeline-divider" />
        <div className="notes-section">
          <h3>Aktivitätsverlauf</h3>
          <div className="activity-list">
            {call.history.map((event) => (
              <div key={event.id} className="activity-item">
                <div className="activity-meta">
                  {new Date(event.timestamp).toLocaleString("de-DE", {
                    weekday: "short",
                    hour: "2-digit",
                    minute: "2-digit"
                  })}{" "}
                  · {event.actor}
                </div>
                <div>
                  <strong>{event.action}: </strong>
                  {event.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function agentName(agentId: string, agents: Agent[]) {
  return agents.find((agent) => agent.id === agentId)?.name ?? agentId;
}

function statusLabel(status: Call["status"]) {
  switch (status) {
    case "open":
      return "Offen";
    case "in-progress":
      return "In Bearbeitung";
    case "escalated":
      return "Eskalation";
    case "completed":
      return "Abgeschlossen";
    default:
      return status;
  }
}
