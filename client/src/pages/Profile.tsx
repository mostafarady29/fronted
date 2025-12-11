import { useState } from "react";
import MainLayout from "@/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { User, Mail, Building2, BookOpen, Save, Star, Download } from "lucide-react";
import { toast } from "sonner";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    name: "Dr. Alex Morgan",
    email: "alex.morgan@university.edu",
    affiliation: "Institute of Advanced Research",
    specialization: "Computational Biology",
    bio: "Researcher focused on protein folding simulations and drug discovery algorithms."
  });

  const handleSave = () => {
    setIsEditing(false);
    toast.success("Profile updated successfully");
  };

  const latestReviews = [
    { id: 1, paper: "Deep Learning for Genomics", rating: 5, date: "2025-11-01" },
    { id: 2, paper: "Simulating Protein Folding", rating: 4, date: "2025-10-21" },
    { id: 3, paper: "Graph Neural Networks in Biology", rating: 4, date: "2025-10-10" },
  ];

  const latestDownloads = [
    { id: 1, paper: "Efficient Sequence Alignment", date: "2025-11-02" },
    { id: 2, paper: "Transformer Models for Proteins", date: "2025-10-28" },
  ];

  return (
    <MainLayout>
      <div className="container py-12 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tighter mb-2">MY PROFILE</h1>
          <p className="text-muted-foreground">Manage your personal information and academic credentials.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
            <Card className="rounded-none border-border">
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <div className="relative mb-4 group cursor-pointer">
                  <Avatar className="h-32 w-32 rounded-none border border-border">
                    <AvatarImage src="/images/avatar-placeholder.png" />
                    <AvatarFallback className="rounded-none text-2xl">AM</AvatarFallback>
                  </Avatar>
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-bold uppercase tracking-wider">
                    Change Photo
                  </div>
                </div>
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-sm text-muted-foreground mb-4">{user.specialization}</p>
                <div className="w-full space-y-2">
                  <div className="flex justify-between text-sm border-b border-border/50 pb-2">
                    <span className="text-muted-foreground">Papers</span>
                    <span className="font-mono font-bold">12</span>
                  </div>
                  <div className="flex justify-between text-sm border-b border-border/50 pb-2">
                    <span className="text-muted-foreground">Reviews</span>
                    <span className="font-mono font-bold">{latestReviews.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Followers</span>
                    <span className="font-mono font-bold">145</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-2">
            <Card className="rounded-none border-border">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your contact details and affiliation.</CardDescription>
                  </div>
                  {!isEditing ? (
                    <Button variant="outline" className="rounded-none" onClick={() => setIsEditing(true)}>
                      Edit Profile
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button variant="ghost" className="rounded-none" onClick={() => setIsEditing(false)}>
                        Cancel
                      </Button>
                      <Button className="rounded-none gap-2" onClick={handleSave}>
                        <Save className="h-4 w-4" />
                        Save
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="name" 
                      value={user.name} 
                      onChange={(e) => setUser({...user, name: e.target.value})}
                      disabled={!isEditing}
                      className="pl-10 rounded-none"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="email" 
                      value={user.email} 
                      onChange={(e) => setUser({...user, email: e.target.value})}
                      disabled={!isEditing}
                      className="pl-10 rounded-none"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="affiliation">Affiliation / University</Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="affiliation" 
                      value={user.affiliation} 
                      onChange={(e) => setUser({...user, affiliation: e.target.value})}
                      disabled={!isEditing}
                      className="pl-10 rounded-none"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="specialization">Field of Specialization</Label>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="specialization" 
                      value={user.specialization} 
                      onChange={(e) => setUser({...user, specialization: e.target.value})}
                      disabled={!isEditing}
                      className="pl-10 rounded-none"
                    />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="bio">Bio</Label>
                  <textarea 
                    id="bio" 
                    value={user.bio}
                    onChange={(e) => setUser({...user, bio: e.target.value})}
                    disabled={!isEditing}
                    className="flex min-h-[100px] w-full rounded-none border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <Card className="rounded-none border-border">
                <CardHeader>
                  <div>
                    <CardTitle>Latest Reviews</CardTitle>
                    <CardDescription>Most recent rating-only reviews</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {latestReviews.map((r) => (
                    <div key={r.id} className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="text-sm font-medium">{r.paper}</div>
                        <div className="text-xs text-muted-foreground">{r.date}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={i < r.rating ? "h-4 w-4 text-amber-400" : "h-4 w-4 text-border/60"} />
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-none border-border">
                <CardHeader>
                  <div>
                    <CardTitle>Latest Downloads</CardTitle>
                    <CardDescription>Most recent papers you downloaded</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {latestDownloads.map((d) => (
                    <div key={d.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Download className="h-5 w-5 text-primary" />
                        <div>
                          <div className="font-medium text-sm">{d.paper}</div>
                          <div className="text-xs text-muted-foreground">{d.date}</div>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">Downloaded</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
