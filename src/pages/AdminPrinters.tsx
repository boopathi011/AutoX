import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { Printer, Plus, Settings, Search } from "lucide-react";

 type PrinterStatus = "active" | "maintenance" | "offline";
 type PrinterItem = {
  id: string;
  name: string;
  location: string;
  status: PrinterStatus;
  queue: number;
  capacity: number; // 0-100
};

export default function AdminPrinters() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [printers, setPrinters] = useState<PrinterItem[]>([
    { id: "P001", name: "Main Floor Printer", location: "Block A - Ground", status: "active", queue: 12, capacity: 84 },
    { id: "P002", name: "Library Printer", location: "Library - 1st Floor", status: "maintenance", queue: 0, capacity: 0 },
    { id: "P003", name: "Lab Printer", location: "CS Lab - Block C", status: "active", queue: 6, capacity: 92 },
  ]);

  const [newPrinter, setNewPrinter] = useState<{ id: string; name: string; location: string }>({ id: "", name: "", location: "" });

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return printers.filter(p => [p.id, p.name, p.location, p.status].some(v => v.toString().toLowerCase().includes(q)));
  }, [search, printers]);

  const addPrinter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrinter.id || !newPrinter.name) {
      toast({ title: "Missing fields", description: "ID and Name are required", variant: "destructive" });
      return;
    }
    if (printers.some(p => p.id === newPrinter.id)) {
      toast({ title: "Duplicate ID", description: "Choose a unique printer ID", variant: "destructive" });
      return;
    }
    const item: PrinterItem = { id: newPrinter.id, name: newPrinter.name, location: newPrinter.location, status: "offline", queue: 0, capacity: 0 };
    setPrinters(prev => [...prev, item]);
    setNewPrinter({ id: "", name: "", location: "" });
    toast({ title: "Printer added", description: `${item.name} (${item.id}) created` });
  };

  const setStatus = (id: string, status: PrinterStatus) => {
    setPrinters(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    toast({ title: "Status updated", description: `${id} set to ${status}` });
  };

  const removePrinter = (id: string) => {
    setPrinters(prev => prev.filter(p => p.id !== id));
    toast({ title: "Removed", description: `${id} deleted` });
  };

  const statusBadge = (s: PrinterStatus) => (
    <Badge variant={s === "active" ? "default" : s === "maintenance" ? "destructive" : "secondary"}>{s}</Badge>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Printers</h1>
            <p className="text-muted-foreground">Manage campus printers and statuses</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Settings className="w-4 h-4" /> Settings
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="p-6 lg:col-span-2 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <Search className="w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search by name, id, location or status" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Queue</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.id}</TableCell>
                      <TableCell className="flex items-center gap-2"><div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center"><Printer className="w-4 h-4 text-primary" /></div>{p.name}</TableCell>
                      <TableCell>{p.location}</TableCell>
                      <TableCell>{statusBadge(p.status)}</TableCell>
                      <TableCell>{p.queue}</TableCell>
                      <TableCell className="min-w-[140px]">
                        <div className="text-xs text-muted-foreground mb-1">{p.capacity}%</div>
                        <Progress value={p.capacity} className="h-2" />
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="sm" variant="outline">Actions</Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setStatus(p.id, "active")}>Set Active</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setStatus(p.id, "maintenance")}>Set Maintenance</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setStatus(p.id, "offline")}>Set Offline</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600" onClick={() => removePrinter(p.id)}>Remove</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filtered.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center text-sm text-muted-foreground py-6">No printers found</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>

          <Card className="p-6 shadow-card">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><Plus className="w-4 h-4" /> Add Printer</h2>
            <form onSubmit={addPrinter} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pid">Printer ID</Label>
                <Input id="pid" placeholder="e.g. P004" value={newPrinter.id} onChange={(e) => setNewPrinter({ ...newPrinter, id: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pname">Name</Label>
                <Input id="pname" placeholder="e.g. Admin Block Printer" value={newPrinter.name} onChange={(e) => setNewPrinter({ ...newPrinter, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ploc">Location</Label>
                <Input id="ploc" placeholder="e.g. Admin Block - 2nd Floor" value={newPrinter.location} onChange={(e) => setNewPrinter({ ...newPrinter, location: e.target.value })} />
              </div>
              <Button type="submit" className="w-full">Add</Button>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
}
