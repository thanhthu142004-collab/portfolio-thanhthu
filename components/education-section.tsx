"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, TrendingUp } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function EducationSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  const subjects = [
    { name: "Digital Marketing Report, Strategy & Planning", score: 96.5, category: "Strategy" },
    { name: "E-commerce & Marketplace", score: 95.5, category: "E-commerce" },
    { name: "Marketing Automation", score: 98.5, category: "Automation" },
    { name: "Paid Search with Google Ads (PPC)", score: 95.0, category: "Advertising" },
    { name: "Video Display Advertising", score: 94.0, category: "Advertising" },
    { name: "Mobile App Marketing", score: 92.0, category: "Mobile" },
    { name: "Analytics with Google Analytics (GA)", score: 90.0, category: "Analytics" },
    { name: "Search Engine Optimization (SEO)", score: 89.16, category: "SEO" },
    { name: "Personal and Career Development", score: 89.0, category: "Soft Skills" },
    { name: "Introduction to Digital Marketing", score: 89.1, category: "Foundation" },
    { name: "Branding", score: 88.0, category: "Brand" },
    { name: "Email Marketing", score: 87.4, category: "Email" },
    { name: "Digital Content Creation", score: 86.5, category: "Content" },
    { name: "Market Research", score: 86.0, category: "Research" },
    { name: "Computer Fundamentals", score: 85.0, category: "Technical" },
    { name: "Social Media Marketing", score: 84.0, category: "Social" },
    { name: "Content Marketing", score: 84.0, category: "Content" },
    { name: "AI in Digital Marketing 4.0", score: 82.0, category: "AI" },
    { name: "Video Marketing", score: 82.5, category: "Video" },
    { name: "Landing Page & Website Building", score: 82.0, category: "Web" },
    { name: "Design Tools for Digital Marketers", score: 81.75, category: "Design" },
  ]

  const topSubjects = subjects.slice(0, 8)

  return (
    <section id="education" className="min-h-screen lg:ml-20 px-4 py-20" ref={ref}>
      <div
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Học Vấn & <span className="text-primary">Thành Tích</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Sinh viên xuất sắc ngành Digital Marketing tại VTC Academy với GPA 86.53 - Xếp loại Giỏi
          </p>
        </div>

        {/* Academic Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card
            className={`bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 hover:shadow-xl transition-all duration-700 hover:scale-105 ${
              isVisible ? "opacity-100 translate-y-0 animate-float" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <CardContent className="p-6 text-center">
              <GraduationCap className="w-12 h-12 text-primary mx-auto mb-4 animate-bounce-slow" />
              <h3 className="text-2xl font-bold text-primary mb-2">86.53</h3>
              <p className="text-muted-foreground">GPA Overall</p>
              <Badge variant="secondary" className="mt-2">
                Xếp Loại Giỏi
              </Badge>
            </CardContent>
          </Card>

          <Card
            className={`bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-emerald-500/20 hover:shadow-xl transition-all duration-700 hover:scale-105 ${
              isVisible ? "opacity-100 translate-y-0 animate-float" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "200ms", animationDelay: "0.5s" }}
          >
            <CardContent className="p-6 text-center">
              <Award className="w-12 h-12 text-emerald-500 mx-auto mb-4 animate-wiggle" />
              <h3 className="text-2xl font-bold text-emerald-500 mb-2">21+</h3>
              <p className="text-muted-foreground">Môn Học Hoàn Thành</p>
              <Badge variant="secondary" className="mt-2">
                VTC Academy
              </Badge>
            </CardContent>
          </Card>

          <Card
            className={`bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20 hover:shadow-xl transition-all duration-700 hover:scale-105 ${
              isVisible ? "opacity-100 translate-y-0 animate-float" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "300ms", animationDelay: "1s" }}
          >
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-12 h-12 text-purple-500 mx-auto mb-4 animate-pulse-slow" />
              <h3 className="text-2xl font-bold text-purple-500 mb-2">98.5</h3>
              <p className="text-muted-foreground">Điểm Cao Nhất</p>
              <Badge variant="secondary" className="mt-2">
                Marketing Automation
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Top Subjects */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-8 text-center">Môn Học Xuất Sắc</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {topSubjects.map((subject, index) => (
              <Card
                key={index}
                className={`bg-card border-border hover:shadow-lg transition-all duration-700 group hover:scale-102 ${
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-card-foreground text-sm leading-tight flex-1 mr-4">
                      {subject.name}
                    </h4>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary animate-number-count">{subject.score}</div>
                      <Badge
                        variant="outline"
                        className="text-xs mt-1 animate-shimmer"
                        style={{ animationDelay: `${index * 200}ms` }}
                      >
                        {subject.category}
                      </Badge>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r from-primary to-primary/70 h-2 rounded-full transition-all duration-1500 ease-out ${
                        isVisible ? "opacity-100" : "opacity-0"
                      }`}
                      style={{
                        width: isVisible ? `${(subject.score / 100) * 100}%` : "0%",
                        transitionDelay: `${index * 100 + 500}ms`,
                      }}
                    ></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
