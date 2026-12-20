import { site } from "@/data/site";

const links = [
  { name: "Instagram", href: site.instagram, icon: "instagram" },
  { name: "YouTube", href: site.youtube, icon: "youtube" },
  { name: "Facebook", href: site.facebook, icon: "facebook" },
] as const;

function SocialIcon({ name }: { name: (typeof links)[number]["icon"] }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="social-icon-dot" cx="17.5" cy="6.5" r="1" />
      </svg>
    );
  }

  if (name === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z" />
        <path className="social-icon-play" d="m9.5 8.5 6.2 3.5-6.2 3.5z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.45 21v-8h2.7l.4-3h-3.1V8.1c0-.87.29-1.46 1.55-1.46h1.66V3.96c-.29-.04-1.3-.13-2.48-.13-2.46 0-4.14 1.5-4.14 4.26V10H7.25v3h2.79v8z" />
    </svg>
  );
}

export default function SocialLinks({ className }: { className: string }) {
  return (
    <div className={className} role="group" aria-label="Follow Resin Art Chamber">
      {links.map(({ name, href, icon }) => (
        <a key={name} href={href} rel="noopener me" aria-label={name} title={name}>
          <SocialIcon name={icon} />
        </a>
      ))}
    </div>
  );
}
