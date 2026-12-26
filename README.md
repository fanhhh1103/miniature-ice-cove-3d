# 微缩冰湾 3D

一个网页里的 3D 小冰河。一个戴红帽子的小人在冰上滑，滑过的地方留下冰刀印，冰底下有鱼跟着她游。冰面分四层，可以一层一层叠上去看。

**在线试玩：https://fanhhh1103.github.io/miniature-ice-cove-3d/**

> A tiny frozen river you can skate on in the browser. Three.js + WebGL 2. The code, the two character models and the music are all MIT. The sound effects are CC0. See [NOTICE.md](NOTICE.md) for details.

## 怎么玩

| 操作 | 按键或按钮 |
| --- | --- |
| 蹬冰、转向 | 键盘 ↑ ← →（或 W A D），也可以按住鼠标拖 |
| 急刹 | 空格 |
| 坐到倒木上 | E，或点「坐一会」 |
| 看冰面叠到第几层 | 点 1 到 4 |
| 换白天和晚霞 | 点最左边的按钮 |

没有关卡和得分，就是滑着玩。

## 在自己电脑上跑

先装好 [Node.js](https://nodejs.org/)（20.19 以上的 20.x，或 22.12 以上）和 Git，再用一个支持 WebGL 2 的浏览器打开。

```sh
git clone https://github.com/fanhhh1103/miniature-ice-cove-3d.git
cd miniature-ice-cove-3d/source
npm ci
npm run dev
```

然后打开 http://127.0.0.1:5113/ ，改了代码刷新页面就能看到。

要生成能放到网上的成品：

```sh
npm run build
npm run preview
```

成品在 `source/dist/`，打开 http://127.0.0.1:4113/ 就能看。不改代码的话，构建出来的文件和线上试玩用的一模一样，可以自己比一下：

```sh
diff -r dist/assets ../assets && diff dist/index.html ../index.html && echo 一样
```

## 文件夹里都是什么

| 位置 | 内容 |
| --- | --- |
| `source/` | 源代码，要改就改这里 |
| `source/src/main.js` | 从这里看起：按键、按钮和主循环 |
| `source/src/skater.js` | 滑冰的物理：蹬冰、转弯、急刹 |
| `source/src/ice.js`、`subice.js`、`bubbles.js`、`scratch.js` | 冰面、冰下的水草和鱼、冻住的气泡、冰刀印 |
| `index.html`、`assets/` | 构建好的成品，线上试玩直接用的就是这些 |
| `assets/*.glb`、`assets/audio/` | 模型和声音，只放这一份，构建时会自动复制到 `source/public/` |

代码注释里写的「帧01」到「帧05」和「原片」，指的是下面那支灵感短片的画面。`calibrated.js` 里的颜色数值也是对着它取的。短片画面和取色脚本都没有放进仓库，不影响运行。

## 用了哪些别人的东西

| 东西 | 用在哪 | 许可 |
| --- | --- | --- |
| [Three.js](https://github.com/mrdoob/three.js) | 画 3D 画面 | MIT，全文见 [licenses/LICENSE-three.txt](licenses/LICENSE-three.txt) |
| [Vite](https://github.com/vitejs/vite) | 开发和构建工具 | MIT |
| 6 段 [Freesound](https://freesound.org/) 实录 | 冰刀声、风声、雁叫、踩雪声 | CC0 1.0，逐条列在 [NOTICE.md](NOTICE.md) |

配乐用 Google Flow Music 生成，两个角色模型用 Tripo AI 生成后再绑骨。冰面、雪地、树、木屋、鱼和鸟都是代码现画的，没有用贴图文件，也没有带字体文件。

灵感来自 [@Ravine_Studios](https://x.com/Ravine_Studios/status/2135077914060153089) 的短片 *North Shore*。这里没有用到它的代码或素材。

## 许可

代码、两个角色模型和配乐都是 [MIT](LICENSE)，可以随便用、改了再发、拿去商用，留着版权声明就行。音效是 CC0 1.0，连署名都不用。

每个文件的来历和许可见 [NOTICE.md](NOTICE.md)。

© 2026 Evan（[@evanpunk2077](https://x.com/evanpunk2077)）
