import { createContext } from "react";

export interface SidebarContextValue {
  sidebarOpen: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (value: boolean) => void;
}

export const SidebarContext = createContext<SidebarContextValue | undefined>(
  undefined,
);
