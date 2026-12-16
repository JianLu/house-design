// 「模拟实物图」下拉列表里的设计。新增或存档一个设计时，在这里加一条（路径相对于 03_design）。
window.DESIGNS = [
  {
    id: 'design01',
    status: 'wip',
    label: '进行中 design01：暖白竖条细槽墙裙 + 暖石灰石地面 + 岛台甲 54×36（白）+ 2 玻璃吊灯 + 2×2 筒灯',
    folder: 'design01',
    spec: 'design01/design_spec_design01.md',
    desc: '暖白竖条细槽（beadboard）墙裙、浅灰褐上墙，厨房暖石灰石 LVP；岛台 54×36 in 横放在原墙线，白色柜体配白色石英台面，2 个高脚凳；岛台上 2 盏透明玻璃吊灯，餐厅 2×2 筒灯，厨房保留吸顶灯。',
    settings: { style: 'groove', wc: 'warmwhite', up: 'lgreige', floor: 'limestone', island: 'A', icol: 'white', dl: '2x2', pend: '2', iL: 54, iD: 36, iO: 12, iR: 40, iS: 0 },
    images: [
      ['render_1_dining_to_kitchen.png', '1 餐厅看厨房'],
      ['render_2_dining_to_kitchen_wide.png', '2 餐厅看厨房（远景）'],
      ['render_3_kitchen_to_dining_stairs.png', '3 厨房玻璃门处看餐厅和楼梯'],
      ['render_4_kitchen_to_stairs_front_door.png', '4 厨房看楼梯和正门']
    ]
  },
  {
    id: '2026-12-16_A_island_A_54in',
    status: 'archive',
    label: '存档 2026-12-16：A + 柔白大理石 + 岛台甲 54 in（白）',
    folder: 'archive/2026-12-16_A_island_A_54in',
    desc: '暖白方框墙裙、浅灰褐上墙，厨房白色石纹 LVP；岛台 4.5 ft 横放在原墙位置，白色柜体配白色石英台面，餐厅侧悬挑放两张高脚凳；餐厅用嵌入式筒灯。',
    settings: { style: 'frame', wc: 'warmwhite', up: 'lgreige', floor: 'marble', island: 'A', icol: 'white', iL: 54, iD: 36, iO: 12, iR: 42, iS: 0 },
    images: [
      ['render_A_island_A_1_dining_to_kitchen.png', '餐厅看厨房'],
      ['render_A_island_A_2_dining_to_kitchen_wide.png', '餐厅看厨房（远景，餐桌横放）'],
      ['render_A_island_A_3_kitchen_to_dining_stairs.png', '厨房玻璃门处看餐厅和楼梯']
    ]
  },
  {
    id: '2026-12-16_A_white_floor_no_island',
    status: 'archive',
    label: '存档 2026-12-16：A + 柔白大理石，无岛台',
    folder: 'archive/2026-12-16_A_white_floor_no_island',
    desc: '暖白方框墙裙、浅灰褐上墙，厨房白色石纹 LVP，不做岛台，厨房和餐厅之间完全开敞；餐厅用嵌入式筒灯。',
    settings: { style: 'frame', wc: 'warmwhite', up: 'lgreige', floor: 'marble', island: 'none', icol: 'white' },
    images: [
      ['render_A_white_floor_1_dining_to_kitchen.png', '餐厅看厨房'],
      ['render_A_white_floor_2_dining_to_kitchen_wide.png', '餐厅看厨房（远景）'],
      ['render_A_white_floor_3_kitchen_to_dining_stairs.png', '厨房玻璃门处看餐厅和楼梯']
    ]
  }
];
