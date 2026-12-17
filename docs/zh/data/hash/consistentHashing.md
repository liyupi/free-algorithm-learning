# 一致性哈希 (Consistent Hashing)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

一致性哈希（Consistent Hashing），把节点与数据映射到 2³² 哈希环并引入虚拟节点，节点扩缩容仅迁移 1/N 数据，分布式缓存与分库基石。它的典型操作复杂度为访问 O(log N)、查找 O(log N)、插入 O(log N)、删除 O(log N)，空间复杂度为 O(N·V)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(log N)` | `O(N·V)` | `O(log N)` |

## 扩容引发的缓存雪崩

鱼皮给网站配了 3 台 Redis 缓存服务器，一开始路由规则写得很省事，直接按 `hash(key) % 3` 决定数据落到哪台机器上。

平时跑得好好的，结果双十一大促流量暴涨，运维紧急加了一台新机器，取模公式变成了 `hash(key) % 4`。

好家伙，事故瞬间爆发！因为除数从 3 换成了 4，算出来的余数几乎全变了，超过 75% 的缓存键瞬间找错了机器，海量请求集体缓存未命中，一股脑冲垮了后端 MySQL 数据库。

**一致性哈希就是为了解决「增删一台机器导致全场数据大搬家」这个分布式经典噩梦。**

## 把刻度弯成一个圆环

一致性哈希直接扔掉了对机器数量取模的做法，改用了一个极其聪明的几何模型。它把整个哈希值空间（通常是 `0` 到 `2^32 - 1`）首尾相连弯成一个大圆环，叫做「哈希环」。

接下来的安排一视同仁。不管你是服务器节点，还是待存储的数据键，全都用同一个哈希函数算出一个刻度点，贴到这个圆环的边缘上。

那数据到底归哪台服务器管呢？规矩特别好记，**从数据所在的刻度出发，顺时针沿着圆环往前走，撞见的第一台服务器就是它的归属**。

## 画个小环手算一遍

咱们把圆环缩小成 `0` 到 `99` 这 100 个刻度，假设 3 台服务器 `A、B、C` 算出来的哈希点分别落在 `10、45、80`。

现在来三条用户数据。

1. `k1` 哈希落在 `20`，顺时针往前走，先遇到 `B (45)`，所以 `k1` 存进 `B`。
2. `k2` 哈希落在 `60`，顺时针往前走，先遇到 `C (80)`，所以 `k2` 存进 `C`。
3. `k3` 哈希落在 `90`，顺时针绕过 `0` 点继续走，先遇到 `A (10)`，所以 `k3` 存进 `A`。

突然有一天 `B` 机器宕机下线了！`k2` 依然顺时针找 `C`，`k3` 依然顺时针找 `A`，它们压根儿不受干扰。只有原本归 `B` 管的 `k1`，顺时针改投到了 `C` 怀里。

扩容也一样优雅。在 `65` 的位置新增机器 `D`，只有 `45` 到 `65` 之间那一小撮数据需要迁到 `D`，大部分缓存安然无恙！

## 虚拟节点与真实应用

Nginx 一致性哈希负载均衡、Memcached 缓存集群、Amazon DynamoDB、Apache Cassandra 以及 CDN 边缘节点调度，底层全在用它。

不过直接把 3 台物理机丢到环上，很容易踩进「数据倾斜」大坑。万一 3 台机器的哈希点凑巧全挤在 `10、15、20` 这一小块，绕一大圈的 90% 流量全会砸向第一台机器。

工程标配解法叫「虚拟节点」。给每台物理机捏出 100 个分身（比如 `A#1` 到 `A#100`）均匀撒满圆环，流量立刻平摊开来，任何机器上下线都能平稳承接。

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

一致性哈希 的核心时间复杂度为 O(log N)，空间复杂度为 O(N·V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 一致性哈希？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 一致性哈希？**

把节点与数据映射到 2³² 哈希环并引入虚拟节点，节点扩缩容仅迁移 1/N 数据，分布式缓存与分库基石。在哈希与缓存相关的刷题或工程研发中，当你遇到与 一致性哈希、Consistent Hashing、consistentHashing 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，一致性哈希 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 一致性哈希 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 一致性哈希 在真实后端或前端软件工程中有哪些应用？**

作为哈希与缓存中的基础构建模块，一致性哈希 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 一致性哈希 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「哈希与缓存」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
