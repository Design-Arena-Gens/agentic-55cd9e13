"use client";

import { type Agent } from "@/lib/data";

type AgentOverviewProps = {
  agents: Agent[];
};

export function AgentOverview({ agents }: AgentOverviewProps) {
  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Teamstatus</h2>
        <div className="pill">{agents.length} Agenten</div>
      </div>
      <div className="agent-list">
        {agents.map((agent) => (
          <div key={agent.id} className="agent-card">
            <div
              className={`agent-status ${
                agent.availability === "offline" ? "offline" : ""
              }`}
            />
            <div className="agent-info">
              <strong>{agent.name}</strong>
              <span>
                {agent.availability === "available"
                  ? "Verfügbar"
                  : agent.availability === "on-break"
                    ? "In Pause"
                    : "Offline"}
                {" · "}
                {agent.activeCalls} aktive Anrufe
              </span>
              <span>Skills: {agent.skills.join(", ")}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
