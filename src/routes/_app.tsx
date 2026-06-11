import { createFileRoute, Outlet, useNavigate, Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { onAuthChange, logout, type User } from "@/lib/auth";
import { Bell, Search, Zap, X, ShieldCheck, FileText, AlertTriangle, ChevronRight, User as UserIcon, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { regulations, controls, complianceGaps, deltaChanges } from "@/lib/mock-data";


export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showQuickReview, setShowQuickReview] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = [
    ...regulations.filter(r => r.name.toLowerCase().includes(searchQuery.toLowerCase())).map(r => ({ type: 'Regulation', name: r.name, url: `/regulations/${r.id}` })),
    ...controls.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.id.toLowerCase().includes(searchQuery.toLowerCase())).map(c => ({ type: 'Control', name: c.name, url: `/controls/${c.id}` })),
    ...complianceGaps.filter(g => g.title.toLowerCase().includes(searchQuery.toLowerCase())).map(g => ({ type: 'Gap', name: g.title, url: `/audit#gaps` })),
    ...deltaChanges.filter(d => d.title.toLowerCase().includes(searchQuery.toLowerCase())).map(d => ({ type: 'Change', name: d.title, url: `/diagnostics` }))
  ].slice(0, 5);

  useEffect(() => {
    const unsubscribe = onAuthChange((u, loading) => {
      if (loading) return; // Wait if it's still determining
      if (!u) {
        navigate({ to: "/login" });
        return;
      }
      setUser(u);
      setReady(true);
    });
    return () => unsubscribe();
  }, [navigate]);

  if (!ready) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">Loading workspace…</div>;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <SidebarInset className="flex flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur sm:px-6">
            <SidebarTrigger />
            <div className="relative hidden flex-1 max-w-md md:block" ref={searchRef}>
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search regulations, controls, evidence…" 
                className="pl-10 bg-secondary border-transparent" 
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setShowSearchDropdown(true); }}
                onFocus={() => setShowSearchDropdown(true)}
              />
              {showSearchDropdown && searchQuery && (
                <div className="absolute top-full mt-2 w-full rounded-md border border-border bg-popover shadow-md overflow-hidden z-50">
                  {searchResults.length > 0 ? (
                    <div className="flex flex-col">
                      {searchResults.map((res, i) => (
                        <div key={i} className="flex items-center justify-between px-4 py-2 hover:bg-muted cursor-pointer" onClick={() => { navigate({ to: res.url as any }); setShowSearchDropdown(false); setSearchQuery(""); }}>
                          <div>
                            <p className="text-sm font-medium">{res.name}</p>
                            <p className="text-xs text-muted-foreground">{res.type}</p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-sm text-muted-foreground">No results found for "{searchQuery}"</div>
                  )}
                </div>
              )}
            </div>
            <div className="ml-auto flex items-center gap-3">
              <Button variant="outline" size="sm" className="hidden sm:flex h-8 gap-1" onClick={() => setShowQuickReview(true)}>
                <Zap className="h-3.5 w-3.5 text-primary" /> Quick Review
              </Button>
              <button className="relative rounded-full p-2 text-muted-foreground hover:bg-secondary hover:text-foreground">
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
              </button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-3 outline-none hover:opacity-80 transition-opacity">
                    <div className="hidden sm:flex flex-col items-end leading-tight">
                      <span className="text-sm font-medium">{user?.fullName}</span>
                      <span className="text-xs text-muted-foreground">{user?.companyName}</span>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {user?.fullName?.slice(0, 1).toUpperCase() ?? "U"}
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40">
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link to="/profile">
                      <UserIcon className="mr-2 h-4 w-4" /> Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10" onClick={async () => {
                    await logout();
                    navigate({ to: "/login" });
                  }}>
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <Breadcrumbs pathname={location.pathname} />
            <Outlet />
          </main>
        </SidebarInset>
        <Toaster />
        
        {/* Quick Review Action Center Modal */}
        <Dialog open={showQuickReview} onOpenChange={setShowQuickReview}>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><Zap className="h-5 w-5 text-primary" /> Quick Review Action Center</DialogTitle>
              <DialogDescription>Daily workspace items requiring your attention.</DialogDescription>
            </DialogHeader>
            <div className="mt-4 space-y-6">
              <div>
                <h4 className="mb-3 text-sm font-semibold flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-warning-foreground" /> Outstanding Compliance Gaps</h4>
                <div className="space-y-2">
                  {complianceGaps.slice(0, 2).map(g => (
                    <div key={g.id} className="flex items-center justify-between rounded-md border border-border p-3 text-sm">
                      <span className="font-medium">{g.title}</span>
                      <Button variant="secondary" size="sm" asChild onClick={() => setShowQuickReview(false)}>
                        <Link to="/audit">Review</Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="mb-3 text-sm font-semibold flex items-center gap-2"><FileText className="h-4 w-4 text-info" /> Recent Regulatory Changes</h4>
                <div className="space-y-2">
                  {deltaChanges.slice(0, 2).map(d => (
                    <div key={d.id} className="flex items-center justify-between rounded-md border border-border p-3 text-sm">
                      <span className="font-medium">{d.title}</span>
                      <Button variant="secondary" size="sm" asChild onClick={() => setShowQuickReview(false)}>
                        <Link to="/diagnostics">Review</Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-semibold flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-success" /> Pending Controls (Next 30 Days)</h4>
                <div className="space-y-2">
                  {controls.filter(c => c.status !== 'Compliant').slice(0, 2).map(c => (
                    <div key={c.id} className="flex items-center justify-between rounded-md border border-border p-3 text-sm">
                      <span className="font-medium">{c.name}</span>
                      <Button variant="secondary" size="sm" asChild onClick={() => setShowQuickReview(false)}>
                        <Link to="/controls/$id" params={{ id: c.id }}>Review</Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </SidebarProvider>
  );
}

function Breadcrumbs({ pathname }: { pathname: string }) {
  if (pathname === '/dashboard' || pathname === '/') return null;
  
  const paths = pathname.split('/').filter(Boolean);
  
  return (
    <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
      <Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
      {paths.map((p, i) => {
        const isLast = i === paths.length - 1;
        const url = '/' + paths.slice(0, i + 1).join('/');
        let label = p.charAt(0).toUpperCase() + p.slice(1);
        if (label.length > 20) label = label.slice(0, 8) + '...'; // Shorten long IDs
        
        return (
          <div key={url} className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4" />
            {isLast ? (
              <span className="font-medium text-foreground">{label}</span>
            ) : (
              <Link to={url as any} className="hover:text-foreground transition-colors">{label}</Link>
            )}
          </div>
        );
      })}
    </div>
  );
}

