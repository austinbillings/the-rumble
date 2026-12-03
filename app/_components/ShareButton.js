"use client";

import { useState } from "react";

/**
 * Shares the current page: the native share sheet where there is one (phones),
 * otherwise copies the URL to the clipboard.
 */
export default function ShareButton({ title, text, className = "btn btn--ghost", children = "Share this page" }) {
  const [copied, setCopied] = useState(false);

  const onClick = async () => {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      try { await navigator.share({ title, text, url }); } catch { /* dismissed */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { /* clipboard blocked */ }
  };

  return (
    <button type="button" className={className} onClick={onClick}>
      {copied ? "Link copied" : children}
    </button>
  );
}
