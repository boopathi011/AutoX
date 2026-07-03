import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
import { LogIn, UserCog } from "lucide-react";

export default function Login({ mode }: { mode: "admin" | "customer" }) {
  const { toast } = useToast();
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user) {
      navigate(user.role === "admin" ? "/admin" : "/shops", { replace: true });
    }
  }, [user, navigate]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const title = useMemo(() => (mode === "admin" ? "Admin Login" : "Customer Login"), [mode]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await signIn({ email, password, role: mode === "admin" ? "admin" : "customer", name });
      toast({ title: "Logged in", description: `Welcome ${name || email}` });
      navigate(mode === "admin" ? "/admin" : "/shops", { replace: true });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Please try again";
      toast({ title: "Login failed", description: message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-md">
        <Card className="p-6 shadow-card">
          <div className="mb-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              {mode === "admin" ? <UserCog className="w-5 h-5" /> : <LogIn className="w-5 h-5" />} {title}
            </h1>
            <p className="text-sm text-muted-foreground">Use your {mode} credentials to continue.</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            {mode === "customer" && (
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
            </div>

            <Button disabled={loading} type="submit" className="w-full">
              {loading ? "Signing in..." : "Sign In"}
            </Button>

            {mode === "customer" ? (
              <p className="text-xs text-center text-muted-foreground">
                Are you an admin? <a className="underline" href="/admin/login">Go to admin login</a>
              </p>
            ) : (
              <p className="text-xs text-center text-muted-foreground">
                Not an admin? <a className="underline" href="/login">Customer login</a>
              </p>
            )}
          </form>
        </Card>
      </main>
    </div>
  );
}
