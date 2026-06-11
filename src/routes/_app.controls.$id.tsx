import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { controls } from "@/lib/mock-data";
import { ArrowLeft, FileText, StickyNote, CheckCircle2, Link as LinkIcon, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_app/controls/$id")({
  head: ({ params }) => ({ meta: [{ title: `${params.id} — Compliance Compiler` }] }),
  loader: ({ params }) => {
    const c = controls.find(x => x.id === params.id);
    if (!c) throw notFound();
    return c;
  },
  component: ControlDetail,
  notFoundComponent: () => <p className="text-sm text-muted-foreground">Control not found.</p>,
});

function ControlDetail() {
  const c = Route.useLoaderData();
  return (
    <div className="space-y-8">
      <Link to="/controls" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All controls
      </Link>

      <PageHeader eyebrow="Control detail" title={c.name} description={c.description} actions={<StatusBadge status={c.status} />} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle>Control Information</CardTitle></CardHeader>
          <CardContent className="space-y-4 text-sm">
            <Row label="Linked Regulation" value={<Link to="/regulations/$id" params={{ id: c.regulationId }} className="font-medium text-primary hover:underline">{c.linkedRegulation}</Link>} />
            <Row label="Owner" value={c.owner} />
            <Row label="Last Reviewed" value={c.lastReview} />
            <Row label="Status" value={<StatusBadge status={c.status} />} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Associated Evidence</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {c.evidence.map((e: typeof c.evidence[number], i: number) => (
                <li key={i} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-info/10 text-info">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{e.name}</p>
                      <p className="text-xs text-muted-foreground">{e.type}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">{e.date}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2"><StickyNote className="h-5 w-5 text-primary" /> Compliance Notes</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-8 gap-1.5"><CheckCircle2 className="h-3.5 w-3.5" /> Mark Reviewed</Button>
            <Button variant="outline" size="sm" asChild className="h-8 gap-1.5"><Link to="/regulations/$id" params={{ id: c.regulationId }}><LinkIcon className="h-3.5 w-3.5" /> View Regulation</Link></Button>
            <Button variant="outline" size="sm" asChild className="h-8 gap-1.5"><Link to="/diagnostics"><Activity className="h-3.5 w-3.5" /> View Regulatory Changes</Link></Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="mt-2 rounded-lg border border-dashed border-border bg-secondary/40 p-4 text-sm text-muted-foreground">{c.notes}</p>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-border pb-3 last:border-0 last:pb-0">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <span className="text-sm">{value}</span>
    </div>
  );
}
