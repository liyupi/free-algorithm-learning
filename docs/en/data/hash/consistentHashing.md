# Consistent Hashing (一致性哈希)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Consistent Hashing — Map servers and keys onto a hash ring with virtual nodes so scaling only remaps 1/N keys. Typical complexities: Access O(log N), Search O(log N), Insert O(log N), Delete O(log N), Space O(N·V). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(log N)` | `O(N·V)` | `O(log N)` |

## Intuition First

**Consistent Hashing** is a foundational pillar of **Hashing & Caching**. In plain English: Map servers and keys onto a hash ring with virtual nodes so scaling only remaps 1/N keys.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Operation | Time Complexity | Notes |
| --- | --- | --- |
| Access | `O(log N)` | Read an element by position or key |
| Search | `O(log N)` | Check membership or locate a target |
| Insert | `O(log N)` | Add an item while preserving invariants |
| Delete | `O(log N)` | Remove an item and restore structure |
| Space | `O(N·V)` | Total memory footprint |

## When to Reach for Consistent Hashing

Whenever a problem mentions cues like 一致性哈希, Consistent Hashing, consistentHashing, 哈希环, or your brute-force draft risks Time Limit Exceeded, check whether **Consistent Hashing** eliminates the bottleneck.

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

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Consistent Hashing over alternatives?**

Map servers and keys onto a hash ring with virtual nodes so scaling only remaps 1/N keys. Reach for it whenever you encounter 一致性哈希, Consistent Hashing, consistentHashing requirements.

**Q: What is the #1 interview pitfall with Consistent Hashing?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
