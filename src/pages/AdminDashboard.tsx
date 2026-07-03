import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Printer, 
  Users, 
  FileText, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings
} from "lucide-react";

export default function AdminDashboard() {
  const printers = [
    { id: "P001", name: "Main Floor Printer", status: "active", queue: 12, capacity: 85 },
    { id: "P002", name: "Library Printer", status: "maintenance", queue: 0, capacity: 0 },
    { id: "P003", name: "Lab Printer", status: "active", queue: 6, capacity: 92 },
  ];

  const recentJobs = [
    { id: "J001", student: "john.doe@college.edu", file: "Assignment.pdf", status: "completed", printer: "P001" },
    { id: "J002", student: "jane.smith@college.edu", file: "Presentation.pptx", status: "printing", printer: "P003" },
    { id: "J003", student: "mike.wilson@college.edu", file: "Report.docx", status: "queued", printer: "P001" },
  ];

  return (
    <div className="min-h-screen bg-background">
<Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor print queues, manage printers, and view analytics
            </p>
          </div>
          <Button variant="outline" className="gap-2">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-glow/20 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">18</p>
                <p className="text-sm text-muted-foreground">Active Users</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">18</p>
                <p className="text-sm text-muted-foreground">Jobs in Queue</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">142</p>
                <p className="text-sm text-muted-foreground">Jobs Today</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">₹2,840</p>
                <p className="text-sm text-muted-foreground">Revenue Today</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Printer Status */}
          <Card className="shadow-card">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Printer className="w-5 h-5 text-primary" />
                Printer Status
              </h2>
              
              <div className="space-y-4">
                {printers.map((printer) => (
                  <div key={printer.id} className="p-4 bg-secondary/50 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-medium">{printer.name}</h3>
                        <p className="text-sm text-muted-foreground">{printer.id}</p>
                      </div>
                      <Badge 
                        variant={printer.status === "active" ? "default" : "destructive"}
                        className="gap-1"
                      >
                        {printer.status === "active" ? (
                          <CheckCircle className="w-3 h-3" />
                        ) : (
                          <AlertTriangle className="w-3 h-3" />
                        )}
                        {printer.status}
                      </Badge>
                    </div>
                    
                    {printer.status === "active" && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Queue: {printer.queue} jobs</span>
                          <span>Capacity: {printer.capacity}%</span>
                        </div>
                        <Progress value={printer.capacity} className="h-2" />
                      </div>
                    )}
                    
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                      {printer.status === "maintenance" && (
                        <Button variant="success" size="sm">
                          Resume
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Recent Jobs */}
          <Card className="shadow-card">
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Recent Jobs
              </h2>
              
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div key={job.id} className="p-4 bg-secondary/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-medium">{job.file}</h3>
                        <p className="text-sm text-muted-foreground">{job.student}</p>
                      </div>
                      <Badge 
                        variant={
                          job.status === "completed" ? "outline" :
                          job.status === "printing" ? "default" : "secondary"
                        }
                      >
                        {job.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>Printer: {job.printer}</span>
                      <span>Job ID: {job.id}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                View All Jobs
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}