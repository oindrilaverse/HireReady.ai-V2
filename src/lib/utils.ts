import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getSiteUrl(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl && siteUrl.startsWith("http")) {
    return siteUrl.replace(/\/+$/, "");
  }
  const vercelUrl = process.env.NEXT_PUBLIC_VERCEL_URL || process.env.VERCEL_URL;
  if (vercelUrl) {
    const clean = vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "");
    return `https://${clean}`;
  }
  return "http://localhost:3000";
}

const getApiBase = (): string => {
  const defaultBase = "https://hireready-ai-v2.onrender.com/api";
  let base = process.env.NEXT_PUBLIC_API_URL || defaultBase;

  if (base.includes("vercel.app")) {
    base = defaultBase;
  }

  base = base.replace(/\/+$/, "");

  if (!base.startsWith("http://") && !base.startsWith("https://")) {
    base = defaultBase;
  }

  if (!base.endsWith("/api")) {
    base = `${base}/api`;
  }

  return base;
};

export const API_URL = getApiBase();

export function getApiUrl(endpoint: string): string {
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${API_URL}${cleanEndpoint}`;
}
