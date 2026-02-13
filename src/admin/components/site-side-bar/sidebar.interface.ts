export interface SidebarItem {
  title: string;
  icon: React.ReactNode;
  badge?: string;
  isActive?: boolean;
  items?: SideBarSubItem[];
  url?: string;
}

export interface SideBarSubItem {
  title: string;
  url: string;
  badge?: string;
}
