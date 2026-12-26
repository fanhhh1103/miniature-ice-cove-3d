# 哪些是 MIT，哪些不是

[LICENSE](LICENSE) 里的 MIT 许可只管代码。这个仓库里还有模型和声音，各按下面的来。

> The MIT License in LICENSE covers the code only. The character models and the music listed below are **not** MIT licensed. All rights reserved.

## MIT 管的

- `source/` 里的全部代码。构建时会自动复制一份模型和声音到 `source/public/` 和 `source/dist/`，那些文件不算，仍按下面的来。
- 根目录的 `index.html` 和 `assets/` 里的 `.js` 文件，它们是 `source/` 构建出来的。里面打包了 Three.js，那部分是 three.js authors 的 MIT，全文见 [licenses/LICENSE-three.txt](licenses/LICENSE-three.txt)。

## 不在 MIT 范围内，版权保留

| 文件 | 是什么 | 来历 |
| --- | --- | --- |
| `assets/dafeiyu.glb` | 角色「大肥鱼」的模型、贴图和动作 | Tripo AI 生成，再绑骨、做动作 |
| `assets/xiaoke.glb` | 角色「小克」的模型、贴图和动作 | 同上 |
| `assets/audio/glass-bay.mp3` | 配乐 *Glass Bay* | Google Flow Music 生成 |

© 2026 Evan（[@evanpunk2077](https://x.com/evanpunk2077)）。

- 可以：下载这个仓库，在自己电脑上运行和学习，在 GitHub 上 fork。
- 不可以：把这三个文件或这两个角色形象用到别的作品里、单独转发，或者拿去商用。想用请先联系作者。
- 用这份代码做自己的东西时，请换成你自己的模型和音乐。

## 音效：CC0 1.0

`assets/audio/` 里的 `.wav` 都是从下面这些实录里剪出来的，只做了剪切、交叉淡化和音量调整。原录音都是 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，剪好的文件也同样按 CC0 1.0 提供。CC0 不要求署名，这里列出来是为了致谢，也方便你找到原声。

| 文件 | 原录音 | 作者 |
| --- | --- | --- |
| `carve.wav`、`push0.wav`、`push1.wav`、`push2.wav` | [skate fx.mp3](https://freesound.org/people/splodge123/sounds/249833/) | splodge123 |
| `glide.wav` | [Skating.wav](https://freesound.org/people/13FPanska_Marval_Lukas/sounds/379329/) | 13FPanska_Marval_Lukas |
| `stop.wav` | [Skates on Ice.wav](https://freesound.org/people/Rehanjo/sounds/593623/) | Rehanjo |
| `wind.wav` | [2023 leaves snow wind forest_MIXPRE-759.wav](https://freesound.org/people/peterkotrha/sounds/676801/) | peterkotrha |
| `geese.wav` | [Geese Flying Overhead.wav](https://freesound.org/people/mike_stranks/sounds/407490/) | mike_stranks |
| `sit.wav` | [Crunch](https://freesound.org/people/wubitog/sounds/234783/) | wubitog |
