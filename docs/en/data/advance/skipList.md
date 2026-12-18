# Skip List (跳表)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A Skip List layers multiple probabilistic express-lane indexes directly on top of a sorted linked list. Without any complex tree rotations or recoloring rules, simple coin flips determine each node's height and deliver $O(\log n)$ expected time for search, insertion, and deletion.

Skip Lists power Redis Sorted Sets (ZSet), LevelDB and RocksDB MemTables, and Java's lock-free `ConcurrentSkipListMap`.

Keep one mental picture in mind from the start: Level 0 is a local train stopping at every node, while higher levels are express trains skipping over huge stretches—ride high to cover distance, drop down a floor whenever the next stop overshoots.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Advanced Structures | `O(log n)` | `O(n)` | `O(log n)` |

![Skip List Whiteboard Diagram](../../../../assets/whiteboard/skipList-en.jpg)

## Understanding Skip Lists Through Express Trains

Imagine riding a 32-station subway line where only local trains exist—reaching station 28 means stopping at every single platform along the way. A sorted [Singly Linked List](https://algo.codefather.cn/en/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) suffers the exact same pain: unlike a sorted [Array](https://algo.codefather.cn/en/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) where [Binary Search](https://algo.codefather.cn/en/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) jumps straight to the middle in $O(\log n)$, a linked list cannot jump by index, forcing $O(n)$ linear scans.

![Step-by-step lookup trace for 19 showing express right jumps and drop-downs on overshoot](../../../../assets/whiteboard/skipList-express-search-en.jpg)

In 1990, William Pugh invented the **Skip List** to bring $O(\log n)$ jumps to linked lists without complex tree rotations. Keep every sorted element on Level 0 (the local track), then build express lanes on Level 1, Level 2, and up by linking a subset of nodes.

To find a target, start on the highest express lane and look ahead before stepping right. If the next stop is still smaller than your target, ride forward; if it overshoots, step down one floor to a slower lane and continue until you land right at your target on Level 0.

Trace a lookup for `19` when Level 0 holds `3 -> 7 -> 11 -> 19 -> 25 -> 30`, Level 1 holds `3 -> 11 -> 25`, and Level 2 holds `3 -> 25`:

| Step | Current Level & Node | Peek Next Stop | Compare vs `19` | Action |
| --- | --- | --- | --- | --- |
| 1 | Level `2` `head` | `3` | `3 < 19` | Jump right to Level `2` `3` |
| 2 | Level `2` `3` | `25` | `25 > 19` | Overshoots — drop to Level `1` `3` |
| 3 | Level `1` `3` | `11` | `11 < 19` | Jump right to Level `1` `11` |
| 4 | Level `1` `11` | `25` | `25 > 19` | Overshoots — drop to Level `0` `11` |
| 5 | Level `0` `11` | `19` | `19 === 19` | Step right once and hit `19` |

## Coin-Flip Balancing and Redis's p = 0.25 Secret

If you enforced rigid spacing ("promote every 2nd node"), inserting one key at the front would shatter the spacing and trigger an $O(n)$ rebuild. Skip Lists throw away rigid rebalancing and simply **flip a weighted coin**.

Every new node lands on Level 0, then keeps promoting one floor higher while a random draw falls below probability $p$ (capped at `MAX_LEVEL`). Statistically, each higher floor holds roughly a fraction $p$ of the floor below, keeping expected height tightly at $O(\log n)$ with zero rotations.

Textbooks often use $p = 0.5$, whereas **Redis ZSet deliberately sets `ZSKIPLIST_P = 0.25` and `ZSKIPLIST_MAXLEVEL = 32`**. The memory math makes this choice obvious:

$$\mathbb{E}[\text{height}] = \frac{1}{1 - p}$$

At $p = 0.5$, each node averages `2.0` forward pointers; at $p = 0.25$, that drops to just `1.33` pointers per node—saving substantial RAM while keeping search cost nearly identical and friendlier to CPU caches. And 32 levels at base 4 comfortably index $4^{32} = 2^{64}$ elements!

During `insert` and `erase`, we keep an `update[]` array storing the rightmost predecessor strictly smaller than the target on every level, splice pointers cleanly across `0..newLevel - 1`, and shrink `level` whenever deletions empty out the top floor.

| Operation | Average Time | Worst Time | Key Mechanism |
| --- | --- | --- | --- |
| Search | $O(\log n)$ | $O(n)$ (negligible prob.) | Jump right on top lane, drop on overshoot |
| Insert | $O(\log n)$ | $O(n)$ | Track `update[]` predecessors + coin-flip height |
| Delete | $O(\log n)$ | $O(n)$ | Bypass node per level and trim empty top levels |
| Range Scan `[L, R]` | $O(\log n + k)$ | $O(n)$ | Seek start, then walk $k$ steps along Level 0 |
| Rank / Kth Element | $O(\log n)$ | $O(n)$ | Accumulate per-link `span` counts along path |
| Space | $O(n)$ | $O(n \log n)$ | Avg 1.33 forward pointers/node at $p = 0.25$ |

## Where Skip Lists Power Production Systems

**Redis Sorted Sets (ZSet)** power real-time game leaderboards, activity rankings, and delayed job queues. Redis attaches a `span` integer to every forward pointer (counting how many Level-0 hops it jumps), unlocking $O(\log n)$ `ZRANK` and $O(\log n + k)$ `ZRANGE`, paired with a [Hash Table](https://algo.codefather.cn/en/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for $O(1)$ `ZSCORE` lookups.

**LevelDB and RocksDB MemTables** buffer high-velocity random writes inside an in-memory sorted Skip List before flushing sequentially along Level 0 into immutable on-disk SSTables—avoiding tree rotations and enabling high-throughput lock-free single-writer reads.

**Java's `ConcurrentSkipListMap`** uses Skip Lists because insertions and deletions only touch local adjacent pointers via atomic CAS, avoiding the subtree-wide lock contention caused by Red-Black Tree rotations.

**Apache Lucene Inverted Indexes** attach skip pointers over long sorted posting lists so multi-term AND queries leap across thousands of non-matching document IDs in microseconds.

## Skip List vs. Red-Black Tree and B+ Tree

Why did Redis's creator Antirez pick a Skip List over a [Red-Black Tree](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)? Three pragmatic engineering reasons: (1) range queries simply walk Level 0 sequentially after seeking the start, (2) the code is dramatically shorter, clearer, and easier to extend with `span` ranks, and (3) tuning $p$ lets you trade RAM directly against lookup speed while remaining concurrency-friendly. Explore the full breakdown in [Skip List vs. Red-Black Tree](https://algo.codefather.cn/en/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

Against a [B+ Tree](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), the dividing line is storage media: **Skip Lists rule RAM, B+ Trees rule disk**. B+ Trees pack hundreds of keys per 16 KB page to keep disk I/O around 3 hops for 20M+ rows, whereas Skip Lists chase heap pointers directly in memory.

## Build a Core Skip List and a Ranked Skip List

Coding both a clean classic Skip List and a Redis-style span-ranked Skip List makes every pointer splice crystal clear.

![How forward-pointer span values sum along the search path to compute O(log n) rank](../../../../assets/whiteboard/skipList-span-rank-en.jpg)

### 1. Start With a Standard Skip List

`BasicSkipList` mirrors Redis's `P = 0.25` and implements `search`, `insert`, and `erase` via the `update[]` predecessor array:

#### 💻 Core Skip List (BasicSkipList)

<details open>
<summary><b>Python</b></summary>

```python
import random


class SkipNode:
    __slots__ = ("val", "forward")

    def __init__(self, val: float, level: int):
        self.val = val
        self.forward = [None] * level


class BasicSkipList:
    def __init__(self, max_level: int = 16, p: float = 0.25):
        self.max_level = max_level
        self.p = p
        self.level = 1
        self.head = SkipNode(float("-inf"), max_level)

    def _random_level(self) -> int:
        lvl = 1
        while random.random() < self.p and lvl < self.max_level:
            lvl += 1
        return lvl

    def search(self, target: int) -> bool:
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < target:
                curr = curr.forward[i]
        curr = curr.forward[0]
        return curr is not None and curr.val == target

    def insert(self, val: int) -> bool:
        update = [None] * self.max_level
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < val:
                curr = curr.forward[i]
            update[i] = curr

        if curr.forward[0] is not None and curr.forward[0].val == val:
            return False

        new_level = self._random_level()
        if new_level > self.level:
            for i in range(self.level, new_level):
                update[i] = self.head
            self.level = new_level

        node = SkipNode(val, new_level)
        for i in range(new_level):
            node.forward[i] = update[i].forward[i]
            update[i].forward[i] = node
        return True

    def erase(self, val: int) -> bool:
        update = [None] * self.max_level
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < val:
                curr = curr.forward[i]
            update[i] = curr

        target = curr.forward[0]
        if target is None or target.val != val:
            return False

        for i in range(self.level):
            if update[i].forward[i] is not target:
                break
            update[i].forward[i] = target.forward[i]

        while self.level > 1 and self.head.forward[self.level - 1] is None:
            self.level -= 1
        return True


if __name__ == "__main__":
    sl = BasicSkipList()
    for x in [19, 3, 25, 7, 30, 11]:
        sl.insert(x)
    assert sl.search(19) and sl.erase(11) and not sl.search(11)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class SkipNode {
  constructor(val, level) {
    this.val = val;
    this.forward = new Array(level).fill(null);
  }
}

class BasicSkipList {
  constructor(maxLevel = 16, p = 0.25) {
    this.maxLevel = maxLevel;
    this.p = p; // Redis 同款晋升概率 0.25
    this.level = 1;
    this.head = new SkipNode(-Infinity, maxLevel);
  }

  _randomLevel() {
    let lvl = 1;
    while (Math.random() < this.p && lvl < this.maxLevel) {
      lvl++;
    }
    return lvl;
  }

  // O(log n) 期望查找：高层快跳、遇大下沉
  search(target) {
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < target) {
        curr = curr.forward[i];
      }
    }
    curr = curr.forward[0];
    return curr !== null && curr.val === target;
  }

  // O(log n) 期望插入（去重集合语义）
  insert(val) {
    const update = new Array(this.maxLevel).fill(null);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        curr = curr.forward[i];
      }
      update[i] = curr;
    }

    const next = curr.forward[0];
    if (next !== null && next.val === val) return false;

    const newLevel = this._randomLevel();
    if (newLevel > this.level) {
      for (let i = this.level; i < newLevel; i++) {
        update[i] = this.head;
      }
      this.level = newLevel;
    }

    const node = new SkipNode(val, newLevel);
    for (let i = 0; i < newLevel; i++) {
      node.forward[i] = update[i].forward[i];
      update[i].forward[i] = node;
    }
    return true;
  }

  // O(log n) 期望删除，并回收变空的最高层
  erase(val) {
    const update = new Array(this.maxLevel).fill(null);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        curr = curr.forward[i];
      }
      update[i] = curr;
    }

    const target = curr.forward[0];
    if (target === null || target.val !== val) return false;

    for (let i = 0; i < this.level; i++) {
      if (update[i].forward[i] !== target) break;
      update[i].forward[i] = target.forward[i];
    }
    while (this.level > 1 && this.head.forward[this.level - 1] === null) {
      this.level--;
    }
    return true;
  }

  toArray() {
    const res = [];
    let curr = this.head.forward[0];
    while (curr !== null) {
      res.push(curr.val);
      curr = curr.forward[0];
    }
    return res;
  }
}

// 运行演示与自测
const sl = new BasicSkipList();
[19, 3, 25, 7, 30, 11].forEach((v) => sl.insert(v));
console.log("插入后有序序列:", sl.toArray(), "当前层高:", sl.level);
console.log("查找 19:", sl.search(19), "查找 15:", sl.search(15));
sl.erase(11);
sl.erase(30);
console.log("删除 11 和 30 后:", sl.toArray());
const ok = sl.search(19) && !sl.search(11) && JSON.stringify(sl.toArray()) === "[3,7,19,25]";
console.log(ok ? "✅ 基础跳表查插删自测全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class SkipNode {
  forward: (SkipNode | null)[];
  constructor(public val: number, level: number) {
    this.forward = new Array<SkipNode | null>(level).fill(null);
  }
}

export class BasicSkipList {
  private level = 1;
  private head: SkipNode;

  constructor(private readonly maxLevel = 16, private readonly p = 0.25) {
    this.head = new SkipNode(Number.NEGATIVE_INFINITY, maxLevel);
  }

  private randomLevel(): number {
    let lvl = 1;
    while (Math.random() < this.p && lvl < this.maxLevel) lvl++;
    return lvl;
  }

  search(target: number): boolean {
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < target) {
        curr = curr.forward[i]!;
      }
    }
    const cand = curr.forward[0];
    return cand !== null && cand.val === target;
  }

  insert(val: number): boolean {
    const update = new Array<SkipNode>(this.maxLevel);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        curr = curr.forward[i]!;
      }
      update[i] = curr;
    }
    if (curr.forward[0] && curr.forward[0]!.val === val) return false;

    const newLevel = this.randomLevel();
    if (newLevel > this.level) {
      for (let i = this.level; i < newLevel; i++) update[i] = this.head;
      this.level = newLevel;
    }
    const node = new SkipNode(val, newLevel);
    for (let i = 0; i < newLevel; i++) {
      node.forward[i] = update[i].forward[i];
      update[i].forward[i] = node;
    }
    return true;
  }

  erase(val: number): boolean {
    const update = new Array<SkipNode>(this.maxLevel);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        curr = curr.forward[i]!;
      }
      update[i] = curr;
    }
    const target = curr.forward[0];
    if (!target || target.val !== val) return false;

    for (let i = 0; i < this.level; i++) {
      if (update[i].forward[i] !== target) break;
      update[i].forward[i] = target.forward[i];
    }
    while (this.level > 1 && this.head.forward[this.level - 1] === null) {
      this.level--;
    }
    return true;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Random;

public class BasicSkipList {
    private static final int MAX_LEVEL = 16;
    private static final double P = 0.25;

    private static class Node {
        int val;
        Node[] forward;
        Node(int val, int level) {
            this.val = val;
            this.forward = new Node[level];
        }
    }

    private final Node head = new Node(Integer.MIN_VALUE, MAX_LEVEL);
    private final Random rand = new Random();
    private int level = 1;

    private int randomLevel() {
        int lvl = 1;
        while (rand.nextDouble() < P && lvl < MAX_LEVEL) lvl++;
        return lvl;
    }

    public boolean search(int target) {
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < target) {
                curr = curr.forward[i];
            }
        }
        curr = curr.forward[0];
        return curr != null && curr.val == target;
    }

    public boolean insert(int val) {
        Node[] update = new Node[MAX_LEVEL];
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                curr = curr.forward[i];
            }
            update[i] = curr;
        }
        if (curr.forward[0] != null && curr.forward[0].val == val) return false;

        int newLevel = randomLevel();
        if (newLevel > level) {
            for (int i = level; i < newLevel; i++) update[i] = head;
            level = newLevel;
        }
        Node node = new Node(val, newLevel);
        for (int i = 0; i < newLevel; i++) {
            node.forward[i] = update[i].forward[i];
            update[i].forward[i] = node;
        }
        return true;
    }

    public boolean erase(int val) {
        Node[] update = new Node[MAX_LEVEL];
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                curr = curr.forward[i];
            }
            update[i] = curr;
        }
        Node target = curr.forward[0];
        if (target == null || target.val != val) return false;

        for (int i = 0; i < level; i++) {
            if (update[i].forward[i] != target) break;
            update[i].forward[i] = target.forward[i];
        }
        while (level > 1 && head.forward[level - 1] == null) level--;
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
#include <random>
#include <vector>

class BasicSkipList {
    static constexpr int MAX_LEVEL = 16;
    static constexpr double P = 0.25;

    struct Node {
        int val;
        std::vector<Node*> forward;
        Node(int v, int lvl) : val(v), forward(lvl, nullptr) {}
    };

    Node* head;
    int level = 1;
    std::mt19937 rng{std::random_device{}()};
    std::uniform_real_distribution<double> dist{0.0, 1.0};

    int randomLevel() {
        int lvl = 1;
        while (dist(rng) < P && lvl < MAX_LEVEL) ++lvl;
        return lvl;
    }

public:
    BasicSkipList() : head(new Node(INT_MIN, MAX_LEVEL)) {}

    ~BasicSkipList() {
        Node* curr = head;
        while (curr) {
            Node* nxt = curr->forward[0];
            delete curr;
            curr = nxt;
        }
    }

    bool search(int target) const {
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < target) {
                curr = curr->forward[i];
            }
        }
        curr = curr->forward[0];
        return curr && curr->val == target;
    }

    bool insert(int val) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < val) {
                curr = curr->forward[i];
            }
            update[i] = curr;
        }
        if (curr->forward[0] && curr->forward[0]->val == val) return false;

        int newLevel = randomLevel();
        if (newLevel > level) {
            for (int i = level; i < newLevel; ++i) update[i] = head;
            level = newLevel;
        }
        Node* node = new Node(val, newLevel);
        for (int i = 0; i < newLevel; ++i) {
            node->forward[i] = update[i]->forward[i];
            update[i]->forward[i] = node;
        }
        return true;
    }

    bool erase(int val) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < val) {
                curr = curr->forward[i];
            }
            update[i] = curr;
        }
        Node* target = curr->forward[0];
        if (!target || target->val != val) return false;

        for (int i = 0; i < level; ++i) {
            if (update[i]->forward[i] != target) break;
            update[i]->forward[i] = target->forward[i];
        }
        delete target;
        while (level > 1 && head->forward[level - 1] == nullptr) --level;
        return true;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"math"
	"math/rand"
)

const (
	maxLevel = 16
	prob     = 0.25
)

type skipNode struct {
	val     int
	forward []*skipNode
}

type BasicSkipList struct {
	head  *skipNode
	level int
}

func NewBasicSkipList() *BasicSkipList {
	return &BasicSkipList{
		head:  &skipNode{val: math.MinInt, forward: make([]*skipNode, maxLevel)},
		level: 1,
	}
}

func randomLevel() int {
	lvl := 1
	for rand.Float64() < prob && lvl < maxLevel {
		lvl++
	}
	return lvl
}

func (s *BasicSkipList) Search(target int) bool {
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < target {
			curr = curr.forward[i]
		}
	}
	curr = curr.forward[0]
	return curr != nil && curr.val == target
}

func (s *BasicSkipList) Insert(val int) bool {
	update := make([]*skipNode, maxLevel)
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < val {
			curr = curr.forward[i]
		}
		update[i] = curr
	}
	if curr.forward[0] != nil && curr.forward[0].val == val {
		return false
	}
	newLvl := randomLevel()
	if newLvl > s.level {
		for i := s.level; i < newLvl; i++ {
			update[i] = s.head
		}
		s.level = newLvl
	}
	node := &skipNode{val: val, forward: make([]*skipNode, newLvl)}
	for i := 0; i < newLvl; i++ {
		node.forward[i] = update[i].forward[i]
		update[i].forward[i] = node
	}
	return true
}

func (s *BasicSkipList) Erase(val int) bool {
	update := make([]*skipNode, maxLevel)
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < val {
			curr = curr.forward[i]
		}
		update[i] = curr
	}
	target := curr.forward[0]
	if target == nil || target.val != val {
		return false
	}
	for i := 0; i < s.level; i++ {
		if update[i].forward[i] != target {
			break
		}
		update[i].forward[i] = target.forward[i]
	}
	for s.level > 1 && s.head.forward[s.level-1] == nil {
		s.level--
	}
	return true
}
```

</details>


### 2. Upgrade With Span Counts for O(log n) Ranks & Ranges

Next, add a `span[]` array on every node tracking the distance to each `forward[i]` link (or remaining nodes to tail when `forward[i]` is null). That single addition unlocks $O(\log n)$ `getRank(val)`, $O(\log n)$ `getByRank(k)`, and $O(\log n + m)$ `rangeQuery(low, high)`—the exact engine inside Redis ZSet:

#### 💻 Redis-Style Span-Ranked Skip List (RankedSkipList)

<details open>
<summary><b>Python</b></summary>

```python
import random
from typing import List, Optional


class RankedNode:
    __slots__ = ("val", "forward", "span")

    def __init__(self, val: float, level: int):
        self.val = val
        self.forward = [None] * level
        self.span = [0] * level


class RankedSkipList:
    def __init__(self, max_level: int = 16, p: float = 0.25):
        self.max_level = max_level
        self.p = p
        self.level = 1
        self.length = 0
        self.head = RankedNode(float("-inf"), max_level)

    def _random_level(self) -> int:
        lvl = 1
        while random.random() < self.p and lvl < self.max_level:
            lvl += 1
        return lvl

    def insert(self, val: int) -> bool:
        update = [None] * self.max_level
        rank = [0] * self.max_level
        curr = self.head

        for i in range(self.level - 1, -1, -1):
            rank[i] = 0 if i == self.level - 1 else rank[i + 1]
            while curr.forward[i] is not None and curr.forward[i].val < val:
                rank[i] += curr.span[i]
                curr = curr.forward[i]
            update[i] = curr

        if curr.forward[0] is not None and curr.forward[0].val == val:
            return False

        new_level = self._random_level()
        if new_level > self.level:
            for i in range(self.level, new_level):
                rank[i] = 0
                update[i] = self.head
                update[i].span[i] = self.length
            self.level = new_level

        node = RankedNode(val, new_level)
        for i in range(new_level):
            node.forward[i] = update[i].forward[i]
            update[i].forward[i] = node
            node.span[i] = update[i].span[i] - (rank[0] - rank[i])
            update[i].span[i] = rank[0] - rank[i] + 1
        for i in range(new_level, self.level):
            update[i].span[i] += 1
        self.length += 1
        return True

    def erase(self, val: int) -> bool:
        update = [None] * self.max_level
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < val:
                curr = curr.forward[i]
            update[i] = curr

        target = curr.forward[0]
        if target is None or target.val != val:
            return False

        for i in range(self.level):
            if update[i].forward[i] is target:
                update[i].span[i] += target.span[i] - 1
                update[i].forward[i] = target.forward[i]
            else:
                update[i].span[i] -= 1
        while self.level > 1 and self.head.forward[self.level - 1] is None:
            self.level -= 1
        self.length -= 1
        return True

    def get_rank(self, val: int) -> int:
        traversed = 0
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < val:
                traversed += curr.span[i]
                curr = curr.forward[i]
        curr = curr.forward[0]
        return traversed + 1 if curr is not None and curr.val == val else -1

    def get_by_rank(self, k: int) -> Optional[int]:
        if k < 1 or k > self.length:
            return None
        traversed = 0
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and traversed + curr.span[i] <= k:
                traversed += curr.span[i]
                curr = curr.forward[i]
        return int(curr.val)

    def range_query(self, low: int, high: int) -> List[int]:
        curr = self.head
        for i in range(self.level - 1, -1, -1):
            while curr.forward[i] is not None and curr.forward[i].val < low:
                curr = curr.forward[i]
        res: List[int] = []
        curr = curr.forward[0]
        while curr is not None and curr.val <= high:
            res.append(int(curr.val))
            curr = curr.forward[0]
        return res


if __name__ == "__main__":
    rsl = RankedSkipList()
    for x in [40, 10, 30, 20, 50]:
        rsl.insert(x)
    assert rsl.get_rank(30) == 3 and rsl.get_by_rank(4) == 40
    assert rsl.range_query(15, 45) == [20, 30, 40]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class RankedNode {
  constructor(val, level) {
    this.val = val;
    this.forward = new Array(level).fill(null);
    // span[i] 记录当前节点到 forward[i] 跨越的底层步数（若 forward[i] 为空则记剩余尾长）
    this.span = new Array(level).fill(0);
  }
}

class RankedSkipList {
  constructor(maxLevel = 16, p = 0.25) {
    this.maxLevel = maxLevel;
    this.p = p;
    this.level = 1;
    this.length = 0;
    this.head = new RankedNode(-Infinity, maxLevel);
  }

  _randomLevel() {
    let lvl = 1;
    while (Math.random() < this.p && lvl < this.maxLevel) lvl++;
    return lvl;
  }

  insert(val) {
    const update = new Array(this.maxLevel).fill(null);
    const rank = new Array(this.maxLevel).fill(0);
    let curr = this.head;

    for (let i = this.level - 1; i >= 0; i--) {
      rank[i] = i === this.level - 1 ? 0 : rank[i + 1];
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        rank[i] += curr.span[i];
        curr = curr.forward[i];
      }
      update[i] = curr;
    }

    if (curr.forward[0] !== null && curr.forward[0].val === val) return false;

    const newLevel = this._randomLevel();
    if (newLevel > this.level) {
      for (let i = this.level; i < newLevel; i++) {
        rank[i] = 0;
        update[i] = this.head;
        update[i].span[i] = this.length;
      }
      this.level = newLevel;
    }

    const node = new RankedNode(val, newLevel);
    for (let i = 0; i < newLevel; i++) {
      node.forward[i] = update[i].forward[i];
      update[i].forward[i] = node;
      // 切分原跨度：前驱到新节点占 (rank[0] - rank[i] + 1)，其余归新节点
      node.span[i] = update[i].span[i] - (rank[0] - rank[i]);
      update[i].span[i] = rank[0] - rank[i] + 1;
    }
    // 新节点未触及的更高层，其对应前驱跨度统一加 1
    for (let i = newLevel; i < this.level; i++) {
      update[i].span[i]++;
    }
    this.length++;
    return true;
  }

  erase(val) {
    const update = new Array(this.maxLevel).fill(null);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        curr = curr.forward[i];
      }
      update[i] = curr;
    }

    const target = curr.forward[0];
    if (target === null || target.val !== val) return false;

    for (let i = 0; i < this.level; i++) {
      if (update[i].forward[i] === target) {
        update[i].span[i] += target.span[i] - 1;
        update[i].forward[i] = target.forward[i];
      } else {
        update[i].span[i]--;
      }
    }
    while (this.level > 1 && this.head.forward[this.level - 1] === null) {
      this.level--;
    }
    this.length--;
    return true;
  }

  // O(log n) 查询 1-based 排名（类比 Redis ZRANK），不存在返回 -1
  getRank(val) {
    let traversed = 0;
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < val) {
        traversed += curr.span[i];
        curr = curr.forward[i];
      }
    }
    curr = curr.forward[0];
    return curr !== null && curr.val === val ? traversed + 1 : -1;
  }

  // O(log n) 按 1-based 排名取元素（类比 Redis ZRANGE 定位起点）
  getByRank(k) {
    if (k < 1 || k > this.length) return null;
    let traversed = 0;
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && traversed + curr.span[i] <= k) {
        traversed += curr.span[i];
        curr = curr.forward[i];
      }
    }
    return curr.val;
  }

  // O(log n + m) 区间范围查询 [low, high]
  rangeQuery(low, high) {
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] !== null && curr.forward[i].val < low) {
        curr = curr.forward[i];
      }
    }
    const res = [];
    curr = curr.forward[0];
    while (curr !== null && curr.val <= high) {
      res.push(curr.val);
      curr = curr.forward[0];
    }
    return res;
  }
}

// 全面对拍自测：随机插入删除并逐项核对排名与范围查询
const rsl = new RankedSkipList();
const refSet = new Set();
for (let i = 0; i < 60; i++) {
  const v = (i * 37 + 13) % 100;
  rsl.insert(v);
  refSet.add(v);
}
for (let i = 0; i < 20; i++) {
  const v = (i * 29 + 5) % 100;
  rsl.erase(v);
  refSet.delete(v);
}

const sorted = Array.from(refSet).sort((a, b) => a - b);
let allMatch = rsl.length === sorted.length;
for (let i = 0; i < sorted.length; i++) {
  if (rsl.getRank(sorted[i]) !== i + 1 || rsl.getByRank(i + 1) !== sorted[i]) {
    allMatch = false;
    break;
  }
}
const gotRange = rsl.rangeQuery(20, 60);
const expRange = sorted.filter((x) => x >= 20 && x <= 60);
allMatch = allMatch && JSON.stringify(gotRange) === JSON.stringify(expRange);
console.log("当前元素数:", rsl.length, "第 5 名分值:", rsl.getByRank(5), "[20, 60] 区间:", gotRange.slice(0, 6), "...");
console.log(allMatch ? "✅ 带跨度排行榜跳表排名与区间查询对拍全部通过" : "❌ 检查跨度实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class RankedNode {
  forward: (RankedNode | null)[];
  span: number[];
  constructor(public val: number, level: number) {
    this.forward = new Array<RankedNode | null>(level).fill(null);
    this.span = new Array<number>(level).fill(0);
  }
}

export class RankedSkipList {
  private level = 1;
  public length = 0;
  private head: RankedNode;

  constructor(private readonly maxLevel = 16, private readonly p = 0.25) {
    this.head = new RankedNode(Number.NEGATIVE_INFINITY, maxLevel);
  }

  private randomLevel(): number {
    let lvl = 1;
    while (Math.random() < this.p && lvl < this.maxLevel) lvl++;
    return lvl;
  }

  insert(val: number): boolean {
    const update = new Array<RankedNode>(this.maxLevel);
    const rank = new Array<number>(this.maxLevel).fill(0);
    let curr = this.head;

    for (let i = this.level - 1; i >= 0; i--) {
      rank[i] = i === this.level - 1 ? 0 : rank[i + 1];
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        rank[i] += curr.span[i];
        curr = curr.forward[i]!;
      }
      update[i] = curr;
    }
    if (curr.forward[0] && curr.forward[0]!.val === val) return false;

    const newLevel = this.randomLevel();
    if (newLevel > this.level) {
      for (let i = this.level; i < newLevel; i++) {
        rank[i] = 0;
        update[i] = this.head;
        update[i].span[i] = this.length;
      }
      this.level = newLevel;
    }

    const node = new RankedNode(val, newLevel);
    for (let i = 0; i < newLevel; i++) {
      node.forward[i] = update[i].forward[i];
      update[i].forward[i] = node;
      node.span[i] = update[i].span[i] - (rank[0] - rank[i]);
      update[i].span[i] = rank[0] - rank[i] + 1;
    }
    for (let i = newLevel; i < this.level; i++) update[i].span[i]++;
    this.length++;
    return true;
  }

  erase(val: number): boolean {
    const update = new Array<RankedNode>(this.maxLevel);
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        curr = curr.forward[i]!;
      }
      update[i] = curr;
    }
    const target = curr.forward[0];
    if (!target || target.val !== val) return false;

    for (let i = 0; i < this.level; i++) {
      if (update[i].forward[i] === target) {
        update[i].span[i] += target.span[i] - 1;
        update[i].forward[i] = target.forward[i];
      } else {
        update[i].span[i]--;
      }
    }
    while (this.level > 1 && this.head.forward[this.level - 1] === null) {
      this.level--;
    }
    this.length--;
    return true;
  }

  getRank(val: number): number {
    let traversed = 0;
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < val) {
        traversed += curr.span[i];
        curr = curr.forward[i]!;
      }
    }
    const node = curr.forward[0];
    return node && node.val === val ? traversed + 1 : -1;
  }

  getByRank(k: number): number | null {
    if (k < 1 || k > this.length) return null;
    let traversed = 0;
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && traversed + curr.span[i] <= k) {
        traversed += curr.span[i];
        curr = curr.forward[i]!;
      }
    }
    return curr.val;
  }

  rangeQuery(low: number, high: number): number[] {
    let curr = this.head;
    for (let i = this.level - 1; i >= 0; i--) {
      while (curr.forward[i] && curr.forward[i]!.val < low) {
        curr = curr.forward[i]!;
      }
    }
    const out: number[] = [];
    let node = curr.forward[0];
    while (node && node.val <= high) {
      out.push(node.val);
      node = node.forward[0];
    }
    return out;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

public class RankedSkipList {
    private static final int MAX_LEVEL = 16;
    private static final double P = 0.25;

    private static class Node {
        int val;
        Node[] forward;
        int[] span;
        Node(int val, int level) {
            this.val = val;
            this.forward = new Node[level];
            this.span = new int[level];
        }
    }

    private final Node head = new Node(Integer.MIN_VALUE, MAX_LEVEL);
    private final Random rand = new Random();
    private int level = 1;
    private int length = 0;

    private int randomLevel() {
        int lvl = 1;
        while (rand.nextDouble() < P && lvl < MAX_LEVEL) lvl++;
        return lvl;
    }

    public boolean insert(int val) {
        Node[] update = new Node[MAX_LEVEL];
        int[] rank = new int[MAX_LEVEL];
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            rank[i] = (i == level - 1) ? 0 : rank[i + 1];
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                rank[i] += curr.span[i];
                curr = curr.forward[i];
            }
            update[i] = curr;
        }
        if (curr.forward[0] != null && curr.forward[0].val == val) return false;

        int newLevel = randomLevel();
        if (newLevel > level) {
            for (int i = level; i < newLevel; i++) {
                rank[i] = 0;
                update[i] = head;
                update[i].span[i] = length;
            }
            level = newLevel;
        }
        Node node = new Node(val, newLevel);
        for (int i = 0; i < newLevel; i++) {
            node.forward[i] = update[i].forward[i];
            update[i].forward[i] = node;
            node.span[i] = update[i].span[i] - (rank[0] - rank[i]);
            update[i].span[i] = rank[0] - rank[i] + 1;
        }
        for (int i = newLevel; i < level; i++) update[i].span[i]++;
        length++;
        return true;
    }

    public boolean erase(int val) {
        Node[] update = new Node[MAX_LEVEL];
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                curr = curr.forward[i];
            }
            update[i] = curr;
        }
        Node target = curr.forward[0];
        if (target == null || target.val != val) return false;

        for (int i = 0; i < level; i++) {
            if (update[i].forward[i] == target) {
                update[i].span[i] += target.span[i] - 1;
                update[i].forward[i] = target.forward[i];
            } else {
                update[i].span[i]--;
            }
        }
        while (level > 1 && head.forward[level - 1] == null) level--;
        length--;
        return true;
    }

    public int getRank(int val) {
        int traversed = 0;
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < val) {
                traversed += curr.span[i];
                curr = curr.forward[i];
            }
        }
        curr = curr.forward[0];
        return (curr != null && curr.val == val) ? traversed + 1 : -1;
    }

    public Integer getByRank(int k) {
        if (k < 1 || k > length) return null;
        int traversed = 0;
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && traversed + curr.span[i] <= k) {
                traversed += curr.span[i];
                curr = curr.forward[i];
            }
        }
        return curr.val;
    }

    public List<Integer> rangeQuery(int low, int high) {
        Node curr = head;
        for (int i = level - 1; i >= 0; i--) {
            while (curr.forward[i] != null && curr.forward[i].val < low) {
                curr = curr.forward[i];
            }
        }
        List<Integer> out = new ArrayList<>();
        curr = curr.forward[0];
        while (curr != null && curr.val <= high) {
            out.add(curr.val);
            curr = curr.forward[0];
        }
        return out;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
#include <optional>
#include <random>
#include <vector>

class RankedSkipList {
    static constexpr int MAX_LEVEL = 16;
    static constexpr double P = 0.25;

    struct Node {
        int val;
        std::vector<Node*> forward;
        std::vector<int> span;
        Node(int v, int lvl) : val(v), forward(lvl, nullptr), span(lvl, 0) {}
    };

    Node* head;
    int level = 1;
    int length = 0;
    std::mt19937 rng{std::random_device{}()};
    std::uniform_real_distribution<double> dist{0.0, 1.0};

    int randomLevel() {
        int lvl = 1;
        while (dist(rng) < P && lvl < MAX_LEVEL) ++lvl;
        return lvl;
    }

public:
    RankedSkipList() : head(new Node(INT_MIN, MAX_LEVEL)) {}

    ~RankedSkipList() {
        Node* curr = head;
        while (curr) {
            Node* nxt = curr->forward[0];
            delete curr;
            curr = nxt;
        }
    }

    bool insert(int val) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        std::vector<int> rank(MAX_LEVEL, 0);
        Node* curr = head;

        for (int i = level - 1; i >= 0; --i) {
            rank[i] = (i == level - 1) ? 0 : rank[i + 1];
            while (curr->forward[i] && curr->forward[i]->val < val) {
                rank[i] += curr->span[i];
                curr = curr->forward[i];
            }
            update[i] = curr;
        }
        if (curr->forward[0] && curr->forward[0]->val == val) return false;

        int newLevel = randomLevel();
        if (newLevel > level) {
            for (int i = level; i < newLevel; ++i) {
                rank[i] = 0;
                update[i] = head;
                update[i]->span[i] = length;
            }
            level = newLevel;
        }
        Node* node = new Node(val, newLevel);
        for (int i = 0; i < newLevel; ++i) {
            node->forward[i] = update[i]->forward[i];
            update[i]->forward[i] = node;
            node->span[i] = update[i]->span[i] - (rank[0] - rank[i]);
            update[i]->span[i] = rank[0] - rank[i] + 1;
        }
        for (int i = newLevel; i < level; ++i) ++update[i]->span[i];
        ++length;
        return true;
    }

    bool erase(int val) {
        std::vector<Node*> update(MAX_LEVEL, nullptr);
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < val) {
                curr = curr->forward[i];
            }
            update[i] = curr;
        }
        Node* target = curr->forward[0];
        if (!target || target->val != val) return false;

        for (int i = 0; i < level; ++i) {
            if (update[i]->forward[i] == target) {
                update[i]->span[i] += target->span[i] - 1;
                update[i]->forward[i] = target->forward[i];
            } else {
                --update[i]->span[i];
            }
        }
        delete target;
        while (level > 1 && head->forward[level - 1] == nullptr) --level;
        --length;
        return true;
    }

    int getRank(int val) const {
        int traversed = 0;
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < val) {
                traversed += curr->span[i];
                curr = curr->forward[i];
            }
        }
        curr = curr->forward[0];
        return (curr && curr->val == val) ? traversed + 1 : -1;
    }

    std::optional<int> getByRank(int k) const {
        if (k < 1 || k > length) return std::nullopt;
        int traversed = 0;
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && traversed + curr->span[i] <= k) {
                traversed += curr->span[i];
                curr = curr->forward[i];
            }
        }
        return curr->val;
    }

    std::vector<int> rangeQuery(int low, int high) const {
        Node* curr = head;
        for (int i = level - 1; i >= 0; --i) {
            while (curr->forward[i] && curr->forward[i]->val < low) {
                curr = curr->forward[i];
            }
        }
        std::vector<int> out;
        curr = curr->forward[0];
        while (curr && curr->val <= high) {
            out.push_back(curr->val);
            curr = curr->forward[0];
        }
        return out;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
	"math"
	"math/rand"
)

const (
	rankedMaxLevel = 16
	rankedProb     = 0.25
)

type rankedNode struct {
	val     int
	forward []*rankedNode
	span    []int
}

type RankedSkipList struct {
	head   *rankedNode
	level  int
	length int
}

func NewRankedSkipList() *RankedSkipList {
	return &RankedSkipList{
		head: &rankedNode{
			val:     math.MinInt,
			forward: make([]*rankedNode, rankedMaxLevel),
			span:    make([]int, rankedMaxLevel),
		},
		level: 1,
	}
}

func rankedRandomLevel() int {
	lvl := 1
	for rand.Float64() < rankedProb && lvl < rankedMaxLevel {
		lvl++
	}
	return lvl
}

func (s *RankedSkipList) Insert(val int) bool {
	update := make([]*rankedNode, rankedMaxLevel)
	rank := make([]int, rankedMaxLevel)
	curr := s.head

	for i := s.level - 1; i >= 0; i-- {
		if i < s.level-1 {
			rank[i] = rank[i+1]
		}
		for curr.forward[i] != nil && curr.forward[i].val < val {
			rank[i] += curr.span[i]
			curr = curr.forward[i]
		}
		update[i] = curr
	}
	if curr.forward[0] != nil && curr.forward[0].val == val {
		return false
	}

	newLvl := rankedRandomLevel()
	if newLvl > s.level {
		for i := s.level; i < newLvl; i++ {
			rank[i] = 0
			update[i] = s.head
			update[i].span[i] = s.length
		}
		s.level = newLvl
	}
	node := &rankedNode{
		val:     val,
		forward: make([]*rankedNode, newLvl),
		span:    make([]int, newLvl),
	}
	for i := 0; i < newLvl; i++ {
		node.forward[i] = update[i].forward[i]
		update[i].forward[i] = node
		node.span[i] = update[i].span[i] - (rank[0] - rank[i])
		update[i].span[i] = rank[0] - rank[i] + 1
	}
	for i := newLvl; i < s.level; i++ {
		update[i].span[i]++
	}
	s.length++
	return true
}

func (s *RankedSkipList) Erase(val int) bool {
	update := make([]*rankedNode, rankedMaxLevel)
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < val {
			curr = curr.forward[i]
		}
		update[i] = curr
	}
	target := curr.forward[0]
	if target == nil || target.val != val {
		return false
	}
	for i := 0; i < s.level; i++ {
		if update[i].forward[i] == target {
			update[i].span[i] += target.span[i] - 1
			update[i].forward[i] = target.forward[i]
		} else {
			update[i].span[i]--
		}
	}
	for s.level > 1 && s.head.forward[s.level-1] == nil {
		s.level--
	}
	s.length--
	return true
}

func (s *RankedSkipList) GetRank(val int) int {
	traversed := 0
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < val {
			traversed += curr.span[i]
			curr = curr.forward[i]
		}
	}
	curr = curr.forward[0]
	if curr != nil && curr.val == val {
		return traversed + 1
	}
	return -1
}

func (s *RankedSkipList) GetByRank(k int) (int, bool) {
	if k < 1 || k > s.length {
		return 0, false
	}
	traversed := 0
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && traversed+curr.span[i] <= k {
			traversed += curr.span[i]
			curr = curr.forward[i]
		}
	}
	return curr.val, true
}

func (s *RankedSkipList) RangeQuery(low, high int) []int {
	curr := s.head
	for i := s.level - 1; i >= 0; i-- {
		for curr.forward[i] != nil && curr.forward[i].val < low {
			curr = curr.forward[i]
		}
	}
	var out []int
	for node := curr.forward[0]; node != nil && node.val <= high; node = node.forward[0] {
		out = append(out, node.val)
	}
	return out
}
```

</details>


Click **Run** to stress-test randomized insertions, deletions, ranks, and range queries against a sorted reference array.

## Common Variants and Next Steps

Three real-world refinements appear in production Skip Lists:
- **Doubly-Linked Level 0 (Redis `zskiplist`)** adds a `backward` pointer on Level 0 so reverse leaderboard queries (`ZREVRANGE`) walk backward cleanly.
- **Duplicate Key Handling** either adds a frequency counter per node (LC 1206) or breaks ties via composite keys `(score, member)` as Redis ZSet does.
- **Lock-Free Concurrent Skip Lists** logically mark deleted nodes via CAS before physically unlinking them top-down, preventing torn links under multithreaded writes.

Continue strengthening your ordered-structure toolkit next:
1. Read [Skip List vs. Red-Black Tree](https://algo.codefather.cn/en/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Red-Black Tree](https://algo.codefather.cn/en/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [B+ Tree](https://algo.codefather.cn/en/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Practice pointer-heavy design with [LRU Cache](https://algo.codefather.cn/en/problems/146-lru-cache?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Implement Trie](https://algo.codefather.cn/en/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and Design Skiplist (LC 1206) below.

## Curated LeetCode Practice

- [#1206 Design Skiplist](https://leetcode.com/problems/design-skiplist/) (Hard)
- [#146 LRU Cache](https://leetcode.com/problems/lru-cache/) (Medium)
- [#432 All O`one Data Structure](https://leetcode.com/problems/all-oone-data-structure/) (Hard)
- [#1825 Finding MK Average](https://leetcode.com/problems/finding-mk-average/) (Hard)

## Frequently Asked Questions

**Q: Why did Redis choose a Skip List for ZSet instead of a Red-Black Tree or B+ Tree?**

Over Red-Black Trees, Skip Lists offer simpler code, effortless Level-0 range scans, easy span-based ranking, and tunable memory via p. Over B+ Trees, Redis runs entirely in RAM so disk-page node splitting adds complexity without disk-I/O savings.

**Q: Why does Redis configure Skip Lists with p = 0.25 and a max level of 32?**

With p = 0.25, average pointers per node drops to 1.33 (vs 2.0 at p = 0.5) while keeping lookups fast. Capping height at 32 supports up to 4^32 = 2^64 elements, far beyond any single-machine memory limit.

**Q: Since Skip Lists rely on random coin flips, should production systems worry about O(n) worst-case degradation?**

Theoretically yes, if every coin flip failed—but the probability vanishes exponentially ((1 - p)^n), making severe skew astronomically impossible. Better yet, randomization defeats adversarial input patterns that break unbalanced BSTs.

**Q: How does Redis ZSet support both O(1) score lookup by member name and O(log n + k) range queries?**

Redis ZSet pairs a Skip List with a Hash Table (dict) sharing the same member object pointers: ZSCORE hits the hash table in O(1), while ZRANGE and ZRANK traverse the Skip List in O(log n).

**Q: What happens if you forget to decrement `level` after deleting the last node on the top level?**

Correctness stays intact, yet if a table shrinks from millions of elements down to a handful, leaving `level` high forces every future lookup to waste iterations stepping down empty top levels.

**Q: Both Skip Lists and B+ Trees excel at range queries—when should I pick each?**

Pick B+ Trees for disk-backed indexes (like MySQL InnoDB) where packing hundreds of keys per 16 KB page minimizes disk I/O. Pick Skip Lists for in-memory ordered structures (Redis ZSet, RocksDB MemTable) and lock-free concurrent maps.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
