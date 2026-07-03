import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { User, Mail, Phone, Shield, CreditCard, Printer } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Profile() {
  const { toast } = useToast();
  const { user, updateUser } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [email] = useState(user?.email || ""); // immutable here
  const [phone, setPhone] = useState(user?.phone || "");
  const [defaultPrinter, setDefaultPrinter] = useState("Central Library");
  const [colorMode, setColorMode] = useState("Black & White");
  const [paperSize, setPaperSize] = useState("A4");

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name, phone });
    toast({
      title: "Profile updated",
      description: "Your profile details have been saved.",
    });
  };

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Preferences saved",
      description: "Your printing preferences have been updated.",
    });
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Password updated",
      description: "Your password has been changed successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold">My Profile</h1>
          <p className="text-muted-foreground">Manage your account details and printing preferences</p>
        </div>

        {/* Overview */}
        <Card className="shadow-card">
          <div className="p-6 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="" alt={name} />
                <AvatarFallback>
                  {name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2 text-lg font-semibold">
                  <User className="w-4 h-4 text-muted-foreground" /> {name}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Mail className="w-4 h-4" /> {email}
                </div>
              </div>
            </div>

            <div className="md:ml-auto grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-secondary/40">
                <div className="text-xs text-muted-foreground">Print Credits</div>
                <div className="text-xl font-semibold">₹ 250.00</div>
              </div>
              <div className="p-4 rounded-lg bg-secondary/40">
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Printer className="w-3 h-3" /> Default Printer
                </div>
                <div className="text-sm font-medium">{defaultPrinter}</div>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Personal Info */}
          <Card className="lg:col-span-2 shadow-card">
            <form onSubmit={handleSaveProfile} className="p-6 space-y-6">
              <div>
                <h2 className="text-xl font-semibold">Personal Information</h2>
                <p className="text-sm text-muted-foreground">Update your basic account details</p>
              </div>
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" value={email} disabled />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="phone">Phone</Label>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <Input id="phone" placeholder="e.g. +91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button type="submit" variant="hero">Save Changes</Button>
                <Button type="button" variant="outline" onClick={() => { setName(user?.name || ""); setPhone(user?.phone || ""); }}>Reset</Button>
              </div>
            </form>
          </Card>

          {/* Security */}
          <Card className="shadow-card">
            <form onSubmit={handleChangePassword} className="p-6 space-y-6">
              <div>
                <h2 className="text-xl font-semibold flex items-center gap-2"><Shield className="w-4 h-4" /> Security</h2>
                <p className="text-sm text-muted-foreground">Update your password</p>
              </div>
              <Separator />
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" required />
                </div>
              </div>
              <Button type="submit" variant="outline">Change Password</Button>
            </form>
          </Card>
        </div>

        {/* Preferences */}
        <Card className="shadow-card">
          <form onSubmit={handleSavePreferences} className="p-6 space-y-6">
            <div>
              <h2 className="text-xl font-semibold flex items-center gap-2"><Printer className="w-4 h-4" /> Printing Preferences</h2>
              <p className="text-sm text-muted-foreground">Set your default printing options</p>
            </div>
            <Separator />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="default-printer">Default Printer</Label>
                <Input id="default-printer" value={defaultPrinter} onChange={(e) => setDefaultPrinter(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color-mode">Color Mode</Label>
                <Input id="color-mode" value={colorMode} onChange={(e) => setColorMode(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="paper-size">Paper Size</Label>
                <Input id="paper-size" value={paperSize} onChange={(e) => setPaperSize(e.target.value)} />
              </div>
            </div>
            <div className="flex gap-3">
              <Button type="submit" variant="success" className="gap-2">
                <CreditCard className="w-4 h-4" />
                Save Preferences
              </Button>
              <Button type="button" variant="outline" onClick={() => { setDefaultPrinter("Central Library"); setColorMode("Black & White"); setPaperSize("A4"); }}>Reset</Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
}
