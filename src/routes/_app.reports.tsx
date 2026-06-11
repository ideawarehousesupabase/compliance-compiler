import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { reports, kpis, regulations } from "@/lib/mock-data";
import { FileBarChart, Download, ArrowUpRight, Share2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/reports")({
  head: () => ({ meta: [{ title: "Reports — Compliance Compiler" }] }),
  component: Reports,
});

function Reports() {
  const [open, setOpen] = useState<string | null>(null);
  const [shareOpen, setShareOpen] = useState<string | null>(null);
  const active = reports.find(r => r.id === open);

  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Reporting" title="Reports" description="Pre-built compliance reports ready to share with stakeholders and auditors." />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reports.map(r => (
          <Card key={r.id} className="group cursor-pointer transition hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5" onClick={() => setOpen(r.id)}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <FileBarChart className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{r.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{r.description}</p>
              <div className="mt-6 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="secondary" className="w-full justify-start" onClick={(e) => { e.stopPropagation(); setOpen(r.id); }}>
                  <Eye className="mr-2 h-4 w-4" /> Preview Report
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 justify-start" onClick={(e) => { e.stopPropagation(); toast.success("Downloaded report successfully"); }}>
                    <Download className="mr-2 h-4 w-4" /> Download
                  </Button>
                  <Button variant="outline" className="flex-1 justify-start" onClick={(e) => { e.stopPropagation(); setShareOpen(r.id); }}>
                    <Share2 className="mr-2 h-4 w-4" /> Share
                  </Button>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">Updated {r.updated}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{active?.name}</DialogTitle>
            <DialogDescription>Preview • Generated {active?.updated}</DialogDescription>
          </DialogHeader>

          <div className="mt-2 space-y-6">
            <div className="rounded-lg border border-border bg-secondary/40 p-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Stat label="Compliance" value={`${kpis.complianceScore}%`} />
                <Stat label="Audit Readiness" value={`${kpis.auditReadiness}%`} />
                <Stat label="Regulations" value={`${kpis.activeRegulations}`} />
                <Stat label="Open Gaps" value={`${kpis.openGaps}`} />
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Executive Summary</h4>
              <p className="text-sm leading-relaxed text-foreground/80">
                Across the reporting period, the organization maintained a strong overall compliance posture with measurable improvements in encryption coverage, access governance, and incident response readiness. Five active gaps remain, prioritized below for executive review.
              </p>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Framework Coverage</h4>
              <div className="divide-y divide-border rounded-lg border border-border">
                {regulations.map(r => (
                  <div key={r.id} className="flex items-center justify-between p-3 text-sm">
                    <span className="font-medium">{r.name}</span>
                    <span className="text-muted-foreground">{r.complianceScore}% • {r.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setOpen(null)}>Close Preview</Button>
              <Button onClick={() => { toast.success("Downloaded report successfully"); setOpen(null); }}><Download className="mr-2 h-4 w-4" /> Download Report</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!shareOpen} onOpenChange={(o) => !o && setShareOpen(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Share Report</DialogTitle>
            <DialogDescription>
              Share "{reports.find(r => r.id === shareOpen)?.name}" with stakeholders or external auditors.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center space-x-2 py-4">
            <div className="grid flex-1 gap-2">
              <p className="text-sm font-medium">Link to report</p>
              <div className="flex items-center gap-2 rounded-md border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                https://app.compliancecompiler.com/reports/share/x8f9...
              </div>
            </div>
          </div>
          <DialogFooter className="sm:justify-start">
            <Button type="button" variant="default" onClick={() => { toast.success("Link copied to clipboard"); setShareOpen(null); }}>
              Copy Link
            </Button>
            <Button type="button" variant="secondary" onClick={() => setShareOpen(null)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-primary">{value}</p>
    </div>
  );
}
