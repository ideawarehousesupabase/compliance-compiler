import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { deltaChanges } from "@/lib/mock-data";
import { Activity, Calendar, AlertTriangle, MoreHorizontal, Eye, Link as LinkIcon, CheckCircle2, ShieldCheck } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/diagnostics")({
  head: () => ({ meta: [{ title: "Delta Diagnostics — Compliance Compiler" }] }),
  component: Diagnostics,
});

function Diagnostics() {
  const [changes, setChanges] = useState(deltaChanges);
  const high = changes.filter(c => c.impact === "High").length;
  const [selectedChange, setSelectedChange] = useState<typeof deltaChanges[0] | null>(null);

  const handleAcknowledge = (id: string) => {
    setChanges(prev => prev.filter(c => c.id !== id));
    toast.success("Change marked as acknowledged");
  };

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Regulatory change" title="Delta Diagnostics" description="Continuous detection of regulatory amendments and their downstream control impact." />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="pt-6"><p className="text-xs uppercase tracking-wider text-muted-foreground">Changes (90d)</p><p className="mt-2 text-3xl font-semibold">{changes.length}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-xs uppercase tracking-wider text-muted-foreground">High Impact</p><p className="mt-2 text-3xl font-semibold text-destructive">{high}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-xs uppercase tracking-wider text-muted-foreground">Pending Actions</p><p className="mt-2 text-3xl font-semibold text-warning-foreground">{changes.length > 0 ? changes.length + 2 : 0}</p></CardContent></Card>
      </div>

      <div className="relative space-y-6">
        {changes.length > 0 && <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border" />}
        {changes.map(c => (
          <div key={c.id} className="relative pl-12">
            <div className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-primary">
              <Activity className="h-4 w-4" />
            </div>
            <Card>
              <CardContent className="space-y-4 pt-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" /> {c.date} • {c.regulation}
                    </div>
                    <h3 className="mt-1 text-lg font-semibold">{c.title}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={c.impact} />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedChange(c)}>
                          <Eye className="mr-2 h-4 w-4" /> Review Change
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link to="/controls">
                            <ShieldCheck className="mr-2 h-4 w-4" /> View Affected Controls
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link to="/regulations">
                            <LinkIcon className="mr-2 h-4 w-4" /> Open Related Regulation
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAcknowledge(c.id)}>
                          <CheckCircle2 className="mr-2 h-4 w-4" /> Mark As Acknowledged
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{c.summary}</p>
                <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Affected controls</p>
                    <div className="flex flex-wrap gap-2">
                      {c.affectedControls.map(a => <span key={a} className="rounded-md bg-secondary px-2 py-1 text-xs font-medium">{a}</span>)}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recommended action</p>
                    <div className="flex items-start gap-2 rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning-foreground" />
                      <span>{c.recommendedAction}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
        {changes.length === 0 && (
          <div className="text-center py-12 border rounded-lg bg-card">
            <CheckCircle2 className="mx-auto h-12 w-12 text-success/50 mb-3" />
            <p className="text-lg font-medium">All caught up</p>
            <p className="text-sm text-muted-foreground">No pending regulatory changes require review.</p>
          </div>
        )}
      </div>

      <Dialog open={!!selectedChange} onOpenChange={(o) => !o && setSelectedChange(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Review Regulatory Change</DialogTitle>
            <DialogDescription>{selectedChange?.regulation} • {selectedChange?.date}</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <h4 className="font-semibold">{selectedChange?.title}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{selectedChange?.summary}</p>
            <div className="mt-4 rounded-lg bg-warning/10 border border-warning/20 p-3">
              <p className="text-sm font-medium text-warning-foreground">Recommended Action</p>
              <p className="mt-1 text-sm">{selectedChange?.recommendedAction}</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedChange(null)}>Cancel</Button>
            <Button onClick={() => {
              if (selectedChange) handleAcknowledge(selectedChange.id);
              setSelectedChange(null);
            }}>Acknowledge Change</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
