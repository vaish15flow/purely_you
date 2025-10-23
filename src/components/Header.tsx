import { Link } from "react-router-dom";
import { Sparkles, Mail } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Card } from "@/components/ui/card";

export function Header() {
  const [showEmail, setShowEmail] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Purely You
          </span>
        </Link>
        
        <div className="flex items-center gap-3 relative">
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowEmail(!showEmail)}
              className="gap-2"
            >
              <Mail className="h-4 w-4" />
              About
            </Button>
            
            {showEmail && (
              <Card className="absolute right-0 top-14 p-4 w-72 shadow-lg animate-scale-in z-50">
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm">Contact Us</h3>
                  <p className="text-sm text-muted-foreground">
                    For skincare consultations and inquiries:
                  </p>
                  <a 
                    href="mailto:contact@glowguide.com"
                    className="text-sm text-primary hover:underline block"
                  >
                    contact@purelyyou.com
                  </a>
                </div>
              </Card>
            )}
          </div>
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
