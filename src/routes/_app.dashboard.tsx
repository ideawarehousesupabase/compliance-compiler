import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { kpis, complianceTrend, recentActivity, regulations } from "@/lib/mock-data";
import {
  Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Line, LineChart,
} from "recharts";
import { ShieldCheck, ClipboardCheck, BookOpen, AlertTriangle, ArrowUpRight, TrendingUp, TrendingDown, RefreshCw, Plus, AlertCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Compliance Compiler" }] }),
  component: Dashboard,
});

const kpiCards = [
  { label: "Compliance Score", value: `${92}%`, icon: ShieldCheck, delta: "+4.2%", trend: "up", tone: "primary" },
  { label: "Audit Readiness", value: `${88}%`, icon: ClipboardCheck, delta: "+2.1%", trend: "up", tone: "info" },
  { label: "Active Regulations", value: "14", icon: BookOpen, delta: "+2", trend: "up", tone: "accent" },
  { label: "Open Compliance Gaps", value: "5", icon: AlertTriangle, delta: "-3", trend: "down", tone: "warning" },
];

const iconFor = { update: RefreshCw, plus: Plus, alert: AlertCircle, check: Check } as const;

function Dashboard() {
  void kpis;
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Workspace overview"
        title="Compliance Dashboard"
        description="Live snapshot of your regulatory posture across all monitored frameworks."
        actions={<Button variant="outline" onClick={() => toast.success("Dashboard snapshot exported successfully")}>Export snapshot</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map(k => (
          <Card key={k.label} className="relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-accent" />
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{k.label}</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight">{k.value}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <k.icon className="h-5 w-5" />
                </div>
              </div>
              <div className={`mt-3 inline-flex items-center gap-1 text-xs font-medium ${k.trend === "up" ? "text-success" : "text-destructive"}`}>
                {k.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {k.delta} vs last quarter
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button asChild><Link to="/audit">View Audit Readiness</Link></Button>
        <Button asChild variant="outline"><Link to="/audit" hash="gaps">Review Open Gaps</Link></Button>
        <Button asChild variant="outline"><Link to="/diagnostics">Review Regulatory Changes</Link></Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Compliance Trend</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">Rolling 6-month compliance score</p>
            </div>
            <span className="text-xs text-muted-foreground">Last updated 2h ago</span>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={complianceTrend} margin={{ left: -10, right: 10, top: 10 }}>
                  <defs>
                    <linearGradient id="gScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.55 0.18 270)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="oklch(0.55 0.18 270)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Area type="monotone" dataKey="score" stroke="oklch(0.55 0.18 270)" strokeWidth={2.5} fill="url(#gScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Trend</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">Aggregate residual risk</p>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={complianceTrend} margin={{ left: -10, right: 10, top: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Line type="monotone" dataKey="risk" stroke="oklch(0.58 0.22 27)" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Compliance Summary</CardTitle>
            <Link to="/regulations" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              {regulations.map(r => (
                <Link key={r.id} to="/regulations/$id" params={{ id: r.id }} className="flex items-center justify-between gap-4 py-3 hover:bg-muted/40 -mx-2 px-2 rounded-lg transition">
                  <div className="min-w-0">
                    <p className="font-medium">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.jurisdiction} • {r.obligations.length} obligations</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="hidden sm:block w-32">
                      <div className="h-1.5 w-full rounded-full bg-secondary">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${r.complianceScore}%` }} />
                      </div>
                      <p className="mt-1 text-right text-xs text-muted-foreground">{r.complianceScore}%</p>
                    </div>
                    <StatusBadge status={r.status} />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((a, i) => {
              const Icon = iconFor[a.icon as keyof typeof iconFor];
              const toneClass = a.tone === "success" ? "bg-success/10 text-success" : a.tone === "warning" ? "bg-warning/15 text-warning-foreground" : "bg-info/10 text-info";
              // Mock linking based on the item text
              let linkTo = "/diagnostics";
              let linkParams = {};
              if (a.text.includes("GDPR")) { linkTo = "/regulations/$id"; linkParams = { id: "gdpr" }; }
              else if (a.text.includes("DORA")) { linkTo = "/regulations/$id"; linkParams = { id: "dora" }; }
              else if (a.text.includes("CTRL-004")) { linkTo = "/controls/$id"; linkParams = { id: "ctrl-004" }; }
              else if (a.text.includes("review")) { linkTo = "/audit"; }

              return (
                <Link key={a.id} to={linkTo} params={linkParams} className="flex items-start gap-3 rounded-lg p-2 transition hover:bg-muted/40 -mx-2">
                  <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${toneClass}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground hover:text-primary transition-colors">{a.text}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{a.time}</p>
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
