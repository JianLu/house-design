// 「模拟实物图」下拉列表里的设计。新增或存档一个设计时，在这里加一条（路径相对于 03_design）。
window.DESIGNS = [
  {
    id: 'design04',
    name: 'design04',
    status: 'wip',
    label: '进行中 design04：A 暖白方框墙裙 + 暖石灰石地面 + 暖白纵向岛台乙 74×39 配橡木台面 + 哑光黑吊灯和岛台五金 + 厨房 5 筒灯 + 餐厅 2×2 筒灯',
    folder: 'design04',
    spec: 'design04/design_spec.md',
    desc: '暖白方框墙裙、浅灰褐上墙，厨房暖石灰石 LVP；岛台乙：74×39 in 纵向平行左墙，离冰箱距离 36 in、离水槽柜体距离 42 in，暖白柜体（同墙裙）配橡木实木（butcher block）台面和哑光黑拉手，3 个黑色高脚凳朝右墙；岛台上 2 盏哑光黑吊灯，和黑冰箱呼应；厨房 5 个筒灯加柜下灯，岛台两侧的筒灯左右对称（2026-12-22 改，视角 1、4、5 已按新灯重新生成）；餐厅 2×2 筒灯，餐桌纵放居中。',
    settings: { style: 'frame', wc: 'warmwhite', up: 'lgreige', floor: 'limestone', island: 'B', icol: 'wc', itop: 'oak', dl: '2x2', kl: 'dl4', pend: '2', pfin: 'black', hw: 'black', bL: 74, bD: 39, bO: 12, bF: 36, bS: 42 },
    images: [
      ['render_1_dining_to_kitchen.png', '1 餐厅看厨房'],
      ['render_2_kitchen_to_dining_stairs.png', '2 厨房入口看餐厅及楼梯'],
      ['render_3_center_to_dining.png', '3 中央看餐厅'],
      ['render_4_center_to_island.png', '4 中央看岛台'],
      ['render_5_oldwall_right_to_kitchen.png', '5 原墙线右侧看厨房']
    ]
  },
  {
    id: 'design03',
    name: '半岛蓝灰',
    status: 'archive',
    label: '存档 2026-12-21：半岛蓝灰 雾蓝灰竖条墙裙 + 柔白大理石地面 + 雾蓝灰半岛 7 ft 配卡拉卡塔石英 + 3 玻璃吊灯 + 2×2 筒灯',
    folder: 'archive/2026-12-21_design03',
    spec: 'archive/2026-12-21_design03/design_spec.md',
    desc: '雾蓝灰竖条（board-and-batten）墙裙、米黄上墙，厨房柔白大理石 LVP；半岛 7 ft 沿原墙线从右墙伸出，左侧留约 6 ft 通道，雾蓝灰柜体配卡拉卡塔石英台面，餐厅一侧 3 个高脚凳；半岛上 3 盏透明玻璃吊灯，餐厅 2×2 筒灯，餐桌横放靠近凸窗。',
    settings: { style: 'bb', wc: 'bluegray', up: 'cream', floor: 'marble', island: 'P', icol: 'wc', itop: 'calacatta', dl: '2x2', pend: '3' },
    images: [
      ['render_1_dining_to_kitchen.png', '1 餐厅看厨房'],
      ['render_2_kitchen_to_dining_stairs.png', '2 厨房入口看餐厅及楼梯'],
      ['render_3_center_to_dining.png', '3 中央看餐厅'],
      ['render_4_center_to_island.png', '4 中央看岛台']
    ]
  },
  {
    id: 'design02',
    name: '纵向岛台',
    status: 'archive',
    label: '存档 2026-12-16：纵向岛台 鼠尾草绿竖条墙裙 + 柔白大理石地面 + 纵向绿色岛台 6 ft 配白石英 + 线形吊灯 + 2×2 筒灯',
    folder: 'archive/2026-12-16_design02',
    spec: 'archive/2026-12-16_design02/design_spec.md',
    desc: 'Saybrook Sage 鼠尾草绿竖条（board-and-batten）墙裙、暖白上墙，厨房柔白大理石 LVP；岛台乙：6 ft 纵向放置、平行左墙，鼠尾草绿柜体配白色石英台面，3 个高脚凳朝右墙；岛台上 1 条线形吊灯，餐厅 2×2 筒灯，餐桌纵放居中。',
    settings: { style: 'bb', wc: 'saybrook', up: 'white', floor: 'marble', island: 'B', icol: 'wc', itop: 'whiteqz', dl: '2x2', pend: 'lin' },
    images: [
      ['render_1_dining_to_kitchen.png', '1 餐厅看厨房'],
      ['render_2_kitchen_to_dining_stairs.png', '2 厨房入口看餐厅及楼梯'],
      ['render_3_center_to_dining.png', '3 中央看餐厅'],
      ['render_4_center_to_island.png', '4 中央看岛台']
    ]
  },
  {
    id: 'design_white',
    name: '白色岛台',
    status: 'archive',
    label: '存档 2026-12-16：白色岛台 暖白竖条细槽墙裙 + 暖石灰石地面 + 暖白岛台 54×36 配橡木台面 + 2 玻璃吊灯 + 2×2 筒灯',
    folder: 'archive/2026-12-16_design_white',
    spec: 'archive/2026-12-16_design_white/design_spec.md',
    desc: '暖白竖条细槽（beadboard）墙裙、浅灰褐上墙，厨房暖石灰石 LVP；岛台 54×36 in 横放在原墙线，暖白柜体（同墙裙）配橡木实木（butcher block）台面，2 个黑色高脚凳；岛台上 2 盏透明玻璃吊灯，餐厅 2×2 筒灯，厨房保留吸顶灯。',
    settings: { style: 'groove', wc: 'warmwhite', up: 'lgreige', floor: 'limestone', island: 'A', icol: 'wc', itop: 'oak', dl: '2x2', pend: '2', iL: 54, iD: 36, iO: 12, iR: 42, iK: 104 },
    images: [
      ['render_1_dining_to_kitchen.png', '1 餐厅看厨房'],
      ['render_2_kitchen_to_dining_stairs.png', '2 厨房入口看餐厅及楼梯'],
      ['render_3_center_to_dining.png', '3 中央看餐厅'],
      ['render_4_center_to_island.png', '4 中央看岛台']
    ]
  },
  {
    id: 'design01',
    name: 'design01',
    status: 'archive',
    label: '存档 2026-12-16：design01 A 暖白方框墙裙 + 暖石灰石地面 + 海军蓝岛台 54×36 配橡木台面 + 2 玻璃吊灯 + 2×2 筒灯',
    folder: 'archive/2026-12-16_design01',
    spec: 'archive/2026-12-16_design01/design_spec.md',
    desc: '暖白方框墙裙、浅灰褐上墙，厨房暖石灰石 LVP；岛台 54×36 in 横放在原墙线，海军蓝柜体配橡木实木（butcher block）台面，2 个高脚凳；岛台上 2 盏透明玻璃吊灯，餐厅 2×2 筒灯，厨房保留吸顶灯。',
    settings: { style: 'frame', wc: 'warmwhite', up: 'lgreige', floor: 'limestone', island: 'A', icol: 'navy', itop: 'oak', dl: '2x2', pend: '2', iL: 54, iD: 36, iO: 12, iR: 42, iK: 104 },
    images: [
      ['render_1_dining_to_kitchen.png', '1 餐厅看厨房'],
      ['render_2_kitchen_to_dining_stairs.png', '2 厨房入口看餐厅及楼梯']
    ]
  },
  {
    id: '2026-12-16_A_white_floor_no_island',
    status: 'archive',
    label: '存档 2026-12-16：A + 柔白大理石，无岛台',
    folder: 'archive/2026-12-16_A_white_floor_no_island',
    desc: '暖白方框墙裙、浅灰褐上墙，厨房白色石纹 LVP，不做岛台，厨房和餐厅之间完全开敞；餐厅用嵌入式筒灯。',
    settings: { style: 'frame', wc: 'warmwhite', up: 'lgreige', floor: 'marble', island: 'none', icol: 'white', itop: 'whiteqz', itop: 'whiteqz' },
    images: [
      ['render_A_white_floor_1_dining_to_kitchen.png', '1 餐厅看厨房'],
      ['render_A_white_floor_2_kitchen_to_dining_stairs.png', '2 厨房入口看餐厅及楼梯']
    ]
  }
];
