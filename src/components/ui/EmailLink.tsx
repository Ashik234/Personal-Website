"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

export default function EmailLink({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard blocked (insecure context / permissions) — nothing to do
    }
  };

  const CopyIcon = copied ? Check : Copy;

  return (
    <div className="group/email relative flex">
      <a
        // Gmail web compose in a new tab — mailto: opens the OS mail app (often unset/Outlook)
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email"
        className="text-neutral-500 transition hover:text-black dark:text-neutral-400 dark:hover:text-white"
      >
        <Mail className="h-5 w-5" />
      </a>

      {/* pb-2 bridges the gap so the pointer can move from icon into the tooltip */}
      <div className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 -translate-x-1/2 pb-2 opacity-0 transition-all duration-150 group-focus-within/email:pointer-events-auto group-focus-within/email:visible group-focus-within/email:opacity-100 group-hover/email:pointer-events-auto group-hover/email:visible group-hover/email:opacity-100">
        <div className="flex items-center gap-2 whitespace-nowrap rounded-lg border border-black/10 bg-white py-1.5 pl-3 pr-1.5 text-xs text-neutral-700 shadow-lg dark:border-white/10 dark:bg-neutral-900 dark:text-neutral-300">
          <span>{email}</span>
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Email copied" : "Copy email"}
            className="rounded-md p-1 text-neutral-500 transition hover:bg-black/5 hover:text-black dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <CopyIcon className="h-3.5 w-3.5" />
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? "Copied" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
