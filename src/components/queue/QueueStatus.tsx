import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, Users, Printer, QrCode, CheckCircle, AlertCircle } from "lucide-react";

interface QueueItem {
  id: string;
  fileName: string;
  status: "queued" | "printing" | "completed" | "error";
  position: number;
  estimatedTime: number;
  cost: number;
  priority: "normal" | "urgent";
}

interface QueueStatusProps {
  items: QueueItem[];
}

export const QueueStatus = ({ items }: QueueStatusProps) => {
  const getStatusIcon = (status: QueueItem["status"]) => {
    switch (status) {
      case "queued":
        return <Clock className="w-4 h-4" />;
      case "printing":
        return <Printer className="w-4 h-4" />;
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "error":
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: QueueItem["status"]) => {
    switch (status) {
      case "queued":
        return "secondary";
      case "printing":
        return "default";
      case "completed":
        return "outline";
      case "error":
        return "destructive";
    }
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="space-y-6">
      {/* Queue Overview */}
      <Card className="bg-gradient-card shadow-card">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Your Print Queue
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary-glow/10 rounded-lg">
              <div className="text-2xl font-bold text-primary">{items.filter(i => i.status === "queued").length}</div>
              <div className="text-sm text-muted-foreground">In Queue</div>
            </div>
            <div className="text-center p-4 bg-warning/10 rounded-lg">
              <div className="text-2xl font-bold text-warning">{items.filter(i => i.status === "printing").length}</div>
              <div className="text-sm text-muted-foreground">Printing</div>
            </div>
            <div className="text-center p-4 bg-success/10 rounded-lg">
              <div className="text-2xl font-bold text-success">{items.filter(i => i.status === "completed").length}</div>
              <div className="text-sm text-muted-foreground">Ready</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Queue Items */}
      <div className="space-y-4">
        {items.map((item) => (
          <Card key={item.id} className="shadow-card">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold">{item.fileName}</h3>
                    <Badge 
                      variant={getStatusColor(item.status)}
                      className="gap-1"
                    >
                      {getStatusIcon(item.status)}
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </Badge>
                    {item.priority === "urgent" && (
                      <Badge variant="secondary" className="text-warning">
                        Priority
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span>Position: #{item.position}</span>
                    <span>Est. Time: {formatTime(item.estimatedTime)}</span>
                    <span>Cost: ₹{item.cost}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {item.status === "completed" && (
                    <Button variant="success" size="sm" className="gap-2">
                      <QrCode className="w-4 h-4" />
                      Pickup QR
                    </Button>
                  )}
                  {item.status === "queued" && (
                    <Button variant="outline" size="sm">
                      Cancel
                    </Button>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              {item.status === "printing" && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Printing...</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
              )}

              {item.status === "queued" && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Queue Progress</span>
                    <span>{Math.round((1 - (item.position - 1) / 10) * 100)}%</span>
                  </div>
                  <Progress value={Math.round((1 - (item.position - 1) / 10) * 100)} className="h-2" />
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {items.length === 0 && (
        <Card className="shadow-card">
          <div className="p-12 text-center">
            <Printer className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No print jobs</h3>
            <p className="text-muted-foreground mb-4">
              Upload your documents to start printing
            </p>
            <Button variant="hero">
              Upload Files
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};