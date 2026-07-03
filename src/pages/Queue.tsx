import { Header } from "@/components/layout/Header";
import { QueueStatus } from "@/components/queue/QueueStatus";

// Mock data for demonstration
const mockQueueItems = [
  {
    id: "1",
    fileName: "Assignment_Report.pdf",
    status: "printing" as const,
    position: 1,
    estimatedTime: 5,
    cost: 25,
    priority: "normal" as const,
  },
  {
    id: "2", 
    fileName: "Presentation_Slides.pptx",
    status: "queued" as const,
    position: 3,
    estimatedTime: 15,
    cost: 40,
    priority: "urgent" as const,
  },
  {
    id: "3",
    fileName: "Research_Paper.docx", 
    status: "completed" as const,
    position: 0,
    estimatedTime: 0,
    cost: 18,
    priority: "normal" as const,
  },
];

export default function Queue() {
  return (
    <div className="min-h-screen bg-background">
<Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Print Queue</h1>
          <p className="text-muted-foreground">
            Track your print jobs and pickup completed documents
          </p>
        </div>

        <QueueStatus items={mockQueueItems} />
      </main>
    </div>
  );
}