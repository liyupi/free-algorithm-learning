# Consistent Hashing (一致性哈希)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Consistent Hashing is the foundational routing algorithm for distributing keys across dynamic server clusters. By hashing both servers and keys onto the same circular $2^{32}$ hash ring and walking clockwise to the next server, adding or removing a node remaps only $\approx 1/N$ of keys instead of almost the entire dataset.

Distributed caches, Nginx consistent load balancers, Amazon DynamoDB, Apache Cassandra, and edge CDNs rely on consistent hashing to scale without triggering cache avalanches.

Lock in two core ideas right away: clockwise ring routing minimizes migration during scaling, and virtual nodes eliminate hot spots and data skew.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Hashing & Caching | `O(log N)` | `O(N·V)` | `O(log N)` |

![Consistent Hashing Whiteboard Diagram](../../../../assets/whiteboard/consistentHashing-en.jpg)

## Why Scaling a Naive Modulo Cluster Causes a Cache Avalanche

Suppose 3 Redis cache servers (`0, 1, 2`) partition traffic using `hash(key) % 3`. Everything hums along until traffic surges and you add a 4th server, changing the formula to `hash(key) % 4`.

Suddenly over **75%** of all cached keys hash to different servers (and scaling from 10 to 11 servers invalidates **~91%** of keys!). Millions of requests miss cache simultaneously and slam straight into MySQL—a catastrophic **cache avalanche**.

## Bending the Keyspace Into a Circular $2^{32}$ Hash Ring

Introduced by David Karger et al. (MIT, 1997), **Consistent Hashing** fixes this by hashing onto a constant ring of `0 .. 2³² - 1` that never changes size when servers join or leave:

![Adding a 4th server: naive modulo remapping ~75% vs. consistent hashing moving only ~1/4 arc](../../../../assets/whiteboard/consistentHashing-scale-en.jpg)

1. Hash each server ID onto the ring (`0 .. 2³² - 1`).
2. Hash each incoming key using the **exact same hash function**, then walk **clockwise** around the ring until hitting the first server (wrapping past `2³² - 1` back to `0`).

When a 4th server `S4` joins between `S3` and `S1`, keys owned by `S2` and `S3` stay completely untouched. Only the single arc between `S3` and `S4`—roughly **$1/N$** of all keys—migrates to `S4`. Likewise, if a server crashes, only its own arc shifts clockwise to its immediate neighbor.

| Dimension | Naive Modulo `hash(key) % N` | Consistent Hashing (With VNodes) |
| --- | --- | --- |
| Keys remapped adding 1 node to 10 | ~**91%** (massive cache miss storm) | ~**9%** (strictly approaches $1/N$) |
| Lookup Complexity | $O(1)$ | $O(\log(N \cdot V))$ via binary search / RB-Tree |
| Balance with few servers | Naturally uniform | Tightly uniform once virtual nodes are added |
| Heterogeneous hardware weights | Awkward to tune | Assign more virtual nodes to stronger servers |

**Decoupling the hash modulus from server count $N$ reduces scaling churn from near-100% down to $1/N$.**

## Fixing Data Skew With Virtual Nodes

With only 3 physical servers (`S1, S2, S3`), random hashing can cluster them on one side of the ring, dumping 80% of all keys onto `S1`. Worse, if `S1` fails, its entire 80% load slams onto `S2`, triggering cascading overload.

![Severe ring skew without virtual nodes vs. balanced interleaving with virtual nodes](../../../../assets/whiteboard/consistentHashing-vnodes-en.jpg)

**Virtual Nodes (VNodes)** eliminate skew cleanly: instead of placing each physical host once on the ring, create 100–200 replicas per server (`"S1#0" .. "S1#149"`) scattered around the circle. Every virtual point maps back to its physical server.

VNodes deliver three immediate wins: load variance drops below ~5% even with few hosts; a crashed server's traffic spreads evenly across ALL surviving servers instead of crushing one neighbor; and beefier hardware simply receives proportionally more virtual nodes for effortless weighted routing.

## Consistent Hashing in Production Architecture

**Distributed Caches & Proxies**: Memcached's Ketama client and shard proxies route user sessions and hot entities consistently to the same shard for maximum hit rates.

**Nginx & Edge Load Balancers**: `hash $request_uri consistent;` pins identical URLs to the same backend node, multiplying downstream local [LRU Cache](https://algo.codefather.cn/en/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) efficiency.

**Distributed Databases**: **Amazon DynamoDB** and **Apache Cassandra** combine token rings, virtual nodes, and clockwise replication factor $R$ for seamless horizontal scaling and fault tolerance.

## Consistent Hashing vs. Redis Cluster Hash Slots

Interviews often ask why **Redis Cluster** uses **16,384 fixed Hash Slots** (`CRC16(key) % 16384`) instead of a raw $2^{32}$ ring. Both insert a stable indirection layer between keys and physical servers; fixed 16,384 slots shrink gossip heartbeat bitmaps to just 2 KB per node and make manual slot migration transparent for operators.

## Implement a Consistent Hash Ring With Virtual Nodes

Store sorted 32-bit virtual-node hashes in an array (or a [Red-Black Tree](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) like Java `TreeMap`) and run [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) in $O(\log(N \cdot V))$ to find the first clockwise replica, wrapping around to index `0` past the end. Run the live JavaScript demo below to see 10,000 keys balance across 3 servers and migrate only ~25% when a 4th server joins:

#### 💻 Consistent Hash Ring (Virtual Nodes + Binary Search)

<details open>
<summary><b>Python</b></summary>

```python
import bisect
import hashlib


class ConsistentHashRing:
    def __init__(self, replicas: int = 150):
        self.replicas = replicas
        self.ring: list[int] = []
        self.hash_to_node: dict[int, str] = {}
        self.nodes: set[str] = set()

    def _hash(self, key: str) -> int:
        return int(hashlib.md5(key.encode("utf-8")).hexdigest()[:8], 16)

    def add_node(self, node: str) -> None:
        if node in self.nodes:
            return
        self.nodes.add(node)
        for i in range(self.replicas):
            h = self._hash(f"{node}#vn-{i}")
            if h not in self.hash_to_node:
                self.hash_to_node[h] = node
                bisect.insort(self.ring, h)

    def remove_node(self, node: str) -> None:
        if node not in self.nodes:
            return
        self.nodes.remove(node)
        for i in range(self.replicas):
            h = self._hash(f"{node}#vn-{i}")
            if self.hash_to_node.pop(h, None) is not None:
                idx = bisect.bisect_left(self.ring, h)
                if idx < len(self.ring) and self.ring[idx] == h:
                    self.ring.pop(idx)

    def get_node(self, key: str) -> str | None:
        if not self.ring:
            return None
        target = self._hash(key)
        idx = bisect.bisect_left(self.ring, target)
        if idx == len(self.ring):
            idx = 0
        return self.hash_to_node[self.ring[idx]]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ConsistentHashRing {
  constructor(replicas = 150) {
    this.replicas = replicas; // 每台物理机的虚拟节点数量
    this.ring = [];           // 升序存放全部 32 位哈希点
    this.hashToNode = new Map();
    this.nodes = new Set();
  }

  // FNV-1a + Murmur3 fmix32 雪崩混淆，避免短字符串微小差异造成环上聚集
  _hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35);
    h ^= h >>> 16;
    return h >>> 0;
  }

  addNode(node) {
    if (this.nodes.has(node)) return;
    this.nodes.add(node);
    for (let i = 0; i < this.replicas; i++) {
      const h = this._hash(node + "#vn-" + i);
      if (!this.hashToNode.has(h)) {
        this.hashToNode.set(h, node);
        this.ring.push(h);
      }
    }
    this.ring.sort((a, b) => a - b);
  }

  removeNode(node) {
    if (!this.nodes.has(node)) return;
    this.nodes.delete(node);
    for (let i = 0; i < this.replicas; i++) {
      this.hashToNode.delete(this._hash(node + "#vn-" + i));
    }
    this.ring = Array.from(this.hashToNode.keys()).sort((a, b) => a - b);
  }

  // O(log(N * V)) 二分查找顺时针遇到的第一个虚拟节点
  getNode(key) {
    if (this.ring.length === 0) return null;
    const target = this._hash(String(key));
    let lo = 0, hi = this.ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (this.ring[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    // 超过环尾最大点时顺时针绕回下标 0
    const idx = lo === this.ring.length ? 0 : lo;
    return this.hashToNode.get(this.ring[idx]);
  }
}

// 运行 10,000 个键的均衡度与扩容迁移率实测
const ring = new ConsistentHashRing(150);
["node-A", "node-B", "node-C"].forEach((s) => ring.addNode(s));

const total = 10000;
const before = new Map();
const counts = { "node-A": 0, "node-B": 0, "node-C": 0 };
for (let i = 0; i < total; i++) {
  const k = "user:" + i;
  const host = ring.getNode(k);
  before.set(k, host);
  counts[host]++;
}
console.log("3 节点各自分摊键数:", counts);

// 扩容新增第 4 台机器，统计真实发生迁移的键比例
ring.addNode("node-D");
let moved = 0;
for (let i = 0; i < total; i++) {
  const k = "user:" + i;
  if (ring.getNode(k) !== before.get(k)) moved++;
}
const ratio = ((moved / total) * 100).toFixed(1);
console.log("新增 node-D 后迁移键数:", moved, "迁移比例:", ratio + "% (理论约 25%)");
console.log(moved > 1800 && moved < 3200
  ? "✅ 一致性哈希环均衡性与 ~1/N 扩容迁移测试通过"
  : "❌ 检查虚拟节点或二分查找逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ConsistentHashRing {
  private ring: number[] = [];
  private hashToNode = new Map<number, string>();
  private nodes = new Set<string>();

  constructor(private readonly replicas = 150) {}

  private hash(str: string): number {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35);
    h ^= h >>> 16;
    return h >>> 0;
  }

  addNode(node: string): void {
    if (this.nodes.has(node)) return;
    this.nodes.add(node);
    for (let i = 0; i < this.replicas; i++) {
      const h = this.hash(node + "#vn-" + i);
      if (!this.hashToNode.has(h)) {
        this.hashToNode.set(h, node);
        this.ring.push(h);
      }
    }
    this.ring.sort((a, b) => a - b);
  }

  removeNode(node: string): void {
    if (!this.nodes.has(node)) return;
    this.nodes.delete(node);
    for (let i = 0; i < this.replicas; i++) {
      this.hashToNode.delete(this.hash(node + "#vn-" + i));
    }
    this.ring = Array.from(this.hashToNode.keys()).sort((a, b) => a - b);
  }

  getNode(key: string): string | null {
    if (this.ring.length === 0) return null;
    const target = this.hash(key);
    let lo = 0, hi = this.ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (this.ring[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    const idx = lo === this.ring.length ? 0 : lo;
    return this.hashToNode.get(this.ring[idx]) ?? null;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.TreeMap;

public class ConsistentHashRing {
    private final int replicas;
    private final TreeMap<Long, String> ring = new TreeMap<>();

    public ConsistentHashRing(int replicas) {
        this.replicas = replicas;
    }

    private long fnv1a32(String s) {
        int h = 0x811c9dc5;
        for (byte b : s.getBytes(StandardCharsets.UTF_8)) {
            h ^= (b & 0xff);
            h *= 0x01000193;
        }
        h ^= (h >>> 16);
        h *= 0x85ebca6b;
        h ^= (h >>> 13);
        h *= 0xc2b2ae35;
        h ^= (h >>> 16);
        return h & 0xffffffffL;
    }

    public void addNode(String node) {
        for (int i = 0; i < replicas; i++) {
            ring.put(fnv1a32(node + "#vn-" + i), node);
        }
    }

    public void removeNode(String node) {
        for (int i = 0; i < replicas; i++) {
            ring.remove(fnv1a32(node + "#vn-" + i));
        }
    }

    public String getNode(String key) {
        if (ring.isEmpty()) return null;
        long target = fnv1a32(key);
        Map.Entry<Long, String> entry = ring.ceilingEntry(target);
        return entry != null ? entry.getValue() : ring.firstEntry().getValue();
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdint>
#include <map>
#include <string>

class ConsistentHashRing {
    int replicas;
    std::map<uint32_t, std::string> ring;

    static uint32_t fnv1a32(const std::string& s) {
        uint32_t h = 2166136261u;
        for (unsigned char c : s) {
            h ^= c;
            h *= 16777619u;
        }
        h ^= h >> 16;
        h *= 0x85ebca6bu;
        h ^= h >> 13;
        h *= 0xc2b2ae35u;
        h ^= h >> 16;
        return h;
    }

public:
    explicit ConsistentHashRing(int reps = 150) : replicas(reps) {}

    void addNode(const std::string& node) {
        for (int i = 0; i < replicas; ++i) {
            ring[fnv1a32(node + "#vn-" + std::to_string(i))] = node;
        }
    }

    void removeNode(const std::string& node) {
        for (int i = 0; i < replicas; ++i) {
            ring.erase(fnv1a32(node + "#vn-" + std::to_string(i)));
        }
    }

    std::string getNode(const std::string& key) const {
        if (ring.empty()) return "";
        uint32_t target = fnv1a32(key);
        auto it = ring.lower_bound(target);
        if (it == ring.end()) it = ring.begin();
        return it->second;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"fmt"
	"hash/fnv"
	"sort"
)

type ConsistentHashRing struct {
	replicas   int
	ring       []uint32
	hashToNode map[uint32]string
}

func NewConsistentHashRing(replicas int) *ConsistentHashRing {
	return &ConsistentHashRing{
		replicas:   replicas,
		hashToNode: make(map[uint32]string),
	}
}

func hash32(s string) uint32 {
	h := fnv.New32a()
	h.Write([]byte(s))
	x := h.Sum32()
	x ^= x >> 16
	x *= 0x85ebca6b
	x ^= x >> 13
	x *= 0xc2b2ae35
	x ^= x >> 16
	return x
}

func (r *ConsistentHashRing) AddNode(node string) {
	for i := 0; i < r.replicas; i++ {
		h := hash32(fmt.Sprintf("%s#vn-%d", node, i))
		if _, exists := r.hashToNode[h]; !exists {
			r.hashToNode[h] = node
			r.ring = append(r.ring, h)
		}
	}
	sort.Slice(r.ring, func(i, j int) bool { return r.ring[i] < r.ring[j] })
}

func (r *ConsistentHashRing) GetNode(key string) string {
	if len(r.ring) == 0 {
		return ""
	}
	target := hash32(key)
	idx := sort.Search(len(r.ring), func(i int) bool { return r.ring[i] >= target })
	if idx == len(r.ring) {
		idx = 0
	}
	return r.hashToNode[r.ring[idx]]
}
```

</details>


## Modern Variants & What to Learn Next

Google's **Consistent Hashing with Bounded Loads** caps each node at `1.25×` average load to shield against single hot keys; **Jump Consistent Hash** computes uniform routing in 10 lines with zero memory for numbered shards `0..N-1`; and **Rendezvous (HRW) Hashing** picks the highest-scoring server without storing a ring.

You have now completed the entire Hashing & Caching track! Revisit [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Red-Black Tree](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to deepen your ordered-index intuition before advancing into Trees and Graphs.

## Curated LeetCode Practice

- [#380 Insert Delete GetRandom O(1)](https://leetcode.com/problems/insert-delete-getrandom-o1/) (Medium)
- [#528 Random Pick with Weight](https://leetcode.com/problems/random-pick-with-weight/) (Medium)
- [#706 Design HashMap](https://leetcode.com/problems/design-hashmap/) (Easy)
- [#35 Search Insert Position](https://leetcode.com/problems/search-insert-position/) (Easy)

## Frequently Asked Questions

**Q: Should you set the number of virtual nodes per server as high as possible (e.g., 100,000)?**

No—excessive replicas bloat routing-table memory and slow node membership updates. In practice, 100–200 virtual nodes per physical server already keep load standard deviation under ~5% with minimal overhead.

**Q: Which hash function should a consistent hash ring use—MurmurHash/FNV-1a/MD5 or Java's String.hashCode?**

Always use a hash with strong avalanche mixing such as MurmurHash3, xxHash, FNV-1a, or truncated MD5—never Java's String.hashCode(), which maps similar names like 'node-1' and 'node-2' right next to each other.

**Q: Why did Redis Cluster choose 16,384 fixed Hash Slots instead of a traditional consistent hash ring?**

Both decouple keys from servers; fixing 16,384 slots lets each Redis cluster gossip packet encode full slot ownership in just 2 KB and makes targeted slot migration simpler to operate.

**Q: How do you prevent a single viral hot key from overloading its assigned node on a consistent hash ring?**

Combine short-TTL local in-process caching, key salting (splitting hot_key into hot_key#0..#9 across nodes), or Google's Consistent Hashing with Bounded Loads to spill excess traffic clockwise.

**Q: When adding a node to a consistent hash cache ring, do you actively migrate cached data or let it expire naturally?**

Pure caches typically let the ~1/N affected keys miss once and refill lazily while old copies age out via LRU/TTL; persistent stores like DynamoDB and Cassandra must stream-copy the affected token ranges before transferring ownership.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
