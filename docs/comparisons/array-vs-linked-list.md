# Array vs Linked List / 数组 Array vs 链表 Linked List

> Live interactive comparison: [https://algo.codefather.cn/en/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/array-vs-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Arrays store elements contiguously for O(1) random access and great CPU cache locality, but mid-array inserts/deletes cost O(n) shifts. Linked lists scatter nodes via pointers for O(1) splices given a node reference, at the cost of O(n) indexing and extra pointer memory.

**核心结论 (ZH):** 数组占用连续内存，支持 O(1) 按下标随机访问且 CPU 缓存局部性极佳，但中间增删需要 O(n) 搬移元素；链表节点分散在堆内存中靠指针相连，已知前驱节点时增删仅需 O(1) 改指针，但查找第 k 个元素需要 O(n) 顺序遍历且每个节点额外消耗指针内存。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Memory Layout (内存布局) | Contiguous block, cache-friendly / 连续内存块，缓存命中极高 | Scattered heap nodes + pointer overhead / 离散堆节点，额外存 next 指针 |
| Random Access (按索引访问) | O(1) / O(1) | O(n) / O(n) |
| Head Insert/Delete (头部插入/删除) | O(n) (shifts all elements) / O(n)（整体右移/左移） | O(1) / O(1) |
| Resizing (扩容开销) | O(n) occasional copy (amortized O(1)) / 动态数组满时 O(n) 倍增拷贝（均摊 O(1)） | Per-node allocation, no bulk resize / 按需分配单节点，无需整块扩容 |
