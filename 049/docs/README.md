# AI 分享会课件模板使用说明

> 本模板基于 `049/WorkBuddy` 课程固化而成，编号 **049** 的目录结构、文件命名和代码实现均可直接复用到 050、051、052 等后续课程。

---

## 一、目录结构（以 049 为例）

```
AIShare/
├── 049/
│   ├── cover.html          # 封面入口页（从 select.html 进入后先看到的星球封面）
│   ├── code/
│   │   ├── index.html      # 课件主体（幻灯片结构）
│   │   ├── style.css       # 全部样式：布局、粒子、光晕、响应式等
│   │   └── script.js       # 全部交互：导航、粒子动画、明暗切换、进度条等
│   ├── assets/
│   │   ├── 01.JPG          # 第 1 页配图（封面）
│   │   ├── 02.JPG          # 第 3 页配图（第 1 章）
│   │   ├── 03.JPG          # 第 4 页配图（第 2 章）
│   │   ├── ...
│   │   └── 15.JPG          # 第 16 页配图（结语）
│   └── docs/
│       └── README.md       # 本说明文档
├── select.html             # 课程选择页
└── index.html              # 站点首页（可选）
```

> 访问地址：`https://<用户名>.github.io/AIShare/049/code/`

---

## 二、复用到新课（如 050）的步骤

1. **复制目录**
   ```bash
   cp -r AIShare/049 AIShare/050
   ```

2. **替换封面页信息**
   - 编辑 `050/cover.html`
   - 修改标题、副标题、星球主题色、课程编号等。

3. **替换课件主体内容**
   - 编辑 `050/code/index.html`
   - 修改顶部导航栏中的：
     - `AI 分享会 · 第 49 场` → `AI 分享会 · 第 50 场`
     - 课程名：`清单系列：智能体实战 · 搭建自己的工作环境` → 新课程名
   - 修改每个 `.slide-title` 的 `data-title` 属性为新的章节标题。
   - 修改第 2 页（目录页）`.toc-item` 中的章节名称和序号。
   - 修改每页底部的 `.slide-footer` 文字（可选）。

4. **替换配图**
   - 删除 `050/assets/` 中的所有图片。
   - 放入新课程的图片，按顺序命名为 `01.JPG`、`02.JPG`、……、`15.JPG`。
   - **图片格式**：模板中使用 `.JPG` 扩展名（大小写敏感）。如果新图片是 `.jpg` 或 `.png`，需要同步修改 `index.html` 中 `<img>` 的 `src`。
   - **图片数量**：当前模板为 **16 页幻灯片，15 张配图**。第 2 页（目录页）不放配图。如果页数不同，需要调整页数或复用某张图片。

5. **检查链接**
   - 确保 `050/cover.html` 中点击跳转的链接是 `code/`。
   - 确保根目录 `select.html` 中新增了新课程的入口链接（如 `href="050/cover.html"`）。

6. **本地验证**
   - 打开 `AIShare/050/code/index.html`。
   - 检查每一页：标题、配图、粒子、导航、进度条、明暗切换是否正常。

7. **提交并推送**
   ```bash
   cd AIShare
   git add 050/
   git commit -m "Add session 050 deck"
   git push origin main
   ```

---

## 三、页数与图片的对应规则

当前模板固定为 **16 页**，对应关系如下：

| 页码 | 类型 | 图片文件 | 说明 |
|------|------|----------|------|
| 1 | 封面 | `assets/01.JPG` | 首页，无章节标题 |
| 2 | 目录 | 无图片 | 显示课程目录，两侧几何体导航 |
| 3 | 第 1 章 | `assets/02.JPG` | 图片从第二张开始对应 |
| 4 | 第 2 章 | `assets/03.JPG` | |
| 5 | 实战 1+2 | `assets/04.JPG` | |
| 6 | 第 3 章 | `assets/05.JPG` | |
| 7 | 第 4 章 | `assets/06.JPG` | |
| 8 | 第 5 章（上） | `assets/07.JPG` | |
| 9 | 第 5 章（下） | `assets/08.JPG` | |
| 10 | 第 6 章 | `assets/09.JPG` | |
| 11 | 第 7 章 | `assets/10.JPG` | |
| 12 | 第 8 章 | `assets/11.JPG` | |
| 13 | 第 9 章 · 国外 | `assets/12.JPG` | |
| 14 | 第 9 章 · 国内 | `assets/13.JPG` | |
| 15 | 第 10 章 | `assets/14.JPG` | |
| 16 | 结语 | `assets/15.JPG` | |

> **关键规则**：第 2 页目录页没有配图，因此图片从第 3 页开始放第 2 张图。如果课程结构变化（例如某章拆成两页），需要保持“总页数 = 图片数 + 1”的关系，或者选择某两张幻灯片共用一张图片。

---

## 四、主要文件说明

### 1. `code/index.html`

- 顶部导航栏：课程标识 + 当前页标题 + 明暗切换按钮。
- 幻灯片容器：每个 `.slide` 代表一页。
- 每页结构：
  ```html
  <div class="slide" data-index="2">
    <div class="slide-layout">
      <div class="slide-title" data-title="第1章：智能体是什么——概念筑基"></div>
      <div class="image-stage">
        <button class="side-nav side-prev" data-dir="prev">...</button>
        <div class="slide-image">
          <img alt="Slide 2" src="../assets/02.JPG"/>
          <canvas class="border-particles" id="bpCanvas2"></canvas>
        </div>
        <button class="side-nav side-next" data-dir="next">...</button>
      </div>
      <div class="slide-footer">...</div>
    </div>
  </div>
  ```
- 需要修改的部分：
  - `data-title`：当前页标题。
  - `img src`：配图路径。
  - `.slide-footer`：底部说明文字（可选）。
  - 目录页 `.toc-item` 的章节名称和序号。

### 2. `code/style.css`

无需修改，除非需要调整：
- 主题色（`--accent-1`、`--accent-2`、`--accent-3`）
- 图片最大宽度（`.image-stage` 的 `grid-template-columns`）
- 粒子轨道大小、光晕强度（`.slide-image img` 的 `box-shadow`）
- 响应式断点（`@media`）

### 3. `code/script.js`

无需修改，除非需要调整：
- 粒子数量（`COUNT`）
- 粒子转速（`speed` 中的分母，单位为秒/圈）
- 粒子轨道半径（`baseRx`、`baseRy` 的偏移量）
- 自动播放、键盘快捷键等行为

---

## 五、封面页 `cover.html`

- 进入课程时看到的星球动画封面。
- 点击标题后跳转到 `code/`（即 `code/index.html`）。
- 复用时应修改：
  - 课程标题和副标题
  - 星球颜色、粒子颜色
  - 课程编号

---

## 六、检查清单（提交前逐项确认）

- [ ] 目录已复制并命名为新课程编号（如 `050`）。
- [ ] `cover.html` 中的课程信息已更新。
- [ ] `code/index.html` 中顶部课程名已更新。
- [ ] `code/index.html` 中所有 `data-title` 已更新为新的章节标题。
- [ ] 目录页 `.toc-item` 内容已更新。
- [ ] `assets/` 中图片数量正确，命名连续（`01.JPG` 到 `15.JPG`）。
- [ ] `index.html` 中 `<img>` 的 `src` 与图片文件名一致。
- [ ] `cover.html` 中跳转链接为 `code/`。
- [ ] 根目录 `select.html` 已添加新课程入口。
- [ ] 本地打开 `code/index.html` 能正常显示所有页面。
- [ ] 明暗切换、键盘左右键、底部进度条点击、两侧几何体翻页均正常。

---

## 七、关于 GitHub 历史版本的可见性

**重要说明**：GitHub 公开仓库的 `git` 提交历史对所有人可见。即使最终版本只包含 `code/index.html`、`style.css`、`script.js`，早期提交中的 `workbuddy.html` 等历史文件仍然可以在 GitHub 的 `Commits` 页面被任何人查看。

如果希望历史版本完全不可见，只能选择以下方案：

1. **将仓库设为私有**：只有仓库成员能看到历史版本。
2. **新建一个干净的公开仓库**：只放当前最终版本，不导入旧历史。
3. **重写历史（不推荐）**：使用 `git filter-repo` 或 `git filter-branch` 删除所有历史中的 `workbuddy.html`，然后强制推送。这会破坏已有提交记录，协作风险较高。

GitHub Pages 只会对外展示当前分支的最新文件，不会主动展示历史版本页面，但 `git` 历史本身是公开的。

---

## 八、常见问题

### Q1：图片多于 15 张或少于 15 张怎么办？
- 如果页数不变，需要让某些页共用一张图片，或删除多余页面。
- 如果页数变化，需要复制或删除 `.slide` 块，并同步修改 `script.js` 中的 `totalSlides` 由脚本自动计算（`document.querySelectorAll('.slide')`），以及底部进度条点的自适应逻辑。

### Q2：图片格式是 `.png` 不是 `.JPG`？
- 修改 `index.html` 中所有 `<img src="../assets/xx.JPG">` 为对应的扩展名。
- 建议统一为 `.JPG` 或 `.jpg`，避免混用。

### Q3：某一页标题太长被截断？
- 调整 `style.css` 中 `.nav-title` 的 `max-width` 或 `font-size`。
- 也可以考虑缩短标题文字。

### Q4：想把课程封面改为不自动跳转？
- 在 `cover.html` 中移除 `title.addEventListener('click', ...)`，或改为添加一个明显的“进入课程”按钮。

---

## 九、模板作者信息

- 模板来源：AI 分享会第 49 场 · WorkBuddy
- 维护仓库：`machinariumgorogoa/AIShare`
- 技术栈：HTML5 + CSS3 + 原生 JavaScript（无外部依赖）
