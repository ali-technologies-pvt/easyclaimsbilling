import { Clock, Mail, Phone } from "lucide-react";
import { site } from "@/data/site";

/** Thin strip above the header: pricing offer on every screen, contact details on desktop. */
export function TopBar() {
  const item = "inline-flex items-center gap-2";
  return (
    <div className="on-dark bg-primary text-background text-sm">
      <div className="mx-auto flex h-10 max-w-[1760px] items-center justify-center px-5 lg:justify-between">
        <p className="font-semibold">
          Medical Billing Starting @ <span className="text-highlight">2.99%</span>
        </p>
        <ul className="hidden items-center gap-6 lg:flex">
          <li className={item}>
            <Clock aria-hidden="true" className="text-highlight size-4" />
            {site.hours.text}
          </li>
          <li>
            <a href={`mailto:${site.email.address}`} className={`${item} hover:text-highlight`}>
              <Mail aria-hidden="true" className="text-highlight size-4" />
              {site.email.address}
            </a>
          </li>
          <li>
            <a href={site.phone.href} className={`${item} hover:text-highlight font-semibold`}>
              <Phone aria-hidden="true" className="text-highlight size-4" />
              {site.phone.display}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
