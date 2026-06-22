import { RotateCcw, Eye, EyeOff, Music } from 'lucide-react';
import { usePianoStore } from '@/store/pianoStore';

interface ControlPanelProps {
  onResetCamera: () => void;
}

export function ControlPanel({ onResetCamera }: ControlPanelProps) {
  const markersVisible = usePianoStore((s) => s.markersVisible);
  const toggleMarkers = usePianoStore((s) => s.toggleMarkers);

  return (
    <div className="fixed bottom-6 right-6 z-10 flex flex-col gap-3">
      <div className="backdrop-blur-xl bg-black/40 border border-white/10 rounded-2xl p-4 shadow-2xl">
        <div className="flex items-center gap-2 mb-3">
          <Music className="w-4 h-4 text-amber-300" />
          <span className="text-sm font-medium text-white/90 tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
            3D 三角钢琴
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <button
            onClick={toggleMarkers}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-sm transition-all border border-white/10 hover:border-white/20"
          >
            {markersVisible ? <Eye className="w-4 h-4 text-amber-300" /> : <EyeOff className="w-4 h-4 text-white/50" />}
            <span>{markersVisible ? '隐藏彩色标记' : '显示彩色标记'}</span>
          </button>
          <button
            onClick={onResetCamera}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-sm transition-all border border-white/10 hover:border-white/20"
          >
            <RotateCcw className="w-4 h-4" />
            <span>重置视角</span>
          </button>
        </div>
      </div>
      <div className="backdrop-blur-xl bg-black/30 border border-white/5 rounded-xl px-4 py-3 text-xs text-white/60 leading-relaxed max-w-xs">
        <p className="mb-1"><span className="text-amber-300/80">点击</span> 琴键弹奏，按住延音</p>
        <p className="mb-1"><span className="text-amber-300/80">拖拽</span> 旋转视角，滚轮缩放</p>
        <p><span className="text-amber-300/80">右键</span> 平移画面</p>
      </div>
    </div>
  );
}
