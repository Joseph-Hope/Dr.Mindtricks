import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { closedNote, instagramLink } from "../siteConfig";
import { InstagramIcon } from "./Icons";

/** Takes the place of enquiry and booking buttons while takingClients is false in siteConfig.js. */
export function NotOpenYet({ className = "" }) {
  return (
    <div className={className}>
      <p className="text-[1.35rem] font-semibold leading-tight">{closedNote}</p>
      <p className="mt-2 max-w-[44ch] text-blush">For now I&rsquo;m sharing what I know. Read the articles or follow along for a new lesson.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/insights" className="btn btn-main">Read the articles <ArrowRight size={18} /></Link>
        <a href={instagramLink} target="_blank" rel="noopener noreferrer" className="btn btn-line"><InstagramIcon size={18} /> Follow on Instagram</a>
      </div>
    </div>
  );
}
