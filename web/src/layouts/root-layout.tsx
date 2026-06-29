import { AppSidebar } from '@/components/app-sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { useChangeLanguage } from '@/hooks/logic-hooks';
import {
  useFetchUserInfo,
  useListTenant,
} from '@/hooks/use-user-setting-request';
import { supportedLanguages } from '@/locales/config';
import { TenantRole } from '@/pages/user-setting/constants';
import { LucideChevronDown } from 'lucide-react';
import { useMemo } from 'react';
import { Outlet } from 'react-router';
import { BellButton } from './components/bell-button';
import ThemeButton from './components/theme-button';

export function RootLayoutContainer({ children }: React.PropsWithChildren) {
  const changeLanguage = useChangeLanguage();
  const {
    data: { language = 'en' },
  } = useFetchUserInfo();
  const { data: tenantData } = useListTenant();
  const hasNotification = useMemo(
    () => tenantData?.some((x) => x.role === TenantRole.Invite),
    [tenantData],
  );
  const currentLanguage = supportedLanguages.find((x) => x.code === language);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="flex flex-col h-screen overflow-hidden bg-bg-canvas">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-border/40 px-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
          </div>
          <div className="flex items-center gap-2 text-text-badge">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-1">
                  {currentLanguage?.displayName}
                  <LucideChevronDown className="size-[1em]" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {supportedLanguages.map((x) => (
                  <DropdownMenuItem
                    key={x.code}
                    onClick={() => changeLanguage(x.code)}
                  >
                    {x.displayName}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <ThemeButton className="!size-8" />
            {hasNotification && <BellButton className="!size-8" />}
          </div>
        </header>
        <main className="flex-1 overflow-auto bg-bg-base rounded-tl-xl border-l border-t border-border/40 shadow-sm m-2 mb-0">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default function RootLayout() {
  return (
    <RootLayoutContainer>
      <Outlet />
    </RootLayoutContainer>
  );
}
