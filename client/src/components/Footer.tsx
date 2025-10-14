import whatznot from "@assets/whatznotlogo_1760482083838.png";

export default function Footer() {
  return (
    <footer className="w-full py-8 bg-card border-t border-card-border">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <img src={whatznot} alt="Whatznot" className="w-8 h-8" />
            <div>
              <div className="font-bold text-foreground">All India Database</div>
              <div className="text-xs text-muted-foreground">Powered by Whatznot</div>
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground text-center md:text-left">
            © 2025 Whatznot.com - All India Database. All rights reserved.
          </div>
          
          <div className="flex gap-4 text-sm">
            <a href="https://whatznot.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              Visit Whatznot.com
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
