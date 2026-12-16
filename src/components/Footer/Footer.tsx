import { profile } from "../../data/content";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} {profile.name}
    </footer>
  );
}
