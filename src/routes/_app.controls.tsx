import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { controls } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChevronRight, MoreHorizontal, Eye, FileText as FileTextIcon, CheckCircle2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useState } from "react";

export const Route = createFileRoute("/_app/controls")({
  head: () => ({ meta: [{ title: "Controls — Compliance Compiler" }] }),
  component: ControlsPage,
});

function ControlsPage() {
  const navigate = useNavigate();
  const [viewControl, setViewControl] = useState<typeof controls[0] | null>(null);
  const [viewEvidence, setViewEvidence] = useState<typeof controls[0] | null>(null);
  const [reviewStatus, setReviewStatus] = useState<typeof controls[0] | null>(null);
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Control library" title="Compliance Controls" description="All controls mapped to your regulatory obligations." />

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Control Name</TableHead>
                <TableHead>Linked Regulation</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Review</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {controls.map(c => (
                <TableRow key={c.id} className="cursor-pointer group hover:bg-muted/50" onClick={() => navigate({ to: "/controls/$id", params: { id: c.id } })}>
                  <TableCell className="font-medium">
                    <span className="group-hover:text-primary transition-colors">{c.name}</span>
                  </TableCell>
                  <TableCell><span className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium">{c.linkedRegulation}</span></TableCell>
                  <TableCell className="text-muted-foreground">{c.owner}</TableCell>
                  <TableCell><StatusBadge status={c.status} /></TableCell>
                  <TableCell className="text-muted-foreground">{c.lastReview}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setViewControl(c)}>
                            <Eye className="mr-2 h-4 w-4" /> View Control
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setViewEvidence(c)}>
                            <FileTextIcon className="mr-2 h-4 w-4" /> View Evidence
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setReviewStatus(c)}>
                            <CheckCircle2 className="mr-2 h-4 w-4" /> Review Status
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!viewControl} onOpenChange={(o) => !o && setViewControl(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{viewControl?.name}</DialogTitle>
            <DialogDescription>Control ID: {viewControl?.id}</DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <p className="text-sm text-muted-foreground">{viewControl?.description}</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Owner</p>
                <p className="mt-1 font-medium">{viewControl?.owner}</p>
              </div>
              <div className="rounded-lg border bg-secondary/30 p-3">
                <p className="text-xs text-muted-foreground">Regulation</p>
                <p className="mt-1 font-medium">{viewControl?.linkedRegulation}</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold mb-2">Notes</p>
              <p className="text-sm text-muted-foreground bg-secondary/20 p-3 rounded-lg">{viewControl?.notes || "No notes available."}</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewControl(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewEvidence} onOpenChange={(o) => !o && setViewEvidence(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Evidence: {viewEvidence?.name}</DialogTitle>
            <DialogDescription>Attached evidence files</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <ul className="space-y-3">
              {viewEvidence?.evidence.map((ev, i) => (
                <li key={i} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <FileTextIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{ev.name}</p>
                      <p className="text-xs text-muted-foreground">{ev.type} • {ev.date}</p>
                    </div>
                  </div>
                </li>
              ))}
              {(!viewEvidence?.evidence || viewEvidence.evidence.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">No evidence attached.</p>
              )}
            </ul>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewEvidence(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!reviewStatus} onOpenChange={(o) => !o && setReviewStatus(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Update Status</DialogTitle>
            <DialogDescription>Review control status for {reviewStatus?.name}</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm mb-4">Current status: <StatusBadge status={reviewStatus?.status || "Pending"} /></p>
            <p className="text-sm text-muted-foreground">Marking this as reviewed will update the last review date and notify the owner ({reviewStatus?.owner}).</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setReviewStatus(null)}>Cancel</Button>
            <Button onClick={() => {
              toast.success(`Review completed for ${reviewStatus?.name}`);
              setReviewStatus(null);
            }}>Confirm Review</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
