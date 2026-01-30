import clsx from "clsx";

type CallStatus = "open" | "in-progress" | "escalated" | "completed";

const STATUS_LABELS: Record<CallStatus, string> = {
  open: "Offen",
  "in-progress": "In Bearbeitung",
  escalated: "Eskalation",
  completed: "Abgeschlossen"
};

const STATUS_CLASSNAMES: Record<CallStatus, string> = {
  open: "status-open",
  "in-progress": "status-progress",
  escalated: "status-escalated",
  completed: "status-completed"
};

export function StatusBadge({ status }: { status: CallStatus }) {
  return (
    <div className={clsx("status-badge", STATUS_CLASSNAMES[status])}>
      {STATUS_LABELS[status]}
    </div>
  );
}
