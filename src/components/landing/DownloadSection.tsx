import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Download, WindowsLogo, CheckCircle } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

export function DownloadSection() {
  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/ScreenRec_Installer__abc123.exe'
    link.download = 'ScreenRec_Installer__abc123.exe'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="download-section" className="py-20 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl p-8 sm:p-12 border border-border shadow-xl"
        >
          <div className="text-center space-y-6">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                立即免费下载
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                免费下载 · 无需注册 · 1 分钟安装
              </p>
            </div>

            <div className="flex flex-wrap gap-3 justify-center items-center">
              <Badge variant="secondary" className="px-4 py-2 text-base">
                <WindowsLogo size={20} weight="fill" className="mr-2" />
                Windows 10 / 11
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                <CheckCircle size={20} weight="fill" className="mr-2" />
                完全免费
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                <CheckCircle size={20} weight="fill" className="mr-2" />
                零广告
              </Badge>
              <Badge variant="secondary" className="px-4 py-2 text-base">
                <CheckCircle size={20} weight="fill" className="mr-2" />
                50MB 轻量
              </Badge>
            </div>

            <div className="pt-4">
              <Button 
                size="lg" 
                onClick={handleDownload}
                className="bg-accent hover:bg-accent/90 text-accent-foreground text-xl px-12 py-8 h-auto shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <Download className="mr-3" weight="bold" size={28} />
                免费下载极速录屏大师
              </Button>
            </div>

            <p className="text-sm text-muted-foreground pt-2">
              版本 1.0.0 · 文件大小约 50MB · 安装仅需 1 分钟
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
