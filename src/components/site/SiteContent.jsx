"use client";

import { createContext, useContext } from "react";

const SiteContentContext = createContext({});

export function SiteContentProvider({ content, children }) {
  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}

export function SiteText({ section, field, children }) {
  return useSiteContent().sections?.[section]?.copy?.[field] ?? children;
}
