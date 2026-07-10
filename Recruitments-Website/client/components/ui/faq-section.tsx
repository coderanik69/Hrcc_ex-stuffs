"use client"

import type React from "react"
import { useState } from "react"
import { ChevronDown, Code, Palette, Trophy, MapPin, Star } from "lucide-react"

interface FAQItem {
  question: string
  answer: string
  icon: React.ReactNode
}

const faqData: FAQItem[] = [
  {
    question: "What is HRCC ?",
    answer:
      "HRCC is the Hacker Rank Campus Crew - the first official HackerRank student chapter in India, established at SRMIST KTR. We're a pioneering community that bridges the gap between academic learning and industry-ready skills through coding challenges, competitions, and collaborative learning.",
    icon: <Trophy className="w-5 h-5" />,
  },
  {
    question: "What makes HRCC unique as the first HackerRank chapter in India?",
    answer:
      "As India's inaugural HackerRank student chapter, we have exclusive access to HackerRank's premium resources, direct mentorship opportunities, and priority participation in national coding competitions. We set the standard for other chapters and have a direct line to HackerRank's global community.",
    icon: <Star className="w-5 h-5" />,
  },
  {
    question: "What are the three domains in HRCC and what do they focus on?",
    answer:
      "HRCC operates through three specialized domains: Technical - focuses on competitive programming, algorithm development, and coding challenges; Corporate - handles partnerships, events management, and professional networking; Creatives - manages branding, content creation, social media, and visual design for all club activities.",
    icon: <Code className="w-5 h-5" />,
  },
  {
    question: "What kind of events and activities does HRCC organize?",
    answer:
      "We host monthly coding contests, hackathons, technical workshops, corporate networking sessions, design thinking workshops, and exclusive HackerRank certification drives. We also organize inter-college competitions and collaborate with tech companies for recruitment drives.",
    icon: <Palette className="w-5 h-5" />,
  },
  {
    question: "How can I join HRCC and what's the selection process?",
    answer:
      "Join through our recruitment timeline! The process includes an application form, domain-specific assessments (coding challenges for Technical, case studies for Corporate, portfolio review for Creatives), followed by personal interviews. We look for passion, dedication, and alignment with HackerRank's mission of skill development.",
    icon: <MapPin className="w-5 h-5" />,
  },
]

export default function HRCCFaq() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <div className="text-foreground">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-6 py-2 mb-6">
            <Trophy className="w-4 h-4 text-green-400" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-green-100 to-green-400 bg-clip-text text-transparent">
            HRCC FAQ
          </h2>

          <p className="text-lg md:text-xl text-gray-300 mb-2">Everything you need to know about</p>
          <p className="text-xl md:text-2xl font-semibold text-green-400 mb-4">Hacker Rank Campus Crew</p>

          <div className="flex items-center justify-center gap-2 text-gray-400">
            
            <span></span>
          </div>
        </div>

        

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="group bg-transparent border border-gray-800 rounded-xl overflow-hidden hover:border-green-500/30 transition-all duration-300"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full p-6 text-left flex items-center justify-between transition-colors duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center justify-center text-green-400 group-hover:bg-green-500/20 transition-colors duration-200">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-green-100 transition-colors duration-200">
                    {item.question}
                  </h3>
                </div>

                <ChevronDown
                  className={`w-5 h-5 text-green-400 transition-transform duration-300 ${
                    openItems.includes(index) ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openItems.includes(index) ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6">
                  <div className="ml-14 pt-2 border-l-2 border-green-500/20 pl-6">
                    <p className="text-gray-300 leading-relaxed whitespace-pre-line">{item.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

    
        
      </div>
    </div>
  )
}
