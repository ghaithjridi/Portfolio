import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Full Stack Developer for AI-Powered Products
            </h3>

            <p className="text-muted-foreground">
              I'm a Full Stack Developer at MartechLabs, where I deliver
              features from database to interface on two products: an AI funnel
              builder for e-commerce and an AI SEO platform. I work with React,
              NestJS, TypeScript, Python, and MongoDB.
            </p>

            <p className="text-muted-foreground">
              With a background in financial engineering, I combine technical
              problem-solving with real business understanding. I bring strong
              time management, adaptability, and a collaborative mindset to every
              team I work with.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Get In Touch
              </a>

              <a
                href="/Ghaith-Jridi-Resume.pdf"
                download
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg"> Full Stack Development</h4>
                  <p className="text-muted-foreground">
                    Building responsive web apps end-to-end with React,
                    TypeScript, NestJS, and MongoDB.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">AI & API Integration</h4>
                  <p className="text-muted-foreground">
                    Connecting products to Claude, OpenAI, and third-party APIs,
                    with live updates over WebSocket.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Testing & Teamwork</h4>
                  <p className="text-muted-foreground">
                    Shipping through reviewed pull requests, backed by Jest
                    tests and checks on desktop and mobile.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
