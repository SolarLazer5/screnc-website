import { useEffect, useState } from 'react'
import { Clock, Users } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

export function StatsBar() {
  const [recordHours, setRecordHours] = useState(0)
  const [activeUsers, setActiveUsers] = useState(0)

  useEffect(() => {
    const baseRecordHours = 892341
    const baseActiveUsers = 5620

    const updateStats = () => {
      const now = Date.now()
      
      setRecordHours(Math.floor(baseRecordHours + (now % 1000)))
      setActiveUsers(Math.floor(baseActiveUsers + (Math.sin(now / 5000) * 50)))
    }

    updateStats()
    const interval = setInterval(updateStats, 3000)

    return () => clearInterval(interval)
  }, [])

  const formatNumber = (num: number) => {
    return num.toLocaleString('zh-CN')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="border-b border-border bg-card/50 backdrop-blur-sm"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Clock size={24} weight="bold" className="text-primary" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">累计录屏时长（小时）</div>
              <div className="text-xl font-bold text-foreground tabular-nums">
                {formatNumber(recordHours)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/10">
              <Users size={24} weight="bold" className="text-accent" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">活跃用户</div>
              <div className="text-xl font-bold text-foreground tabular-nums flex items-center gap-2">
                {formatNumber(activeUsers)}
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
