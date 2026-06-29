import {
  Database,
  FileText,
  Home,
  MessageSquare,
  Search,
  Settings,
} from 'lucide-react';
import { Link, useLocation } from 'react-router';

import { RAGFlowAvatar } from '@/components/ragflow-avatar';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { useFetchUserInfo } from '@/hooks/use-user-setting-request';
import { Routes } from '@/routes';

const navItems = [
  {
    title: 'Dashboard',
    url: Routes.Home,
    icon: Home,
  },
  {
    title: 'Knowledge Bases',
    url: Routes.Datasets,
    icon: Database,
  },
  {
    title: 'Documents',
    url: Routes.Files,
    icon: FileText,
  },
  {
    title: 'Search',
    url: Routes.Searches,
    icon: Search,
  },
  {
    title: 'AI Chat',
    url: Routes.Chats,
    icon: MessageSquare,
  },
];

const secondaryNavItems = [
  {
    title: 'Settings',
    url: Routes.UserSetting,
    icon: Settings,
  },
];

export function AppSidebar() {
  const { pathname } = useLocation();
  const {
    data: { avatar, nickname },
  } = useFetchUserInfo();
  const { state } = useSidebar();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex h-16 items-center justify-center border-b border-border/40 px-4">
        <Link
          to={Routes.Home}
          className="flex w-full items-center gap-2 overflow-hidden"
        >
          <img src="/logo.svg" alt="Intellex AI" className="size-8 shrink-0" />
          {state === 'expanded' && (
            <span className="truncate font-semibold text-lg text-foreground">
              Intellex AI
            </span>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.url)}
                  >
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.url)}
                  >
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border/40 p-4">
        <Link
          to={`${Routes.UserSetting}/profile`}
          className="flex items-center gap-3 overflow-hidden"
        >
          <RAGFlowAvatar
            name={nickname}
            avatar={avatar}
            isPerson
            className="size-8 shrink-0"
          />
          {state === 'expanded' && (
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-sm font-medium">
                {nickname || 'User'}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                Profile
              </span>
            </div>
          )}
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
