import { useRoute, Link } from "wouter";
import MainLayout from "@/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { authors } from "@/data/authors";
import { papers } from "@/data/papers";
import { MapPin, BookOpen, Building2, Mail, Star, Download } from "lucide-react";
import NotFound from "./NotFound";

export default function AuthorProfile() {
  const [, params] = useRoute("/authors/:id");
  const author = authors.find(a => a.id === params?.id);

  if (!author) return <NotFound />;

  // Mock papers for this author
  const authorPapers = papers.filter(p => p.authors.some(a => a.includes(author.name.split(' ').pop() || "")));

  return (
    <MainLayout>
      <div className="bg-muted/30 border-b border-border py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <Avatar className="h-32 w-32 md:h-40 md:w-40 rounded-none border-2 border-background shadow-lg">
              <AvatarImage src={author.image} alt={author.name} />
              <AvatarFallback className="rounded-none bg-primary/10 text-primary text-4xl font-bold">
                {author.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tighter mb-2">{author.name}</h1>
                <p className="text-xl text-primary font-medium">{author.specialization}</p>
              </div>
              
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  {author.affiliation}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {author.country}
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  {author.paperCount} Publications
                </div>
              </div>
              
              <div className="flex gap-4 pt-2">
                <Button className="rounded-none gap-2">
                  Follow Researcher
                </Button>
                <Button variant="outline" className="rounded-none gap-2">
                  <Mail className="h-4 w-4" />
                  Contact
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-primary block"></span>
                BIOGRAPHY
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {author.bio}
                <br /><br />
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-primary block"></span>
                PUBLICATIONS
              </h2>
              <div className="space-y-4">
                {authorPapers.length > 0 ? (
                  authorPapers.map((paper) => (
                    <Link key={paper.id} href={`/papers/${paper.id}`}>
                      <a className="block group">
                        <Card className="rounded-none border-border transition-all duration-300 hover:border-primary hover:shadow-md">
                          <CardContent className="p-6">
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-2">
                              {paper.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                              {paper.abstract}
                            </p>
                            <div className="flex items-center justify-between mt-4">
                              <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                                <span>{paper.date}</span>
                                <span className="flex items-center gap-1">
                                  <Star className="h-3 w-3 fill-current text-amber-500" />
                                  {paper.rating}
                                </span>
                              </div>
                              <Button size="sm" variant="ghost" className="rounded-none h-8">Read Paper</Button>
                            </div>
                          </CardContent>
                        </Card>
                      </a>
                    </Link>
                  ))
                ) : (
                  <div className="text-center py-12 border border-dashed border-border bg-muted/10">
                    <p className="text-muted-foreground">No papers linked to this profile in mock data.</p>
                  </div>
                )}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <Card className="rounded-none border-border bg-muted/10">
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-widest">Impact Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-sm text-muted-foreground">H-Index</span>
                  <span className="font-mono font-bold">42</span>
                </div>
                <div className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-sm text-muted-foreground">Total Citations</span>
                  <span className="font-mono font-bold">12,450</span>
                </div>
                <div className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-sm text-muted-foreground">Avg. Impact Factor</span>
                  <span className="font-mono font-bold">8.5</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
