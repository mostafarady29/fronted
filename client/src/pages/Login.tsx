import MainLayout from "@/layouts/MainLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";

function getUsers(): Array<{ name?: string; email: string; password: string }> {
  try {
    const raw = localStorage.getItem("insight_users");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();

  useEffect(() => {
    // If already logged in, send to profile
    const current = localStorage.getItem("insight_current_user");
    if (current) setLocation && setLocation("/profile");
  }, [setLocation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please provide email and password");
      return;
    }
    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      localStorage.setItem("insight_current_user", JSON.stringify(found));
      // notify other components
      window.dispatchEvent(new Event("insight:auth-changed"));
      toast.success("Logged in");
      setLocation && setLocation("/profile");
    } else {
      toast.error("Account not found — redirecting to signup");
      // prefill signup email
      setTimeout(() => {
        setLocation && setLocation(`/signup?email=${encodeURIComponent(email)}`);
      }, 500);
    }
  };

  return (
    <MainLayout>
      <div className="container max-w-md py-16">
        <h1 className="text-2xl font-bold mb-2">Login</h1>
        <p className="text-sm text-muted-foreground mb-6">Sign in to your account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-none" />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-none" />
          </div>

          <Button className="rounded-none w-full" type="submit">Sign in</Button>
        </form>
        <div className="mt-4 text-sm text-muted-foreground">
          Don't have an account? <a className="text-primary underline" href="/signup">Create one</a>
        </div>
      </div>
    </MainLayout>
  );
}
