export default function VideoSection() {
  return (
    <section className="w-full py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-block mb-4">
            <span className="text-primary text-sm font-semibold bg-primary/10 px-4 py-2 rounded-full">🎥 WATCH NOW</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            See How Our Database{" "}
            <span className="text-primary">Transforms Businesses!</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch real success stories and learn how to maximize your ROI with our comprehensive database
          </p>
        </div>
        
        {/* YouTube Video Embed Placeholder */}
        <div className="relative w-full aspect-video bg-gradient-to-br from-muted to-muted/50 rounded-xl overflow-hidden shadow-2xl border border-card-border">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 md:w-10 md:h-10 text-primary-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
            <div className="text-center">
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">Watch Product Demo</h3>
              <p className="text-sm md:text-base text-muted-foreground">See how easy it is to access and use our database</p>
            </div>
            <div className="text-xs md:text-sm text-muted-foreground bg-card px-3 md:px-4 py-2 rounded-full border border-card-border">
              Your YouTube Video URL Here
            </div>
          </div>
          {/* Replace with actual YouTube embed:
          <iframe 
            className="w-full h-full" 
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID" 
            title="Product Demo" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
          */}
        </div>

        {/* CTA Below Video */}
        <div className="mt-8 md:mt-12 text-center">
          <p className="text-base md:text-lg text-muted-foreground mb-4">
            Ready to transform your business with verified data?
          </p>
          <button 
            className="bg-primary text-primary-foreground px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold text-base md:text-lg hover-elevate active-elevate-2 transition-all shadow-lg"
            data-testid="button-get-access-video"
          >
            Get Instant Access Now →
          </button>
        </div>
      </div>
    </section>
  );
}
