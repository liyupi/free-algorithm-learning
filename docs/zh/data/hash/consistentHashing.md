# 一致性哈希 (Consistent Hashing)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/consistentHashing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

一致性哈希（Consistent Hashing）是分布式系统用来给多台服务器分摊数据的核心路由算法。它把服务器节点和数据键共同映射到一条首尾相连的 $2^{32}$ 圆形哈希环上，让每个键顺时针找遇到的第一台服务器落脚，从而保证增删一台机器时只需要迁移约 $1/N$ 的数据。

分布式缓存集群、Nginx 一致性哈希负载均衡、Amazon DynamoDB、Apache Cassandra 以及 CDN 边缘回源路由，背后都在靠一致性哈希抵御扩缩容雪崩。

刚开始学一致性哈希的同学，第一时间抓住「圆形哈希环顺时针路由，虚拟节点打平数据倾斜」这两条核心主线。看明白普通取模 `hash % N` 扩容为什么会导致近乎全量缓存失效，你就能立刻领会这项经典架构设计的威力。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(log N)` | `O(N·V)` | `O(log N)` |

![一致性哈希 Whiteboard Diagram](../../../../assets/whiteboard/consistentHashing-zh.jpg)

## 扩容加一台机器为什么把缓存打雪崩了

鱼皮团队的业务流量暴涨，一台 Redis 缓存服务器顶不住了，于是买了 3 台机器组成集群，编号 `0`、`1`、`2`。

最直观的分片办法就是拿键算个哈希再对机器数取模 `hash(key) % 3`。平时跑得顺风顺水，可等到大促前夜业务方决定加 1 台新机器变成 4 台集群，路由公式立刻变成 `hash(key) % 4`。

惨案瞬间发生了。

原本 `hash = 10` 的数据在 `10 % 3 = 1` 号机上，扩容后算出来 `10 % 4 = 2`，跑去 `2` 号机扑了个空；`hash = 11` 从 `2` 号机跳去了 `3` 号机；`hash = 12` 从 `0` 号机跳去了 `0` 号机。算下来整整 **75% 以上的旧缓存键一夜之间全部路由错位**！

假设机器从 10 台扩到 11 台，命中失效比例甚至高达 **91%**。海量请求在缓存里集体未命中，像决堤的洪水一样全部砸穿到后端 MySQL 数据库上，这就叫分布式架构里最致命的**缓存雪崩**。

## 把直线弯成 2³² 圆形哈希环

1997 年麻省理工学院的 David Karger 等人提出了一个极度优雅的破局思路，也就是**一致性哈希（Consistent Hashing）**。

![新增第 4 台节点时普通取模近全量失效与一致性哈希仅迁移 1/4 对比](../../../../assets/whiteboard/consistentHashing-scale-zh.jpg)

既然对不断变化的机器数量 `N` 取模会牵一发而动全身，那干脆固定一个永不改变的超大圆环，把整个 `0` 到 `2³² - 1`（约 42.9 亿个刻度）的整数空间首尾相接，弯成一个巨大的时钟表盘，叫做**哈希环（Hash Ring）**。

路由规则只剩极其干净的两步。

第一步，把每台服务器（例如用它的 IP 或主机名 `"cache-node-1"`）喂给哈希函数，对 `2³²` 取模后钉在圆环对应的刻度上。

第二步，每当来了一个数据键（例如 `"user:8848"`），用**同一个哈希函数**算出它在圆环上的刻度，然后沿着圆环**顺时针**往前走，碰到的第一台服务器就是它的归属节点（如果走过 `2³² - 1` 还没碰到，就自然绕回 `0` 点继续走）。

现在再来重演刚才「3 台机器加 1 台新机器 `S4`」的场景，奇迹出现了。

假设 `S4` 落在了 `S3` 和 `S1` 之间的圆弧上。整张圆环上，原本归 `S2` 和 `S3` 管的数据顺时针走碰到的第一台机器压根没变，连一丝涟漪都没有！真正受到影响需要搬家的，仅仅只有落在 `S3 -> S4` 这一小段圆弧上的那约 **$1/4$** 数据，原本打算顺时针走去 `S1`，如今中途被 `S4` 接走了。

反过来，如果某台机器 `S2` 突然宕机掉线，也只有原本属于 `S2` 的那一小段圆弧数据顺时针滑给了下一台机器 `S3`，其余 $N - 1$ 台服务器上的热缓存纹丝不动。

| 对比维度 | 朴素取模 `hash(key) % N` | 一致性哈希（带虚拟节点） |
| --- | --- | --- |
| 节点从 10 扩到 11 的迁移比例 | 约 **91%**（几乎全量失效） | 约 **9%**（严格趋近 $1 / N$） |
| 单次路由查找耗时 | $O(1)$ | $O(\log(N \cdot V))$（有序数组二分或红黑树） |
| 节点较少时的负载均衡 | 天然较均匀 | 引入虚拟节点后标准差极低 |
| 异构硬件权重适配 | 很难精细分配 | 给高配机器多分配虚拟节点即可轻松加权 |

**把取模分母从易变的「机器数 N」锁死为永恒的「圆环周长 $2^{32}$」，彻底消灭了扩缩容引发的全量键重排。**

## 物理节点太少扎堆倾斜怎么用虚拟节点打平

单靠上面这套基础哈希环，刚一上线你就会撞见一个特别尴尬的现象，叫做**数据倾斜（Data Skew）**。

![无虚拟节点导致环上数据倾斜与引入虚拟节点均匀打平对比](../../../../assets/whiteboard/consistentHashing-vnodes-zh.jpg)

假如集群初期只有 `3` 台物理服务器 `S1、S2、S3`。哈希值带有随机性，万一这 3 台机器凑巧扎堆落在圆环的 1 点钟、2 点钟和 3 点钟位置，那从 3 点钟顺时针绕一整大圈回到 1 点钟（占了整张表盘 80% 的地盘）的数据就会全部涌进 `S1` 一台机器里，`S1` 直接过载宕机，`S2` 和 `S3` 却闲得发慌。

就算 `S1` 扛住了，万一哪天 `S1` 故障下线，它手里那 80% 流量瞬间全部压到下一台 `S2` 身上，把 `S2` 也一并压垮，引发多米诺骨牌式的**级联雪崩**。

工程师用一招极其巧妙的**虚拟节点（Virtual Nodes）**把这个问题治得服服帖帖。

不再让每台物理服务器只在圆环上占 1 个孤零零的点，而是给每台物理机器造出 100 到 200 个「分身」（例如 `"S1#0"`、`"S1#1"`……`"S1#149"`），把这些分身全部哈希散落到整条圆环的各个角落。路由查到任意分身 `"S1#42"` 时，再映射回它背后的真实物理机器 `S1`。

加上虚拟节点之后，立刻收获三大红利。第一，物理节点再少，几百个分身也会像撒芝麻一样把圆环切得极其均匀，各台机器负载标准差通常能压到 5% 以内。第二，某台物理机宕机时，它分散在圆环各处的 150 个分身各自把流量交接给不同的下游机器，故障压力被均匀平摊到全集群，再也不怕单点压垮邻居。第三，如果机房里新买了一台 64 核顶配机器，其他老机器是 16 核，只要给顶配机器配 4 倍数量的虚拟节点，轻轻松松就实现了**按硬件算力加权负载均衡**！

## 真实分布式架构里一致性哈希都在哪扛大梁

只要系统跨过了单机瓶颈走向分布式集群，你几乎躲不开一致性哈希。

在**分布式缓存与代理层**，像 Memcached 客户端（Ketama 算法）、Twemproxy 以及早期大型 Redis 分片代理，全都在客户端维护一张一致性哈希环，让相同用户的会话和热点对象稳稳落在同一台缓存节点，把集群命中率拉满。

在 **Nginx 和云原生网关负载均衡**里，开启 `hash $request_uri consistent;` 指令就能把相同 URL 的请求固定转发给同一台边缘缓存或后端应用节点，这样下游每台服务器的本地 [LRU 缓存](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 命中率直接翻倍，不用所有机器各自重复缓存同一份大文件。

在**分布式 NoSQL 数据库**里，**Amazon DynamoDB** 和 **Apache Cassandra** 是把一致性哈希论文搬进工业界教科书的典范。它们把每个分片区间称为 Token Ring，结合虚拟节点（VNodes）和顺时针复制因子 $R$（写入主节点的同时顺时针同步复制到后面 $R - 1$ 台物理机），既保证了水平线性扩展，又实现了高可用容灾。

在 **CDN 边缘回源与分布式存储（如 Ceph / MinIO 分片变种）**里，海量视频切片和对象文件同样借着一致性哈希或其无环改进算法精准定位存储节点，避免个别服务器下线引发跨机房 PB 级数据大迁移。

## 一致性哈希和 Redis Cluster 哈希槽有什么区别

大厂系统设计面试经常顺势追问一句，既然一致性哈希这么经典，为什么 **Redis Cluster** 官方集群没直接用 $2^{32}$ 哈希环，而是设计了 **16384 个固定哈希槽（Hash Slots）** 呢？

其实哈希槽本质上就是一致性哈希思想的工程化「固定分桶」升级版。Redis 用 `CRC16(key) % 16384` 把所有键先固定映射到 `0..16383` 这 16384 个槽位里，再由集群元数据灵活指派每个节点认领哪一段槽位。

相比传统虚拟节点环，固定 16384 个槽位让节点间交换心跳包里的槽位分配位图只需要 **2 KB**（`16384 / 8` 字节），网络开销极小；同时运维人工手动迁移某个热点槽位、指定某个槽位扩缩容也比哈希环更加直观可控。两者核心目标完全一致，都是为了在「键」和「物理机器」之间加一层稳定的间接解耦层。

## 动手实现带虚拟节点与二分查找的一致性哈希环

纸上画圆环很容易，落地写代码时该用什么数据结构存整张哈希环呢？

最经典的轻量实现是「**有序整数数组 + 哈希映射**」（在 Java 和 C++ 里也可以直接用底层为 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的 `TreeMap` / `std::map`）。我们把所有虚拟节点的 32 位无符号哈希值放进升序数组 `ring`，用 `Map<hash, server>` 记录分身对应的物理机。每次路由 `getNode(key)` 时，算出 `key` 的 32 位哈希后在 `ring` 上做一次 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，找到第一个大于等于它的位置；如果超过了数组末尾就绕回下标 `0`，单次路由严格 $O(\log(N \cdot V))$！

#### 💻 带虚拟节点与二分查找的一致性哈希环（ConsistentHashRing）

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


点击上面 JavaScript 代码工坊的「运行代码」，亲手见证 10,000 个键在 3 台物理机（各 150 个虚拟节点）上的均匀分布比例，以及新增第 4 台机器 `node-D` 时，真实数据迁移率是如何稳稳落在理论值 **~25%** 左右的！

## 进阶变种与下一步学习路线

随着超大规模云集群演进，一致性哈希还派生出了几款非常惊艳的工业变种。

第一款是 **带负载上限的一致性哈希（Consistent Hashing with Bounded Loads）**，由 Google 团队提出并在 Vimeo 和 HAProxy 里大规模落地。当某个超级热点键把对应节点打到平均负载的 `1.25` 倍上限时，顺时针自动把溢出流量导给下一台有余力的机器，彻底解决「虚拟节点救不了单热键打爆单机」的难题。

第二款是 **Jump Consistent Hash（跳跃一致性哈希）**，Google 仅用 10 行循环代码、**零内存占用**就能算出极其均匀的 $O(\ln N)$ 路由结果，特别适合节点编号连续（`0..N-1`）的静态分库分表场景。

第三款是 **Rendezvous Hashing（最高随机权重哈希 / HRW）**，不用维护全局圆环，直接给每台机器算 `score(key, server)` 挑得分最高的那台，在节点数不超过几百台时非常简洁抗倾斜。

到这里，算法导航「哈希与缓存」专题的六大核心数据结构就已经全部贯通了！你可以从单机 [链地址法](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [开放寻址法](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 出发，串联起省内存拦截大门 [布隆过滤器](https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、单机淘汰双雄 [LRU](https://algo.codefather.cn/data/hash/lruCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [LFU](https://algo.codefather.cn/data/hash/lfuCache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，一路走到分布式路由基石一致性哈希。

下一步推荐结合 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把哈希环的有序检索底层彻底巩固，再进入「树与图」专题解锁 MySQL 索引与分布式图算法。

## 配套 LeetCode 真题

- [#380 O(1) 时间插入、删除和获取随机元素](https://leetcode.cn/problems/insert-delete-getrandom-o1/) (Medium)
- [#528 按权重随机选择](https://leetcode.cn/problems/random-pick-with-weight/) (Medium)
- [#706 设计哈希映射](https://leetcode.cn/problems/design-hashmap/) (Easy)
- [#35 搜索插入位置](https://leetcode.cn/problems/search-insert-position/) (Easy)

## 常见问题 (FAQ)

**Q: 一致性哈希的虚拟节点数量是不是设得越大越好（比如每台机 10 万个）？**

不是！虚拟节点太多会让路由表内存急剧膨胀，添加或移除节点时重排有序数组/红黑树耗时也会变长。工程实践表明，每台物理机设置 100 到 200 个虚拟节点时，负载标准差就已经降到 5% 以内，继续猛增虚拟节点收益极小，性价比最高就停在这个区间。

**Q: 一致性哈希里应该用 MD5、MurmurHash 还是 Java 默认的 String.hashCode？**

强烈建议选用雪崩效应极好的 MurmurHash3、xxHash、FNV-1a 或截断 MD5，千万不要用 Java 原生 String.hashCode！像 "node-1"、"node-2"、"node-3" 这样只差一个字符的节点名，String.hashCode 算出来的整数极其接近，会导致节点全部挤在哈希环的一小段里严重倾斜。

**Q: 为什么 Redis Cluster 没有直接用传统一致性哈希环，而是采用 16384 个哈希槽？**

两者本质都是加一层中间逻辑分片解耦物理机。固定 16384 个槽位让 Redis 节点间通过 Gossip 协议互发状态心跳时，只需 2 KB 位图就能表达全部槽位归属（若用 65536 槽则心跳包膨胀到 8 KB 浪费带宽），而且迁移某个热点槽位比操作散落环上的几百个虚拟区间更简单可控。

**Q: 一致性哈希遇到「单个超级热点键」（比如全网都在抢同一张优惠券）时怎么防止打爆单台节点？**

虚拟节点只能均摊「键的数量」，救不了「单个键占全网 50% 流量」的情况。工程上有三招：一是给热键加进程内本地短时效缓存（如 2 秒）；二是给热键拼接随机后缀打散成多个副本（如 hot_key#0..#9）分散到多台机器；三是采用 Google 提出的「有界负载一致性哈希」，单机超载时自动顺时针溢流给下一节点。

**Q: 一致性哈希环增删节点时，旧缓存里迁移出去的数据需要手动拷贝还是让它自然过期？**

对于纯缓存场景（如 Memcached / Redis 缓存层），一般不需要停机迁移数据，受影响的 1/N 键在新节点首次未命中时回源数据库重建缓存即可，老节点里残留的过期数据靠 LRU/TTL 自动淘汰；但对于持久化分布式存储（如 DynamoDB / Cassandra），则必须把受影响区间的真实数据可靠流式搬迁完成后再正式切流。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
