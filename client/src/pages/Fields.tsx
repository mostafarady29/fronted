import { Link } from "wouter";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { fields } from "@/data/fields";
import { ArrowRight } from "lucide-react";

export default function Fields() {
  return (
    <MainLayout>
      <div className="container py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tighter mb-2">RESEARCH FIELDS</h1>
          <p className="text-muted-foreground">Explore papers by scientific discipline.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fields.map((field) => (
            <Link key={field.id} href={`/fields/${field.id}`}>
              <a className="block h-full group">
                <Card className="h-full border-border rounded-none transition-all duration-300 hover:border-primary hover:shadow-md flex flex-col">
                  <CardHeader className="pb-4">
                    <div className="w-12 h-12 bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <field.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">
                      {field.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground mb-4">
                      {field.description}
                    </p>
                    <div className="text-sm font-mono text-muted-foreground">
                      {field.paperCount.toLocaleString()} Papers
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 border-t border-border/50 mt-auto p-4 bg-muted/10 group-hover:bg-primary/5 transition-colors flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">Explore Field</span>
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
