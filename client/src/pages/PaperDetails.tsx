import { useState } from "react";
import { useRoute, Link } from "wouter";
import MainLayout from "@/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { papers } from "@/data/papers";
import { Download, Star, Share2, MessageSquare, Calendar, User, Lock } from "lucide-react";
import NotFound from "./NotFound";

export default function PaperDetails() {
  const [, params] = useRoute("/papers/:id");
  const [isLoggedIn] = useState(true); // Mock state
  const [rating, setRating] = useState(0);
  
  const paper = papers.find(p => p.id === params?.id);

  if (!paper) return <NotFound />;

  return (
    <MainLayout>
      <div className="bg-muted/30 border-b border-border py-12">
        <div className="container">
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <Badge className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-sm px-3 py-1">
                {paper.field}
              </Badge>
              <span className="text-muted-foreground font-mono text-sm flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {paper.date}
              </span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold tracking-tighter leading-tight mb-6">
              {paper.title}
            </h1>
            
            <div className="flex flex-wrap gap-6 items-center text-sm mb-8">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                <span className="font-medium">{paper.authors.join(", ")}</span>
              </div>
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="h-4 w-4 fill-current" />
                {paper.rating} <span className="text-muted-foreground font-normal">({paper.reviews.length} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Download className="h-4 w-4" />
                {paper.downloads.toLocaleString()} downloads
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-none gap-2 h-12 px-8">
                <Download className="h-5 w-5" />
                Download PDF
              </Button>
              <Button variant="outline" size="lg" className="rounded-none gap-2 h-12">
                <Star className="h-5 w-5" />
                Rate Paper
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold tracking-tight mb-6 flex items-center gap-2">
                <span className="w-2 h-6 bg-primary block"></span>
                ABSTRACT
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {paper.abstract}
                <br /><br />
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </section>

            <section>
              <div className="mb-6">
                <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                  <span className="w-2 h-6 bg-primary block"></span>
                  RATINGS
                </h2>
              </div>

              {isLoggedIn && (
                <div className="mb-8">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="rounded-none gap-2">
                        <Star className="h-4 w-4" />
                        Rate This Paper
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-none sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Submit Review</DialogTitle>
                      </DialogHeader>
                              <div className="space-y-4 py-4">
                                <div className="flex gap-2 justify-center mb-4">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <button 
                                      key={star}
                                      onClick={() => setRating(star)}
                                      className={`p-1 transition-colors ${rating >= star ? 'text-amber-500' : 'text-muted-foreground'}`}
                                    >
                                      <Star className={`h-8 w-8 ${rating >= star ? 'fill-current' : ''}`} />
                                    </button>
                                  ))}
                                </div>
                                <Button
                                  className="w-full rounded-none"
                                  onClick={() => {
                                    // mock submit rating-only review
                                    // In a real app we'd POST to backend. Here show toast and reset rating
                                    // Use window event to let other parts update if needed
                                    try {
                                      window.dispatchEvent(new CustomEvent('insight:review-submitted', { detail: { paperId: paper.id, rating } }));
                                    } catch {}
                                    // eslint-disable-next-line no-undef
                                    (window as any).toast?.success?.('Rating submitted');
                                  }}
                                >
                                  Submit Rating
                                </Button>
                              </div>
                    </DialogContent>
                  </Dialog>
                </div>
              )}

              <div className="space-y-4">
                {paper.reviews.length > 0 ? (
                  paper.reviews.map((review) => (
                    <div key={review.id} className="flex items-center gap-3 p-4 border border-border rounded-none bg-muted/5">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{review.user}</div>
                        <div className="text-xs text-muted-foreground">{review.date}</div>
                      </div>
                      <div className="flex text-amber-500 gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'text-muted'}`} />
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 border border-dashed border-border bg-muted/5 rounded-none">
                    <Star className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm">No ratings yet. Be the first to rate this paper!</p>
                  </div>
                )}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <Card className="rounded-none border-border bg-muted/10">
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-widest">Paper Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-sm text-muted-foreground">Citations</span>
                  <span className="font-mono font-bold">142</span>
                </div>
                <div className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-sm text-muted-foreground">References</span>
                  <span className="font-mono font-bold">38</span>
                </div>
                <div className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-sm text-muted-foreground">Impact Factor</span>
                  <span className="font-mono font-bold">4.2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">License</span>
                  <span className="font-mono font-bold">CC-BY-4.0</span>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-none border-border">
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-widest">Related Papers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {papers.filter(p => p.id !== paper.id && p.field === paper.field).slice(0, 3).map(p => (
                  <Link key={p.id} href={`/papers/${p.id}`}>
                    <a className="block group">
                      <h4 className="font-bold text-sm group-hover:text-primary transition-colors mb-1">{p.title}</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">{p.abstract}</p>
                    </a>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
