"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function SkillsSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  const skillCategories = [
    {
      title: "Design & Creative Tools",
      skills: [
        { name: "Canva", level: 95 },
        { name: "Photoshop", level: 88 },
        { name: "TVC Creation", level: 82 },
        { name: "AI Design Tools", level: 90 },
      ],
    },
    {
      title: "Marketing Platforms",
      skills: [
        { name: "MailChimp", level: 87 },
        { name: "Haravan", level: 85 },
        { name: "Google Ads (PPC)", level: 95 },
        { name: "Social Media Marketing", level: 84 },
      ],
    },
    {
      title: "Web & Analytics",
      skills: [
        { name: "WordPress", level: 80 },
        { name: "Wix", level: 85 },
        { name: "Landing Page Creation", level: 82 },
        { name: "Business Intelligence (BI)", level: 78 },
      ],
    },
  ]

  return (
    <section id="skills" className="min-h-screen lg:ml-20 px-4 py-20" ref={ref}>
      <div
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance animate-text-shimmer">
            Kỹ Năng & <span className="text-primary animate-color-shift">Công Cụ</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Những kỹ năng và công cụ tôi đã học được và áp dụng trong các dự án thực tế.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className={`bg-card border-border transition-all duration-700 hover:shadow-xl hover:scale-105 animate-float ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${index * 200}ms`,
                animationDelay: `${index * 0.5}s`,
              }}
            >
              <CardHeader>
                <CardTitle className="text-card-foreground text-center animate-bounce-in">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-card-foreground font-medium">{skill.name}</span>
                      <span className="text-primary text-sm font-bold animate-number-count">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                      <div
                        className={`bg-gradient-to-r from-primary via-primary/80 to-primary h-3 rounded-full transition-all duration-1500 ease-out animate-shimmer ${
                          isVisible ? "opacity-100" : "opacity-0"
                        }`}
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%",
                          transitionDelay: `${index * 200 + skillIndex * 100}ms`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
