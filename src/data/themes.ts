// 设计主题数据

export interface ThemeData {
  id: string
  name: string
  nameZh: string
  tag: string
  tagType: string
  desc: string
  colors: string[]
  bg: string
  features: string[]
  cssSnippet: string
  prompt: {
    goal: string
    responsibilities: string[]
    props: { name: string; type: string; default: string; desc: string }[]
    styles: string[]
    deliverables: string[]
    boundaries: string[]
  }
}

export const designThemes: ThemeData[] = [
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    nameZh: '玻璃拟态',
    tag: 'Light',
    tagType: 'light',
    desc: '柔和的薰衣草渐变背景搭配白色半透明毛玻璃，保留通透层次感。通过 backdrop-filter 实现真实的玻璃模糊效果。',
    colors: ['#8B7FD4', '#A89BE0', '#E8E4F7', '#FFFFFF', '#2D2D3A'],
    bg: 'linear-gradient(135deg, #E8E4F7 0%, #D4E5F7 100%)',
    features: ['backdrop-filter 毛玻璃模糊', '半透明背景 rgba', '柔和阴影与边框', '层次叠加通透感', '轻量渐变背景'],
    cssSnippet: `/* 玻璃拟态核心 CSS */
.glass-card {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.15);
}`,
    prompt: {
      goal: '封装 Glassmorphism（玻璃拟态） 风格的 GlassCard、GlassButton、GlassInput、GlassSelect、GlassCheckbox、GlassRadio、GlassSwitch、GlassBadge、GlassAlert、GlassTooltip、GlassModal、GlassAvatar、GlassProgress、GlassSkeleton、GlassTabs、GlassDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于仪表盘、设置面板、信息展示等场景。',
      responsibilities: [
        '提供 GlassCard 半透明毛玻璃卡片容器，支持自定义模糊强度、背景透明度、圆角大小',
        '提供 GlassButton 透明背景按钮，hover 时增强亮度和边框发光',
        '提供 GlassInput 半透明输入框，带焦点发光效果和浮动标签',
        '提供 GlassSelect 毛玻璃下拉选择器，带展开动画和选项高亮',
        '提供 GlassCheckbox 透明复选框，选中时带发光勾选标记',
        '提供 GlassRadio 透明单选框，选中时带发光圆点',
        '提供 GlassSwitch 透明开关，滑块带发光效果',
        '提供 GlassBadge 毛玻璃标签，带柔和边框和微光',
        '提供 GlassAlert 毛玻璃警告框，带图标和渐变边框',
        '提供 GlassTooltip 毛玻璃文字提示，带箭头指向',
        '提供 GlassModal 毛玻璃弹窗对话框，带遮罩层和关闭按钮',
        '提供 GlassAvatar 毛玻璃头像容器，带边框发光',
        '提供 GlassProgress 毛玻璃进度条，带流光填充动画',
        '提供 GlassSkeleton 毛玻璃骨架屏，带闪烁微光效果',
        '提供 GlassTabs 毛玻璃标签页，带底部发光指示器',
        '提供 GlassDropdown 毛玻璃下拉菜单，带展开模糊动画',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'blur', type: 'number', default: '20', desc: '背景模糊半径（px）' },
        { name: 'opacity', type: 'number', default: '0.25', desc: '背景透明度 0-1' },
        { name: 'radius', type: 'number | string', default: '20', desc: '圆角大小' },
        { name: 'border', type: 'boolean', default: 'true', desc: '是否显示边框高光' },
        { name: 'shadow', type: 'boolean', default: 'true', desc: '是否显示柔和阴影' },
      ],
      styles: [
        '背景使用 rgba 半透明 + backdrop-filter: blur()',
        '边框使用 rgba(255,255,255,0.3) 模拟玻璃边缘高光',
        '阴影使用大扩散半径的柔和阴影，模拟玻璃悬浮感',
        '文字颜色需根据背景自动调整对比度',
        '支持 hover 时轻微提升亮度和阴影',
      ],
      deliverables: [
        'Vue3 单文件组件（<script setup lang="ts">）',
        '完整的 TypeScript Props 类型定义',
        '使用示例（至少3个不同场景）',
        'CSS 变量自定义说明',
      ],
      boundaries: [
        '组件内部不处理数据请求或业务状态',
        'backdrop-filter 在部分浏览器需加 -webkit- 前缀',
        '过度使用毛玻璃会影响页面性能，建议控制同时渲染数量',
        '在 Firefox 早期版本可能不支持 backdrop-filter',
      ],
    },
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    nameZh: '赛博朋克',
    tag: 'Dark',
    tagType: 'dark',
    desc: '霓虹荧光色调搭配暗黑背景，未来科技感十足的高对比度设计。强调发光边框、扫描线、故障艺术效果。',
    colors: ['#FF00FF', '#00FFFF', '#FFFF00', '#0A0A1A', '#1A0A2E'],
    bg: 'linear-gradient(135deg, #0A0A1A 0%, #1A0A2E 100%)',
    features: ['霓虹发光文字与边框', '扫描线/故障艺术效果', '高对比度荧光配色', '科技感几何装饰', '动态闪烁动画'],
    cssSnippet: `/* 赛博朋克核心 CSS */
.cyber-card {
  background: rgba(10, 10, 26, 0.9);
  border: 1px solid #FF00FF;
  box-shadow: 0 0 10px #FF00FF, inset 0 0 20px rgba(255, 0, 255, 0.1);
  border-radius: 4px;
}

.cyber-text-glow {
  color: #00FFFF;
  text-shadow: 0 0 5px #00FFFF, 0 0 10px #00FFFF;
}

.cyber-scanline::after {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg, transparent, transparent 2px, rgba(0,255,255,0.03) 2px, rgba(0,255,255,0.03) 4px
  );
  pointer-events: none;
}`,
    prompt: {
      goal: '封装 Cyberpunk（赛博朋克） 风格的 CyberCard、CyberButton、CyberInput、CyberSelect、CyberCheckbox、CyberRadio、CyberSwitch、CyberBadge、CyberAlert、CyberTooltip、CyberModal、CyberAvatar、CyberProgress、CyberSkeleton、CyberTabs、CyberDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于科技产品、游戏界面、未来主题等场景。',
      responsibilities: [
        '提供 CyberCard 霓虹发光卡片容器，支持自定义发光颜色和脉冲动画',
        '提供 CyberButton 荧光按钮，带脉冲发光和故障闪烁效果',
        '提供 CyberInput 霓虹输入框，带扫描线光标和发光边框',
        '提供 CyberSelect 霓虹下拉选择器，带故障展开动画',
        '提供 CyberCheckbox 霓虹复选框，选中时带故障勾选动画',
        '提供 CyberRadio 霓虹单选框，选中时带发光圆点和故障效果',
        '提供 CyberSwitch 霓虹开关，滑块带发光轨迹',
        '提供 CyberBadge 霓虹标签，带闪烁和故障文字效果',
        '提供 CyberAlert 霓虹警告框，带扫描线和发光边框',
        '提供 CyberTooltip 霓虹文字提示，带发光箭头和故障闪烁',
        '提供 CyberModal 霓虹弹窗，带扫描线遮罩和故障入场动画',
        '提供 CyberAvatar 霓虹头像，带发光边框和脉冲光环',
        '提供 CyberProgress 霓虹进度条，带流光和故障条纹',
        '提供 CyberSkeleton 霓虹骨架屏，带扫描线闪烁',
        '提供 CyberTabs 霓虹标签页，带发光下划线和故障切换',
        '提供 CyberDropdown 霓虹下拉菜单，带故障展开和发光选项',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'glowColor', type: 'string', default: "'#FF00FF'", desc: '发光主色调' },
        { name: 'glitch', type: 'boolean', default: 'false', desc: '是否启用故障动画' },
        { name: 'scanline', type: 'boolean', default: 'false', desc: '是否显示扫描线' },
        { name: 'intensity', type: 'number', default: '1', desc: '发光强度倍数' },
      ],
      styles: [
        '背景使用深色（#0A0A1A ~ #1A0A2E）',
        '发光效果使用 box-shadow + text-shadow 多层叠加',
        '故障动画使用 clip-path 切片 + translate 抖动',
        '扫描线使用 repeating-linear-gradient',
        '边框使用单色发光，避免渐变',
      ],
      deliverables: [
        'Vue3 组件（Card / Text / ScanlineOverlay）',
        'CSS 关键帧动画定义',
        '主题色变量配置文件',
        '使用示例与性能注意事项',
      ],
      boundaries: [
        '发光效果会消耗 GPU，移动端需谨慎使用',
        '故障动画不适合长文本，仅用于标题/短句',
        '扫描线效果在全屏时性能开销较大',
        '避免在需要高可读性的场景使用故障效果',
      ],
    },
  },
  {
    id: 'neumorphism',
    name: 'Neumorphism',
    nameZh: '新拟态',
    tag: 'Soft',
    tagType: 'soft',
    desc: '柔和的阴影与高光塑造出浮雕般的立体感，极简而温暖。通过同色系的明暗对比创造深度。',
    colors: ['#E0E5EC', '#A3B1C6', '#D1D9E6', '#F0F3F8', '#2D3748'],
    bg: '#E0E5EC',
    features: ['双向阴影（凸出/凹陷）', '同色系柔和配色', '浮雕立体感', '极简无边框', '触摸反馈'],
    cssSnippet: `/* 新拟态核心 CSS */
.neu-card {
  background: #E0E5EC;
  border-radius: 20px;
  box-shadow: 
    8px 8px 16px #A3B1C6,
    -8px -8px 16px #FFFFFF;
}

.neu-pressed {
  box-shadow: 
    inset 4px 4px 8px #A3B1C6,
    inset -4px -4px 8px #FFFFFF;
}

.neu-button:active {
  box-shadow: 
    inset 3px 3px 6px #A3B1C6,
    inset -3px -3px 6px #FFFFFF;
}`,
    prompt: {
      goal: '封装 Neumorphism（新拟态） 风格的 NeuCard、NeuButton、NeuInput、NeuSelect、NeuCheckbox、NeuRadio、NeuSwitch、NeuBadge、NeuAlert、NeuTooltip、NeuModal、NeuAvatar、NeuProgress、NeuSkeleton、NeuTabs、NeuDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于极简工具类应用、计算器、音乐播放器等场景。',
      responsibilities: [
        '提供 NeuCard 凸起浮雕卡片容器，支持自定义阴影强度和圆角',
        '提供 NeuButton 凸起按钮，active 状态切换为凹陷按压效果',
        '提供 NeuInput 凹陷输入框，带内阴影和焦点高亮',
        '提供 NeuSelect 凹陷下拉选择器，带凸起展开面板',
        '提供 NeuCheckbox 凸起复选框，选中时凹陷并显示勾选',
        '提供 NeuRadio 凸起单选框，选中时凹陷显示圆点',
        '提供 NeuSwitch 新拟态开关，滑块切换凹凸状态',
        '提供 NeuBadge 凸起标签，带圆形或圆角矩形变体',
        '提供 NeuAlert 凸起警告框，带图标和凹陷内容区',
        '提供 NeuTooltip 凸起文字提示，带柔和阴影',
        '提供 NeuModal 新拟态弹窗，带凸起边框和凹陷内容区',
        '提供 NeuAvatar 凸起头像，带圆形阴影',
        '提供 NeuProgress 新拟态进度条，轨道凹陷、填充凸起',
        '提供 NeuSkeleton 新拟态骨架屏，带脉冲阴影动画',
        '提供 NeuTabs 新拟态标签页，选中凸起、未选中凹陷',
        '提供 NeuDropdown 新拟态下拉菜单，带凸起选项面板',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'variant', type: "'flat' | 'raised' | 'pressed'", default: "'raised'", desc: '阴影变体类型' },
        { name: 'radius', type: 'number', default: '20', desc: '圆角大小' },
        { name: 'shadowIntensity', type: 'number', default: '1', desc: '阴影强度倍数' },
        { name: 'bgColor', type: 'string', default: "'#E0E5EC'", desc: '背景色（决定阴影色系）' },
      ],
      styles: [
        '凸起效果：外阴影右下暗色 + 左上亮色',
        '凹陷效果：内阴影右下暗色 + 左上亮色',
        '背景色与阴影色必须同属一个色系',
        '圆角必须足够大（>= 16px）才能体现柔和感',
        '禁止在组件上使用边框线',
      ],
      deliverables: [
        'Vue3 组件（Card / Button / Input）',
        '阴影工具函数（根据背景色计算明暗阴影色）',
        '主题色配置文件',
        '不同背景色的适配说明',
      ],
      boundaries: [
        '新拟态在深色背景上效果不佳，仅限浅色背景',
        '阴影强度过大时会产生脏感，建议控制在合理范围',
        '与 Material Design 的 elevation 不可混用',
        '可访问性较差，需确保内容对比度达标',
      ],
    },
  },
  {
    id: 'liquid-glass',
    name: 'Liquid Glass',
    nameZh: '液态玻璃',
    tag: 'Dark',
    tagType: 'dark',
    desc: '水滴玻璃质感——多层渐变叠加、高光弧线与双色边框，比传统玻璃拟态更具流动感和立体感。',
    colors: ['#7B68EE', '#9B82F0', '#1a2f23', '#2d4a3e', '#FFFFFF'],
    bg: 'linear-gradient(135deg, #1a2f23 0%, #2d4a3e 100%)',
    features: ['多层渐变叠加', '高光弧线反射', '双色边框', '液态流动感', '深度层次感'],
    cssSnippet: `/* 液态玻璃核心 CSS */
.liquid-card {
  background: linear-gradient(
    135deg,
    rgba(123, 104, 238, 0.15) 0%,
    rgba(155, 130, 240, 0.08) 50%,
    rgba(123, 104, 238, 0.15) 100%
  );
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-top: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 24px;
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
}

.liquid-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    ellipse at 30% 20%,
    rgba(255, 255, 255, 0.15) 0%,
    transparent 50%
  );
  pointer-events: none;
}`,
    prompt: {
      goal: '封装 Liquid Glass（液态玻璃） 风格的 LiquidCard、LiquidButton、LiquidInput、LiquidSelect、LiquidCheckbox、LiquidRadio、LiquidSwitch、LiquidBadge、LiquidAlert、LiquidTooltip、LiquidModal、LiquidAvatar、LiquidProgress、LiquidSkeleton、LiquidTabs、LiquidDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于高端产品展示、会员中心、奢侈品电商等场景。',
      responsibilities: [
        '提供 LiquidCard 水滴玻璃卡片，带多层渐变叠加和高光弧线',
        '提供 LiquidButton 流光按钮，hover 时光线沿边缘流动',
        '提供 LiquidInput 液态输入框，带玻璃质感边框和焦点涟漪',
        '提供 LiquidSelect 液态下拉选择器，带水滴展开动画',
        '提供 LiquidCheckbox 液态复选框，选中时带光泽扩散',
        '提供 LiquidRadio 液态单选框，选中时带高光圆点',
        '提供 LiquidSwitch 液态开关，滑块带水滴光泽',
        '提供 LiquidBadge 水滴标签，带双色边框和光泽反射',
        '提供 LiquidAlert 液态警告框，带流光边框和渐变背景',
        '提供 LiquidTooltip 液态文字提示，带玻璃质感箭头',
        '提供 LiquidModal 高级液态弹窗，带玻璃遮罩和流动入场动画',
        '提供 LiquidAvatar 液态头像，带水滴边框和光泽反射',
        '提供 LiquidProgress 液态进度条，带流光填充和光泽轨道',
        '提供 LiquidSkeleton 液态骨架屏，带微光流动效果',
        '提供 LiquidTabs 液态标签页，带光泽指示器和流动切换',
        '提供 LiquidDropdown 液态下拉菜单，带水滴展开和光泽选项',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'tint', type: 'string', default: "'#7B68EE'", desc: '玻璃色调' },
        { name: 'highlight', type: 'boolean', default: 'true', desc: '是否显示高光弧线' },
        { name: 'borderGlow', type: 'boolean', default: 'true', desc: '是否启用边框发光' },
        { name: 'depth', type: 'number', default: '2', desc: '深度层次感（1-3）' },
      ],
      styles: [
        '使用多层 linear-gradient 叠加创造玻璃厚度感',
        '高光使用 radial-gradient 定位在左上角',
        '边框使用双色（上边框更亮，下边框更暗）',
        '阴影使用多层叠加创造悬浮深度',
        '支持 hover 时光线流动效果',
      ],
      deliverables: [
        'Vue3 高级卡片组件',
        'CSS 伪元素高光效果实现',
        '深度层级配置方案',
        '性能优化建议（减少重绘）',
      ],
      boundaries: [
        '多层渐变在低端设备上可能有性能问题',
        '高光效果需要精确的定位计算',
        '不适合在小尺寸元素上使用',
        '背景需要有足够对比度才能体现玻璃效果',
      ],
    },
  },
  {
    id: 'material',
    name: 'Material Design',
    nameZh: 'Material 3',
    tag: 'Light',
    tagType: 'light',
    desc: '介于扁平与拟物之间，通过层级、阴影和动画模拟纸张和墨水的物理世界。Google 官方设计系统。',
    colors: ['#6750A4', '#EADDFF', '#FFFBFE', '#E7E0EC', '#B3261E'],
    bg: '#FFFBFE',
    features: ['Elevation 阴影层级', '涟漪点击反馈', '纸张层级隐喻', '状态层叠加', '动态色彩系统'],
    cssSnippet: `/* Material 3 核心 CSS */
.material-card {
  background: #FFFBFE;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
  transition: box-shadow 0.3s;
}

.material-card:hover {
  box-shadow: 0 4px 6px rgba(0,0,0,0.15), 0 2px 4px rgba(0,0,0,0.12);
}

.material-ripple {
  position: relative;
  overflow: hidden;
}

.material-ripple::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  background: rgba(103, 80, 164, 0.2);
  transform: scale(0);
  animation: ripple 0.6s linear;
}

@keyframes ripple {
  to { transform: scale(4); opacity: 0; }
}`,
    prompt: {
      goal: '封装 Material Design 3 风格的 MdCard、MdButton、MdInput、MdSelect、MdCheckbox、MdRadio、MdSwitch、MdBadge、MdAlert、MdTooltip、MdModal、MdAvatar、MdProgress、MdSkeleton、MdTabs、MdDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于Android/Web 跨平台应用等场景。',
      responsibilities: [
        '提供 MdCard Material 卡片，支持 Elevation 阴影系统（0-5级）',
        '提供 MdButton Material 按钮，带 Ripple 涟漪点击反馈',
        '提供 MdInput Material 输入框，带浮动标签和状态层动画',
        '提供 MdSelect Material 下拉选择器，带菜单展开动画',
        '提供 MdCheckbox Material 复选框，带选中动画和状态色',
        '提供 MdRadio Material 单选框，带选中涟漪和状态色',
        '提供 MdSwitch Material 开关，带滑块动画和状态色',
        '提供 MdBadge Material 标签（Chip），支持选中/删除/图标',
        '提供 MdAlert Material 警告提示（Banner），带操作按钮',
        '提供 MdTooltip Material 文字提示，带标准圆角和阴影',
        '提供 MdModal Material 对话框，带标准标题/内容/操作区布局',
        '提供 MdAvatar Material 头像，支持图片/文字/图标变体',
        '提供 MdProgress Material 进度条，带线性/环形/不确定动画',
        '提供 MdSkeleton Material 骨架屏，带波浪 shimmer 动画',
        '提供 MdTabs Material 标签页，带滑动指示器和滚动支持',
        '提供 MdDropdown Material 下拉菜单，带级联选择和分组',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'elevation', type: 'number', default: '1', desc: '阴影层级 0-5' },
        { name: 'ripple', type: 'boolean', default: 'true', desc: '是否启用涟漪效果' },
        { name: 'stateLayer', type: 'boolean', default: 'true', desc: '是否显示状态层' },
        { name: 'colorScheme', type: 'string', default: "'baseline'", desc: '配色方案' },
      ],
      styles: [
        '严格使用 Material 3 的配色 token',
        '阴影使用 Material 标准 elevation 值',
        '涟漪效果使用伪元素 + scale 动画',
        '状态层使用半透明主色叠加',
        '圆角遵循 Material 形状规范',
      ],
      deliverables: [
        'Vue3 组件集（Card / Button / Fab / Chip）',
        'Elevation 工具类 CSS',
        '涟漪效果指令/directive',
        'Material 3 Token 变量文件',
      ],
      boundaries: [
        '必须严格遵循 Material 3 规范，不可随意调整',
        '涟漪效果在触摸设备体验更好，桌面端可减弱',
        '状态层颜色需根据背景色动态计算',
        '动态色彩系统需要额外的主题配置',
      ],
    },
  },
  {
    id: 'apple',
    name: 'Apple HIG',
    nameZh: '苹果 HIG',
    tag: 'Light',
    tagType: 'light',
    desc: 'iOS/macOS 原生设计语言——圆角毛玻璃、弹性动画、清晰信息层级。强调内容的呼吸感和精致细节。',
    colors: ['#007AFF', '#34C759', '#FF3B30', '#FF9500', '#AF52DE'],
    bg: '#F2F2F7',
    features: ['大圆角设计', ' vibrancy 毛玻璃', '弹性动画曲线', '系统字体排版', '清晰信息层级'],
    cssSnippet: `/* Apple HIG 核心 CSS */
.apple-card {
  background: #FFFFFF;
  border-radius: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.apple-blur {
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
}

.apple-button {
  background: #007AFF;
  color: white;
  border-radius: 10px;
  padding: 12px 24px;
  font-weight: 600;
  transition: transform 0.2s cubic-bezier(0.25, 0.1, 0.25, 1), opacity 0.2s;
}

.apple-button:active {
  transform: scale(0.96);
  opacity: 0.9;
}`,
    prompt: {
      goal: '封装 Apple HIG 风格的 AppleCard、AppleButton、AppleInput、AppleSelect、AppleCheckbox、AppleRadio、AppleSwitch、AppleBadge、AppleAlert、AppleTooltip、AppleModal、AppleAvatar、AppleProgress、AppleSkeleton、AppleTabs、AppleDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于iOS/macOS 生态应用等场景。',
      responsibilities: [
        '提供 AppleCard 大圆角卡片（>=16px），带柔和阴影和分组标题',
        '提供 AppleButton 圆角按钮，带 scale(0.96) 弹性点击反馈',
        '提供 AppleInput 圆角输入框，带清除按钮和焦点边框',
        '提供 AppleSelect 圆角下拉选择器，带分组和搜索',
        '提供 AppleCheckbox 圆角复选框，带弹性选中动画',
        '提供 AppleRadio 圆角单选框，带弹性选中动画',
        '提供 AppleSwitch iOS 风格开关，带弹性滑块动画',
        '提供 AppleBadge 圆角标签，带背景色和文字色配置',
        '提供 AppleAlert 圆角警告框，带图标和操作按钮',
        '提供 AppleTooltip 圆角文字提示，带 Vibrancy 背景',
        '提供 AppleModal 底部弹窗（Sheet），带拖拽关闭手势',
        '提供 AppleAvatar 圆角头像，支持圆形/圆角矩形',
        '提供 AppleProgress 圆角进度条，带弹性填充动画',
        '提供 AppleSkeleton 圆角骨架屏，带渐变 shimmer',
        '提供 AppleTabs 分段控制器（Segmented Control），带弹性切换',
        '提供 AppleDropdown 圆角下拉菜单，带分组和搜索',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'cornerRadius', type: 'number', default: '20', desc: '圆角大小' },
        { name: 'vibrancy', type: 'boolean', default: 'false', desc: '是否启用 vibrancy 效果' },
        { name: 'spring', type: 'boolean', default: 'true', desc: '是否使用弹性动画' },
        { name: 'hierarchy', type: "'primary' | 'secondary' | 'tertiary'", default: "'primary'", desc: '信息层级' },
      ],
      styles: [
        '圆角必须足够大，体现苹果风格的柔和感',
        '毛玻璃使用 backdrop-filter + 半透明白',
        '动画使用 cubic-bezier(0.25, 0.1, 0.25, 1) 或 spring',
        '按钮点击使用 scale(0.96) 弹性反馈',
        '阴影极其柔和，几乎不可见但提供深度',
      ],
      deliverables: [
        'Vue3 组件集（Card / Button / List / Sheet）',
        '弹性动画工具函数',
        'Vibrancy 效果 CSS 类',
        'HIG 间距和排版规范文档',
      ],
      boundaries: [
        'Vibrancy 效果在非苹果设备上可能表现不一致',
        '大圆角在小尺寸元素上可能显得不协调',
        '弹性动画不适合所有交互场景',
        'SF Pro 字体需要额外加载或授权',
      ],
    },
  },
  {
    id: 'brutalism',
    name: 'Neo-Brutalism',
    nameZh: '新粗野主义',
    tag: 'Bold',
    tagType: 'bold',
    desc: '大胆边框、高对比色彩、几何趣味——打破常规的粗野主义美学。强调原始、未加工的设计感。',
    colors: ['#FF3333', '#3366FF', '#FFD700', '#33CC33', '#1A1A1A'],
    bg: '#FAFAF0',
    features: ['粗黑实线边框', '高饱和对比色', '硬阴影偏移', '几何形状组合', '无抗锯齿字体'],
    cssSnippet: `/* 新粗野主义核心 CSS */
.brutal-card {
  background: #FFFFFF;
  border: 3px solid #1A1A1A;
  border-radius: 0;
  box-shadow: 6px 6px 0 #1A1A1A;
  transition: transform 0.1s, box-shadow 0.1s;
}

.brutal-card:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0 #1A1A1A;
}

.brutal-button {
  background: #FF3333;
  color: #FFFFFF;
  border: 3px solid #1A1A1A;
  box-shadow: 4px 4px 0 #1A1A1A;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.brutal-button:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 #1A1A1A;
}`,
    prompt: {
      goal: '封装 Neo-Brutalism（新粗野主义） 风格的 BrutalCard、BrutalButton、BrutalInput、BrutalSelect、BrutalCheckbox、BrutalRadio、BrutalSwitch、BrutalBadge、BrutalAlert、BrutalTooltip、BrutalModal、BrutalAvatar、BrutalProgress、BrutalSkeleton、BrutalTabs、BrutalDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于创意品牌、艺术项目、反主流设计等场景。',
      responsibilities: [
        '提供 BrutalCard 粗黑实线边框卡片，带硬阴影偏移',
        '提供 BrutalButton 高饱和色按钮，hover 时阴影增大、位置偏移',
        '提供 BrutalInput 粗线输入框，无圆角，带粗边框',
        '提供 BrutalSelect 粗边框下拉选择器，带硬阴影展开面板',
        '提供 BrutalCheckbox 粗线复选框，选中时显示粗勾选',
        '提供 BrutalRadio 粗线单选框，选中时显示实心圆点',
        '提供 BrutalSwitch 粗线开关，滑块为实心方块',
        '提供 BrutalBadge 几何形状标签，带粗边框和高对比色',
        '提供 BrutalAlert 醒目警告框，带粗边框和高对比配色',
        '提供 BrutalTooltip 粗边框文字提示，无圆角',
        '提供 BrutalModal 粗野弹窗，带粗边框和醒目标题',
        '提供 BrutalAvatar 粗边框头像，带硬阴影',
        '提供 BrutalProgress 粗线进度条，带高饱和填充色',
        '提供 BrutalSkeleton 粗线骨架屏，带方块闪烁',
        '提供 BrutalTabs 粗线标签页，带硬阴影指示器',
        '提供 BrutalDropdown 粗边框下拉菜单，带硬阴影选项',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'borderWidth', type: 'number', default: '3', desc: '边框粗细（px）' },
        { name: 'shadowOffset', type: 'number', default: '6', desc: '阴影偏移量' },
        { name: 'accentColor', type: 'string', default: "'#FF3333'", desc: '强调色' },
        { name: 'uppercase', type: 'boolean', default: 'true', desc: '文字是否大写' },
      ],
      styles: [
        '边框使用纯黑色实线，无圆角或极小圆角',
        '阴影使用纯色偏移，无模糊（box-shadow: x y 0 color）',
        '颜色使用高饱和对比色（红/蓝/黄/绿）',
        '文字使用粗体 + 大写 + 字间距',
        'hover 时阴影增大，点击时阴影缩小',
      ],
      deliverables: [
        'Vue3 组件（Card / Button / Badge / Alert）',
        '硬阴影工具类',
        '高饱和配色方案',
        '粗野主义排版规范',
      ],
      boundaries: [
        '不适合需要精致感的商业产品',
        '高对比色可能对视觉敏感用户不友好',
        '硬阴影在小尺寸元素上效果有限',
        '与传统 UI 组件混用会产生冲突',
      ],
    },
  },
  {
    id: 'fluent',
    name: 'Fluent Design',
    nameZh: '微软 Fluent',
    tag: 'Light',
    tagType: 'light',
    desc: '亚克力模糊质感、深度光照、自然的动画反馈——Windows 11 设计语言。强调光线和材质的真实感。',
    colors: ['#60CDFF', '#0099FF', '#7A5DD0', '#4CC2A1', '#F7630C'],
    bg: '#F3F3F3',
    features: ['Acrylic 亚克力材质', 'Reveal 光照效果', 'Connected 动画', '深度层级系统', '圆角几何'],
    cssSnippet: `/* Fluent Design 核心 CSS */
.fluent-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(30px) saturate(125%);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.fluent-reveal {
  position: relative;
  overflow: hidden;
}

.fluent-reveal::before {
  content: '';
  position: absolute;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(96, 205, 255, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 0.3s;
}

.fluent-reveal:hover::before {
  opacity: 1;
}`,
    prompt: {
      goal: '封装 Fluent Design 风格的 FluentCard、FluentButton、FluentInput、FluentSelect、FluentCheckbox、FluentRadio、FluentSwitch、FluentBadge、FluentAlert、FluentTooltip、FluentModal、FluentAvatar、FluentProgress、FluentSkeleton、FluentTabs、FluentDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于Windows 应用和跨平台产品等场景。',
      responsibilities: [
        '提供 FluentCard 亚克力模糊卡片，支持噪点纹理和深度层级',
        '提供 FluentButton 光照按钮，带 Reveal 鼠标跟随高亮效果',
        '提供 FluentInput 亚克力输入框，带焦点光照和边框动画',
        '提供 FluentSelect 亚克力下拉选择器，带展开光照效果',
        '提供 FluentCheckbox 亚克力复选框，选中时带光照勾选',
        '提供 FluentRadio 亚克力单选框，选中时带光照圆点',
        '提供 FluentSwitch 亚克力开关，滑块带光照轨迹',
        '提供 FluentBadge 亚克力标签，带背景模糊和文字高亮',
        '提供 FluentAlert 亚克力警告框，带光照边框和图标',
        '提供 FluentTooltip 亚克力文字提示，带 Reveal 光照箭头',
        '提供 FluentModal 亚克力弹窗，带内容对话框和光照遮罩',
        '提供 FluentAvatar 亚克力头像，带模糊背景和光照边框',
        '提供 FluentProgress 亚克力进度条，带流光和深度层级',
        '提供 FluentSkeleton 亚克力骨架屏，带噪点纹理 shimmer',
        '提供 FluentTabs 亚克力标签页，带光照指示器',
        '提供 FluentDropdown 亚克力下拉菜单，带 Reveal 光照选项',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'acrylic', type: 'boolean', default: 'true', desc: '是否启用亚克力效果' },
        { name: 'reveal', type: 'boolean', default: 'true', desc: '是否启用光照效果' },
        { name: 'connected', type: 'boolean', default: 'false', desc: '是否启用连接动画' },
        { name: 'tintColor', type: 'string', default: "'#60CDFF'", desc: '材质色调' },
      ],
      styles: [
        'Acrylic 使用多层 backdrop-filter + 噪点纹理',
        'Reveal 使用 radial-gradient 跟随鼠标',
        'Connected 动画使用 FLIP 技术',
        '圆角使用 8px 标准值',
        '阴影使用 Fluent 标准 elevation',
      ],
      deliverables: [
        'Vue3 组件（Card / Button / NavigationView）',
        'Acrylic 材质 CSS 类',
        'Reveal 光照指令',
        'Connected 动画工具',
      ],
      boundaries: [
        'Acrylic 效果在低端设备上性能开销大',
        'Reveal 效果需要鼠标事件监听',
        'Connected 动画需要精确的 DOM 测量',
        '亚克力效果在纯色背景上不明显',
      ],
    },
  },
  {
    id: 'zen',
    name: 'Zen / Wabi-sabi',
    nameZh: '和风侘寂',
    tag: 'Warm',
    tagType: 'warm',
    desc: '暖色调、自然肌理、留白美学——日本侘寂与现代 UI 的融合。强调不完美之美和时间的痕迹。',
    colors: ['#B8865F', '#D4A574', '#5A8A6A', '#C04040', '#8B7355'],
    bg: '#F5F0EB',
    features: ['暖土色调', '自然肌理纹理', '大量留白', '手写风格字体', '不对称布局'],
    cssSnippet: `/* 和风侘寂核心 CSS */
.zen-card {
  background: #F5F0EB;
  border: 1px solid #D4C4B0;
  border-radius: 4px;
  padding: 32px;
  position: relative;
}

.zen-card::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 8px;
  right: 8px;
  bottom: 8px;
  border: 1px solid rgba(184, 134, 95, 0.2);
  border-radius: 2px;
  pointer-events: none;
}

.zen-text {
  color: #5C4033;
  font-family: 'Noto Serif SC', serif;
  line-height: 2;
  letter-spacing: 0.05em;
}

.zen-ink-line {
  height: 1px;
  background: linear-gradient(90deg, transparent, #8B7355, transparent);
  margin: 24px 0;
}`,
    prompt: {
      goal: '封装 Zen/Wabi-sabi（和风侘寂） 风格的 ZenCard、ZenButton、ZenInput、ZenSelect、ZenCheckbox、ZenRadio、ZenSwitch、ZenBadge、ZenAlert、ZenTooltip、ZenModal、ZenAvatar、ZenProgress、ZenSkeleton、ZenTabs、ZenDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于茶文化、手工艺品、冥想类应用等场景。',
      responsibilities: [
        '提供 ZenCard 留白卡片，带内边框、充足内边距和不对称布局',
        '提供 ZenButton 素雅按钮，带细边框和 hover 水墨扩散效果',
        '提供 ZenInput 极简输入框，带底部细线和浮动标签',
        '提供 ZenSelect 素雅下拉选择器，带淡入展开和细线分隔',
        '提供 ZenCheckbox 素雅复选框，选中时带手绘风格勾选',
        '提供 ZenRadio 素雅单选框，选中时带柔和圆点',
        '提供 ZenSwitch 素雅开关，滑块为圆形带柔和过渡',
        '提供 ZenBadge 素雅标签，带细边框和手写字体风格',
        '提供 ZenAlert 素雅警告框，带水墨风格图标和留白',
        '提供 ZenTooltip 素雅文字提示，带淡入和细线箭头',
        '提供 ZenModal 禅意弹窗，带淡入动画和大量留白',
        '提供 ZenAvatar 素雅头像，带细线边框和自然色',
        '提供 ZenProgress 素雅进度条，带渐变填充和留白',
        '提供 ZenSkeleton 素雅骨架屏，带淡入淡出微光',
        '提供 ZenTabs 禅意标签页，带细线指示器和不对称布局',
        '提供 ZenDropdown 素雅下拉菜单，带淡入选项和留白',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'warmth', type: 'number', default: '1', desc: '暖色调强度' },
        { name: 'texture', type: 'boolean', default: 'false', desc: '是否显示肌理纹理' },
        { name: 'asymmetric', type: 'boolean', default: 'true', desc: '是否使用不对称布局' },
        { name: 'inkStyle', type: 'boolean', default: 'false', desc: '是否使用水墨风格' },
      ],
      styles: [
        '配色使用暖土色（陶土/沙/木/竹）',
        '留白要充足，元素之间保持呼吸感',
        '边框使用极细线或虚线',
        '文字使用衬线字体，行高较大',
        '允许元素有轻微的不对齐',
      ],
      deliverables: [
        'Vue3 组件（Card / Text / Divider / Container）',
        '暖色调配色方案',
        '肌理纹理背景 CSS',
        '留白间距规范',
      ],
      boundaries: [
        '不适合信息密度高的应用场景',
        '暖色调在冷色主题中可能显得突兀',
        '大量留白会占用更多屏幕空间',
        '衬线字体在屏幕上可读性需谨慎测试',
      ],
    },
  },
  {
    id: 'dark',
    name: 'Dark Premium',
    nameZh: '深色高级',
    tag: 'Dark',
    tagType: 'dark',
    desc: '深邃暗夜背景搭配紫色渐变发光质感——高级深色模式的完美呈现。强调精致的光影和层次感。',
    colors: ['#6C63FF', '#FF6B9D', '#00D2FF', '#2ECC71', '#FFB347'],
    bg: '#0D0D12',
    features: ['深邃暗夜背景', '紫色渐变发光', '精细的光影层次', '高级质感材质', '微光点缀'],
    cssSnippet: `/* 深色高级核心 CSS */
.dark-premium-card {
  background: linear-gradient(145deg, #1a1a2e 0%, #16213e 100%);
  border: 1px solid rgba(108, 99, 255, 0.2);
  border-radius: 16px;
  box-shadow: 
    0 4px 24px rgba(0, 0, 0, 0.4),
    0 0 0 1px rgba(108, 99, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.dark-premium-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(108, 99, 255, 0.5), transparent);
}

.dark-premium-glow {
  color: #6C63FF;
  text-shadow: 0 0 10px rgba(108, 99, 255, 0.5), 0 0 20px rgba(108, 99, 255, 0.3);
}`,
    prompt: {
      goal: '封装 Dark Premium（深色高级） 风格的 DarkCard、DarkButton、DarkInput、DarkSelect、DarkCheckbox、DarkRadio、DarkSwitch、DarkBadge、DarkAlert、DarkTooltip、DarkModal、DarkAvatar、DarkProgress、DarkSkeleton、DarkTabs、DarkDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于高端 SaaS、数据可视化、夜间模式等场景。',
      responsibilities: [
        '提供 DarkCard 深邃渐变卡片，带顶部高光边框和多层阴影',
        '提供 DarkButton 发光按钮，带多层阴影叠加和 hover 光晕',
        '提供 DarkInput 暗色输入框，带发光边框和焦点光效',
        '提供 DarkSelect 暗色下拉选择器，带发光展开和选项高亮',
        '提供 DarkCheckbox 暗色复选框，选中时带发光勾选',
        '提供 DarkRadio 暗色单选框，选中时带发光圆点',
        '提供 DarkSwitch 发光开关，滑块带紫色/蓝色渐变发光',
        '提供 DarkBadge 微光标签，带渐变文字和发光边框',
        '提供 DarkAlert 深邃警告框，带发光边框和微光图标',
        '提供 DarkTooltip 微光文字提示，带发光箭头和渐变',
        '提供 DarkModal 深邃弹窗，带暗色遮罩和发光边框',
        '提供 DarkAvatar 深邃头像，带发光边框和微光光环',
        '提供 DarkProgress 发光进度条，带流光填充和微光轨道',
        '提供 DarkSkeleton 深邃骨架屏，带微光扫过动画',
        '提供 DarkTabs 深邃标签页，带发光指示器和微光切换',
        '提供 DarkDropdown 暗色下拉菜单，带发光选项和微光展开',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'glowColor', type: 'string', default: "'#6C63FF'", desc: '发光主色调' },
        { name: 'depth', type: 'number', default: '2', desc: '光影深度层级' },
        { name: 'shimmer', type: 'boolean', default: 'false', desc: '是否启用微光扫过效果' },
        { name: 'borderGlow', type: 'boolean', default: 'true', desc: '是否启用边框微光' },
      ],
      styles: [
        '背景使用深蓝/深紫渐变，避免纯黑',
        '发光使用 text-shadow 和 box-shadow 多层叠加',
        '顶部边框使用渐变高光模拟光源',
        '阴影使用多层叠加创造深度',
        '支持微光扫过动画（shimmer）',
      ],
      deliverables: [
        'Vue3 组件（Card / Button / Input / Badge / Modal / Switch）',
        '发光效果工具类',
        '深色模式配色方案',
        '光影层次配置',
      ],
      boundaries: [
        '发光效果在亮色环境下效果不佳',
        '多层阴影会影响渲染性能',
        '微光动画不适合静态截图场景',
        '需要确保文字对比度符合可访问性标准',
      ],
    },
  },
  {
    id: 'synthwave',
    name: 'Synthwave',
    nameZh: '合成波复古',
    tag: 'Neon',
    tagType: 'neon',
    desc: '80年代霓虹复古——紫粉色调、发光边框、复古网格与合成波美学。充满怀旧未来主义氛围。',
    colors: ['#FF00FF', '#00FFFF', '#9B30FF', '#FF6B35', '#FFFF00'],
    bg: '#1A0533',
    features: ['80年代霓虹配色', '复古网格背景', '发光文字效果', '扫描线效果', '渐变色条'],
    cssSnippet: `/* 合成波复古核心 CSS */
.synth-card {
  background: rgba(26, 5, 51, 0.9);
  border: 2px solid #FF00FF;
  border-radius: 8px;
  box-shadow: 0 0 15px rgba(255, 0, 255, 0.4), inset 0 0 15px rgba(255, 0, 255, 0.1);
}

.synth-grid-bg {
  background-image: 
    linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 40px 40px;
}

.synth-text {
  color: #00FFFF;
  text-shadow: 
    0 0 5px #00FFFF,
    0 0 10px #00FFFF,
    0 0 20px #00FFFF,
    0 0 40px rgba(0, 255, 255, 0.5);
  font-family: 'Courier New', monospace;
  letter-spacing: 2px;
}`,
    prompt: {
      goal: '封装 Synthwave（合成波复古） 风格的 SynthCard、SynthButton、SynthInput、SynthSelect、SynthCheckbox、SynthRadio、SynthSwitch、SynthBadge、SynthAlert、SynthTooltip、SynthModal、SynthAvatar、SynthProgress、SynthSkeleton、SynthTabs、SynthDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于音乐应用、游戏、复古主题项目等场景。',
      responsibilities: [
        '提供 SynthCard 霓虹渐变卡片，带发光边框和复古网格背景',
        '提供 SynthButton 发光按钮，带 hover 脉冲和渐变色条',
        '提供 SynthInput 霓虹输入框，带扫描线光标和发光边框',
        '提供 SynthSelect 霓虹下拉选择器，带复古展开和发光选项',
        '提供 SynthCheckbox 霓虹复选框，选中时带发光勾选和扫描线',
        '提供 SynthRadio 霓虹单选框，选中时带发光圆点',
        '提供 SynthSwitch 霓虹开关，滑块带发光轨迹和渐变色',
        '提供 SynthBadge 霓虹标签，带闪烁效果和渐变文字',
        '提供 SynthAlert 霓虹警告框，带扫描线和发光边框',
        '提供 SynthTooltip 霓虹文字提示，带发光箭头和扫描线',
        '提供 SynthModal 复古弹窗，带网格背景和霓虹边框',
        '提供 SynthAvatar 霓虹头像，带发光边框和复古滤镜',
        '提供 SynthProgress 霓虹进度条，带流光填充和扫描线',
        '提供 SynthSkeleton 复古骨架屏，带网格闪烁和霓虹微光',
        '提供 SynthTabs 霓虹标签页，带发光下划线和渐变切换',
        '提供 SynthDropdown 霓虹下拉菜单，带网格背景和发光选项',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'neonColor', type: 'string', default: "'#FF00FF'", desc: '霓虹主色调' },
        { name: 'grid', type: 'boolean', default: 'true', desc: '是否显示网格背景' },
        { name: 'scanline', type: 'boolean', default: 'false', desc: '是否启用扫描线' },
        { name: 'retroFont', type: 'boolean', default: 'true', desc: '是否使用复古字体' },
      ],
      styles: [
        '配色使用紫/粉/青/黄的霓虹组合',
        '网格背景使用半透明白色线',
        '发光使用多层 text-shadow 叠加',
        '字体使用等宽或像素风格',
        '支持渐变色条装饰',
      ],
      deliverables: [
        'Vue3 组件（Card / Text / GridBg / Equalizer）',
        '霓虹发光工具类',
        '复古网格背景 CSS',
        '合成波配色方案',
      ],
      boundaries: [
        '霓虹效果在日间模式下几乎不可见',
        '多层发光会显著影响性能',
        '复古字体可读性较差，仅用于装饰',
        '不适合需要严肃感的商业场景',
      ],
    },
  },
  {
    id: 'terra',
    name: 'Terra',
    nameZh: '大地色系',
    tag: 'Warm',
    tagType: 'warm',
    desc: '陶土红、鼠尾草绿、沙漠沙色——来自西南大地的温暖自然色彩。强调有机、朴实、温暖。',
    colors: ['#C0583A', '#8FAA7A', '#D4B896', '#C49A4A', '#9B6B5A'],
    bg: '#F5E8D8',
    features: ['陶土红/沙色/鼠尾草绿', '有机曲线形状', '自然纹理', '温暖渐变', '手工质感'],
    cssSnippet: `/* 大地色系核心 CSS */
.terra-card {
  background: #F5E8D8;
  border: 1px solid #D4B896;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(192, 88, 58, 0.1);
}

.terra-button {
  background: #C0583A;
  color: #FFF8F0;
  border-radius: 24px;
  padding: 12px 28px;
  font-weight: 600;
  transition: all 0.3s;
}

.terra-button:hover {
  background: #A0482E;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(192, 88, 58, 0.3);
}

.terra-sage { color: #8FAA7A; }
.terra-clay { color: #C0583A; }
.terra-sand { color: #D4B896; }`,
    prompt: {
      goal: '封装 Terra（大地色系） 风格的 TerraCard、TerraButton、TerraInput、TerraSelect、TerraCheckbox、TerraRadio、TerraSwitch、TerraBadge、TerraAlert、TerraTooltip、TerraModal、TerraAvatar、TerraProgress、TerraSkeleton、TerraTabs、TerraDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于生活方式、环保、手工艺类应用等场景。',
      responsibilities: [
        '提供 TerraCard 陶土色卡片，带有机曲线和自然纹理',
        '提供 TerraButton 自然色按钮，带纹理效果和 hover 变色',
        '提供 TerraInput 大地色输入框，带自然边框和焦点效果',
        '提供 TerraSelect 自然下拉选择器，带有机展开和纹理选项',
        '提供 TerraCheckbox 自然复选框，选中时带叶形勾选标记',
        '提供 TerraRadio 自然单选框，选中时带有机圆点',
        '提供 TerraSwitch 自然开关，滑块带有机形状',
        '提供 TerraBadge 植物风格标签，带叶形图标和自然色',
        '提供 TerraAlert 大地色警告框，带自然纹理和有机图标',
        '提供 TerraTooltip 自然文字提示，带有机箭头',
        '提供 TerraModal 大地色弹窗，带自然过渡动画',
        '提供 TerraAvatar 自然头像，带有机边框和纹理背景',
        '提供 TerraProgress 自然进度条，带有机填充和纹理轨道',
        '提供 TerraSkeleton 大地色骨架屏，带纹理闪烁',
        '提供 TerraTabs 自然标签页，带有机指示器和曲线切换',
        '提供 TerraDropdown 自然下拉菜单，带有机选项和纹理',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'earthTone', type: "'clay' | 'sage' | 'sand' | 'ochre'", default: "'clay'", desc: '大地色调' },
        { name: 'organic', type: 'boolean', default: 'true', desc: '是否使用有机形状' },
        { name: 'texture', type: 'boolean', default: 'false', desc: '是否显示纹理' },
        { name: 'warmShadow', type: 'boolean', default: 'true', desc: '是否使用暖色阴影' },
      ],
      styles: [
        '配色使用陶土红、鼠尾草绿、沙色、赭石',
        '圆角使用较大值（>= 16px）体现柔和',
        '阴影使用暖色调（红/橙）',
        '文字使用深棕色而非纯黑',
        '支持有机曲线边框',
      ],
      deliverables: [
        'Vue3 组件（Card / Button / Badge / Container）',
        '大地色系配色方案',
        '有机形状 CSS 类',
        '自然纹理背景',
      ],
      boundaries: [
        '大地色在冷色主题中不协调',
        '有机形状需要 clip-path 支持',
        '暖色阴影在白色背景上不明显',
        '纹理背景会增加文件大小',
      ],
    },
  },
  {
    id: 'kawaii',
    name: 'Kawaii',
    nameZh: '可爱风',
    tag: 'Sweet',
    tagType: 'sweet',
    desc: '粉嫩马卡龙色系、超圆润边角、俏皮弹性动画——让界面甜起来！强调萌系和愉悦感。',
    colors: ['#FF8FAB', '#C084FC', '#7EC8E3', '#7ED7AD', '#FDE68A'],
    bg: '#FFF5F9',
    features: ['马卡龙粉嫩配色', '超圆润边角', '弹性动画', '可爱图标装饰', '渐变糖果色'],
    cssSnippet: `/* 可爱风核心 CSS */
.kawaii-card {
  background: linear-gradient(135deg, #FFF5F9 0%, #FFF0F5 100%);
  border: 2px solid #FF8FAB;
  border-radius: 24px;
  box-shadow: 0 4px 16px rgba(255, 143, 171, 0.2);
}

.kawaii-button {
  background: linear-gradient(135deg, #FF8FAB, #C084FC);
  color: white;
  border: none;
  border-radius: 24px;
  padding: 12px 28px;
  font-weight: 700;
  font-size: 1rem;
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.kawaii-button:hover {
  transform: scale(1.05) rotate(-2deg);
  box-shadow: 0 6px 20px rgba(255, 143, 171, 0.4);
}

.kawaii-button:active {
  transform: scale(0.95);
}`,
    prompt: {
      goal: '封装 Kawaii（可爱风） 风格的 KawaiiCard、KawaiiButton、KawaiiInput、KawaiiSelect、KawaiiCheckbox、KawaiiRadio、KawaiiSwitch、KawaiiBadge、KawaiiAlert、KawaiiTooltip、KawaiiModal、KawaiiAvatar、KawaiiProgress、KawaiiSkeleton、KawaiiTabs、KawaiiDropdown 等16个基础组件，统一覆盖 Card、Button、Input、Select、Checkbox、Radio、Switch、Badge、Alert、Tooltip、Modal、Avatar、Progress、Skeleton、Tabs、Dropdown，适用于社交应用、儿童产品、女性向产品等场景。',
      responsibilities: [
        '提供 KawaiiCard 超圆润卡片（>=20px圆角），带阴影和装饰边框',
        '提供 KawaiiButton 萌系按钮，带图标和弹性 bounce 动画',
        '提供 KawaiiInput 圆润输入框，带表情图标和焦点发光',
        '提供 KawaiiSelect 萌系下拉选择器，带弹性展开和表情选项',
        '提供 KawaiiCheckbox 萌系复选框，选中时带弹性勾选动画',
        '提供 KawaiiRadio 萌系单选框，选中时带弹性圆点动画',
        '提供 KawaiiSwitch 糖果开关，滑块带弹性动画和粉嫩色',
        '提供 KawaiiBadge 可爱标签，带表情图标和粉嫩配色',
        '提供 KawaiiAlert 萌系警告框，带表情图标和弹性入场',
        '提供 KawaiiTooltip 萌系文字提示，带装饰箭头和弹性',
        '提供 KawaiiModal 萌系弹窗，带弹性入场动画和装饰元素',
        '提供 KawaiiAvatar 卡通头像，带装饰边框和可爱滤镜',
        '提供 KawaiiProgress 萌系进度条，带弹性填充和糖果色',
        '提供 KawaiiSkeleton 可爱骨架屏，带弹性闪烁和装饰',
        '提供 KawaiiTabs 萌系标签页，带弹性指示器和圆润切换',
        '提供 KawaiiDropdown 萌系下拉菜单，带弹性展开和可爱选项',
        '不处理业务逻辑，仅负责视觉呈现和交互反馈',
      ],
      props: [
        { name: 'candyColor', type: 'string', default: "'#FF8FAB'", desc: '糖果主色调' },
        { name: 'bounce', type: 'boolean', default: 'true', desc: '是否启用弹性动画' },
        { name: 'roundness', type: 'number', default: '24', desc: '圆角大小' },
        { name: 'gradient', type: 'boolean', default: 'true', desc: '是否使用渐变色' },
      ],
      styles: [
        '配色使用马卡龙色系（粉/紫/蓝/绿/黄）',
        '圆角使用超大值（>= 20px）',
        '动画使用 cubic-bezier 弹性曲线',
        '按钮 hover 时放大并轻微旋转',
        '阴影使用对应颜色的柔和版本',
      ],
      deliverables: [
        'Vue3 组件（Card / Button / Badge / Avatar）',
        '马卡龙配色方案',
        '弹性动画工具函数',
        '可爱装饰元素',
      ],
      boundaries: [
        '不适合严肃或商务场景',
        '大圆角在小元素上会变为圆形',
        '弹性动画不适合所有用户（可能引发不适）',
        '粉嫩配色对色盲用户不够友好',
      ],
    },
  },
]

export function getThemeById(id: string): ThemeData | undefined {
  return designThemes.find(t => t.id === id)
}
