import { Header } from "@/components/Header";
import { ConditionCard } from "@/components/ConditionCard";
import { skinConditions } from "@/data/skinConditions";
import { Sparkles } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-12">
        {/* Hero Section */}
        <div className="text-center mb-12 space-y-4 animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="h-8 w-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              GlowGuide
            </h1>
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your personalized skincare companion. Discover expert recommendations and natural remedies for radiant, healthy skin.
          </p>
        </div>

        {/* Conditions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skinConditions.map((condition, index) => (
            <div
              key={condition.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ConditionCard
                id={condition.id}
                title={condition.title}
                description={condition.description}
                icon={condition.icon}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;
