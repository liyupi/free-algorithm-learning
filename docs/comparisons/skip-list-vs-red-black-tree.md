# Skip List vs Red-Black Tree / 跳表（Skip List）vs 红黑树

> Live interactive comparison: [https://algo.codefather.cn/en/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Both offer O(log n) ordered search, insert, and delete. Skip Lists layer sorted linked lists probabilistically — making range scans trivial, code clean, and lock-free/fine-grained concurrency far easier (ideal for Redis ZSet). Red-Black Trees use less memory with deterministic worst-case bounds.

**核心结论 (ZH):** 跳表与红黑树都提供 O(log n) 级别的有序查找、插入与删除，但跳表通过多层有序链表与随机抛硬币建索引实现，代码简洁且范围遍历天然顺着底层链表前行，在并发环境下只需锁住局部节点；红黑树内存更省且最坏树高有严格数学保证，适合通用标准库容器。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Balancing Mechanism (平衡机制) | Probabilistic random levels (no rotations) / 随机层高概率平衡，无需旋转 | Deterministic color rules + rotations / 着色规则配合左旋右旋严格维持 |
| Range Scan Ease (区间范围扫描) | Walk directly along level-0 linked list / 定位起点后沿底层链表直接顺序前进 | Requires inorder traversal / successor walks / 需要中序遍历或线索化指针 |
| Concurrency Friendliness (高并发改造难度) | Local locking / lock-free CAS friendly / 只需局部加锁或无锁 CAS，非常友好 | Rotations affect higher subtrees / 旋转可能波及祖先子树，锁粒度更大 |
