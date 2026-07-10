"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/ui/timeline";
import { Code, Palette, Building2, Calendar, Users, FileText, MessageCircle, Trophy } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import HRCCFaq from "@/components/ui/faq-section"

export default function Home() {
  const timelineData = [
    {
      title: "Sept 17, 2025",
      content: (
        <div>
          <h1 className="mb-6 text-2xl md:text-4xl font-bold text-foreground">
            Recruitment Starts!
          </h1>
          <p className="mb-8 text-base md:text-lg font-normal text-foreground">
            Campus Crew recruitment officially begins. Get ready to join our dynamic team.
          </p>
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Code className="h-4 w-4 text-blue-500" />
              Technical - Build, code, & innovate with us
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Palette className="h-4 w-4 text-purple-500" />
              Creatives - Design, create, and bring ideas to life
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Building2 className="h-4 w-4 text-green-500" />
              Corporate - Lead, manage, and drive business success
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Sept 18 - 28, 2025",
      content: (
        <div>
          <h1 className="mb-6 text-2xl md:text-4xl font-bold text-foreground">
            Application Period
          </h1>
          <p className="mb-8 text-base md:text-lg font-normal text-foreground">
            Submit your applications for Technical, Creatives, or Corporate domains.
          </p>
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Calendar className="h-4 w-4 text-blue-500" />
              Applications open from Sep 18, 2025
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <FileText className="h-4 w-4 text-orange-500" />
              Last date to apply: Sep 28, 2025
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Users className="h-4 w-4 text-green-500" />
              Choose your preferred domain
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Sept 29, 2025",
      content: (
        <div>
          <h1 className="mb-6 text-2xl md:text-4xl font-bold text-foreground">
            TaskSheet Release
          </h1>
          <p className="mb-8 text-base md:text-lg font-normal text-foreground">
            Domain-specific tasks are released to shortlisted candidates. Complete your tasks within the given timeframe.
          </p>
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Code className="h-4 w-4 text-blue-500" />
              Technical: Coding challenges and projects
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Palette className="h-4 w-4 text-purple-500" />
              Creatives: Design and content creation tasks
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Building2 className="h-4 w-4 text-green-500" />
              Corporate: Case studies and presentations
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <FileText className="h-4 w-4 text-orange-500" />
              Task submission deadline: Oct 6, 2025
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Sept 30 - Oct 6, 2025",
      content: (
        <div>
          <h1 className="mb-6 text-2xl md:text-4xl font-bold text-foreground">
            Task Submission Period
          </h1>
          <p className="mb-8 text-base md:text-lg font-normal text-foreground">
            Submit your tasks within the given timeframe.
          </p>
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <MessageCircle className="h-4 w-4 text-indigo-500" />
              Task submission deadline
            </div>
            </div>
        </div>
      ),
    },
    {
      title: "Oct 9 - 13, 2025",
      content: (
        <div>
          <h1 className="mb-6 text-2xl md:text-4xl font-bold text-foreground">
            Interview Rounds
          </h1>
          <p className="mb-8 text-base md:text-lg font-normal text-foreground">
            
          </p>
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Trophy className="h-4 w-4 text-yellow-500" />
              Selected candidates will be notified via email
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Users className="h-4 w-4 text-green-500" />
              Welcome session for new members
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-base">
              <Calendar className="h-4 w-4 text-blue-500" />
              Orientation and team introduction
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Image
              src="/Logo Light Narrow.svg"
              alt="HackerRank"
              width={32}
              height={32}
              className="h-8"
            />
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/contact">
              <Button variant="outline" size="sm">
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="mb-8 mt-6">
            {/* Wide logo for desktop */}
            <Image
              src="/Logo Light Wide.png"
              alt="HackerRank"
              width={700}
              height={400}
              className="hidden md:block mx-auto mb-6"
            />
            {/* Narrow logo for mobile */}
            <Image
              src="/Logo Light Narrow.svg"
              alt="HackerRank"
              width={200}
              height={80}
              className="block md:hidden mx-auto mb-6"
            />
          </div>
          <h1 className="text-5xl font-bold text-foreground mb-6">
            <span className="text-primary">Campus Crew</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Be part of our dynamic team across three exciting domains. Choose
            your path and start your journey with us.
          </p>
        </div>

        {/* Domain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto px-4 md:px-0">
          {/* Technical Domain */}
          <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-blue-500/50">
            <CardHeader className="text-center pb-3 md:pb-4">
              <div className="mx-auto mb-3 md:mb-4 p-3 md:p-4 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Code className="h-8 w-8 md:h-10 md:w-10 text-blue-500" />
              </div>
              <CardTitle className="text-xl md:text-2xl font-bold">Technical</CardTitle>
              <CardDescription className="text-sm md:text-base">
                Build, code, & innovate with us
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pt-0">
              <div className="space-y-3 md:space-y-4">
                <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                  Join our technical team to work on exciting projects, develop
                  innovative solutions, and grow your programming skills.
                </p>
                <div className="pt-3 md:pt-4">
                  <Link href="/domains/technical">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-sm md:text-base py-2 md:py-3">
                      Apply Now
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Creatives Domain */}
          <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-purple-500/50">
            <CardHeader className="text-center pb-3 md:pb-4">
              <div className="mx-auto mb-3 md:mb-4 p-3 md:p-4 bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Palette className="h-8 w-8 md:h-10 md:w-10 text-purple-500" />
              </div>
              <CardTitle className="text-xl md:text-2xl font-bold">Creatives</CardTitle>
              <CardDescription className="text-sm md:text-base">
                Design, create, and bring ideas to life
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pt-0">
              <div className="space-y-3 md:space-y-4">
                <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                  Express your creativity through design, content creation, and
                  multimedia projects that inspire and engage.
                </p>
                <div className="pt-3 md:pt-4">
                  <Link href="/domains/creatives">
                    <Button className="w-full bg-purple-600 hover:bg-purple-700 text-sm md:text-base py-2 md:py-3">
                      Apply Now
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Corporate Domain */}
          <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 hover:border-green-500/50">
            <CardHeader className="text-center pb-3 md:pb-4">
              <div className="mx-auto mb-3 md:mb-4 p-3 md:p-4 bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Building2 className="h-8 w-8 md:h-10 md:w-10 text-green-500" />
              </div>
              <CardTitle className="text-xl md:text-2xl font-bold">Corporate</CardTitle>
              <CardDescription className="text-sm md:text-base">
                Lead, manage, and drive business success
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pt-0">
              <div className="space-y-3 md:space-y-4">
                <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                  Develop leadership skills, manage projects, and contribute to
                  strategic business initiatives and growth.
                </p>
                <div className="pt-3 md:pt-4">
                  <Link href="/domains/corporate">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-sm md:text-base py-2 md:py-3">
                      Apply Now
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timeline Section */}
        <div className="relative overflow-clip mt-20 w-fill">
          <Timeline data={timelineData} />
        </div>

  
        {/* FAQ Section */}
        <section className="mt-24 mb-16">
          <HRCCFaq />
        </section>
      </main>
    </div>
  );
}

