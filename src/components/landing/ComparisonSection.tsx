import { Card } from '@/components/ui/card'
import { X, Check } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

const comparisons = [
  {
    aspect: '软件体积',
    traditional: '安装包动辄数百 MB，臃肿庞大，占用大量磁盘空间',
    launcher: '仅 50MB，轻量快捷，秒速下载安装，不占系统资源',
  },
  {
    aspect: '功能体验',
    traditional: '功能堆砌复杂，界面臃肿，学习成本高',
    launcher: '7 种模式按需选择，界面简洁直观，开箱即用',
  },
  {
    aspect: '录制性能',
    traditional: '高 CPU 占用，录制卡顿掉帧，影响游戏或工作',
    launcher: 'GPU 硬件加速，流畅录制不卡顿，4K 也丝滑',
  },
  {
    aspect: '广告体验',
    traditional: '弹窗广告、付费墙、功能限制频繁打扰',
    launcher: '零广告、零弹窗、零付费墙，纯净录制体验',
  },
]

export function ComparisonSection() {
  return (
    <section className="py-20 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">
            为什么选择极速录屏大师
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            对比传统录屏工具，看看我们解决了哪些痛点
          </p>
        </motion.div>

        <div className="space-y-4">
          {comparisons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 border-border bg-card">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {item.aspect}
                    </h3>
                  </div>
                  
                  <div className="md:col-span-1 flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center">
                      <X size={16} weight="bold" className="text-destructive" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">传统录屏工具</p>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {item.traditional}
                      </p>
                    </div>
                  </div>
                  
                  <div className="md:col-span-1 flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                      <Check size={16} weight="bold" className="text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-accent mb-1">极速录屏大师</p>
                      <p className="text-sm text-foreground leading-relaxed">
                        {item.launcher}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
