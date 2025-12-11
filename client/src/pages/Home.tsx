import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, ArrowRight, FileText, Users, Layers, TrendingUp, MessageCircle } from "lucide-react";
import MainLayout from "@/layouts/MainLayout";
import { Link } from "wouter";

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative border-b border-border bg-background overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[url('/images/grid-texture.png')] bg-repeat opacity-50"></div>
        </div>

        <div className="container relative z-10 min-h-[calc(100vh-4rem)] flex items-center py-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
                HARD <span className="text-primary">SCIENCE.</span><br />
                CLEAR <span className="text-primary">INSIGHTS.</span>
              </h1>

              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Explore research, connect with experts, and gain insights with AI.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search for papers, topics, or authors..."
                    className="pl-10 h-12 rounded-none border-primary/20 focus-visible:ring-primary bg-background/80 backdrop-blur w-full"
                  />
                </div>
                <Button size="lg" className="h-12 rounded-none px-8 text-base font-semibold mt-2 sm:mt-0">
                  Search
                </Button>
              </div>

              <div className="pt-4 flex items-center gap-8 text-sm text-muted-foreground font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-foreground"></div>
                  <span>OPEN ACCESS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-foreground"></div>
                  <span>PEER REVIEWED</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-foreground"></div>
                  <span>AI ENHANCED</span>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:flex w-full p-4 justify-center">
              <div className="relative w-full max-w-[1215px]">
                <img
                  src="/images/hero-bg.png"
                  alt="Hero"
                  className="block w-full h-auto object-contain max-h-[918px] mx-auto pointer-events-none"
                />
                <div className="absolute inset-0 bg-black/30 dark:bg-black/40 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-border bg-background shadow-sm hover:shadow-lg transition-all duration-300 rounded-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-mono text-muted-foreground uppercase tracking-wider flex items-center justify-between">
                  Total Papers
                  <FileText className="h-5 w-5 text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold tracking-tight">2.4M+</div>
                <p className="text-xs text-muted-foreground mt-2">Across 150+ disciplines</p>
              </CardContent>
            </Card>

            <Card className="border-border bg-background shadow-sm hover:shadow-lg transition-all duration-300 rounded-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-mono text-muted-foreground uppercase tracking-wider flex items-center justify-between">
                  Researchers
                  <Users className="h-5 w-5 text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold tracking-tight">850K+</div>
                <p className="text-xs text-muted-foreground mt-2">From 120 countries</p>
              </CardContent>
            </Card>

            <Card className="border-border bg-background shadow-sm hover:shadow-lg transition-all duration-300 rounded-none">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-mono text-muted-foreground uppercase tracking-wider flex items-center justify-between">
                  Fields
                  <Layers className="h-5 w-5 text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold tracking-tight">342</div>
                <p className="text-xs text-muted-foreground mt-2">Specialized categories</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* AI Assistant Banner */}
      <section className="py-20">
        <div className="container">
          <Card className="border-border rounded-none overflow-hidden bg-gradient-to-r from-primary/5 to-primary/10">
            <div className="p-12 md:p-16">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/20 rounded-lg">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <span className="text-sm font-bold uppercase tracking-wider text-primary">AI Assistant</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 max-w-2xl">
                Supercharge Your Research with AI
              </h2>

              <p className="text-lg text-muted-foreground mb-6 leading-relaxed max-w-2xl">
                Get instant insights, find relevant papers, and accelerate your discovery process with our
                intelligent assistant.
              </p>

              <Link href="/ai-assistant">
                <a>
                  <Button size="lg" className="rounded-none font-bold h-12 px-8 group">
                    Launch AI Assistant
                    <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section - Updated to match AI Assistant theme */}
      <section className="py-24 bg-background border-b border-border">
        <div className="container">
          <Card className="border-border rounded-none overflow-hidden bg-gradient-to-r from-primary/5 to-primary/10">
            <div className="p-12 md:p-16">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/20 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <span className="text-sm font-bold uppercase tracking-wider text-primary">Explore Knowledge</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 max-w-2xl">
                Ready to explore the frontier of knowledge?
              </h2>

              <p className="text-lg text-muted-foreground mb-6 leading-relaxed max-w-2xl">
                Join thousands of researchers who use Insight to accelerate their discovery process.
              </p>

              <Link href="/papers">
                <a>
                  <Button size="lg" className="rounded-none font-bold h-12 px-8 group">
                    Explore Papers
                    <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </MainLayout>
  );
}
