# Separate Chaining vs Open Addressing / 链地址法 vs 开放寻址法（哈希冲突解决）

> Live interactive comparison: [https://algo.codefather.cn/en/compare/chained-hash-vs-open-addressing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/chained-hash-vs-open-addressing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/chained-hash-vs-open-addressing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** Separate Chaining links colliding keys in per-bucket lists/trees — resilient at high load factors with easy deletion, at the cost of extra heap pointers. Open Addressing stores everything inside one contiguous array via probing for superior CPU cache locality, requiring lower load factors and tombstone deletion.

**核心结论 (ZH):** 链地址法把映射到同一桶的键值对挂进链表或红黑树，实现简单且对高负载因子宽容，但节点分散在堆内存中会带来指针开销；开放寻址法把所有元素都直接存放在同一块连续数组里，冲突时按线性或二次探测顺延找空位，CPU 缓存命中率极高，但必须控制低负载因子并小心处理删除墓碑。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Memory & Cache Locality (内存布局与缓存速度) | Scattered heap nodes with pointer chasing / 堆节点离散分配，存在指针跳转 | Single contiguous array, superb cache hits / 单块连续数组，CPU 缓存行极其友好 |
| Deletion Simplicity (删除操作复杂度) | Simple linked node removal / 直接摘除链表节点即可 | Requires tombstones to preserve probe chains / 需要写入墓碑标记（Tombstone）防止断链 |
| Load Factor Tolerance (负载因子容忍度) | Works even above 0.75–1.0 / 负载因子可接近甚至大于 1 | Must stay below ~0.5–0.7 to avoid clustering / 通常需维持在 0.5 到 0.7 以下 |
