import { useState } from "react";
import { Link } from "wouter";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { papers } from "@/data/papers";
import { Search, Download, Star, Filter, ChevronLeft, ChevronRight } from "lucide-react";

export default function Papers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoggedIn] = useState(true); // Mock state

  const filteredPapers = papers.filter(paper => 
    paper.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    paper.field.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="container py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter mb-2">RESEARCH PAPERS</h1>
            <p className="text-muted-foreground">Browse the latest peer-reviewed publications.</p>
          </div>
          
          <div className="flex w-full md:w-auto gap-4">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by title or field..." 
                className="pl-10 rounded-none bg-background"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="rounded-none gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredPapers.map((paper) => (
            <Link key={paper.id} href={`/papers/${paper.id}`}>
              <a className="block h-full group">
                <Card className="h-full border-border rounded-none transition-all duration-300 hover:border-primary hover:shadow-md flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start gap-4">
                      <Badge variant="secondary" className="rounded-none font-mono text-xs uppercase tracking-wider mb-2">
                        {paper.field}
                      </Badge>
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                        <Star className="h-3 w-3 fill-current" />
                        {paper.rating}
                      </div>
                    </div>
                    <CardTitle className="text-xl leading-tight group-hover:text-primary transition-colors">
                      {paper.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {paper.abstract}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono">
                      <span>{paper.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        {paper.downloads.toLocaleString()}
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 border-t border-border/50 mt-auto p-4 bg-muted/10 group-hover:bg-primary/5 transition-colors">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">View Paper</span>
                  </CardFooter>
                </Card>
              </a>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 border-t border-border pt-8">
          <Button variant="outline" size="icon" className="rounded-none" disabled>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex gap-2">
            <Button variant="default" size="sm" className="rounded-none w-9">1</Button>
            <Button variant="ghost" size="sm" className="rounded-none w-9">2</Button>
            <Button variant="ghost" size="sm" className="rounded-none w-9">3</Button>
            <span className="flex items-center justify-center w-9 text-muted-foreground">...</span>
            <Button variant="ghost" size="sm" className="rounded-none w-9">12</Button>
          </div>
          <Button variant="outline" size="icon" className="rounded-none">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Recommended Section (Logged in only) */}
        {isLoggedIn && (
          <div className="mt-24 border-t border-border pt-12">
            <h2 className="text-2xl font-bold tracking-tight mb-8 flex items-center gap-2">
              <span className="w-2 h-8 bg-primary block"></span>
              RECOMMENDED FOR YOU
            </h2>
            <div className="flex overflow-x-auto pb-6 gap-6 snap-x">
              {papers.slice(0, 4).reverse().map((paper) => (
                <div key={`rec-${paper.id}`} className="min-w-[300px] md:min-w-[350px] snap-start">
                  <Card className="h-full border-border rounded-none">
                    <CardHeader>
                      <Badge variant="outline" className="w-fit rounded-none mb-2">{paper.field}</Badge>
                      <CardTitle className="text-lg">{paper.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-muted-foreground line-clamp-2">{paper.abstract}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
