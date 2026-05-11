import { Shield, Lightning, Sliders, WindowsLogo } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

const trustPoints = [
  {
    icon: Shield,
    title: '本地录制 · 数据安全',
    description: '所有录制内容保存在本地，不上传云端，隐私完全由你掌控',
  },
  {
    icon: Lightning,
    title: '硬件加速技术',
    description: '利用 GPU 硬件编码，大幅降低系统负载，录制游戏不卡顿',
  },
  {
    icon: Sliders,
    title: '专业参数控制',
    description: '视频格式、分辨率、码率、帧率、音频采样率等全参数可调',
  },
  {
    icon: WindowsLogo,
    title: 'Windows 原生体验',
    description: '专为 Windows 10/11 深度优化，系统级集成，稳定可靠',
  },
]

export function TrustSection() {
  return (
    <section className="py-20 sm:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">
            技术保障与可信度
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            本地优先 · 硬件加速 · 专业可控 · 稳定可靠
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
                <point.icon size={32} weight="duotone" className="text-primary" />
              </div>
              <h3 className="text-base font-semibold text-foreground">
                {point.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
