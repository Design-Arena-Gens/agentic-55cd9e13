type AvatarProps = {
  name: string;
  color?: "primary" | "secondary";
};

export function Avatar({ name, color = "primary" }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join("");

  return (
    <div
      className="avatar"
      style={{
        background:
          color === "primary"
            ? "linear-gradient(135deg, rgba(31,94,255,0.1), rgba(31,94,255,0.02))"
            : "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(16,185,129,0.02))",
        color: color === "primary" ? "var(--primary)" : "var(--secondary)"
      }}
    >
      {initials}
    </div>
  );
}
