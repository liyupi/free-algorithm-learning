# B-Tree vs B+ Tree / B 树 vs B+ 树

> Live interactive comparison: [https://algo.codefather.cn/en/compare/b-tree-vs-b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/b-tree-vs-b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/b-tree-vs-b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** A B-Tree stores full data payloads in both internal and leaf nodes, whereas a B+ Tree stores full records exclusively in leaves linked together as a sorted doubly linked list. With internal nodes holding keys only, a B+ Tree packs far more pointers per 16KB disk page, keeps height around 3 levels for tens of millions of rows, and makes range scans sequential.

**核心结论 (ZH):** B 树的每个内部节点和叶子节点都存储真实数据记录，而 B+ 树仅在叶子节点存储完整数据，内部节点只存索引键，且所有叶子节点通过双向链表顺序相连。因此相同页大小（如 InnoDB 16KB）下，B+ 树单页扇出更大、树高更矮（千万级数据仅 3 层）、磁盘 I/O 更少，且范围查询（BETWEEN / ORDER BY）只需沿叶子链表顺序扫描。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Where Data Lives (数据存放位置) | Both internal & leaf nodes / 内部节点 + 叶子节点都存数据 | Leaves only; internal nodes store keys only / 仅叶子节点存完整数据，内部只存键 |
| Fanout & Tree Height (单页扇出与树高) | Lower fanout, taller tree / 单页装的键较少，树相对更高 | Huge fanout (~3 levels for 20M+ rows) / 单页扇出极大，2000 万行仅 ~3 层 |
| Range Query Speed (范围查询性能) | Requires repeated tree traversals / 需反复中序回溯，随机 I/O 多 | Sequential scan along linked leaves / 定位起点后沿叶子链表顺序扫，极快 |
| Point Lookup Stability (单点查询稳定性) | Variable depth (can stop early) / 可能提前在根节点命中，延迟不均 | Always leaf depth, predictable I/O / 每次都查到叶子，延迟高度稳定 |
