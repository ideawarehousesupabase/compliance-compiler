import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { regulations } from "@/lib/mock-data";
import { ArrowLeft, FileText, ShieldCheck, ListChecks, Link as LinkIcon, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/regulations/$id")({
  head: ({ params }) => ({ meta: [{ title: `${params.id.toUpperCase()} — Compliance Compiler` }] }),
  loader: ({ params }) => {
    const r = regulations.find(x => x.id === params.id);
    if (!r) throw notFound();
    return r;
  },
  component: RegulationDetail,
  notFoundComponent: () => <p className="text-sm text-muted-foreground">Regulation not found.</p>,
});

function RegulationDetail() {
  const r = Route.useLoaderData();
  return (
    <div className="space-y-8">
      <Link to="/regulations" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All regulations
      </Link>

      <PageHeader
        eyebrow={r.jurisdiction}
        title={r.name}
        description={r.description}
        actions={<StatusBadge status={r.status} />}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="pt-6"><p className="text-xs uppercase tracking-wider text-muted-foreground">Compliance Score</p><p className="mt-2 text-3xl font-semibold text-primary">{r.complianceScore}%</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-xs uppercase tracking-wider text-muted-foreground">Obligations</p><p className="mt-2 text-3xl font-semibold">{r.obligations.length}</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-xs uppercase tracking-wider text-muted-foreground">Last Updated</p><p className="mt-2 text-xl font-semibold">{r.lastUpdated}</p></CardContent></Card>
      </div>

      {/* SECTION 4: Compliance Status Summary */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6">
          <div className="flex items-center gap-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Obligations</p>
              <p className="mt-1 text-2xl font-semibold">{r.obligations.length}</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="text-sm font-medium text-muted-foreground">Controls Mapped</p>
              <p className="mt-1 text-2xl font-semibold">{r.controls.length}</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="text-sm font-medium text-muted-foreground">Compliance Percentage</p>
              <p className="mt-1 text-2xl font-semibold text-primary">{r.complianceScore}%</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline" className="bg-background"><Link to="/controls">View Linked Controls</Link></Button>
            <Button asChild variant="outline" className="bg-background"><Link to="/diagnostics">View Delta Impact Analysis</Link></Button>
            <Button asChild><Link to="/regulations">Back To Regulations</Link></Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* SECTION 2: Compliance Obligations */}
        <Card id="obligations">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ListChecks className="h-5 w-5 text-primary" /> Compliance Obligations</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {r.obligations.map((o: string, i: number) => (
                <li key={i} className="flex flex-col gap-3 rounded-lg border border-border bg-secondary/40 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-xs font-semibold text-primary">{i + 1}</div>
                    <span className="text-sm">{o}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <StatusBadge status={i % 2 === 0 ? "Compliant" : "Partially Compliant"} />
                    <Button variant="ghost" size="sm" asChild className="h-8 gap-1.5 px-2">
                      <Link to="/controls"><LinkIcon className="h-3.5 w-3.5" /> Controls</Link>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* SECTION 3: Generated Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" /> Generated Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {r.controls.map((c: typeof r.controls[number], i: number) => (
                <li key={i} className="flex items-center justify-between rounded-lg border border-border p-3 group transition-colors hover:bg-muted/40">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{c.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={c.status} />
                    <Button variant="ghost" size="icon" asChild className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link to="/controls"><ArrowUpRight className="h-4 w-4" /></Link>
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
