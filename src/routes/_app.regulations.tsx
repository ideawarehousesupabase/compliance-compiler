import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { regulations } from "@/lib/mock-data";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useState } from "react";

export const Route = createFileRoute("/_app/regulations")({
  head: () => ({ meta: [{ title: "Regulations — Compliance Compiler" }] }),
  component: RegulationsPage,
});

function RegulationsPage() {
  const navigate = useNavigate();
  const [selectedRegDetails, setSelectedRegDetails] = useState<typeof regulations[0] | null>(null);
  const [selectedRegObligations, setSelectedRegObligations] = useState<typeof regulations[0] | null>(null);
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Regulatory library"
        title="Regulations"
        description="Frameworks and regulations actively monitored across your organization."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {regulations.map(r => (
          <Link key={r.id} to="/regulations/$id" params={{ id: r.id }}>
            <Card className="group h-full transition hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5">
              <CardContent className="space-y-4 pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <StatusBadge status={r.status} />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{r.name}</h3>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">{r.jurisdiction}</p>
                </div>
                <p className="line-clamp-2 text-sm text-muted-foreground">{r.description}</p>

                <div className="grid grid-cols-3 gap-3 border-t border-border pt-4 text-center">
                  <div>
                    <p className="text-xs text-muted-foreground">Obligations</p>
                    <p className="mt-1 font-semibold">{r.obligations.length}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Score</p>
                    <p className="mt-1 font-semibold text-primary">{r.complianceScore}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Updated</p>
                    <p className="mt-1 text-xs font-medium">{r.lastUpdated}</p>
                  </div>
                </div>

                <div className="flex gap-2 border-t border-border pt-4">
                  <Button variant="outline" size="sm" className="flex-1" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedRegDetails(r); }}>View Details</Button>
                  <Button variant="secondary" size="sm" className="flex-1" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedRegObligations(r); }}>View Obligations</Button>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Dialog open={!!selectedRegDetails} onOpenChange={(o) => !o && setSelectedRegDetails(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedRegDetails?.name}</DialogTitle>
            <DialogDescription>{selectedRegDetails?.jurisdiction}</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground mb-4">{selectedRegDetails?.description}</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Compliance Score</p>
                <p className="mt-1 text-2xl font-semibold text-primary">{selectedRegDetails?.complianceScore}%</p>
              </div>
              <div className="rounded-lg border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Status</p>
                <div className="mt-1"><StatusBadge status={selectedRegDetails?.status || "Pending"} /></div>
              </div>
              <div className="rounded-lg border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Obligations</p>
                <p className="mt-1 text-2xl font-semibold">{selectedRegDetails?.obligations.length}</p>
              </div>
              <div className="rounded-lg border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Last Updated</p>
                <p className="mt-1 text-lg font-medium">{selectedRegDetails?.lastUpdated}</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedRegDetails(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedRegObligations} onOpenChange={(o) => !o && setSelectedRegObligations(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Obligations: {selectedRegObligations?.name}</DialogTitle>
            <DialogDescription>List of compliance obligations</DialogDescription>
          </DialogHeader>
          <div className="py-4 max-h-[60vh] overflow-y-auto">
            <ul className="space-y-2">
              {selectedRegObligations?.obligations.map((o, i) => (
                <li key={i} className="flex gap-3 rounded-lg border bg-secondary/20 p-3 text-sm">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary/10 text-xs font-medium text-primary">{i + 1}</div>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedRegObligations(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
