import { useRoute, Link } from "wouter";
import MainLayout from "@/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { fields } from "@/data/fields";
import { papers } from "@/data/papers";
import { ArrowRight, FileText, Star, Download } from "lucide-react";
import NotFound from "./NotFound";

export default function FieldDetails() {
  const [, params] = useRoute("/fields/:id");
  const field = fields.find(f => f.id === params?.id);

  if (!field) return <NotFound />;

  // Mock top papers for this field
  const fieldPapers = papers.filter(p => p.field === field.name);
  const topPapers = fieldPapers.sort((a, b) => b.rating - a.rating).slice(0, 5);

  return (
    <MainLayout>
      <div className="bg-muted/30 border-b border-border py-12">
        <div className="container">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-primary flex items-center justify-center text-primary-foreground">
              <field.icon className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tighter">{field.name}</h1>
              <p className="text-muted-foreground font-mono">{field.paperCount.toLocaleString()} Papers Indexed</p>
            </div>
          </div>
          <p className="text-xl max-w-3xl leading-relaxed text-muted-foreground">
            {field.description}
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <span className="w-2 h-6 bg-primary block"></span>
            TOP RATED PAPERS
          </h2>
          <Link href="/papers">
            <Button variant="outline" className="rounded-none gap-2">
              View All Papers
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          {topPapers.length > 0 ? (
            topPapers.map((paper) => (
              <Link key={paper.id} href={`/papers/${paper.id}`}>
                <a className="block group">
                  <Card className="rounded-none border-border transition-all duration-300 hover:border-primary hover:shadow-md">
                    <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-2">
                          {paper.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {paper.abstract}
                        </p>
                        <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                          <span>{paper.date}</span>
                          <span>•</span>
                          <span>{paper.authors.join(", ")}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-border pt-4 md:pt-0">
                        <div className="flex flex-col items-center min-w-[60px]">
                          <span className="text-amber-500 font-bold flex items-center gap-1">
                            <Star className="h-4 w-4 fill-current" />
                            {paper.rating}
                          </span>
                          <span className="text-[10px] uppercase text-muted-foreground">Rating</span>
                        </div>
                        <div className="flex flex-col items-center min-w-[60px]">
                          <span className="font-bold flex items-center gap-1">
                            <Download className="h-4 w-4" />
                            {(paper.downloads / 1000).toFixed(1)}k
                          </span>
                          <span className="text-[10px] uppercase text-muted-foreground">Downloads</span>
                        </div>
                        <Button size="sm" className="rounded-none">Read</Button>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            ))
          ) : (
            <div className="text-center py-12 border border-dashed border-border bg-muted/10">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No papers found in this field yet.</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
