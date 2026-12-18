# 哈希表（开放寻址法） (Hash Table (Open Addressing))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/openAddressingHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

开放寻址法哈希表（Open Addressing Hash Table）在发生哈希冲突时不挂载任何外部链表，而是直接在原数组内部按固定步长顺序寻找下一个空闲格子存放数据。它的最大亮点是整张表完全平铺在连续内存里，省去指针开销且 CPU 缓存命中率极高，但负载偏高时容易出现元素扎堆。

Python 的 `dict`、Java 的 `ThreadLocalMap` 以及 Google 高性能 `SwissTable`，底层全都采用了开放寻址法的各种精妙变种。

刚接触开放寻址法的同学，记住「冲突往后顺延找空位，删除不能直接置空而要立墓碑」这两条铁律。想通了为什么直接置空会扯断查找链，你就彻底吃透了开放寻址法最核心的工程精髓。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(n)` | `O(1)` |

![哈希表（开放寻址法） Whiteboard Diagram](../../../../assets/whiteboard/openAddressingHash-zh.jpg)

## 停车场找车位的顺延直觉

鱼皮周末开车去商场，按导航指引直奔 `B2` 区的 `2` 号车位，结果开到跟前发现 `2` 号位已经停了一辆车。这时候你肯定不会在车顶上搭二层铁架硬叠上去，正常做法就是顺着通道往前开，看 `3` 号位满没满，要是 `3` 号也满了就继续看 `4` 号位，直到找到第一个空车位停进去。

开放寻址法（Open Addressing）和你在停车场找车位的动作分毫不差。整张哈希表只有一块平铺的连续 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，不分配任何额外的链表节点。

当新键 `"pear"` 算出目标下标 `2`，发现 `[2]` 住着 `"apple"`、`[3]` 住着 `"cat"` 时，程序顺着数组往后一格格探测，碰到空位 `[4]` 直接把 `"pear"` 写进去。要是探测到了数组末尾，就用取模 `(idx + 1) % capacity` 绕回到 `0` 号位继续找。

因为所有数据全都紧挨着排在同一块连续内存里，开放寻址法天生带着两项让性能狂魔爱不释手的优势。第一，完全省去了链表节点里的 `next` 指针内存与零散堆对象分配；第二，探测相邻槽位时刚好全部落在同一个 64 字节的 CPU 缓存行里，顺手一扫就能检查好几个格子，实战吞吐量常常反超链地址法。

## 一次聚集与三大探测策略

最简单的顺延步长是每次加 `1`，叫做**线性探测（Linear Probing）**，公式是 `(h + i) % m`。可它很快会暴露出一个烦人的副作用，叫做**一次聚集（Primary Clustering）**。

你可以想象商场门口某几个车位稍微挤了一点，新来找车位的车只能顺延停在紧挨着的空位上，这片连续占满的「车流长龙」就像滚雪球一样越滚越长。只要任意新键不小心落进这片拥堵区，哪怕哈希值本来挺分散，也得沿着长龙一步步挪到尾巴上才能落脚，探测步数瞬间暴涨。

为了打破这种扎堆雪球，工程师设计了另外两种跳跃探测方式。

![线性探测一次聚集与二次探测大步跳跃对比](../../../../assets/whiteboard/openAddressingHash-clustering-zh.jpg)

第一种改进是**二次探测（Quadratic Probing）**，步长改成平方跳跃 `+1²、+2²、+3²`，也就是 `(h + i²) % m`。一旦在 `[1]` 撞车，下次直接跨到 `[2]`，再撞就直接蹦到 `[5]`，轻松跳出眼前的拥堵团块。不过如果两个键初始哈希值完全相同，它们蹦出来的轨迹还是完全重合的，这叫二次聚集。

第二种改进是**双重哈希（Double Hashing）**，干脆请来第二个独立哈希函数 `h2(key)` 专门决定每个键自己的专属步长 `(h1(key) + i * h2(key)) % m`。这样哪怕两个键撞在同一个起点，下一步也会各自朝完全不同的方向散开，聚集现象几乎彻底消失，代价比线性探测多算一次哈希，缓存局部性也略微下降。

| 探测策略 | 探测偏移公式 | 聚集风险 | CPU 缓存友好度 |
| --- | --- | --- | --- |
| 线性探测 | `(h + i) % m` | 高（易出现一次聚集） | 极高（完全顺序访问） |
| 二次探测 | `(h + i²) % m` | 中（仅存在二次聚集） | 中等（早期步长较小） |
| 双重哈希 | `(h1 + i * h2) % m` | 极低（步长因键而异） | 较低（跳跃跨度随机） |

**开放寻址法的负载因子必须控制得比链地址法更宽松（通常不超过 0.5 到 0.7），因为一旦空槽所剩无几，所有探测步长都会急剧飙升。**

## 为什么删除不能直接清空必须立墓碑

讲到开放寻址法，面试官十有八九会考你一个极易踩坑的问题，如果现在要把 `[3]` 号槽里的 `"cat"` 删掉，直接把 `[3]` 设成 `null` 清空行不行？

绝对不行！

回想刚才的插入过程，`"apple"`、`"cat"`、`"pear"` 三个键的初始哈希值全都是 `2`，`"pear"` 是绕过 `[2]` 和 `[3]` 才被迫停进 `[4]` 号位的。如果你把 `[3]` 直接清空成 `EMPTY`，下次程序调用 `get("pear")` 从 `[2]` 出发往后探测，一脚踩进空白的 `[3]` 号位，就会误以为「探测链到这里彻底断了，表里肯定没有 pear」，直接返回未找到，明明近在咫尺的 `[4]` 号位却永远成了失踪人口！

![开放寻址法直接置空扯断查找链与墓碑懒删除对比](../../../../assets/whiteboard/openAddressingHash-tombstone-zh.jpg)

正确的做法叫做**墓碑懒删除（Tombstone Lazy Deletion）**。删除 `[3]` 号槽时，我们不把它彻底擦成 `EMPTY`，而是贴上一块特殊的 `TOMBSTONE`（已删除）墓碑标记。

有了这块墓碑，整张表的读写规矩就彻底理顺了。

查找 `get(key)` 碰到 `TOMBSTONE` 时不能停步，必须跨过去继续往后探测，直到命中目标键或者真正撞上从未住过人的 `EMPTY` 才停止。

插入 `put(key, val)` 在探测途中记下遇到的第一块 `TOMBSTONE` 位置，继续往后确认键确实不重复后，就可以把新键顺手复用写进那块墓碑槽里，绝不浪费空间。

扩容判断时要注意把「真实元素数量 + 墓碑数量」加在一起算占用率。要是墓碑攒得太多把整张表铺满了，查找每次都得跨过一堆废墓碑，速度照样会退化成 $O(n)$。通过定期 Rehash 搬迁到新数组，顺手把所有墓碑彻底扫地出门，整张表瞬间恢复满血状态。

## 真实项目里开放寻址法有多猛

别看开放寻址法处理删除稍微绕一点弯，在追求极致内存和吞吐的工业级系统里，它其实比链地址法还受宠。

每天写 Python 的同学几乎都在享受它的红利。Python 3.6 之后的 `dict` 底层采用了「紧凑数组 + 开放寻址索引表」的双层结构，专门把散列的槽位索引压进极小的整数数组里，真实键值对紧挨着顺序存放在另一块数组里，不仅靠伪随机探测规避聚集，还一举省下 20% 以上的内存并天然保住了插入顺序。

在 Java 并发编程里，`ThreadLocal` 内部维护线程私有变量的 `ThreadLocalMap` 就是标准的线性探测开放寻址表。由于每个线程的局部变量通常很少，不需要链表节点封装，直接平铺数组既轻量又快；而它专门在每次 `get/set` 时顺手清理过期槽位，也是为了防止开放寻址表被失效引用占坑导致内存泄漏。

再看 C++ 和 Rust 生态，Google 开源的 **SwissTable**（也是 Rust 标准库 `HashMap` 的默认底座 `hashbrown`）把开放寻址法玩出了艺术感。它把每 16 个槽位的 7 位哈希指纹打包成一组控制字节，借助 CPU 的 SIMD 单指令多数据能力，一条硬件指令同时并行比对 16 个槽位，把探测速度快到几乎贴近硬件物理极限。

## 开放寻址法与链地址法什么时候各显神通

很多同学学完两种哈希实现后，还是拿不准工程里到底该选哪一种。

其实抓住「数据规模」和「内存形态」两个抓手就很好拍板。如果你存的是小对象、整数或者对 CPU 缓存延迟极度敏感，且能够提前控制好负载因子在 `0.5` 左右，开放寻址法省掉海量指针与堆分配，性能往往完胜链地址法。反过来，如果你的键和值对象特别庞大、数据量波动剧烈、删除极其频繁，或者不希望因为负载偏高导致性能陡崖式下跌，[链地址法哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 会稳健得多。两者的完整维度对比可以随时查阅 [链地址法 vs 开放寻址法](https://algo.codefather.cn/compare/chained-hash-vs-open-addressing?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现带墓碑与自动扩容的开放寻址哈希表

纸上谈兵容易漏掉墓碑复用和重复键校验这两个坑，我们直接写一个工业级的 `LinearProbingHashMap`。它同时管理着 `EMPTY`（空）、`OCCUPIED`（在用）和 `TOMBSTONE`（已删）三种槽位状态，在 `put` 时会记住第一个墓碑槽位并先走完查重，防止出现「把同一个键插进前面墓碑槽导致双份键」的隐蔽 Bug；当有效键加上墓碑总数超过容量的 `50%` 时，自动触发 Rehash 并把全部墓碑一并清空。

#### 💻 线性探测开放寻址哈希表（含墓碑与自动扩容）

<details open>
<summary><b>Python</b></summary>

```python
class LinearProbingHashMap:
    _TOMBSTONE = object()

    def __init__(self, initial_capacity: int = 8):
        self.capacity = initial_capacity
        self.keys = [None] * self.capacity
        self.vals = [None] * self.capacity
        self.size = 0
        self.tombstones = 0

    def _rehash(self, new_cap: int) -> None:
        old_keys, old_vals = self.keys, self.vals
        self.capacity = new_cap
        self.keys = [None] * new_cap
        self.vals = [None] * new_cap
        self.size = 0
        self.tombstones = 0
        for k, v in zip(old_keys, old_vals):
            if k is not None and k is not self._TOMBSTONE:
                self.put(k, v)

    def put(self, key: str, val) -> None:
        if (self.size + self.tombstones + 1) / self.capacity > 0.5:
            self._rehash(self.capacity * 2)
        base = hash(key) % self.capacity
        first_tomb = -1
        for step in range(self.capacity):
            slot = (base + step) % self.capacity
            cur = self.keys[slot]
            if cur is None:
                target = first_tomb if first_tomb != -1 else slot
                if first_tomb != -1:
                    self.tombstones -= 1
                self.keys[target] = key
                self.vals[target] = val
                self.size += 1
                return
            if cur is self._TOMBSTONE:
                if first_tomb == -1:
                    first_tomb = slot
            elif cur == key:
                self.vals[slot] = val
                return

    def get(self, key: str):
        base = hash(key) % self.capacity
        for step in range(self.capacity):
            slot = (base + step) % self.capacity
            cur = self.keys[slot]
            if cur is None:
                return None
            if cur is not self._TOMBSTONE and cur == key:
                return self.vals[slot]
        return None

    def delete(self, key: str) -> bool:
        base = hash(key) % self.capacity
        for step in range(self.capacity):
            slot = (base + step) % self.capacity
            cur = self.keys[slot]
            if cur is None:
                return False
            if cur is not self._TOMBSTONE and cur == key:
                self.keys[slot] = self._TOMBSTONE
                self.vals[slot] = None
                self.size -= 1
                self.tombstones += 1
                return True
        return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const EMPTY = 0;
const OCCUPIED = 1;
const TOMBSTONE = 2;

class LinearProbingHashMap {
  constructor(initialCapacity = 8) {
    this.capacity = initialCapacity;
    this.states = new Uint8Array(this.capacity);
    this.keys = new Array(this.capacity);
    this.vals = new Array(this.capacity);
    this.size = 0;
    this.tombstones = 0;
  }

  _hash(key, cap = this.capacity) {
    const s = String(key);
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % cap;
  }

  _rehash(newCap) {
    console.log("[开放寻址 Rehash] 容量 " + this.capacity + " -> " + newCap + "，顺手清理 " + this.tombstones + " 块墓碑");
    const oldStates = this.states;
    const oldKeys = this.keys;
    const oldVals = this.vals;
    this.capacity = newCap;
    this.states = new Uint8Array(newCap);
    this.keys = new Array(newCap);
    this.vals = new Array(newCap);
    this.size = 0;
    this.tombstones = 0;
    for (let i = 0; i < oldStates.length; i++) {
      if (oldStates[i] === OCCUPIED) this.put(oldKeys[i], oldVals[i]);
    }
  }

  put(key, val) {
    if ((this.size + this.tombstones + 1) / this.capacity > 0.5) {
      this._rehash(this.size * 2 >= this.capacity ? this.capacity * 2 : this.capacity);
    }
    let idx = this._hash(key);
    let firstTombstone = -1;
    for (let step = 0; step < this.capacity; step++) {
      const slot = (idx + step) % this.capacity;
      const st = this.states[slot];
      if (st === OCCUPIED && this.keys[slot] === key) {
        this.vals[slot] = val;
        return;
      }
      if (st === TOMBSTONE && firstTombstone === -1) {
        firstTombstone = slot;
      }
      if (st === EMPTY) {
        const target = firstTombstone !== -1 ? firstTombstone : slot;
        if (firstTombstone !== -1) this.tombstones--;
        this.states[target] = OCCUPIED;
        this.keys[target] = key;
        this.vals[target] = val;
        this.size++;
        return;
      }
    }
  }

  get(key) {
    const idx = this._hash(key);
    for (let step = 0; step < this.capacity; step++) {
      const slot = (idx + step) % this.capacity;
      const st = this.states[slot];
      if (st === EMPTY) return undefined;
      if (st === OCCUPIED && this.keys[slot] === key) return this.vals[slot];
    }
    return undefined;
  }

  delete(key) {
    const idx = this._hash(key);
    for (let step = 0; step < this.capacity; step++) {
      const slot = (idx + step) % this.capacity;
      const st = this.states[slot];
      if (st === EMPTY) return false;
      if (st === OCCUPIED && this.keys[slot] === key) {
        this.states[slot] = TOMBSTONE;
        this.keys[slot] = undefined;
        this.vals[slot] = undefined;
        this.size--;
        this.tombstones++;
        return true;
      }
    }
    return false;
  }
}

// 运行演示与自测
const lp = new LinearProbingHashMap(8);
lp.put("apple", 10);
lp.put("cat", 20);
lp.put("pear", 35);
lp.delete("cat"); // 放置墓碑，不扯断探测链
console.log("删掉 cat 后查 pear:", lp.get("pear"), "墓碑数:", lp.tombstones);
lp.put("grape", 50);
lp.put("melon", 60);
lp.put("peach", 70); // 触发 Rehash 清理墓碑
console.log("当前容量:", lp.capacity, "有效键数:", lp.size, "剩余墓碑:", lp.tombstones);
console.log(lp.get("pear") === 35 && lp.get("cat") === undefined && lp.get("peach") === 70
  ? "✅ 开放寻址法（墓碑懒删与自动扩容）测试通过"
  : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
const enum SlotState { Empty = 0, Occupied = 1, Tombstone = 2 }

class LinearProbingHashMap<V> {
  private states: Uint8Array;
  private keys: (string | undefined)[];
  private vals: (V | undefined)[];
  public size = 0;
  private tombstones = 0;

  constructor(public capacity = 8) {
    this.states = new Uint8Array(capacity);
    this.keys = new Array(capacity);
    this.vals = new Array(capacity);
  }

  private hash(key: string): number {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % this.capacity;
  }

  private rehash(newCap: number): void {
    const oldStates = this.states;
    const oldKeys = this.keys;
    const oldVals = this.vals;
    this.capacity = newCap;
    this.states = new Uint8Array(newCap);
    this.keys = new Array(newCap);
    this.vals = new Array(newCap);
    this.size = 0;
    this.tombstones = 0;
    for (let i = 0; i < oldStates.length; i++) {
      if (oldStates[i] === SlotState.Occupied) {
        this.put(oldKeys[i] as string, oldVals[i] as V);
      }
    }
  }

  put(key: string, val: V): void {
    if ((this.size + this.tombstones + 1) / this.capacity > 0.5) {
      this.rehash(this.capacity * 2);
    }
    const base = this.hash(key);
    let firstTombstone = -1;
    for (let step = 0; step < this.capacity; step++) {
      const slot = (base + step) % this.capacity;
      if (this.states[slot] === SlotState.Occupied && this.keys[slot] === key) {
        this.vals[slot] = val;
        return;
      }
      if (this.states[slot] === SlotState.Tombstone && firstTombstone === -1) {
        firstTombstone = slot;
      }
      if (this.states[slot] === SlotState.Empty) {
        const target = firstTombstone !== -1 ? firstTombstone : slot;
        if (firstTombstone !== -1) this.tombstones--;
        this.states[target] = SlotState.Occupied;
        this.keys[target] = key;
        this.vals[target] = val;
        this.size++;
        return;
      }
    }
  }

  get(key: string): V | undefined {
    const base = this.hash(key);
    for (let step = 0; step < this.capacity; step++) {
      const slot = (base + step) % this.capacity;
      if (this.states[slot] === SlotState.Empty) return undefined;
      if (this.states[slot] === SlotState.Occupied && this.keys[slot] === key) {
        return this.vals[slot];
      }
    }
    return undefined;
  }

  delete(key: string): boolean {
    const base = this.hash(key);
    for (let step = 0; step < this.capacity; step++) {
      const slot = (base + step) % this.capacity;
      if (this.states[slot] === SlotState.Empty) return false;
      if (this.states[slot] === SlotState.Occupied && this.keys[slot] === key) {
        this.states[slot] = SlotState.Tombstone;
        this.size--;
        this.tombstones++;
        return true;
      }
    }
    return false;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LinearProbingHashMap<V> {
    private static final int EMPTY = 0, OCCUPIED = 1, TOMBSTONE = 2;
    private int[] state;
    private String[] keys;
    private V[] vals;
    private int size = 0, tombstones = 0;

    @SuppressWarnings("unchecked")
    public LinearProbingHashMap(int cap) {
        state = new int[cap];
        keys = new String[cap];
        vals = (V[]) new Object[cap];
    }

    private int baseIndex(String key) {
        return (key.hashCode() & 0x7fffffff) % keys.length;
    }

    @SuppressWarnings("unchecked")
    private void rehash(int newCap) {
        int[] oldState = state;
        String[] oldKeys = keys;
        V[] oldVals = vals;
        state = new int[newCap];
        keys = new String[newCap];
        vals = (V[]) new Object[newCap];
        size = 0;
        tombstones = 0;
        for (int i = 0; i < oldState.length; i++) {
            if (oldState[i] == OCCUPIED) put(oldKeys[i], oldVals[i]);
        }
    }

    public void put(String key, V val) {
        if ((size + tombstones + 1) * 2 > keys.length) rehash(keys.length * 2);
        int base = baseIndex(key), firstTomb = -1;
        for (int step = 0; step < keys.length; step++) {
            int slot = (base + step) % keys.length;
            if (state[slot] == OCCUPIED && keys[slot].equals(key)) { vals[slot] = val; return; }
            if (state[slot] == TOMBSTONE && firstTomb == -1) firstTomb = slot;
            if (state[slot] == EMPTY) {
                int target = firstTomb != -1 ? firstTomb : slot;
                if (firstTomb != -1) tombstones--;
                state[target] = OCCUPIED;
                keys[target] = key;
                vals[target] = val;
                size++;
                return;
            }
        }
    }

    public V get(String key) {
        int base = baseIndex(key);
        for (int step = 0; step < keys.length; step++) {
            int slot = (base + step) % keys.length;
            if (state[slot] == EMPTY) return null;
            if (state[slot] == OCCUPIED && keys[slot].equals(key)) return vals[slot];
        }
        return null;
    }

    public boolean delete(String key) {
        int base = baseIndex(key);
        for (int step = 0; step < keys.length; step++) {
            int slot = (base + step) % keys.length;
            if (state[slot] == EMPTY) return false;
            if (state[slot] == OCCUPIED && keys[slot].equals(key)) {
                state[slot] = TOMBSTONE;
                size--;
                tombstones++;
                return true;
            }
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <optional>
#include <string>
#include <vector>

class LinearProbingHashMap {
    enum State { EMPTY, OCCUPIED, TOMBSTONE };
    struct Slot { State state = EMPTY; std::string key; int val = 0; };
    std::vector<Slot> table;
    size_t count = 0, tombs = 0;

    size_t baseIndex(const std::string& key) const {
        return std::hash<std::string>{}(key) % table.size();
    }

    void rehash(size_t newCap) {
        auto old = std::move(table);
        table.assign(newCap, Slot{});
        count = tombs = 0;
        for (const auto& s : old) {
            if (s.state == OCCUPIED) put(s.key, s.val);
        }
    }

public:
    explicit LinearProbingHashMap(size_t cap = 8) : table(cap) {}

    void put(const std::string& key, int val) {
        if ((count + tombs + 1) * 2 > table.size()) rehash(table.size() * 2);
        size_t base = baseIndex(key);
        int firstTomb = -1;
        for (size_t step = 0; step < table.size(); ++step) {
            size_t slot = (base + step) % table.size();
            if (table[slot].state == OCCUPIED && table[slot].key == key) {
                table[slot].val = val;
                return;
            }
            if (table[slot].state == TOMBSTONE && firstTomb == -1) firstTomb = static_cast<int>(slot);
            if (table[slot].state == EMPTY) {
                size_t target = firstTomb != -1 ? static_cast<size_t>(firstTomb) : slot;
                if (firstTomb != -1) --tombs;
                table[target] = {OCCUPIED, key, val};
                ++count;
                return;
            }
        }
    }

    std::optional<int> get(const std::string& key) const {
        size_t base = baseIndex(key);
        for (size_t step = 0; step < table.size(); ++step) {
            size_t slot = (base + step) % table.size();
            if (table[slot].state == EMPTY) return std::nullopt;
            if (table[slot].state == OCCUPIED && table[slot].key == key) return table[slot].val;
        }
        return std::nullopt;
    }

    bool erase(const std::string& key) {
        size_t base = baseIndex(key);
        for (size_t step = 0; step < table.size(); ++step) {
            size_t slot = (base + step) % table.size();
            if (table[slot].state == EMPTY) return false;
            if (table[slot].state == OCCUPIED && table[slot].key == key) {
                table[slot].state = TOMBSTONE;
                --count;
                ++tombs;
                return true;
            }
        }
        return false;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "hash/fnv"

const (
	slotEmpty     = 0
	slotOccupied  = 1
	slotTombstone = 2
)

type lpSlot struct {
	state uint8
	key   string
	val   int
}

type LinearProbingHashMap struct {
	table []lpSlot
	size  int
	tombs int
}

func NewLinearProbingHashMap(cap int) *LinearProbingHashMap {
	return &LinearProbingHashMap{table: make([]lpSlot, cap)}
}

func (m *LinearProbingHashMap) base(key string) int {
	h := fnv.New32a()
	h.Write([]byte(key))
	return int(h.Sum32()) % len(m.table)
}

func (m *LinearProbingHashMap) rehash(newCap int) {
	old := m.table
	m.table = make([]lpSlot, newCap)
	m.size, m.tombs = 0, 0
	for _, s := range old {
		if s.state == slotOccupied {
			m.Put(s.key, s.val)
		}
	}
}

func (m *LinearProbingHashMap) Put(key string, val int) {
	if (m.size+m.tombs+1)*2 > len(m.table) {
		m.rehash(len(m.table) * 2)
	}
	base, firstTomb := m.base(key), -1
	for step := 0; step < len(m.table); step++ {
		slot := (base + step) % len(m.table)
		switch m.table[slot].state {
		case slotOccupied:
			if m.table[slot].key == key {
				m.table[slot].val = val
				return
			}
		case slotTombstone:
			if firstTomb == -1 {
				firstTomb = slot
			}
		case slotEmpty:
			target := slot
			if firstTomb != -1 {
				target = firstTomb
				m.tombs--
			}
			m.table[target] = lpSlot{state: slotOccupied, key: key, val: val}
			m.size++
			return
		}
	}
}

func (m *LinearProbingHashMap) Get(key string) (int, bool) {
	base := m.base(key)
	for step := 0; step < len(m.table); step++ {
		slot := (base + step) % len(m.table)
		if m.table[slot].state == slotEmpty {
			return 0, false
		}
		if m.table[slot].state == slotOccupied && m.table[slot].key == key {
			return m.table[slot].val, true
		}
	}
	return 0, false
}
```

</details>


你可以点上面的「运行代码」，观察删除 `cat` 变成墓碑后依然能精准查出 `pear`，随后再次插入新键复用墓碑，并在占满半数槽位时自动 Rehash 清理所有墓碑的完整日志。

## 常见变种与下一步学习路线

除了基础线性探测，工程界还演化出两款非常迷人的开放寻址变种。

一款是 **Robin Hood Hashing（罗宾汉哈希）**，名字取自劫富济贫的典故。如果一个刚进来的新键距离它理想槽位已经偏了 4 步（很「穷」），碰上当前槽位里只偏了 1 步的老键（很「富」），就把老键挤出去继续探测、让新键占下这个位置。这样把所有键的最大探测偏移量压得极度均匀，查询波动极小。

另一款是 **Cuckoo Hashing（布谷鸟哈希）**，准备两张表和两个哈希函数，每个键只有两个合法落脚点，查起来严格最坏 $O(1)$，插入撞车时像布谷鸟一样把原住户踢去另一张表的备用窝。

把链地址法和开放寻址法两块基石全部吃透之后，下一步推荐马上解锁极具想象力的概率型哈希结构 [布隆过滤器](https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看怎么在不存原始数据的情况下用极小内存拦截上亿级重复请求。如果想巩固数组与哈希的组合手感，也可以顺手刷一道 [寻找重复数](https://algo.codefather.cn/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [无重复字符的最长子串](https://algo.codefather.cn/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#705 设计哈希集合](https://leetcode.cn/problems/design-hashset/) (Easy)
- [#706 设计哈希映射](https://leetcode.cn/problems/design-hashmap/) (Easy)
- [#380 O(1) 时间插入、删除和获取随机元素](https://leetcode.cn/problems/insert-delete-getrandom-o1/) (Medium)
- [#287 寻找重复数](https://leetcode.cn/problems/find-the-duplicate-number/) (Medium)

## 常见问题 (FAQ)

**Q: 开放寻址法的负载因子为什么一般控制在 0.5 到 0.7，不能像链地址法那样超过 1？**

开放寻址法每个槽位最多只放 1 个元素，因此理论上负载因子绝不可能超过 1。而且线性探测在负载超过 0.7 之后，平均探测步数会按 1 / (1 - α)² 急剧飙升，所以工程上一般会在 0.5 到 0.67 左右提前扩容。

**Q: 为什么 Python dict 和 Rust HashMap 用开放寻址，而 Java HashMap 坚持用链地址法？**

Java HashMap 诞生早、生态里大量历史代码依赖其默认 0.75 负载因子和稳定扩容表现，且 Java 对象本身就在堆上通过引用存放，挂链表的额外开销相对小；而 Python dict 与 Rust hashbrown 更看重极致内存紧凑度与现代 CPU 缓存/SIMD 吞吐，因此采用开放寻址。

**Q: 除了墓碑标记，开放寻址法删除还有没有不需要墓碑的办法？**

有，线性探测可以使用「向后移位修复法（Backward Shift Deletion）」：删掉槽位 i 后，往后检查受影响的元素，如果某个元素的原始哈希位置在空洞 i 之前或正好是 i，就把它往前搬填补空洞，循环直到遇见真正的空槽。这种方法没有墓碑残留，但只适用于线性探测。

**Q: 什么是罗宾汉哈希（Robin Hood Hashing），它解决了什么问题？**

罗宾汉哈希是线性探测的进阶版，记录每个元素距离理想桶的偏移步数（PSL）。插入时如果新元素的偏移大于当前槽位原住户的偏移，就让新元素占下这个位置、把原住户往后挤，以此拉平所有键的探测方差，即使在 0.85 高负载下查询延迟依然非常稳定。

**Q: 二次探测为什么有时候表明明还没满却找不到空槽？**

平方数对某些合数取模并不会覆盖所有余数类，可能只在一半甚至更少的槽位里反复打转。工程上保证能找到空槽的经典条件有两个：一是容量取质数且负载因子严格小于 0.5；二是容量取 2 的幂并改用三角数探测步长 (i² + i) / 2，它被数学证明恰好遍历全部槽位一遍。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
