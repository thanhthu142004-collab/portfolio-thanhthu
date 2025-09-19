"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ContactSection() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted")
  }

  return (
    <section id="contact" className="min-h-screen lg:ml-20 px-4 py-20" ref={ref}>
      <div
        className={`max-w-6xl mx-auto transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance animate-text-shimmer">
            Liên Hệ <span className="text-primary animate-color-shift">Với Tôi</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Tôi luôn sẵn sàng thảo luận về các cơ hội mới, dự án thú vị hoặc chỉ đơn giản là trò chuyện về Digital
            Marketing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div
            className={`space-y-8 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-6 text-foreground animate-bounce-in">Kết Nối Với Tôi</h3>
              <p className="text-muted-foreground text-pretty mb-8">
                Dù bạn có dự án trong đầu, muốn hợp tác, hay chỉ muốn chào hỏi, tôi rất mong được nghe từ bạn. Hãy cùng
                tạo ra điều gì đó tuyệt vời!
              </p>
            </div>

            <div className="space-y-6">
              <div
                className={`flex items-start gap-4 hover:scale-105 transition-transform duration-300 ${
                  isVisible ? "animate-slide-in-left" : ""
                }`}
                style={{ animationDelay: "400ms" }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center animate-pulse-slow flex-shrink-0 mt-1">
                  <Mail className="text-primary animate-bounce-slow" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground mb-1">Email</p>
                  <p className="text-muted-foreground break-all">thanhthu142004@gmail.com</p>
                </div>
              </div>

              <div
                className={`flex items-start gap-4 hover:scale-105 transition-transform duration-300 ${
                  isVisible ? "animate-slide-in-left" : ""
                }`}
                style={{ animationDelay: "600ms" }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center animate-pulse-slow flex-shrink-0 mt-1">
                  <Phone className="text-primary animate-wiggle" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground mb-1">Điện Thoại</p>
                  <p className="text-muted-foreground">077451570</p>
                </div>
              </div>

              <div
                className={`flex items-start gap-4 hover:scale-105 transition-transform duration-300 ${
                  isVisible ? "animate-slide-in-left" : ""
                }`}
                style={{ animationDelay: "800ms" }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center animate-pulse-slow flex-shrink-0 mt-1">
                  <MapPin className="text-primary animate-bounce-slow" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground mb-1">Địa Chỉ</p>
                  <p className="text-muted-foreground">43 Tố Hữu, Hoà Cường Nam, Hải Châu, Đà Nẵng</p>
                </div>
              </div>
            </div>
          </div>

          <Card
            className={`bg-card border-border transition-all duration-700 hover:shadow-xl hover:scale-105 animate-float ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <CardHeader>
              <CardTitle className="text-card-foreground animate-bounce-in">Gửi Tin Nhắn</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      placeholder="Tên của bạn"
                      className="bg-input border-border text-foreground hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Email của bạn"
                      className="bg-input border-border text-foreground hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                <div>
                  <Input
                    placeholder="Chủ đề"
                    className="bg-input border-border text-foreground hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div>
                  <Textarea
                    placeholder="Tin nhắn của bạn"
                    rows={5}
                    className="bg-input border-border text-foreground resize-none hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full hover:scale-105 transition-transform duration-300 animate-shimmer"
                >
                  Gửi Tin Nhắn
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
