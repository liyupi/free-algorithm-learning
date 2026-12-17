# 一致性哈希 (Consistent Hashing)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

一致性哈希（Consistent Hashing）是把节点与数据映射到 2³² 哈希环并引入虚拟节点，节点扩缩容仅迁移 1/N 数据，分布式缓存与分库基石。典型操作复杂度：访问 O(log N)、查找 O(log N)、插入 O(log N)、删除 O(log N)，空间复杂度 O(N·V)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(log N)` | `O(N·V)` | `O(log N)` |

## 一句话建立直觉

**一致性哈希**属于「哈希与缓存」核心板块。用最通俗的话来说：把节点与数据映射到 2³² 哈希环并引入虚拟节点，节点扩缩容仅迁移 1/N 数据，分布式缓存与分库基石。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **一致性哈希** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log N)` | 按位置或键读取元素 |
| 查找（Search） | `O(log N)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log N)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log N)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(N·V)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「一致性哈希、Consistent Hashing、consistentHashing、哈希环」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **一致性哈希** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
import bisect, hashlib

class ConsistentHashRing:
    def __init__(self, replicas: int = 3):
        self.replicas = replicas
        self.keys: list[int] = []
        self.nodes: dict[int, str] = {}

    def _hash(self, s: str) -> int:
        return int(hashlib.md5(s.encode()).hexdigest()[:8], 16)

    def add_node(self, node: str):
        for i in range(self.replicas):
            h = self._hash(f"{node}#{i}")
            bisect.insort(self.keys, h)
            self.nodes[h] = node

    def get_node(self, key: str) -> str:
        idx = bisect.bisect_left(self.keys, self._hash(key)) % len(self.keys)
        return self.nodes[self.keys[idx]]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 带虚拟节点的一致性哈希环（二分查找顺时针最近节点）
class ConsistentHashRing {
  constructor(replicas = 3) {
    this.replicas = replicas;
    this.ring = []; // sorted [hash, nodeName]
  }
  _hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  addNode(node) {
    for (let i = 0; i < this.replicas; i++) {
      this.ring.push([this._hash(`${node}#${i}`), node]);
    }
    this.ring.sort((a, b) => a[0] - b[0]);
  }
  getNode(key) {
    if (!this.ring.length) return null;
    const h = this._hash(key);
    let lo = 0, hi = this.ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.ring[mid][0] >= h) hi = mid;
      else lo = mid + 1;
    }
    return this.ring[lo % this.ring.length][1];
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Consistent Hashing
// 带虚拟节点的一致性哈希环（二分查找顺时针最近节点）
class ConsistentHashRing {
  constructor(replicas = 3) {
    this.replicas = replicas;
    this.ring = []; // sorted [hash, nodeName]
  }
  _hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  addNode(node) {
    for (let i = 0; i < this.replicas; i++) {
      this.ring.push([this._hash(`${node}#${i}`), node]);
    }
    this.ring.sort((a, b) => a[0] - b[0]);
  }
  getNode(key) {
    if (!this.ring.length) return null;
    const h = this._hash(key);
    let lo = 0, hi = this.ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.ring[mid][0] >= h) hi = mid;
      else lo = mid + 1;
    }
    return this.ring[lo % this.ring.length][1];
  }
}
```

</details>

## 常见问题 (FAQ)

**Q: 一致性哈希 的时间和空间复杂度分别是多少？**

一致性哈希 的核心时间复杂度为 O(log N)，空间复杂度为 O(N·V)。

**Q: 零基础怎么最快掌握 一致性哈希？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 一致性哈希？**

把节点与数据映射到 2³² 哈希环并引入虚拟节点，节点扩缩容仅迁移 1/N 数据，分布式缓存与分库基石。 遇到 一致性哈希、Consistent Hashing、consistentHashing 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 一致性哈希 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
