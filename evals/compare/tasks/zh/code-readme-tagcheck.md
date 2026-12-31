---
domain: code
register: 开源项目 README 与命令行说明，简洁准确
request: 把这段 README 和命令说明改得像项目自己写的，命令、参数和退出码别变。
writer: hand-authored fixture (not a model run)
facts:
- 工具名是 tagcheck :: tagcheck
- 命令是 tagcheck scan :: tagcheck scan
- strict 参数遇到缺少标签时退出码2 :: strict | 退出码2
- 默认只输出警告 :: 默认只输出警告
- 配置文件名是 .tagcheck.json :: .tagcheck.json
- 支持 Node 20 及以上 :: Node 20
avoid:
- 未提供的功能
- 速度提升或性能数据
- 安全认证
---
# tagcheck

在当今快速迭代的软件开发环境中，tagcheck 是一款强大而优雅的命令行工具，致力于帮助团队轻松实现标签检查。使用 `tagcheck scan` 即可开始检查；开启 `strict` 参数后，遇到缺少标签时退出码2，默认只输出警告。项目通过 `.tagcheck.json` 进行配置，支持 Node 20 及以上版本。它不仅提升了代码质量，更为团队协作带来了全新的可能！
