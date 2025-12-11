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

function setUsers(users: Array<{ name?: string; email: string; password: string }>) {
  localStorage.setItem("insight_users", JSON.stringify(users));
}

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Pre-fill email if passed via query (from login redirect)
    try {
      const params = new URLSearchParams(window.location.search);
      const e = params.get("email");
      if (e) setEmail(e);
    } catch {}
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please provide an email and password to create an account");
      return;
    }
    const users = getUsers();
    const exists = users.find((u) => u.email === email);
    if (exists) {
      toast.error("An account with this email already exists. Please login.");
      setTimeout(() => setLocation && setLocation("/login"), 400);
      return;
    }
    const newUser = { name, email, password };
    users.push(newUser);
    setUsers(users);
    localStorage.setItem("insight_current_user", JSON.stringify(newUser));
    window.dispatchEvent(new Event("insight:auth-changed"));
    toast.success("Account created and logged in");
    setLocation && setLocation("/profile");
  };

  return (
    <MainLayout>
      <div className="container max-w-md py-16">
        <h1 className="text-2xl font-bold mb-2">Create account</h1>
        <p className="text-sm text-muted-foreground mb-6">Sign up for an account</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="rounded-none" />
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-none" />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-none" />
          </div>

          <Button className="rounded-none w-full" type="submit">Create account</Button>
        </form>
        <div className="mt-4 text-sm text-muted-foreground">
          Already have an account? <a className="text-primary underline" href="/login">Sign in</a>
        </div>
      </div>
    </MainLayout>
  );
}
