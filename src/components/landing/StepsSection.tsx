import { motion } from 'framer-motion'
import { ArrowRight } from '@phosphor-icons/react'

const steps = [
  {
    number: '01',
    title: '下载安装极速录屏大师',
    description: 'Windows 桌面版，一键安装，不到 1 分钟',
  },
  {
    number: '02',
    title: '选择录制模式与参数',
    description: '全屏/区域/游戏等模式，自由设置分辨率、帧率、码率',
  },
  {
    number: '03',
    title: '一键开始录制',
    description: '点击录制按钮，随时暂停/继续，完成后直接保存',
  },
]

export function StepsSection() {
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
            三步轻松录屏
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            从下载到录制，全程不超过 3 分钟
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold shadow-lg">
                  {step.number}
                </div>
                
                <h3 className="text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border">
                  <ArrowRight 
                    size={24} 
                    weight="bold" 
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-primary bg-background"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
