# Task Scheduler (任务调度器)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Task Scheduler (LC 621) solves the minimum-time scheduling problem where identical tasks must be separated by at least n cooldown intervals. It pairs two complementary greedy approaches: a closed-form idle-slot formula running in O(N) time and O(1) space, and a Max-Heap plus cooldown-queue simulator that generates the exact tick-by-tick execution schedule.

This pattern powers OS CPU scheduling, rate-limited multi-domain web crawlers, notification cooldown throttling, and multi-tenant inference queues.

Anchor on one visual intuition: the most frequent task builds a rigid frame of (maxFreq - 1) cooldown buckets of width (n + 1) plus a final tail of tied top-frequency tasks, and every other task simply fills the idle gaps until either gaps remain or total task count takes over.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n)` | `O(1)` | `O(n)` |

![Task Scheduler Whiteboard Diagram](../../../../assets/whiteboard/taskScheduling-en.jpg)

## Scheduling Cooldown-Constrained Tasks Without Wasting Cycles

Imagine a single-core GPU render worker facing 6 jobs `['A', 'A', 'A', 'B', 'B', 'B']`. Running the same job type back to back causes hot cache contention, so identical jobs must be separated by a cooldown of `n = 2` intervals. During cooldown, the worker can run a different job—or sit `idle`. What is the minimum total intervals needed to finish every job?

Running all `A`s first and then all `B`s wastes 14 intervals. Interleaving `B` inside `A`'s cooldown slots produces `A → B → idle → A → B → idle → A → B` in just **8 intervals**.

The guiding greedy principle is unmistakable: **always prioritize whichever remaining task has the highest frequency**, because it is the bottleneck most likely to force trailing `idle` slots at the end.

## Deriving the O(N) Cooldown-Bucket Formula

When you only need the minimum total time, you do not even need a heap. Let $\text{maxFreq}$ be the highest frequency among all tasks, and $\text{maxCount}$ be how many distinct tasks tie at $\text{maxFreq}$.

![Comparing idle-slot cooldown frames vs. overflowing buckets widened to zero idle slots](../../../../assets/whiteboard/taskScheduling-slot-overflow-en.jpg)

Treat the top-frequency task `A` as structural pillars. The first $\text{maxFreq} - 1$ executions each require `n` trailing slots, creating $\text{maxFreq} - 1$ buckets of width `n + 1`, followed by one final row holding all $\text{maxCount}$ tied top-frequency tasks with no trailing cooldown needed:

$$T_{\text{frame}} = (\text{maxFreq} - 1) \times (n + 1) + \text{maxCount}$$

For `['A','A','A','B','B','B']` and `n = 2`, that yields $(3 - 1) \times (2 + 1) + 2 = 8$.

What if you have many extra distinct tasks—say `['A','A','A','B','B','B','C','D','E','F']` (10 tasks, `n = 2`)—so the frame size `8` is *smaller* than the total task count `10`? Once every idle slot is filled, leftover tasks simply widen the existing rows to `[A, B, C, E]` and `[A, B, D, F]`. Widening rows increases the distance between identical tasks beyond `n`, requiring **zero idle slots**, so total time equals `tasks.length = 10`.

Combining both regimes gives one remarkably clean closed-form formula:

$$\text{ans} = \max\Big(N,\ (\text{maxFreq} - 1) \times (n + 1) + \text{maxCount}\Big)$$

## Simulating Exact Schedules With a Max-Heap and Cooldown Queue

When a real system must output the *concrete tick-by-tick schedule* (or support heterogeneous per-task cooldowns), pair a **Max-Heap** (ordered by remaining count) with a **FIFO cooldown queue** storing `(task, remaining, unlockTime)`.

![Max-Heap dispatch cycle paired with a FIFO cooldown queue unlocking tasks at t + n + 1](../../../../assets/whiteboard/taskScheduling-heap-cooldown-en.jpg)

At each tick `t`: (1) move any ready task whose `unlockTime === t` from the queue back into the Max-Heap; (2) pop the highest-remaining task from the heap, run it, and if copies remain push it into the cooldown queue with `unlockTime = t + n + 1` (or log `idle` if the heap is empty); (3) advance `t` until both structures empty.

Tracing `['A', 'A', 'A', 'B', 'B', 'C']` with `n = 2` (formula predicts $\max(6, 2 \times 3 + 1) = 7$):

| Tick `t` | Unlocked | Max-Heap Before Pick | Executed | Cooldown Queue |
| --- | --- | --- | --- | --- |
| `1` | None | `A:3, B:2, C:1` | `A` | `(A:2, t=4)` |
| `2` | None | `B:2, C:1` | `B` | `(A:2, 4), (B:1, 5)` |
| `3` | None | `C:1` | `C` | `(A:2, 4), (B:1, 5)` |
| `4` | `A:2` | `A:2` | `A` | `(B:1, 5), (A:1, 7)` |
| `5` | `B:1` | `B:1` | `B` | `(A:1, 7)` |
| `6` | None | Empty | `idle` | `(A:1, 7)` |
| `7` | `A:1` | `A:1` | `A` | Empty (Done) |

| Approach | Data Structures | Time | Space | Produces Schedule? |
| --- | --- | --- | --- | --- |
| Cooldown-Bucket Math | 26-slot frequency array | $O(N)$ | $O(1)$ | Count only |
| Max-Heap + Cooldown Queue | [Priority Queue](https://algo.codefather.cn/en/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) + Queue | $O(T \log |\Sigma|)$ | $O(|\Sigma|)$ | Full tick-by-tick order |

## Where Cooldown Scheduling Powers Real-World Engineering

**Polite multi-domain web crawlers and external API dispatchers** face per-domain rate limits; prioritizing whichever domain has the deepest pending queue while interleaving other hosts during cooldown saturates bandwidth without triggering bans.

**Notification and SMS throttling pipelines** enforce quiet periods per user or template, interleaving other accounts during cooldown to minimize total delivery time.

**OS CPU thermal-throttling and accelerator schedulers** interleave heterogeneous workloads to avoid stalls on hot execution units.

**Multi-tenant batch and AI inference queues** spread bursty requests from heavy tenants across interleaved slots so lock contention and cache thrashing drop sharply.

## Task Scheduler vs. Activity Selection

Unlike [Activity Selection](https://algo.codefather.cn/en/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)—which fixes start/end timestamps and *discards* conflicting intervals—Task Scheduler must execute **100% of jobs**, minimizing forced `idle` overhead instead. Choose the $O(N)$ formula for fast lower-bound capacity estimates, and the [Binary Heap](https://algo.codefather.cn/en/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) + [Queue](https://algo.codefather.cn/en/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) simulator whenever you need the actual execution plan.

## Hands-On From Closed-Form Formula to Heap Schedule Simulator

Implement the $O(N)$ formula first, then build the complete Max-Heap + Cooldown Queue scheduler that verifies cooldown compliance and matches the formula across every test case.

### 1. O(N) Cooldown-Bucket Formula (LC 621)

Count frequencies in one sweep, compute `maxFreq` and `maxCount`, and return `Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount)`.

#### 💻 Cooldown-Bucket Closed-Form Formula (LC 621 · O(N) / O(1))

<details open>
<summary><b>Python</b></summary>

```python
from collections import Counter
from typing import List

def least_interval(tasks: List[str], n: int) -> int:
    if not tasks:
        return 0
    if n == 0:
        return len(tasks)
    counts = Counter(tasks)
    max_freq = max(counts.values())
    max_count = sum(1 for c in counts.values() if c == max_freq)
    frame_len = (max_freq - 1) * (n + 1) + max_count
    return max(len(tasks), frame_len)

if __name__ == "__main__":
    assert least_interval(["A", "A", "A", "B", "B", "B"], 2) == 8
    assert least_interval(["A", "A", "A", "B", "B", "B", "C", "D", "E", "F"], 2) == 10
    assert least_interval(["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], 2) == 16
    print("✅ Python 任务调度器公式自测通过")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// LC 621 任务调度器：O(N) 闭式公式求最短总时间片
function leastInterval(tasks, n) {
  if (!tasks.length) return 0;
  if (n === 0) return tasks.length;

  const freq = new Map();
  let maxFreq = 0;
  for (const t of tasks) {
    const c = (freq.get(t) || 0) + 1;
    freq.set(t, c);
    if (c > maxFreq) maxFreq = c;
  }

  // 统计并列达到最高频次的任务种类数
  let maxCount = 0;
  for (const c of freq.values()) {
    if (c === maxFreq) maxCount++;
  }

  // (maxFreq - 1) 排宽度为 (n + 1) 的冷却桶 + 收官排 maxCount 个并列最高频任务
  const frameLen = (maxFreq - 1) * (n + 1) + maxCount;
  return Math.max(tasks.length, frameLen);
}

// 自测验证
console.assert(leastInterval(["A", "A", "A", "B", "B", "B"], 2) === 8, "经典带空转样例应返回 8");
console.assert(leastInterval(["A", "A", "A", "B", "B", "B"], 0) === 6, "n=0 应直接返回任务数 6");
console.assert(
  leastInterval(["A", "A", "A", "B", "B", "B", "C", "D", "E", "F"], 2) === 10,
  "空槽填满溢出应返回任务总数 10"
);
console.assert(
  leastInterval(["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], 2) === 16,
  "LC 621 官方案例应返回 16"
);
console.assert(leastInterval(["X"], 5) === 1, "单任务无需冷却应返回 1");

console.log("✅ 任务调度器 O(N) 闭式公式自测全部通过！");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function leastInterval(tasks: string[], n: number): number {
  if (tasks.length === 0) return 0;
  if (n === 0) return tasks.length;

  const freq = new Map<string, number>();
  let maxFreq = 0;
  for (const t of tasks) {
    const c = (freq.get(t) ?? 0) + 1;
    freq.set(t, c);
    if (c > maxFreq) maxFreq = c;
  }

  let maxCount = 0;
  for (const c of freq.values()) {
    if (c === maxFreq) maxCount++;
  }

  const frameLen = (maxFreq - 1) * (n + 1) + maxCount;
  return Math.max(tasks.length, frameLen);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class TaskSchedulerFormula {
    public static int leastInterval(char[] tasks, int n) {
        if (tasks.length == 0) return 0;
        if (n == 0) return tasks.length;

        int[] freq = new int[26];
        int maxFreq = 0;
        for (char c : tasks) {
            int f = ++freq[c - 'A'];
            if (f > maxFreq) maxFreq = f;
        }
        int maxCount = 0;
        for (int f : freq) {
            if (f == maxFreq) maxCount++;
        }
        int frameLen = (maxFreq - 1) * (n + 1) + maxCount;
        return Math.max(tasks.length, frameLen);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <array>
#include <vector>
using namespace std;

int leastInterval(const vector<char>& tasks, int n) {
    if (tasks.empty()) return 0;
    if (n == 0) return static_cast<int>(tasks.size());

    array<int, 26> freq{};
    int maxFreq = 0;
    for (char c : tasks) {
        maxFreq = max(maxFreq, ++freq[c - 'A']);
    }
    int maxCount = 0;
    for (int f : freq) {
        if (f == maxFreq) ++maxCount;
    }
    int frameLen = (maxFreq - 1) * (n + 1) + maxCount;
    return max(static_cast<int>(tasks.size()), frameLen);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

func LeastInterval(tasks []byte, n int) int {
	if len(tasks) == 0 {
		return 0
	}
	if n == 0 {
		return len(tasks)
	}
	var freq [26]int
	maxFreq := 0
	for _, ch := range tasks {
		freq[ch-'A']++
		if freq[ch-'A'] > maxFreq {
			maxFreq = freq[ch-'A']
		}
	}
	maxCount := 0
	for _, f := range freq {
		if f == maxFreq {
			maxCount++
		}
	}
	frameLen := (maxFreq-1)*(n+1) + maxCount
	if len(tasks) > frameLen {
		return len(tasks)
	}
	return frameLen
}
```

</details>


### 2. Production Max-Heap + Cooldown Queue Scheduler

Generate the concrete execution sequence and verify automatically that every repeated task maintains a gap of at least `n + 1` ticks.

#### 💻 Production Scheduler — Max-Heap + Cooldown Queue Simulation

<details open>
<summary><b>Python</b></summary>

```python
import heapq
from collections import Counter, deque
from typing import List, Tuple

def simulate_schedule(tasks: List[str], n: int) -> Tuple[int, List[str]]:
    # Python heapq 为小根堆，用负数存剩余次数实现大根堆
    heap = [(-cnt, name) for name, cnt in Counter(tasks).items()]
    heapq.heapify(heap)
    cooldown = deque()  # (unlock_time, neg_remain, name)
    timeline: List[str] = []
    time = 0

    while heap or cooldown:
        time += 1
        if cooldown and cooldown[0][0] == time:
            _, neg_rem, name = cooldown.popleft()
            heapq.heappush(heap, (neg_rem, name))
        if heap:
            neg_rem, name = heapq.heappop(heap)
            timeline.append(name)
            if neg_rem + 1 < 0:
                cooldown.append((time + n + 1, neg_rem + 1, name))
        else:
            timeline.append("idle")
    return time, timeline

if __name__ == "__main__":
    ticks, seq = simulate_schedule(["A", "A", "A", "B", "B", "C"], 2)
    assert ticks == 7 and len(seq) == 7
    print("✅ Python 任务调度模拟自测通过:", " -> ".join(seq))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 大根堆（按剩余执行次数降序，同次数按名称字典序稳定排序）
class MaxTaskHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  _better(x, y) {
    return x.remain !== y.remain ? x.remain > y.remain : x.name < y.name;
  }
  push(item) {
    this.a.push(item);
    let i = this.a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this._better(this.a[i], this.a[p])) break;
      [this.a[i], this.a[p]] = [this.a[p], this.a[i]];
      i = p;
    }
  }
  pop() {
    const top = this.a[0];
    const last = this.a.pop();
    if (this.a.length > 0) {
      this.a[0] = last;
      let i = 0;
      const n = this.a.length;
      while (true) {
        let best = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this._better(this.a[l], this.a[best])) best = l;
        if (r < n && this._better(this.a[r], this.a[best])) best = r;
        if (best === i) break;
        [this.a[i], this.a[best]] = [this.a[best], this.a[i]];
        i = best;
      }
    }
    return top;
  }
}

// 模拟真实调度器：输出逐拍任务序列与总时间片
function simulateSchedule(tasks, n) {
  const freq = new Map();
  for (const t of tasks) freq.set(t, (freq.get(t) || 0) + 1);

  const heap = new MaxTaskHeap();
  for (const [name, remain] of freq.entries()) heap.push({ name, remain });

  const cooldown = []; // 元素: { name, remain, unlockTime }
  let head = 0;        // 用头指针实现 O(1) 出队，避免 shift() 带来 O(n) 搬移
  const timeline = [];
  let time = 0;

  while (heap.size > 0 || head < cooldown.length) {
    time++;
    // 1. 检查冷却队列队头是否刚好在当前时刻解冻
    if (head < cooldown.length && cooldown[head].unlockTime === time) {
      const ready = cooldown[head++];
      heap.push({ name: ready.name, remain: ready.remain });
    }
    // 2. 优先派发剩余次数最多的就绪任务，否则记录 idle
    if (heap.size > 0) {
      const cur = heap.pop();
      timeline.push(cur.name);
      if (cur.remain - 1 > 0) {
        cooldown.push({ name: cur.name, remain: cur.remain - 1, unlockTime: time + n + 1 });
      }
    } else {
      timeline.push("idle");
    }
  }
  return { totalTicks: time, timeline };
}

// 校验排程序列是否 100% 满足冷却间距规则
function verifyCooldown(timeline, n) {
  const lastSeen = new Map();
  for (let i = 0; i < timeline.length; i++) {
    const t = timeline[i];
    if (t === "idle") continue;
    if (lastSeen.has(t) && i - lastSeen.get(t) <= n) return false;
    lastSeen.set(t, i);
  }
  return true;
}

// 自测验证
const s1 = simulateSchedule(["A", "A", "A", "B", "B", "B"], 2);
console.assert(s1.totalTicks === 8 && verifyCooldown(s1.timeline, 2), "6 任务带空转模拟失败");

const s2 = simulateSchedule(["A", "A", "A", "B", "B", "C"], 2);
console.assert(s2.totalTicks === 7 && verifyCooldown(s2.timeline, 2), "正文推演样例模拟失败");

const s3 = simulateSchedule(["A", "A", "A", "B", "B", "B", "C", "D", "E", "F"], 2);
console.assert(s3.totalTicks === 10 && !s3.timeline.includes("idle") && verifyCooldown(s3.timeline, 2), "无空转溢出模拟失败");

console.log("✅ 大根堆 + 冷却队列调度模拟自测通过！排程:", s2.timeline.join(" -> "));
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface HeapItem {
  name: string;
  remain: number;
}
interface CooldownItem extends HeapItem {
  unlockTime: number;
}

export function simulateSchedule(
  tasks: string[],
  n: number
): { totalTicks: number; timeline: string[] } {
  const freq = new Map<string, number>();
  for (const t of tasks) freq.set(t, (freq.get(t) ?? 0) + 1);

  const heap: HeapItem[] = [];
  const better = (x: HeapItem, y: HeapItem) =>
    x.remain !== y.remain ? x.remain > y.remain : x.name < y.name;

  const push = (item: HeapItem) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!better(heap[i], heap[p])) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const pop = (): HeapItem => {
    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let best = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < heap.length && better(heap[l], heap[best])) best = l;
        if (r < heap.length && better(heap[r], heap[best])) best = r;
        if (best === i) break;
        [heap[i], heap[best]] = [heap[best], heap[i]];
        i = best;
      }
    }
    return top;
  };

  for (const [name, remain] of freq) push({ name, remain });
  const cooldown: CooldownItem[] = [];
  let head = 0;
  const timeline: string[] = [];
  let time = 0;

  while (heap.length > 0 || head < cooldown.length) {
    time++;
    if (head < cooldown.length && cooldown[head].unlockTime === time) {
      const ready = cooldown[head++];
      push({ name: ready.name, remain: ready.remain });
    }
    if (heap.length > 0) {
      const cur = pop();
      timeline.push(cur.name);
      if (cur.remain - 1 > 0) {
        cooldown.push({ name: cur.name, remain: cur.remain - 1, unlockTime: time + n + 1 });
      }
    } else {
      timeline.push("idle");
    }
  }
  return { totalTicks: time, timeline };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TaskSchedulerSimulator {
    record ReadyTask(String name, int remain) {}
    record CooldownTask(String name, int remain, int unlockTime) {}

    public static List<String> simulate(String[] tasks, int n) {
        Map<String, Integer> freq = new HashMap<>();
        for (String t : tasks) freq.merge(t, 1, Integer::sum);

        PriorityQueue<ReadyTask> maxHeap = new PriorityQueue<>((a, b) ->
            a.remain != b.remain ? Integer.compare(b.remain, a.remain) : a.name.compareTo(b.name)
        );
        for (var e : freq.entrySet()) maxHeap.offer(new ReadyTask(e.getKey(), e.getValue()));

        Deque<CooldownTask> cooldown = new ArrayDeque<>();
        List<String> timeline = new ArrayList<>();
        int time = 0;

        while (!maxHeap.isEmpty() || !cooldown.isEmpty()) {
            time++;
            if (!cooldown.isEmpty() && cooldown.peekFirst().unlockTime == time) {
                CooldownTask ready = cooldown.pollFirst();
                maxHeap.offer(new ReadyTask(ready.name, ready.remain));
            }
            if (!maxHeap.isEmpty()) {
                ReadyTask cur = maxHeap.poll();
                timeline.add(cur.name);
                if (cur.remain - 1 > 0) {
                    cooldown.offerLast(new CooldownTask(cur.name, cur.remain - 1, time + n + 1));
                }
            } else {
                timeline.add("idle");
            }
        }
        return timeline;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

struct ReadyTask {
    string name;
    int remain;
    bool operator<(const ReadyTask& o) const {
        return remain != o.remain ? remain < o.remain : name > o.name;
    }
};

struct CooldownTask {
    string name;
    int remain;
    int unlockTime;
};

vector<string> simulateSchedule(const vector<string>& tasks, int n) {
    unordered_map<string, int> freq;
    for (const auto& t : tasks) ++freq[t];

    priority_queue<ReadyTask> maxHeap;
    for (const auto& [name, cnt] : freq) maxHeap.push({name, cnt});

    queue<CooldownTask> cooldown;
    vector<string> timeline;
    int time = 0;

    while (!maxHeap.empty() || !cooldown.empty()) {
        ++time;
        if (!cooldown.empty() && cooldown.front().unlockTime == time) {
            auto ready = cooldown.front();
            cooldown.pop();
            maxHeap.push({ready.name, ready.remain});
        }
        if (!maxHeap.empty()) {
            auto cur = maxHeap.top();
            maxHeap.pop();
            timeline.push_back(cur.name);
            if (cur.remain - 1 > 0) {
                cooldown.push({cur.name, cur.remain - 1, time + n + 1});
            }
        } else {
            timeline.push_back("idle");
        }
    }
    return timeline;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package greedy

import "container/heap"

type readyTask struct {
	name   string
	remain int
}

type maxTaskHeap []readyTask

func (h maxTaskHeap) Len() int { return len(h) }
func (h maxTaskHeap) Less(i, j int) bool {
	if h[i].remain != h[j].remain {
		return h[i].remain > h[j].remain
	}
	return h[i].name < h[j].name
}
func (h maxTaskHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *maxTaskHeap) Push(x any)   { *h = append(*h, x.(readyTask)) }
func (h *maxTaskHeap) Pop() any {
	old := *h
	item := old[len(old)-1]
	*h = old[:len(old)-1]
	return item
}

type cooldownTask struct {
	name       string
	remain     int
	unlockTime int
}

func SimulateSchedule(tasks []string, n int) []string {
	freq := make(map[string]int)
	for _, t := range tasks {
		freq[t]++
	}
	h := &maxTaskHeap{}
	heap.Init(h)
	for name, cnt := range freq {
		heap.Push(h, readyTask{name: name, remain: cnt})
	}
	var cooldown []cooldownTask
	head := 0
	var timeline []string
	time := 0

	for h.Len() > 0 || head < len(cooldown) {
		time++
		if head < len(cooldown) && cooldown[head].unlockTime == time {
			ready := cooldown[head]
			head++
			heap.Push(h, readyTask{name: ready.name, remain: ready.remain})
		}
		if h.Len() > 0 {
			cur := heap.Pop(h).(readyTask)
			timeline = append(timeline, cur.name)
			if cur.remain-1 > 0 {
				cooldown = append(cooldown, cooldownTask{
					name:       cur.name,
					remain:     cur.remain - 1,
					unlockTime: time + n + 1,
				})
			}
		} else {
			timeline = append(timeline, "idle")
		}
	}
	return timeline
}
```

</details>


## Classic Variations and What to Learn Next

This exact greedy frame solves **Reorganize String (LC 767)** (`n = 1` with zero idle allowed: feasible iff $\text{maxFreq} \le \lceil N / 2 \rceil$), **Rearrange String k Distance Apart (LC 358)** (fail immediately if the heap empties while the cooldown queue is non-empty), and **Maximum Number of Weeks for Which You Can Work (LC 1953)**.

Contrast this Max-Heap greedy against Min-Heap [Huffman Coding](https://algo.codefather.cn/en/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), move ahead to [Minimum Spanning Tree (Greedy)](https://algo.codefather.cn/en/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and sharpen heap fluency on [Top K Frequent Elements (LC 347)](https://algo.codefather.cn/en/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Merge k Sorted Lists (LC 23)](https://algo.codefather.cn/en/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#621 Task Scheduler](https://leetcode.com/problems/task-scheduler/) (Medium)
- [#767 Reorganize String](https://leetcode.com/problems/reorganize-string/) (Medium)
- [#358 Rearrange String k Distance Apart](https://leetcode.com/problems/rearrange-string-k-distance-apart/) (Hard)
- [#1834 Single-Threaded CPU](https://leetcode.com/problems/single-threaded-cpu/) (Medium)
- [#1953 Maximum Number of Weeks for Which You Can Work](https://leetcode.com/problems/maximum-number-of-weeks-for-which-you-can-work/) (Medium)

## Frequently Asked Questions

**Q: Why does greedily executing the task with the highest remaining count always minimize total time?**

Idle cycles only appear when a high-frequency task outlasts all other types and gets stuck waiting alone on cooldown. Always draining the largest remaining pile balances task counts as fast as possible and minimizes trailing idle slots.

**Q: Why does the Task Scheduler formula depend only on maxFreq and maxCount, ignoring the second-most-frequent task?**

Any task with frequency <= maxFreq - 1 fits at most once per bucket across the first (maxFreq - 1) rows without ever colliding with itself—it strictly helps fill idle gaps or widens buckets until total time hits N.

**Q: Does the formula still work if tasks must be executed strictly in their original input order?**

No! When input order is fixed (LC 2365 Task Scheduler II), simply track each task's earliest allowed tick in a HashMap and advance cur = Math.max(cur + 1, nextReady[task]) sequentially in O(N).

**Q: In the heap simulator, what if cooldown n = 100,000 with only 10 tasks—won't ticking one by one time out?**

Yes—add a 1-line fast-forward: whenever the Max-Heap is empty while the cooldown queue is non-empty, jump time directly to cooldownQueue[0].unlockTime, cutting runtime to O(N log k) independent of n.

**Q: Does the formula still hold when more than n + 1 distinct tasks tie for maxFreq (maxCount > n + 1)?**

Yes! When maxCount > n + 1, total tasks N >= maxFreq * maxCount strictly exceeds (maxFreq - 1) * (n + 1) + maxCount, so Math.max(N, frame) automatically selects N with zero idle slots.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
