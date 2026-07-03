import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Palette, Copy, FileText, Zap } from "lucide-react";

interface PrintSettings {
  copies: number;
  colorMode: "color" | "bw";
  sides: "single" | "double";
  pageSize: "A4" | "A3" | "Letter";
  priority: "normal" | "urgent";
}

interface PrintSettingsProps {
  onSettingsChange: (settings: PrintSettings) => void;
  fileCount: number;
}

export const PrintSettings = ({ onSettingsChange, fileCount }: PrintSettingsProps) => {
  const [settings, setSettings] = useState<PrintSettings>({
    copies: 1,
    colorMode: "bw",
    sides: "single",
    pageSize: "A4",
    priority: "normal"
  });

  const updateSettings = (key: keyof PrintSettings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const calculateCost = () => {
    const baseCost = settings.colorMode === "color" ? 5 : 2; // ₹5 for color, ₹2 for B&W per page
    const priorityMultiplier = settings.priority === "urgent" ? 1.5 : 1;
    const sidesMultiplier = settings.sides === "double" ? 0.75 : 1; // 25% discount for double-sided
    
    return Math.round(baseCost * settings.copies * fileCount * priorityMultiplier * sidesMultiplier);
  };

  return (
    <Card className="shadow-card">
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          Print Settings
        </h3>

        <div className="space-y-6">
          {/* Copies */}
          <div>
            <label className="text-sm font-medium mb-3 block">Number of Copies</label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => updateSettings("copies", Math.max(1, settings.copies - 1))}
                disabled={settings.copies <= 1}
              >
                -
              </Button>
              <div className="w-16 h-10 bg-secondary rounded-md flex items-center justify-center font-medium">
                {settings.copies}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => updateSettings("copies", Math.min(10, settings.copies + 1))}
                disabled={settings.copies >= 10}
              >
                +
              </Button>
            </div>
          </div>

          {/* Color Mode */}
          <div>
            <label className="text-sm font-medium mb-3 block">Color Mode</label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={settings.colorMode === "bw" ? "default" : "outline"}
                className="justify-start gap-2"
                onClick={() => updateSettings("colorMode", "bw")}
              >
                <Copy className="w-4 h-4" />
                Black & White
              </Button>
              <Button
                variant={settings.colorMode === "color" ? "default" : "outline"}
                className="justify-start gap-2"
                onClick={() => updateSettings("colorMode", "color")}
              >
                <Palette className="w-4 h-4" />
                Color
              </Button>
            </div>
          </div>

          {/* Sides */}
          <div>
            <label className="text-sm font-medium mb-3 block">Printing Sides</label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={settings.sides === "single" ? "default" : "outline"}
                onClick={() => updateSettings("sides", "single")}
              >
                Single-sided
              </Button>
              <Button
                variant={settings.sides === "double" ? "default" : "outline"}
                onClick={() => updateSettings("sides", "double")}
              >
                Double-sided
                <Badge variant="secondary" className="ml-2">25% off</Badge>
              </Button>
            </div>
          </div>

          {/* Page Size */}
          <div>
            <label className="text-sm font-medium mb-3 block">Page Size</label>
            <Select value={settings.pageSize} onValueChange={(value) => updateSettings("pageSize", value as any)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="A4">A4 (210 × 297 mm)</SelectItem>
                <SelectItem value="A3">A3 (297 × 420 mm)</SelectItem>
                <SelectItem value="Letter">Letter (8.5 × 11 in)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Priority */}
          <div>
            <label className="text-sm font-medium mb-3 block">Priority</label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={settings.priority === "normal" ? "default" : "outline"}
                onClick={() => updateSettings("priority", "normal")}
              >
                Normal
              </Button>
              <Button
                variant={settings.priority === "urgent" ? "warning" : "outline"}
                className="gap-2"
                onClick={() => updateSettings("priority", "urgent")}
              >
                <Zap className="w-4 h-4" />
                Urgent
                <Badge variant="secondary">+50%</Badge>
              </Button>
            </div>
          </div>

          <Separator />

          {/* Cost Summary */}
          <div className="bg-gradient-card p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Estimated Cost:</span>
              <span className="text-2xl font-bold text-primary">₹{calculateCost()}</span>
            </div>
            <div className="text-xs text-muted-foreground">
              {fileCount} file(s) × {settings.copies} cop{settings.copies > 1 ? "ies" : "y"} × 
              {settings.colorMode === "color" ? " Color" : " B&W"}
              {settings.priority === "urgent" && " (Urgent)"}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};