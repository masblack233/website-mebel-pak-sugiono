"use client";

import type { ReactNode } from "react";
import { buildWhatsAppUrl, trackWhatsAppClick } from "@/lib/whatsapp";

type WhatsAppLinkProps = {
  message: string;
  trackingLocation: string;
  trackingLabel?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
};

export function WhatsAppLink({
  message,
  trackingLocation,
  trackingLabel,
  className,
  ariaLabel,
  children,
}: WhatsAppLinkProps) {
  const href = buildWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackWhatsAppClick(trackingLocation, trackingLabel)}
      className={className}
    >
      {children}
    </a>
  );
}
