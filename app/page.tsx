import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Activity, Dumbbell, LineChart, PlayCircle, ShieldCheck, ArrowRight, User } from "lucide-react"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex bg-primary p-1.5 rounded-lg text-primary-foreground">
              <Dumbbell className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">SpartanFit</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Sign In
            </Button>
            <Button className="rounded-full shadow-lg">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-40">
          {/* Background Gradients */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
          
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
              
              {/* Hero Text */}
              <div className="max-w-2xl">
                <Badge variant="outline" className="mb-6 rounded-full px-4 py-1.5 text-sm border-primary/20 text-primary bg-primary/5">
                  <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                  New: Live Session Tracking
                </Badge>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
                  Command the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Gym Floor.</span> <br/>
                  Track Clients Live.
                </h1>
                <p className="text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
                  The ultimate SaaS platform for personal trainers. Build exact workout plans, step onto the floor, and manage your clients' real-time progress without missing a beat.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="rounded-full h-14 px-8 text-base shadow-xl shadow-primary/20">
                    Start 14-Day Free Trial
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-base group">
                    <PlayCircle className="mr-2 h-5 w-5 group-hover:text-primary transition-colors" />
                    See How It Works
                  </Button>
                </div>
              </div>

              {/* Interactive Mockup (Live Tracking Preview) */}
              <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
                {/* Decorative glowing blob behind card */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[120%] bg-gradient-to-tr from-primary/30 to-purple-500/20 blur-3xl -z-10 rounded-full opacity-60"></div>
                
                <Card className="rounded-3xl border border-primary/20 bg-background/60 backdrop-blur-xl shadow-2xl overflow-hidden relative transform transition-transform hover:scale-[1.02] duration-500">
                  <div className="absolute top-0 w-full h-1.5 bg-gradient-to-r from-primary via-purple-500 to-primary"></div>
                  
                  <CardHeader className="pb-4 border-b border-border/50 bg-muted/20">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
                          <AvatarImage src="https://i.pravatar.cc/150?img=68" alt="Alex Johnson" />
                          <AvatarFallback>AJ</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">Alex Johnson</CardTitle>
                          <CardDescription className="text-sm font-medium">Lower Body Power</CardDescription>
                        </div>
                      </div>
                      <Badge variant="default" className="text-xs font-semibold px-2 py-1 uppercase tracking-wider bg-red-500/10 text-red-500 hover:bg-red-500/20 shadow-none border-red-500/20">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 animate-ping"></span>
                        Live Session
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-6 relative">
                    <div className="mb-6 flex justify-between items-end">
                      <div>
                        <p className="text-sm text-muted-foreground font-medium mb-1">Current Exercise</p>
                        <h3 className="text-2xl font-bold flex items-center gap-2">
                          Barbell Squats
                        </h3>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground font-medium mb-1">Rest Timer</p>
                        <p className="text-2xl font-mono text-primary animate-pulse">00:45</p>
                      </div>
                    </div>

                    <div className="space-y-5">
                      <div className="bg-muted/50 rounded-xl p-4 border border-border/50">
                        <div className="flex justify-between mb-2 text-sm font-medium">
                          <span>Set 3 of 4</span>
                          <span className="text-primary">In Progress</span>
                        </div>
                        <Progress value={65} className="h-2.5 bg-primary/20" />
                        <div className="flex justify-between mt-3 text-sm text-muted-foreground">
                          <span>Target: 225 lbs x 8</span>
                          <span>Actual: 225 lbs x 6</span>
                        </div>
                      </div>
                      
                      {/* Upcoming exercise hint */}
                      <div className="flex items-center gap-3 opacity-60">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted border">
                          <Activity className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">Up Next</p>
                          <p className="text-sm font-semibold">Romanian Deadlifts</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-muted/30 border-t border-border/40">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Everything a Pro Trainer Needs</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Ditch the spreadsheets and clipboards. SpartanFit brings your entire coaching business into one seamless, powerful app.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Dumbbell className="h-8 w-8 text-primary" />,
                  title: "Smart Workout Builder",
                  desc: "Create custom macrocycles, mesocycles, and daily workouts with our drag-and-drop block builder."
                },
                {
                  icon: <Activity className="h-8 w-8 text-primary" />,
                  title: "Real-time IRL Tracking",
                  desc: "Log sets, reps, and RPE for your client instantly while on the floor. Never lose track of a session again."
                },
                {
                  icon: <LineChart className="h-8 w-8 text-primary" />,
                  title: "Advanced Analytics",
                  desc: "Visualize your clients' progress over time. Volume, 1RM estimations, and readiness scores at a glance."
                }
              ].map((feature, i) => (
                <div key={i} className="bg-background rounded-2xl p-8 border hover:shadow-lg transition-shadow">
                  <div className="mb-5 inline-flex p-3 rounded-xl bg-primary/10">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background py-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-80">
            <Dumbbell className="h-5 w-5" />
            <span className="font-bold">SpartanFit</span>
            <span className="text-sm text-muted-foreground ml-2">© 2026. All rights reserved.</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
