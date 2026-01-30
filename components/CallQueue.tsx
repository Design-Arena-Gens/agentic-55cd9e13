"use client";

import clsx from "clsx";
import { type Call } from "@/lib/data";
import { StatusBadge } from "./StatusBadge";

type CallQueueProps = {
  calls: Call[];
  selectedCallId: string | null;
  onSelect: (callId: string) => void;
};

export function CallQueue({ calls, selectedCallId, onSelect }: CallQueueProps) {
  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Live-Warteschlange</h2>
        <div className="pill">{calls.length} Anrufe</div>
      </div>
      <div className="calls-summary">
        <div className="summary-card">
          <span>Neu</span>
          <strong>{calls.filter((call) => call.status === "open").length}</strong>
        </div>
        <div className="summary-card">
          <span>In Arbeit</span>
          <strong>
            {calls.filter((call) => call.status === "in-progress").length}
          </strong>
        </div>
        <div className="summary-card">
          <span>Eskalationen</span>
          <strong>
            {calls.filter((call) => call.status === "escalated").length}
          </strong>
        </div>
      </div>
      <div className="call-list">
        {calls.map((call) => (
          <button
            key={call.id}
            className={clsx("call-item", {
              active: call.id === selectedCallId
            })}
            onClick={() => onSelect(call.id)}
          >
            <div className="call-item-header">
              <strong>{call.callerName}</strong>
              <StatusBadge status={call.status} />
            </div>
            <div className="call-topic">{call.topic}</div>
            <div className="call-meta">
              <span>{call.company}</span>
              <span>{new Date(call.createdAt).toLocaleTimeString("de-DE")}</span>
              <span>Priorität: {call.priority}</span>
            </div>
            <div className="tag-row">
              {call.tags.map((tag) => (
                <span key={tag} className="pill">
                  {tag}
                </span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
