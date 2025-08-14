export interface SidebarItem {
  id: string;
  name: string;
  subItems?: SidebarItem[];
}
