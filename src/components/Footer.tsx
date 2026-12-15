import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";
export default function Footer() {
  const [time, setTime] = useState("");
  useEffect(() => { const update = () => setTime(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date())); update(); const timer = setInterval(update, 60000); return () => clearInterval(timer); }, []);
  return <footer className="site-footer"><div className="shell footer-top"><a className="brand" href="#home">arul<span className="brand-period">.</span></a><p>Learning. Building. Improving.</p><span className="local-time">Tamil Nadu, India{time && <> <span aria-hidden="true">·</span> {time} IST</>}</span></div><div className="shell footer-bottom"><span>© 2026 {profile.name}</span><a href="https://github.com/wendoj/developer-portfolio" target="_blank" rel="noopener noreferrer">Adapted from wendoj’s MIT-licensed template</a><a href="#home">Back to top</a></div></footer>;
}
