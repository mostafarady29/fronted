import { Link } from "wouter";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { authors } from "@/data/authors";
import { MapPin, BookOpen, ArrowRight } from "lucide-react";

export default function Authors() {
  return (
    <MainLayout>
      <div className="container py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tighter mb-2">RESEARCHERS</h1>
          <p className="text-muted-foreground">Connect with leading minds across the globe.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {authors.map((author) => (
            <Link key={author.id} href={`/authors/${author.id}`}>
              <a className="block h-full group">
                <Card className="h-full border-border rounded-none transition-all duration-300 hover:border-primary hover:shadow-md flex flex-col">
                  <CardHeader className="pb-4 flex flex-row items-center gap-4">
                    <Avatar className="h-16 w-16 rounded-none border border-border">
                      <AvatarImage src={author.image} alt={author.name} />
                      <AvatarFallback className="rounded-none bg-primary/10 text-primary font-bold">
                        {author.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg font-bold tracking-tight group-hover:text-primary transition-colors">
                        {author.name}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground font-mono mt-1">
                        {author.specialization}
                      </p>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {author.country}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <BookOpen className="h-4 w-4" />
                      {author.paperCount} Publications
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-2 border-t border-border/50 pt-2">
                      {author.affiliation}
                    </p>
                  </CardContent>
                  <CardFooter className="pt-0 border-t border-border/50 mt-auto p-4 bg-muted/10 group-hover:bg-primary/5 transition-colors flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">View Profile</span>
                    <ArrowRight className="h-4 w-4 text-primary transform group-hover:translate-x-1 transition-transform" />
                  </CardFooter>
                </Card>
              </a>
            </Link>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
