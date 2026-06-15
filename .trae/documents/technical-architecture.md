# 成语接龙游戏 技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A["浏览器层<br/>React + TypeScript"] --> B["状态管理层<br/>Zustand"]
    B --> C["业务逻辑层<br/>游戏引擎 / AI策略"]
    C --> D["数据层<br/>成语词典 (JSON)"]
    D --> E["索引结构<br/>首字Map / 尾字Map / 拼音Map"]
    A --> F["UI组件层<br/>游戏界面 / 词典面板"]
    F --> B
```

## 2. 技术描述

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **样式方案**: Tailwind CSS 3
- **状态管理**: Zustand
- **路由**: React Router DOM 6
- **图标库**: Lucide React
- **数据存储**: LocalStorage (保存设置和自定义成语)

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 游戏主页（主游戏界面） |
| /dictionary | 成语词典页面 |
| /settings | 设置页面（难度、匹配模式等） |

## 4. 数据模型

### 4.1 成语数据结构

```typescript
interface Idiom {
  id: string;
  word: string;           // 成语
  pinyin: string[];       // 拼音（每个字对应）
  firstChar: string;      // 首字
  lastChar: string;       // 尾字
  firstPinyin: string;    // 首字拼音
  lastPinyin: string;     // 尾字拼音
  meaning: string;        // 释义
  source?: string;        // 出处
  example?: string;       // 例句
  difficulty: number;     // 难度等级 1-3 (1常见, 2中等, 3生僻)
}
```

### 4.2 游戏状态

```typescript
type GameStatus = 'idle' | 'playing' | 'playerTurn' | 'computerTurn' | 'playerWin' | 'computerWin';
type Difficulty = 'easy' | 'medium' | 'hard';
type MatchMode = 'sameChar' | 'samePinyin';

interface GameState {
  status: GameStatus;
  difficulty: Difficulty;
  matchMode: MatchMode;
  history: { word: string; player: 'player' | 'computer' }[];
  usedWords: Set<string>;
  currentLastChar: string;
  currentLastPinyin: string;
  timeLeft: number;
  hintsRemaining: number;
  message: string;
}
```

### 4.3 词典索引结构

```typescript
interface DictionaryIndex {
  allIdioms: Idiom[];
  byFirstChar: Map<string, Idiom[]>;   // 按首字索引
  byLastChar: Map<string, Idiom[]>;    // 按尾字索引
  byFirstPinyin: Map<string, Idiom[]>; // 按首字拼音索引
  byLastPinyin: Map<string, Idiom[]>;  // 按尾字拼音索引
  byWord: Map<string, Idiom>;          // 按成语精确查找
}
```

## 5. 核心模块说明

### 5.1 游戏引擎 (gameEngine.ts)
- 游戏状态管理
- 接龙规则验证
- 胜负判定逻辑
- 计时器管理

### 5.2 AI 策略 (aiStrategy.ts)
- 根据难度选择回应策略
- 简单模式：30%概率卡壳，优先选常见成语
- 中等模式：正常发挥，偶尔用生僻成语
- 困难模式：优先生僻成语，尽量延长对局

### 5.3 拼音工具 (pinyin.ts)
- 汉字转拼音
- 同音字判断
- 拼音首字母匹配

### 5.4 组件结构
```
src/
├── components/
│   ├── Game/
│   │   ├── GameBoard.tsx      # 游戏主面板
│   │   ├── HistoryList.tsx    # 历史记录列表
│   │   ├── InputArea.tsx      # 输入区域
│   │   ├── Countdown.tsx      # 倒计时组件
│   │   └── ResultModal.tsx    # 结果弹窗
│   ├── Dictionary/
│   │   ├── DictionaryPanel.tsx # 词典面板
│   │   ├── IdiomCard.tsx      # 成语卡片
│   │   └── AddIdiomForm.tsx   # 添加成语表单
│   └── common/
│       ├── Button.tsx         # 通用按钮
│       └── Modal.tsx          # 通用弹窗
├── hooks/
│   ├── useGame.ts             # 游戏逻辑hook
│   └── useCountdown.ts        # 倒计时hook
├── store/
│   └── useGameStore.ts        # Zustand状态管理
├── data/
│   └── idioms.json            # 成语数据
├── utils/
│   ├── gameEngine.ts          # 游戏引擎
│   ├── aiStrategy.ts          # AI策略
│   ├── pinyin.ts              # 拼音工具
│   └── dictionary.ts          # 词典管理
├── types/
│   └── index.ts               # 类型定义
├── pages/
│   ├── HomePage.tsx           # 游戏主页
│   └── DictionaryPage.tsx     # 词典页面
└── App.tsx
```

## 6. 性能优化

- 词典数据预加载，构建索引缓存
- 使用 Set 进行已使用成语的 O(1) 查找
- 历史记录列表虚拟滚动（当数量较多时）
- 成语数据按需加载详情
