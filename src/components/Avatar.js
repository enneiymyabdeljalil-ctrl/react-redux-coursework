import { useState } from "react";
import { initials } from "../utils/helpers";

const palette = ["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444", "#06b6d4", "#ec4899"];

export default function Avatar({ src, name = "?", size = 56, square = false }) {
  const [failed, setFailed] = useState(false);
  const cls = "avatar" + (square ? " avatar-square" : "");
  const style = { width: size, height: size, fontSize: size * 0.36 };
  if (src && !failed) {
    return <img className={cls} style={style} src={src} alt={name} onError={() => setFailed(true)} />;
  }
  const color = palette[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length];
  return (
    <div className={cls} style={{ ...style, background: `linear-gradient(135deg, ${color}, ${color}bb)` }} aria-label={name}>
      {initials(name)}
    </div>
  );
}
