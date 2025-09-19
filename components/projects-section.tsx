"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, BarChart3 } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ProjectsSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  const projects = [
    {
      title: "Dự Án Senna - Community Management",
      description:
        "Xây dựng định hướng nội dung, quản lý kênh xã hội và tổ chức hoạt động cộng đồng. Thiết kế banner cơ bản và chạy ads nhận diện.",
      image: "/senna-workshop.png",
      tech: ["Social Media", "Content Strategy", "Community Building", "Basic Design"],
      metrics: "Community Growth",
      live: "https://www.facebook.com/sennavnshop",
    },
    {
      title: "SEO Content Writing",
      description:
        "Viết bài theo chủ đề yêu thích, tối ưu SEO để tiếp cận người đọc tốt hơn và đưa bài lên top tìm kiếm. Tự quản lý nội dung và giao diện.",
      image: "/seo-concept.png",
      tech: ["SEO", "Content Writing", "Keyword Research", "Analytics"],
      metrics: "Top Search Results",
      live: "#",
    },
    {
      title: "Café Page Management",
      description:
        "Thiết kế banner/poster khuyến mãi, bộ hình menu. Viết mô tả sản phẩm, đăng & cập nhật thông tin để tăng tương tác tại điểm chạm online.",
      image: "/cafe-flash-sale.png",
      tech: ["Facebook Page", "Graphic Design", "Content Management", "Engagement"],
      metrics: "Increased Engagement",
      live: "#",
    },
    {
      title: "Freelance Content Writer",
      description:
        "Viết content theo brief (giới thiệu sản phẩm/bài về sản phẩm). Tạo & setup page cho khách, lên khung nội dung, đăng & tối ưu theo yêu cầu.",
      image: "/freelance-content.png",
      tech: ["Content Writing", "Page Setup", "Content Planning", "Client Management"],
      metrics: "Client Satisfaction",
      live: "#",
    },
  ]

  return (
    <section id="projects" className="min-h-screen lg:ml-20 px-4 py-20" ref={ref}>
      <div
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance animate-text-shimmer">
            Dự Án & <span className="text-primary animate-color-shift">Kinh Nghiệm</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Những dự án thực tế tôi đã tham gia trong quá trình học tập và làm việc part-time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`bg-card border-border hover:shadow-xl transition-all duration-700 group hover:scale-105 animate-float ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
                animationDelay: `${index * 0.5}s`,
              }}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={project.image || "/placeholder.svg?height=200&width=400&query=digital marketing project"}
                  alt={project.title}
                  className="w-full h-64 object-contain bg-white group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold animate-bounce-slow">
                  {project.metrics}
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-card-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full hover:bg-primary/20 transition-colors duration-300 animate-shimmer"
                      style={{ animationDelay: `${techIndex * 200}ms` }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="hover:scale-105 transition-transform duration-300 bg-transparent"
                    asChild
                  >
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <BarChart3 size={16} className="mr-2" />
                      Xem Chi Tiết
                    </a>
                  </Button>
                  <Button size="sm" className="hover:scale-105 transition-transform duration-300" asChild>
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} className="mr-2" />
                      Case Study
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
