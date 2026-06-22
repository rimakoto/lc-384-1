import { Eye, EyeOff, RotateCcw, Music, Tag, X } from 'lucide-react';
import { usePianoStore, MARKER_COLORS } from '@/store/pianoStore';

interface ControlPanelProps {
  onResetView: () => void;
}

export function ControlPanel({ onResetView }: ControlPanelProps) {
  const markersVisible = usePianoStore((s) => s.markersVisible);
  const toggleMarkers = usePianoStore((s) => s.toggleMarkers);
  const markerEditMode = usePianoStore((s) => s.markerEditMode);
  const toggleMarkerEditMode = usePianoStore((s) => s.toggleMarkerEditMode);
  const selectedColor = usePianoStore((s) => s.selectedColor);
  const setSelectedColor = usePianoStore((s) => s.setSelectedColor);
  const markerCount = usePianoStore((s) => Object.keys(s.markerMap).length);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-10 flex flex-col gap-3">
        <div className="backdrop-blur-md bg-white/10 rounded-2xl p-4 border border-white/20 shadow-2xl text-white">
          <div className="text-xs text-white/60 mb-3 tracking-wider font-medium">
            CONTROLS
          </div>
          <div className="flex flex-col gap-2">
            <button
              onClick={toggleMarkers}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm"
            >
              {markersVisible ? <Eye size={16} /> : <EyeOff size={16} />}
              <span>{markersVisible ? '隐藏标记' : '显示标记'}</span>
            </button>

            <button
              onClick={toggleMarkerEditMode}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm ${
                markerEditMode
                  ? 'bg-amber-500/80 hover:bg-amber-500/90'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <Tag size={16} />
              <span>{markerEditMode ? '退出编辑' : '编辑标记'}</span>
            </button>

            {markerEditMode && (
              <div className="mt-2 pt-3 border-t border-white/20">
                <div className="text-xs text-white/60 mb-2">选择颜色</div>
                <div className="grid grid-cols-4 gap-2">
                  {MARKER_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-7 h-7 rounded-full border-2 transition-transform hover:scale-110 ${
                        selectedColor === color
                          ? 'border-white scale-110 shadow-lg'
                          : 'border-white/30'
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={`选择颜色 ${color}`}
                    />
                  ))}
                </div>
                <div className="text-xs text-white/50 mt-2">
                  点击琴键添加/移除标记
                </div>
                <div className="text-xs text-white/40 mt-1">
                  当前标记：{markerCount} 个
                </div>
              </div>
            )}

            <button
              onClick={onResetView}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm mt-1"
            >
              <RotateCcw size={16} />
              <span>重置视角</span>
            </button>
          </div>
        </div>

        <div className="backdrop-blur-md bg-black/40 rounded-xl px-4 py-3 border border-white/10 text-white/70 text-xs max-w-[260px]">
          <div className="flex items-center gap-2 text-white/90 font-medium mb-1.5">
            <Music size={14} />
            <span>操作提示</span>
          </div>
          <ul className="space-y-1 text-[11px] leading-relaxed">
            <li>• 点击琴键弹奏，按住延长尾音</li>
            <li>• 鼠标拖拽旋转视角，滚轮缩放</li>
            <li>• 右键拖拽平移场景</li>
            <li>• 彩色标记辅助定位音符</li>
          </ul>
        </div>
      </div>
    </>
  );
}
