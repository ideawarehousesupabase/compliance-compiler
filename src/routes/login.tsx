import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldHalf, Lock, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Compliance Compiler" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await login(email, password);
    setLoading(false);
    if (!res.ok) { setError(res.error ?? "Login failed"); return; }
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-10 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShieldHalf className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <p className="font-display text-base font-semibold">Compliance</p>
              <p className="font-display text-base font-semibold text-primary">Compiler</p>
            </div>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-foreground">Sign in to your compliance workspace to continue.</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Work email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="email" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="pl-10" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input id="password" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="pl-10" />
              </div>
            </div>
            {error && <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? "Signing in..." : <>Sign in <ArrowRight className="ml-1 h-4 w-4" /></>}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to Compliance Compiler?{" "}
            <Link to="/register" className="font-medium text-primary hover:underline">Create an account</Link>
          </p>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-gradient-to-br from-primary via-accent to-primary lg:block">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4) 0, transparent 40%), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.3) 0, transparent 50%)",
        }} />
        <div className="relative flex h-full flex-col justify-between p-12 text-primary-foreground">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-80">Regulatory Intelligence Platform</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight">
              Compile regulation into <br /> audit-ready evidence.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed opacity-90">
              GDPR, DORA, NIS2, ISO 27001 and the Online Safety Act — mapped to your obligations and controls in one workspace.
            </p>
          </div>

          <div className="grid gap-3">
            {[
              "Regulations → Obligations → Controls",
              "Continuous delta diagnostics on regulatory change",
              "Audit-ready evidence in one click",
            ].map(t => (
              <div key={t} className="flex items-start gap-3 rounded-lg bg-white/10 px-4 py-3 backdrop-blur">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <span className="text-sm font-medium">{t}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-6 text-xs opacity-80">
            <span>SOC 2 Type II</span>
            <span>ISO 27001</span>
            <span>GDPR</span>
          </div>
        </div>
      </div>
    </div>
  );
}
