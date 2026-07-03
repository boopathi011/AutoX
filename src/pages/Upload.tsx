import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { FileUpload } from "@/components/upload/FileUpload";
import { PrintSettings } from "@/components/printing/PrintSettings";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CreditCard, Wallet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// ENV CONFIG (set these in .env as VITE_UPI_VPA, VITE_MERCHANT_NAME, VITE_PAYMENT_NOTE)
const VPA = import.meta.env.VITE_UPI_VPA || "merchant@upi";
const MERCHANT_NAME = import.meta.env.VITE_MERCHANT_NAME || "Print Smart";
const PAYMENT_NOTE = import.meta.env.VITE_PAYMENT_NOTE || "Document Printing";

type LocalPrintSettings = {
  copies: number;
  colorMode: "color" | "bw";
  sides: "single" | "double";
  pageSize: "A4" | "A3" | "Letter";
  priority: "normal" | "urgent";
} | null;

export default function Upload() {
  const [printSettings, setPrintSettings] = useState<LocalPrintSettings>(null);
  const [fileCount, setFileCount] = useState(0);
  const { toast } = useToast();

  const amount = useMemo(() => {
    if (!printSettings) return 0;
    const baseCost = printSettings?.colorMode === "color" ? 5 : 2; // ₹ per file (approx)
    const priorityMultiplier = printSettings?.priority === "urgent" ? 1.5 : 1;
    const sidesMultiplier = printSettings?.sides === "double" ? 0.75 : 1;
    const copies = Number(printSettings?.copies || 1);
    return Math.max(0, Math.round(baseCost * copies * fileCount * priorityMultiplier * sidesMultiplier));
  }, [printSettings, fileCount]);

  const openUpiPayment = (target: "generic" | "gpay" | "phonepe") => {
    if (amount <= 0) {
      toast({ title: "Add files first", description: "Upload files and review settings to calculate amount.", variant: "destructive" });
      return;
    }

    const params = new URLSearchParams({
      pa: VPA,
      pn: MERCHANT_NAME,
      am: amount.toString(),
      cu: "INR",
      tn: PAYMENT_NOTE,
    }).toString();

    const genericUrl = `upi://pay?${params}`;

    // Prefer app-specific intents on Android
    const pkg = target === "gpay" ? "com.google.android.apps.nbu.paisa.user" : target === "phonepe" ? "com.phonepe.app" : null;
    const intentUrl = pkg ? `intent://upi/pay?${params}#Intent;scheme=upi;package=${pkg};end` : genericUrl;

    try {
      window.location.href = intentUrl;
    } catch (e) {
      // Fallback
      window.location.href = genericUrl;
    }
  };

  const handleProceedToPayment = () => {
    openUpiPayment("generic");
    toast({
      title: "Opening UPI app",
      description: `Amount: ₹${amount}. If nothing opens, ensure a UPI app is installed or try Google Pay/PhonePe buttons.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
<Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Upload Documents</h1>
          <p className="text-muted-foreground">
            Upload your files, customize print settings, and add them to the queue
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* File Upload Section */}
          <div className="lg:col-span-2">
            <FileUpload onFileCountChange={setFileCount} />
          </div>

          {/* Print Settings Sidebar */}
          <div className="space-y-6">
            <PrintSettings 
              onSettingsChange={setPrintSettings}
              fileCount={fileCount}
            />

            {/* Action Buttons */}
            <Card className="shadow-card">
              <div className="p-6">
                <h3 className="font-semibold mb-2">Ready to print?</h3>
                <p className="text-sm text-muted-foreground mb-4">Pay securely via UPI wallets. Amount due: <span className="font-semibold">₹{amount}</span></p>
                <div className="space-y-3">
                  <Button 
                    className="w-full gap-2"
                    variant="hero"
                    onClick={handleProceedToPayment}
                    disabled={amount <= 0}
                  >
                    <CreditCard className="w-4 h-4" />
                    Pay via UPI
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Button variant="outline" className="w-full gap-2" onClick={() => openUpiPayment("gpay")} disabled={amount <= 0}>
                      <Wallet className="w-4 h-4" /> Google Pay
                    </Button>
                    <Button variant="outline" className="w-full gap-2" onClick={() => openUpiPayment("phonepe")} disabled={amount <= 0}>
                      <Wallet className="w-4 h-4" /> PhonePe
                    </Button>
                  </div>

                  <Button variant="outline" className="w-full">
                    Save as Draft
                  </Button>
                </div>

                <div className="mt-4 p-3 bg-secondary/50 rounded-lg">
                  <p className="text-xs text-muted-foreground">
                    💡 If the UPI app does not open automatically, try from your mobile device. Set your VPA in .env as VITE_UPI_VPA.
                  </p>
                </div>
              </div>
            </Card>

            {/* Payment Methods */}
            <Card className="shadow-card">
              <div className="p-6">
                <h3 className="font-semibold mb-4">Payment Methods</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>UPI (BHIM, Google Pay, PhonePe)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span>Scan & Pay (coming soon)</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
