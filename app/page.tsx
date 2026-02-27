import Image from "next/image";
import Header from "@/components/Header";
import { SignedOut, SignInButton } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import FeatureCard from "@/components/FeatureCard";
import { MessageCircle, Video, Shield, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="">
      <Header />

      <main className="flex-1 flex flex-col items-center px-4 py-16 sm:px-6 text-center gap-20">
        <div className="max-w-4xl space-y-8 relative">
          {/* Background gradient */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-950/20 dark:via-indigo-950/20 dark:to-purple-950/20 rounded-3xl blur-3xl scale-150 opacity-60"></div>

          <div>
            <h1 className="text-5xl sm:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-blue-400 dark:via-purple-400 dark:to-indigo-400">
              Connect instantly
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400">
                Chat
              </span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The modern messaging platform
            </p>
          </div>

          {/* <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
      <SignedOut>
        <SignInButton mode="modal">
          <Button size="lg" className="text-lg px-8 py-6 h-auto">
            Start Chatting
          </Button>
        </SignInButton>
      </SignedOut>
    </div> */}

          {/* features */}
          <div className="w-full max-w-6xl">
            <div className="w-full flex items-center justify-center mb-16">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
              <div className="px-6">
                <div className="w-2 h-2 rounded-full bg-primary/60"></div>
              </div>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
            </div>

            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Everything you need to stay connected
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Powerful features designed for seamless communication, whether
                you&apos;re Chatting whith friends or collaborating with teams.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
              <FeatureCard
                icon={MessageCircle}
                title="Instant Messaging"
                description="Lighthing-fast messsage with real-time delivery"
              />
              <FeatureCard
                icon={Video}
                title="HD Video Calls"
                description="Crystal-clear videos calls with one click"
              />
              <FeatureCard
                icon={Shield}
                title="Privacy First"
                description="End-t0-end encryption keeps your conversastions private"
              />
              <FeatureCard
                icon={Users}
                title="Group Chats"
                description="Create gropuswith friends"
              />
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-xl font-bold tracking-tight">Chat</span>
            <p className="text-sm text-muted-foreground mt-1">
              The future of communication
            </p>
          </div>

          <div className="flex items-center gap-8">
            <a href="#" className="text-sm text_muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text_muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-sm text_muted-foreground hover:text-foreground transition-colors">
              Support
            </a>
          </div>

        </div>

        <div className="border-t mt-8 pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            2026 chat this a Demo
          </p>
        </div>

      </div>
      </footer>
    </div>
  );
}
