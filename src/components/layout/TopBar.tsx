import { Clock, Mail, Phone } from "lucide-react";
import { site } from "@/data/site";

/** Thin contact strip above the header. Desktop only, so phones keep their space. */
export function TopBar() {
  const item = "inline-flex items-center gap-2";
  return (
    <div className="on-dark bg-primary text-background hidden text-sm lg:block">
      <div className="mx-auto flex h-10 max-w-[1760px] items-center justify-between px-5">
        <p className="text-background/85">Medical billing for practices across the United States</p>
        <ul className="flex items-center gap-6">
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
