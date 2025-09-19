"use client"
import { Button } from "@/components/ui/button"
import { ArrowDown, Instagram, Linkedin, Mail, Download, Eye } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  const scrollToAbout = () => {
    const element = document.getElementById("about")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const downloadCV = () => {
    const link = document.createElement("a")
    link.href = "/cv-do-thi-thanh-thu.pdf"
    link.download = "CV-Do-Thi-Thanh-Thu-Digital-Marketing.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center lg:ml-20 px-4 relative overflow-hidden"
      ref={ref}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-emerald opacity-10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-emerald-light opacity-20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div
        className={`text-center max-w-4xl relative z-10 transition-all duration-1000 ${
          isVisible ? "animate-bounce-in opacity-100" : "opacity-0"
        }`}
      >
        <div className="mb-8">
          <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-emerald relative group">
            <img
              src="/sunset-portrait-avatar.png"
              alt="Đỗ Thị Thanh Thư - Digital Marketing Specialist"
              className="w-full h-full rounded-full object-cover relative z-10 border-4 border-white shadow-2xl group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold mb-4 text-balance">
          <span className="text-foreground">Thanh Thư</span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-medium text-primary mb-12">
          <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Digital Marketing
          </span>
        </h2>

        <div className="text-2xl md:text-3xl text-muted-foreground mb-8 text-balance animate-bounce-in stagger-4 animate-color-shift">
          <div className="text-left max-w-3xl mx-auto space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Hiện tại:</h3>
              <p className="text-lg leading-relaxed">
                Là người mới trong Digital Marketing, em mong muốn có cơ hội làm việc tại một môi trường năng động để
                tích lũy kinh nghiệm thực tế và nâng cao kỹ năng về SEO, quảng cáo Facebook/Google Ads, phân tích dữ
                liệu, đồng thời xây dựng Portfolio chuyên nghiệp với các dự án về content, thiết kế và quản lý fanpage.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">Mục tiêu tương lai:</h3>
              <div className="text-lg leading-relaxed space-y-2">
                <p>• Trở thành chuyên viên Digital Marketing chuyên nghiệp.</p>
                <p>
                  • Phát triển những chiến lược marketing sáng tạo và đột phá, giúp doanh nghiệp nổi bật trước đối thủ
                  và chinh phục thị trường mục tiêu.
                </p>
              </div>
            </div>
            <p className="text-xl font-medium text-primary italic">
              Em luôn sẵn sàng học hỏi – sáng tạo – bứt phá để không ngừng hoàn thiện bản thân và đóng góp giá trị cho
              nơi mình làm việc.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12 animate-bounce-in stagger-6">
          <Button
            size="lg"
            className="text-lg px-10 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 hover:shadow-lg transition-all duration-300"
            asChild
          >
            <a href="https://www.facebook.com/sennavnshop" target="_blank" rel="noopener noreferrer">
              <Eye className="mr-2 h-5 w-5" />
              Xem Dự Án Của Tôi
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={downloadCV}
            className="text-lg px-10 py-4 border-2 border-emerald-600/20 hover:border-emerald-600/40 hover:bg-emerald-50 transition-all duration-300 bg-transparent"
          >
            <Download className="mr-2 h-5 w-5" />
            Tải CV
          </Button>
        </div>

        <div className="flex justify-center gap-8 mb-12 animate-bounce-in stagger-7">
          <Button
            variant="ghost"
            size="lg"
            className="text-muted-foreground hover:text-emerald-600 transition-colors duration-300 p-4 rounded-full"
          >
            <Instagram size={28} />
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-muted-foreground hover:text-emerald-600 transition-colors duration-300 p-4 rounded-full"
          >
            <Linkedin size={28} />
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-muted-foreground hover:text-emerald-600 transition-colors duration-300 p-4 rounded-full"
            asChild
          >
            <a href="mailto:thanhthu142004@gmail.com">
              <Mail size={28} />
            </a>
          </Button>
        </div>

        <Button
          variant="ghost"
          onClick={scrollToAbout}
          className="animate-bounce text-muted-foreground hover:text-emerald-600 transition-colors duration-300 p-4 rounded-full"
        >
          <ArrowDown size={28} />
        </Button>
      </div>
    </section>
  )
}
