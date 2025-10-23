import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { skinConditions } from "@/data/skinConditions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Leaf, ShoppingBag } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const ConditionDetail = () => {
  const { id } = useParams();
  const condition = skinConditions.find((c) => c.id === id);

  if (!condition) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Condition not found</h1>
            <Link to="/">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8 max-w-5xl">
        <Link to="/">
          <Button variant="ghost" className="mb-6 hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Conditions
          </Button>
        </Link>

        {/* Condition Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {condition.title}
          </h1>
          <p className="text-lg text-muted-foreground">
            {condition.description}
          </p>
        </div>

        {/* Product Recommendations */}
        <div className="mb-12 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-2 mb-6">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Recommended Products</h2>
          </div>
          
          <div className="grid gap-4">
            {condition.products.map((product, index) => (
              <Card
                key={index}
                className="hover:shadow-md transition-all hover:border-primary"
              >
                <CardHeader>
                  <CardTitle className="flex items-start justify-between gap-4">
                    <span>{product.name}</span>
                    <span className="text-sm font-normal text-muted-foreground whitespace-nowrap">
                      {product.source}
                    </span>
                  </CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="gap-2 group">
                      View Product
                      <ExternalLink className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator className="my-8" />

        {/* Home Remedies */}
        <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center gap-2 mb-6">
            <Leaf className="h-6 w-6 text-primary" />
            <h2 className="text-2xl font-bold">Natural Home Remedies</h2>
          </div>
          
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="pt-6">
              <ul className="space-y-3">
                {condition.homeRemedies.map((remedy, index) => (
                  <li key={index} className="flex gap-3 items-start">
                    <span className="h-6 w-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-sm font-medium mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-foreground">{remedy}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="mt-6 p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Note:</strong> Home remedies are natural alternatives that may help. For severe conditions, always consult with a dermatologist or healthcare professional.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ConditionDetail;
