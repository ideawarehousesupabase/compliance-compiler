import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { auditChecklist, complianceGaps } from "@/lib/mock-data";
import { CheckCircle2, Circle, MoreHorizontal, FileText, Link as LinkIcon, ShieldCheck } from "lucide-react";
import { RadialBar, RadialBarChart, ResponsiveContainer, PolarAngleAxis } from "recharts";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/audit")({
  head: () => ({ meta: [{ title: "Audit Readiness — Compliance Compiler" }] }),
  component: Audit,
});

function Audit() {
  const [checklist, setChecklist] = useState(auditChecklist);
  const done = checklist.filter(c => c.status === "Complete").length;
  const score = Math.round((done / checklist.length) * 100) || 0;
  const data = [{ name: "Readiness", value: score, fill: "oklch(0.55 0.18 270)" }];
  const [showSummary, setShowSummary] = useState(false);
  const [selectedGap, setSelectedGap] = useState<typeof complianceGaps[0] | null>(null);

  const toggleChecklistItem = (id: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: item.status === "Complete" ? "Pending" : "Complete" };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-8">
      <PageHeader 
        eyebrow="Audit preparation" 
        title="Audit Readiness" 
        description="Track evidence coverage and outstanding gaps ahead of your next audit." 
        actions={<Button onClick={() => setShowSummary(true)}>Generate Readiness Summary</Button>}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>Audit Readiness Score</CardTitle></CardHeader>
          <CardContent>
            <div className="relative h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart data={data} innerRadius="75%" outerRadius="100%" startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar background dataKey="value" cornerRadius={20} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-4xl font-semibold text-primary">{score}%</p>
                <p className="text-xs text-muted-foreground">Ready for audit</p>
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">{done} of {auditChecklist.length} checklist items complete</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Readiness Checklist</CardTitle></CardHeader>
          <CardContent>
            <ul className="grid gap-2 sm:grid-cols-2">
              {checklist.map(item => {
                const complete = item.status === "Complete";
                return (
                  <li 
                    key={item.id} 
                    className="flex items-center justify-between rounded-lg border border-border p-3 cursor-pointer hover:bg-secondary/40 transition-colors"
                    onClick={() => toggleChecklistItem(item.id)}
                  >
                    <div className="flex items-center gap-3">
                      {complete
                        ? <CheckCircle2 className="h-5 w-5 text-success" />
                        : <Circle className="h-5 w-5 text-warning-foreground" />}
                      <span className="text-sm font-medium">{item.item}</span>
                    </div>
                    <StatusBadge status={item.status} />
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card id="gaps">
        <CardHeader><CardTitle>Outstanding Compliance Gaps</CardTitle></CardHeader>
        <CardContent>
          <div className="divide-y divide-border">
            {complianceGaps.map(g => (
              <div key={g.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-medium">{g.title}</p>
                  <p className="text-xs text-muted-foreground">{g.regulation}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={g.severity} />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSelectedGap(g)}>
                        <FileText className="mr-2 h-4 w-4" /> Review Gap
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/controls">
                          <ShieldCheck className="mr-2 h-4 w-4" /> View Related Control
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/regulations">
                          <LinkIcon className="mr-2 h-4 w-4" /> View Related Regulation
                        </Link>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={showSummary} onOpenChange={setShowSummary}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Audit Readiness Summary</DialogTitle>
            <DialogDescription>Snapshot generated on {new Date().toLocaleDateString()}</DialogDescription>
          </DialogHeader>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-secondary/30 p-4">
              <p className="text-sm font-medium text-muted-foreground">Overall Readiness</p>
              <p className="mt-1 text-4xl font-semibold text-primary">{score}%</p>
              <p className="mt-1 text-xs text-muted-foreground">Ready for external audit</p>
            </div>
            <div className="rounded-lg border border-border bg-secondary/30 p-4">
              <p className="text-sm font-medium text-muted-foreground">Open Gaps</p>
              <p className="mt-1 text-4xl font-semibold text-destructive">{complianceGaps.length}</p>
              <p className="mt-1 text-xs text-muted-foreground">{complianceGaps.filter(g => g.severity === 'High').length} high risk items</p>
            </div>
          </div>
          <div className="mt-6">
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Pending Controls</h4>
            <ul className="space-y-2">
              {auditChecklist.filter(c => c.status === "Pending").map(c => (
                <li key={c.id} className="flex items-center gap-3 text-sm">
                  <Circle className="h-4 w-4 text-warning-foreground" />
                  <span>{c.item}</span>
                </li>
              ))}
            </ul>
          </div>
          <DialogFooter className="mt-6">
            <Button variant="outline" onClick={() => setShowSummary(false)}>Close</Button>
            <Button onClick={() => { toast.success("Exported PDF successfully"); setShowSummary(false); }}>Export PDF</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={!!selectedGap} onOpenChange={(o) => !o && setSelectedGap(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Review Compliance Gap</DialogTitle>
            <DialogDescription>{selectedGap?.regulation}</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <h4 className="font-semibold text-lg">{selectedGap?.title}</h4>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded-lg border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Severity</p>
                <div className="mt-1"><StatusBadge status={selectedGap?.severity || "Pending"} /></div>
              </div>
              <div className="rounded-lg border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Regulation</p>
                <p className="mt-1 font-medium">{selectedGap?.regulation}</p>
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-warning/10 border border-warning/20 p-3">
              <p className="text-sm font-medium text-warning-foreground">Recommended Action</p>
              <p className="mt-1 text-sm">Assign owner and establish remediation timeline within SLA.</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedGap(null)}>Close</Button>
            <Button asChild><Link to="/controls">Go to Controls</Link></Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
