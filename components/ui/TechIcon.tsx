"use client";

interface TechIconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function TechIcon({ name, size = 16, className = "" }: TechIconProps) {
  const normalized = name.toLowerCase().trim();

  // 1. React
  if (normalized.includes("react")) {
    return (
      <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
        <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    );
  }

  // 2. Next.js
  if (normalized.includes("next")) {
    return (
      <svg width={size} height={size} viewBox="0 0 180 180" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="90" cy="90" r="85" fill="#000" stroke="#FFF" strokeWidth="6"/>
        <path d="M149.508 157.52L69.142 54H54V125.97H66.8136V70.6841L136.626 161.129C141.24 160.187 145.547 159 149.508 157.52Z" fill="#FFF"/>
        <path d="M115 54H127.814V126H115V54Z" fill="#FFF"/>
      </svg>
    );
  }

  // 3. JavaScript
  if (normalized.includes("javascript") || normalized === "js") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
        <rect width="24" height="24" rx="4" fill="#F7DF1E"/>
        <path d="M6.5 18.5c.5.8 1.4 1.3 2.5 1.3 1.3 0 2.2-.7 2.2-2.1v-8.2h-2.4v8.1c0 .5-.2.8-.7.8-.5 0-.7-.3-.9-.6l-.7.7zm7.8 0c.7.8 1.7 1.3 3 1.3 2.2 0 3.6-1.2 3.6-3.1 0-1.8-1.1-2.6-2.7-3.2l-.7-.3c-.8-.3-1.2-.6-1.2-1.2 0-.6.5-1 1.3-1 .8 0 1.3.3 1.7.9l1.7-1.1c-.7-1.2-1.8-1.7-3.4-1.7-2.1 0-3.5 1.2-3.5 3 0 1.7 1.1 2.5 2.6 3.1l.7.3c.9.4 1.3.7 1.3 1.3 0 .7-.6 1.1-1.5 1.1-.9 0-1.6-.4-2.1-1.2l-1.8 1.2z" fill="#000"/>
      </svg>
    );
  }

  // 4. TypeScript
  if (normalized.includes("typescript") || normalized === "ts") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
        <rect width="24" height="24" rx="4" fill="#3178C6"/>
        <path d="M11.5 13.7h-2.1v6.1H7.3v-6.1H5.2v-1.9h6.3v1.9zm2.4 4.8c.6.6 1.4.9 2.4.9 1.7 0 2.7-.9 2.7-2.3 0-1.4-.8-2-2.1-2.4l-.6-.2c-.7-.2-.9-.4-.9-.8 0-.4.4-.7 1-.7.6 0 1 .2 1.3.7l1.3-.9c-.6-.9-1.5-1.3-2.6-1.3-1.6 0-2.7.9-2.7 2.2 0 1.3.8 1.9 2 2.3l.6.2c.7.2.9.5.9.9 0 .5-.5.8-1.2.8-.7 0-1.2-.3-1.6-.9l-1.5 1.3z" fill="#FFF"/>
      </svg>
    );
  }

  // 5. Laravel
  if (normalized.includes("laravel")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#FF2D20">
        <path d="M12 2L2 7l10 5 10-5-10-5zm0 7.5L4.5 6 12 2.5 19.5 6 12 9.5zm-8 2.2L12 16l8-4.3v2.8L12 19 4 14.5v-2.8z"/>
      </svg>
    );
  }

  // 6. PHP
  if (normalized === "php") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
        <rect width="24" height="24" rx="4" fill="#777BB4"/>
        <text x="12" y="16" textAnchor="middle" fill="#FFF" fontWeight="bold" fontSize="10" fontFamily="monospace">PHP</text>
      </svg>
    );
  }

  // 6b. Go (exact match, so names such as "MongoDB" don't land here)
  if (normalized === "go" || normalized === "golang") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
        <rect width="24" height="24" rx="4" fill="#00ADD8"/>
        <text x="12" y="16" textAnchor="middle" fill="#FFF" fontWeight="bold" fontSize="11" fontFamily="monospace">GO</text>
      </svg>
    );
  }

  // 7. Node.js
  if (normalized.includes("node")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#5FA04E">
        <path d="M12 2L2 7.5v9L12 22l10-5.5v-9L12 2zm0 2.31l7.5 4.125v8.25L12 20.81l-7.5-4.125V8.435L12 4.31z"/>
      </svg>
    );
  }

  // 8. REST API
  if (normalized.includes("rest") || normalized.includes("api")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="7" rx="2"/>
        <rect x="2" y="14" width="20" height="7" rx="2"/>
        <circle cx="6" cy="6.5" r="1" fill="#06B6D4"/>
        <circle cx="6" cy="17.5" r="1" fill="#06B6D4"/>
      </svg>
    );
  }

  // 9. MySQL
  if (normalized.includes("mysql")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
        <rect width="24" height="24" rx="4" fill="#00758F"/>
        <text x="12" y="16" textAnchor="middle" fill="#F29111" fontWeight="bold" fontSize="8" fontFamily="monospace">SQL</text>
      </svg>
    );
  }

  // 10. PostgreSQL
  if (normalized.includes("postgres") || normalized.includes("postgresql")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
        <rect width="24" height="24" rx="4" fill="#336791"/>
        <text x="12" y="16" textAnchor="middle" fill="#FFF" fontWeight="bold" fontSize="8" fontFamily="monospace">PG</text>
      </svg>
    );
  }

  // 11. Git
  if (normalized === "git") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#F05032">
        <path d="M21.6 10.9L13.1 2.4c-.8-.8-2.1-.8-2.9 0L8.8 3.8l3.7 3.7c.9-.3 1.9.1 2.3 1 .5.9.3 2-.4 2.6l3.6 3.6c.7-.3 1.6-.2 2.2.4.9.9.9 2.3 0 3.1-.9.9-2.3.9-3.1 0-.7-.7-.8-1.7-.4-2.5l-3.3-3.3v4.6c.3.2.6.5.7.9.6 1.2.1 2.6-1.1 3.2-1.2.6-2.6.1-3.2-1.1-.5-1-.2-2.2.7-2.8V9.1L6.7 5.3 2.4 9.6c-.8.8-.8 2.1 0 2.9l8.5 8.5c.8.8 2.1.8 2.9 0l7.8-7.8c.8-.8.8-2.2 0-3.2z"/>
      </svg>
    );
  }

  // 12. GitHub
  if (normalized.includes("github")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#F1F5F9">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    );
  }

  // 13. Docker
  if (normalized.includes("docker")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#2496ED">
        <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.954-5.43h2.118a.185.185 0 00.186-.186V3.574a.185.185 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185zm0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186zm-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186zm-2.956 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.143a.186.186 0 00-.185.185v1.887c0 .102.083.186.185.186zm5.886 2.714h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.186v1.887c0 .102.082.185.185.185zm-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186H8.1a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.956 0h2.119a.186.186 0 00.185-.185V9.006a.186.186 0 00-.185-.186H5.143a.186.186 0 00-.185.186v1.887c0 .102.083.185.185.185zm-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186H2.213a.185.185 0 00-.185.186v1.887c0 .102.083.185.185.185zm-.088 2.457c-.649.324-1.428.43-2.125.43v.842c.868 0 1.764-.176 2.502-.575.603.42 1.346.684 2.164.684.975 0 1.838-.372 2.476-.97.64.598 1.502.97 2.477.97.975 0 1.838-.372 2.476-.97.64.598 1.502.97 2.477.97 1.056 0 1.982-.437 2.628-1.127.35.158.74.247 1.15.247 1.332 0 2.443-.912 2.748-2.146.126.008.252.015.38.015.932 0 1.785-.353 2.434-.932a.185.185 0 00-.097-.318c-.64-.108-1.233-.377-1.724-.766-.466.521-1.126.852-1.865.852-.39 0-.756-.093-1.08-.256-.474.673-1.25 1.111-2.13 1.111-.806 0-1.522-.364-2.01-.933-.487.569-1.203.933-2.008.933-.806 0-1.522-.364-2.01-.933-.487.569-1.203.933-2.008.933-.806 0-1.522-.364-2.01-.933-.487.569-1.203.933-2.008.933-.63 0-1.203-.223-1.656-.595z"/>
      </svg>
    );
  }

  // 14. Supabase
  if (normalized.includes("supabase")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="none">
        <path d="M13.35 21.65a.5.5 0 0 1-.87-.35v-8.3h8.02a.5.5 0 0 1 .38.82l-7.53 7.83z" fill="#3ECF8E"/>
        <path d="M10.65 2.35a.5.5 0 0 1 .87.35v8.3H3.5a.5.5 0 0 1-.38-.82l7.53-7.83z" fill="#3ECF8E" opacity="0.7"/>
      </svg>
    );
  }

  // 15. Tailwind
  if (normalized.includes("tailwind")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="#38BDF8">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z"/>
      </svg>
    );
  }

  // Fallback: Initial letter badge
  const initial = name[0].toUpperCase();
  return (
    <div className="w-full h-full flex items-center justify-center font-mono text-xs font-bold text-[#06B6D4]">
      {initial}
    </div>
  );
}
