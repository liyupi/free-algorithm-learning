# LRU Cache vs LFU Cache / LRU 缓存 vs LFU 缓存

> Live interactive comparison: [https://algo.codefather.cn/en/compare/lru-vs-lfu?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/compare/lru-vs-lfu?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) | [中文版](https://algo.codefather.cn/compare/lru-vs-lfu?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

**Quick Verdict (EN):** LRU evicts the oldest accessed key via HashMap + Doubly Linked List in O(1), simple and fast but vulnerable to one-time scan pollution. LFU evicts the lowest-frequency key via dual HashMaps + per-frequency lists in O(1), protecting hot items from scans at the cost of extra metadata and stale-hot-key retention.

**核心结论 (ZH):** LRU（最近最少使用）按访问时间淘汰最久没碰过的数据，用「哈希表 + 双向链表」即可 O(1) 实现，但容易被一次性全表扫描「缓存污染」；LFU（最不经常使用）优先淘汰访问频次最低的数据（同频次按 LRU 淘汰），用「双哈希表 + 频次链表」O(1) 实现，抗偶发扫描能力强，但历史热点不易退潮。

| Dimension / 维度 | Left | Right |
| --- | --- | --- |
| Eviction Criterion (淘汰依据) | Recency (oldest access first) / 最近访问时间（越久未用越先删） | Frequency (fewest hits first, ties by LRU) / 历史访问频次（次数最少优先删） |
| get / put Time (get / put 复杂度) | O(1) / O(1) / O(1) / O(1) | O(1) / O(1) / O(1) / O(1) |
| Implementation (核心数据结构) | 1 HashMap + 1 Doubly Linked List / 1 个 HashMap + 1 条双向链表 | keyMap + freqMap (freq → DLL) + minFreq / keyMap + freqMap + minFreq 指针 |
| Scan Resistance (抗突发冷扫描能力) | Weak (bulk scan flushes hot cache) / 弱（一次批量冷读会冲掉热数据） | Strong (1-hit scan items evicted first) / 强（冷数据频次=1 立刻被淘汰） |
