// 模型和声音只在仓库根目录的 assets/ 里放一份，开发和构建之前复制到 public/
import { cpSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const from = new URL('../../assets/', import.meta.url), to = new URL('../public/assets/', import.meta.url)
for (const name of ['dafeiyu.glb', 'xiaoke.glb', 'audio']) cpSync(fileURLToPath(new URL(name, from)), fileURLToPath(new URL(name, to)), { recursive: true })
