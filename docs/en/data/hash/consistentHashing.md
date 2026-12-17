# Consistent Hashing (一致性哈希)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Consistent Hashing — Map servers and keys onto a hash ring with virtual nodes so scaling only remaps 1/N keys. Typical complexities: Access O(log N), Search O(log N), Insert O(log N), Delete O(log N), Space O(N·V). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(log N)` | `O(N·V)` | `O(log N)` |

## The Scaling Avalanche

Yupi ran 3 Redis cache servers and routed keys using `hash(key) % 3`. Everything worked fine until peak traffic hit and the team added a 4th server, changing the rule to `hash(key) % 4`.

Disaster struck immediately. Because the divisor changed from 3 to 4, over 75% of all keys mapped to a different server at once, triggering a massive cache stampede straight into MySQL.

**Consistent Hashing fixes this so adding or removing a server moves only a small slice of keys instead of reshuffling the entire cluster.**

## Bending Hash Space Into a Ring

Instead of taking a modulo by the server count, Consistent Hashing bends the full hash space (such as `0` to `2^32 - 1`) into a closed circle called a hash ring.

Both servers and data keys are hashed onto points around this exact same ring. To locate a key's owner, start at the key's position and **walk clockwise until you hit the very first server**.

## Hand-Tracing a Tiny Ring

Imagine a small ring numbered `0` through `99` with three servers at `A = 10`, `B = 45`, and `C = 80`.

1. Key `k1` hashes to `20`, walks clockwise, and lands on `B (45)`.
2. Key `k2` hashes to `60`, walks clockwise, and lands on `C (80)`.
3. Key `k3` hashes to `90`, wraps past `0`, and lands on `A (10)`.

Now suppose server `B` crashes. Keys `k2` and `k3` do not budge at all; only `k1` (which belonged to `B`) slides clockwise to `C`. Adding a new server `D` at `65` likewise steals only the segment between `45` and `65`.

## Virtual Nodes and Real-World Uses

Consistent Hashing powers Memcached clients, Nginx upstream routing, CDN edge caching, Amazon DynamoDB, and Apache Cassandra.

One critical pitfall awaits in production. With only a few physical servers, random hashes can cluster together on one side of the ring, overloading a single unlucky node. Real systems fix this skew with **virtual nodes**, assigning each physical server 50 to 200 hashed replicas spread evenly around the ring so load balances smoothly.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Consistent Hashing?**

Consistent Hashing operates in O(log N) time and O(N·V) space.

**Q: What is the fastest way for beginners to master Consistent Hashing?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Consistent Hashing over alternatives?**

Map servers and keys onto a hash ring with virtual nodes so scaling only remaps 1/N keys. Inside Hashing & Caching workflows, reach for Consistent Hashing whenever you see 一致性哈希, Consistent Hashing, consistentHashing requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Consistent Hashing?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Consistent Hashing actually used in real-world software engineering?**

As a core building block of Hashing & Caching, Consistent Hashing powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Consistent Hashing?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Hashing & Caching, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
