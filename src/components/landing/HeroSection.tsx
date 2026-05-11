import { Button } from '@/components/ui/button'
import { Download, ArrowDown } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

export function HeroSection() {
  const scrollToDownload = () => {
    document.getElementById('download-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative overflow-hidden hero-gradient grid-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8"
        >
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
              极速录屏大师
            </h1>
            <p className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-primary leading-tight">
              专业录屏，一键即录 · 极致轻量，性能飞起
            </p>
          </div>

          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            7 种录制模式 · 全参数自定义 · 硬件加速 · 零广告<br />
            仅 50MB 安装包，让录屏像呼吸一样简单
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
              onClick={scrollToDownload}
            >
              <Download className="mr-2" weight="bold" size={24} />
              立即免费下载
            </Button>
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-muted text-foreground">
                Windows 桌面版
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-muted text-foreground">
                完全免费
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-muted text-foreground">
                50MB 轻量
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="pt-8"
          >
            <button 
              onClick={scrollToDownload}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowDown size={32} weight="light" className="animate-bounce" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
