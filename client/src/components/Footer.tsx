import { Database } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full py-8 bg-card border-t border-card-border">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Database className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">All India Database</span>
          </div>
          
          <div className="text-sm text-muted-foreground text-center md:text-left">
            © 2025 All India Latest Database. All rights reserved.
          </div>
          
          <div className="flex gap-4 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
