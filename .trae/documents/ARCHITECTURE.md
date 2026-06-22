## 1. 架构设计

```mermaid
graph TD
    A["React App (Vite)"] --> B["@react-three/fiber 场景层"]
    A --> C["UI 层 (Tailwind)"]
    B --> D["Piano 组件"]
    D --> E["PianoBody 琴身"]
    D --> F["Key 琴键 x88"]
    D --> G["Hammer 琴锤 x88"]
    D --> H["Markers 彩色标记"]
    A --> I["useAudioEngine Hook"]
    I --> J["Web Audio API (Oscillator + GainNode)"]
    C --> K["ControlPanel 控制面板"]
    B --> L["OrbitControls 视角控制"]
    B --> M["Lights + Environment"]
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript + Vite
- **3D 渲染**：three@^0.160.0 + @react-three/fiber@^8.15.0 + @react-three/drei@^9.92.0 + @react-three/postprocessing@^2.15.0
- **样式**：tailwindcss@3
- **音效**：原生 Web Audio API（OscillatorNode + GainNode + ADSR 包络），无需额外音频资源
- **状态管理**：zustand（管理琴键按下状态、标记显示等）
- **初始化工具**：vite-init (react-ts 模板)

## 3. 路由定义

| 路由 | 用途 |
|-----|-----|
| / | 3D 钢琴主页面 |

## 4. 核心数据结构

### 4.1 琴键数据

```typescript
interface PianoKey {
  note: string;        // 音名, e.g. 'C4', 'C#4'
  frequency: number;   // 频率 Hz
  isBlack: boolean;    // 是否黑键
  index: number;       // 索引 0-87
  x: number;           // 3D 场景中 x 坐标
}
```

### 4.2 状态 Store

```typescript
interface PianoStore {
  pressedKeys: Set<string>;     // 当前按下的音名集合
  markersVisible: boolean;      // 是否显示彩色标记
  markerNotes: string[];        // 需要贴标记的音名
  toggleMarkers: () => void;
  pressKey: (note: string) => void;
  releaseKey: (note: string) => void;
}
```

### 4.3 音效引擎 Hook

```typescript
function useAudioEngine(): {
  playNote: (frequency: number, noteId: string) => void;
  stopNote: (noteId: string) => void;
  isReady: boolean;
}
```

## 5. 模块拆分

| 模块 | 文件路径 | 职责 |
|-----|---------|-----|
| 入口 | src/main.tsx | React 挂载 |
| 主页面 | src/App.tsx | Canvas + UI 布局 |
| 钢琴组件 | src/components/Piano.tsx | 组装琴身/琴键/琴锤 |
| 琴键组件 | src/components/PianoKey.tsx | 单个琴键渲染与交互 |
| 琴锤组件 | src/components/Hammer.tsx | 小锤敲击动画 |
| 标记组件 | src/components/NoteMarkers.tsx | 彩色圆点标记 |
| 控制面板 | src/components/ControlPanel.tsx | UI 按钮组 |
| 音效 Hook | src/hooks/useAudioEngine.ts | Web Audio API 封装 |
| 琴键数据 | src/utils/pianoKeys.ts | 88 键音名频率映射 |
| 状态 Store | src/store/pianoStore.ts | zustand 全局状态 |
