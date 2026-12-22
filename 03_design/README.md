# 03_design

| 路径 | 内容 |
| --- | --- |
| [design.html](design.html) | 方案设计页面：选配色、岛台、灯具，生成设计文档 |
| `<设计名称>/`（例如 `design01/`） | 正在修改的设计：`design_spec.md` + 这一版的效果图 |
| `archive/<日期>_<设计名称>/` | 已定稿或已放弃的旧版本，留作以后参考 |
| [copilot_4_color_schemes.png](copilot_4_color_schemes.png) | 最早的四种配色参考图 |

## 流程
1. 在 [design.html](design.html) 选好方案、厨房顶灯和视角（5 个视角默认全选），填好「设计名称」（例如 design02，同时用作文件夹名），下载设计文档，存进 `<设计名称>/`；每个文件夹里的设计文档统一叫 `design_spec.md`（文档标题里的设计编号，例如 `A_limestone_isl54x36_oak_2p_2x2`，只用来区分版本）
2. 对 Copilot 说「按 <设计名称>/design_spec.md 生成效果图」，效果图会存在同一个文件夹（Copilot 使用仓库里的技能 [render-design-spec](../.github/skills/render-design-spec/SKILL.md)，里面写了生成步骤和已确认的布局规则）
3. 有修改就改设计文档或重新生成，都在这个文件夹里进行
4. 定稿后把文件夹改名并移到 `archive/<日期>_<设计名称>/`，然后更新首页里的图片路径
5. 在 [designs.js](designs.js) 里新增或更新这个设计的一条（文件夹、说明、3D 设置、效果图列表），design.html「模拟实物图」的下拉列表就能选到它

## 当前
- 进行中：[design04](design04)（A 暖白方框墙裙 + 暖石灰石地面 + 暖白纵向岛台乙 74×39 配橡木台面 + 哑光黑吊灯和岛台五金 + 厨房 4 筒灯 + 餐厅 2×2 筒灯）
- 存档：[2026-12-21_design03](archive/2026-12-21_design03)（半岛蓝灰：雾蓝灰竖条墙裙 + 柔白大理石地面 + 雾蓝灰半岛 7 ft 配卡拉卡塔石英 + 3 吊灯 + 2×2 筒灯）、[2026-12-16_design02](archive/2026-12-16_design02)（纵向岛台：鼠尾草绿竖条墙裙 + 柔白大理石地面 + 纵向绿色岛台 6 ft 配白石英 + 线形吊灯 + 2×2 筒灯）、[2026-12-16_design_white](archive/2026-12-16_design_white)（白色岛台：暖白竖条细槽墙裙 + 暖石灰石地面 + 暖白岛台 54×36 配橡木台面 + 2 吊灯 + 2×2 筒灯）、[2026-12-16_design01](archive/2026-12-16_design01)（A 暖白方框墙裙 + 暖石灰石地面 + 海军蓝岛台 54×36 配橡木台面 + 2 吊灯 + 2×2 筒灯）、[2026-12-16_A_white_floor_no_island](archive/2026-12-16_A_white_floor_no_island)（A 方案，白色石纹地面，无岛台）
