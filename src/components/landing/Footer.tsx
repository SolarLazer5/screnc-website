import { VideoCamera } from '@phosphor-icons/react'

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <div className="flex items-center gap-2">
              <VideoCamera size={24} weight="duotone" />
              <span className="text-lg font-semibold">极速录屏大师</span>
            </div>
            <p className="text-sm text-secondary-foreground/80">
              专业 Windows 录屏工具 · 让录制更简单
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end space-y-3">
            <p className="text-xs text-secondary-foreground/60">
              © 2025 极速录屏大师 · 免费 · 纯净 · 高效
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
