import { Card } from '@/components/ui/card'
import { VideoCamera, SlidersHorizontal, Lightning, Feather } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: VideoCamera,
    title: '七种录制模式全覆盖',
    description: '支持全屏、自定义区域、游戏、应用窗口、摄像头、跟随鼠标、纯音频等多种录制方式，满足不同场景需求。',
  },
  {
    icon: SlidersHorizontal,
    title: '全参数自定义输出',
    description: '自由设置视频格式、分辨率、码率、帧率，以及音频格式、采样率、比特率，精准控制录制质量。',
  },
  {
    icon: Lightning,
    title: '硬件加速 · 极速不卡顿',
    description: '支持 GPU 硬件加速录制技术，CPU 占用极低，即使录制 4K 游戏画面也能保持丝滑流畅。',
  },
  {
    icon: Feather,
    title: '极致轻量 · 零广告',
    description: '安装包仅 50MB，无广告无弹窗，干净纯粹的录屏体验，不占内存不打扰。',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function FeaturesSection() {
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
            核心优势
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            专业级录屏能力，轻量级软件体积，让每一次录制都高效流畅
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="p-6 sm:p-8 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border bg-card">
                <div className="flex flex-col space-y-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon size={32} weight="duotone" className="text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-card-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
