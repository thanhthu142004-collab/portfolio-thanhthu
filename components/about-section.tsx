"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Target, BarChart3 } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  const features = [
    {
      icon: <TrendingUp size={32} />,
      title: "Content Strategy",
      description: "Xây dựng chiến lược nội dung hiệu quả cho các kênh digital marketing và social media.",
    },
    {
      icon: <Target size={32} />,
      title: "Community Management",
      description: "Quản lý cộng đồng, tương tác với khách hàng và xây dựng thương hiệu trên mạng xã hội.",
    },
    {
      icon: <BarChart3 size={32} />,
      title: "SEO & Analytics",
      description: "Tối ưu hóa SEO và phân tích dữ liệu để cải thiện hiệu suất marketing campaigns.",
    },
  ]

  return (
    <section id="about" className="min-h-screen flex items-center lg:ml-20 px-4 py-20" ref={ref}>
      <div
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance animate-text-shimmer">
            Về <span className="text-primary animate-color-shift">Tôi</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Tôi là sinh viên Digital Marketing tại VTC Academy với đam mê về content creation, SEO và quản lý mạng xã
            hội. Luôn tìm kiếm cơ hội để học hỏi và phát triển kỹ năng.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <img
              src="/vtc-academy-student.jpeg"
              alt="Thanh Thư tại VTC Academy - Digital Marketing Student"
              className="rounded-lg shadow-2xl hover:scale-105 transition-transform duration-500 animate-float hover:animate-glow-pulse"
            />
          </div>

          <div
            className={`space-y-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <h3 className="text-2xl font-bold text-foreground animate-bounce-in">Hành Trình Của Tôi</h3>
            <p className="text-muted-foreground text-pretty">
              Bắt đầu từ việc học tập và làm dự án Senna - dự án cộng đồng, tôi đã học được cách xây dựng định hướng nội
              dung, quản lý kênh xã hội và tổ chức hoạt động cộng đồng.
            </p>
            <p className="text-muted-foreground text-pretty">
              Hiện tại tôi đang làm freelance content writer, thiết kế banner cho các café và không ngừng học hỏi về
              SEO, Google Ads, Facebook Ads để trở thành chuyên viên Digital Marketing chuyên nghiệp.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="text-center p-4 bg-primary/5 rounded-lg hover:scale-105 transition-transform duration-300">
                <div className="text-2xl font-bold text-primary animate-number-count">86.53</div>
                <div className="text-sm text-muted-foreground">GPA Score</div>
              </div>
              <div className="text-center p-4 bg-primary/5 rounded-lg hover:scale-105 transition-transform duration-300">
                <div className="text-2xl font-bold text-primary animate-number-count">21+</div>
                <div className="text-sm text-muted-foreground">Courses Completed</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`bg-card border-border hover:shadow-xl transition-all duration-700 group hover:scale-105 animate-float ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${index * 200}ms`,
                animationDelay: `${index * 0.5}s`,
              }}
            >
              <CardContent className="p-6 text-center">
                <div className="text-primary mb-4 flex justify-center group-hover:animate-wiggle transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-pretty">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
