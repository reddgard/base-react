import type { ReactNode } from "react";
import { SidebarContext, type SidebarContextValue } from "./SiteSideBarContext";

interface SidebarProviderProps {
  value: SidebarContextValue;
  children: ReactNode;
}

export const SidebarProvider = ({ value, children }: SidebarProviderProps) => {
  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
};
