# Trie (Prefix Tree) vs Hash Map / 字典树（Trie）vs 哈希表

> Live interactive comparison: [https://algo.codefather.cn/en/compare/trie-vs-hash-map?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/trie-vs-hash-map?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/trie-vs-hash-map?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Hash Maps excel at simple exact-string lookups with low memory overhead, but cannot answer prefix queries efficiently. Tries share common prefixes along tree edges to support O(L) prefix matching, autocomplete, lexicographical iteration, and backtracking pruning.

**核心结论 (ZH):** 哈希表在精确查找完整字符串时编码最简单且平均耗时极低，但它无法高效处理前缀匹配；字典树按照字符逐层共享公共前缀，不仅能够以字符串长度的线性时间判断某个前缀是否存在，还天然支持搜索框自动补全、按字典序遍历以及词典批量剪枝。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Prefix Search & Autocomplete (前缀搜索与自动补全) | Native O(L) prefix traversal / 原生 O(L) 直接定位前缀子树 | Unsupported without scanning all keys / 不支持（需全表扫描全部键） |
| Hash Collision Risk (哈希碰撞风险) | Zero hash collisions / 完全不存在哈希碰撞 | Rare collisions possible / 极端情况下可能发生碰撞 |
| Memory Overhead (内存紧凑度) | Higher pointer overhead for sparse alphabets / 稀疏字母表节点指针占用较高 | Generally more memory-efficient / 整体更紧凑省内存 |
