# 任务调度器 (Task Scheduler)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/taskScheduling?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

任务调度器（LC 621）是用来解决「同一类任务连续执行必须隔开 n 个冷却时间片，如何用最少总时间片跑完所有任务」的经典贪心算法。它有两种相辅相成的核心解法，冷却桶构造公式只需统计最高频次就能在 O(N) 时间与 O(1) 空间内算出精确下界，而大根堆配合冷却队列则能实时模拟并吐出每一拍的具体排程序列。

操作系统 CPU 调度防热节流、分布式爬虫按域名频控交错抓取、消息推送冷却排程以及多租户批处理队列编排，背后全都在应用这套优先消化瓶颈任务的思路。

刚开始学贪心排程的同学，只要记住「出现次数最多的任务决定全局架子长度，其余任务全用来填满冷却缝隙」这句核心画面，就能一眼看透公式里的 (maxFreq - 1) × (n + 1) + maxCount，也能瞬间明白空槽填满溢出后为什么总耗时直接等于任务总数。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n)` | `O(1)` | `O(n)` |

![任务调度器 Whiteboard Diagram](../../../../assets/whiteboard/taskScheduling-zh.jpg)

## 显卡冷却限制下的任务排班难题

鱼皮的鱼厂买了一台单核高性能 GPU 渲染机，排队等着跑 6 个视频特效任务 `['A', 'A', 'A', 'B', 'B', 'B']`。同一类特效反复连续渲染会让专属缓存剧烈争用，所以机房定了一条死规矩，**相同的任务连续执行两次之间，必须强制冷却 `n = 2` 个时间片**。冷却期间机器可以插空跑别的任务，要是实在没别的活干，就只能空转待命（记作 `idle`）。

请问跑完这 6 个任务，最少需要消耗多少个时间片？

拿到题目，最容易犯的错误是随便按到达顺序硬排。如果先傻傻地把 `A` 跑完再跑 `B`，光跑三个 `A` 就要 `A → idle → idle → A → idle → idle → A` 花掉 7 拍，后面再跑三个 `B` 又是 7 拍，总共磨蹭了 14 拍。

稍微动动脑筋把 `B` 插进 `A` 的冷却空档里，排成 `A → B → idle → A → B → idle → A → B`，瞬间就砍到只剩 **8 拍**！

这里面藏着一条颠扑不破的排程直觉，**谁的剩余次数最多，谁就是最容易在收尾阶段拖出一串 `idle` 的头号瓶颈，必须优先给它排位，把其他零散任务全部拿去填补它的冷却空槽**。

## 冷却桶公式怎么一步推出来

如果我们只想知道「最少需要多少个时间片」，其实连模拟队列都不用开，画几排方格支架就能推出一条精妙到极致的 $O(N)$ 闭式公式。

![冷却空槽存在 idle 与多任务填满撑宽桶零 idle 两种局面对比](../../../../assets/whiteboard/taskScheduling-slot-overflow-zh.jpg)

先把任务清单里出现次数最多的频次记作 $\text{maxFreq}$，再数一数总共有多少种不同任务同时并列拿到这个最高频次，记作 $\text{maxCount}$。拿 `['A', 'A', 'A', 'B', 'B', 'B']`（`n = 2`）举例，`A` 和 `B` 各出现 3 次，所以 $\text{maxFreq} = 3$、$\text{maxCount} = 2$。

现在把最高频的 `A` 当成骨架柱子立起来。前 $\text{maxFreq} - 1 = 2$ 轮，每一轮放完 `A` 之后后面必须严格留出 `n = 2` 个冷却槽位，于是搭出 2 排宽度为 `n + 1 = 3` 的冷却桶。

- 第 1 排桶 `[A, _, _]`（长度 `n + 1 = 3`）
- 第 2 排桶 `[A, _, _]`（长度 `n + 1 = 3`）
- 收官排 `[A, B]`（把所有并列最高频的 $\text{maxCount}$ 种任务齐刷刷摆在收官排，后面再也不需要冷却！）

把 `B` 填进前两排的第 2 格，两排变成 `[A, B, idle]` 和 `[A, B, idle]`，拼上收官排 `[A, B]`，按支架撑起来的总格子数一眼就算出来了。

$$T_{\text{frame}} = (\text{maxFreq} - 1) \times (n + 1) + \text{maxCount}$$

代入数字就是 $(3 - 1) \times (2 + 1) + 2 = 8$ 拍！

这时候机灵的同学马上会追问一个直击灵魂的问题，**如果手头的任务种类超级多，比如 `['A','A','A','B','B','B','C','D','E','F']`（共 10 个任务，`n = 2`），把冷却桶里全部 `idle` 空位填爆之后还多出好几个任务，公式算出来的 8 反而比任务总数 10 还小，这怎么解释？**

画面非常美妙。一旦前面的冷却桶全被填满，多出来的 `E` 和 `F` 根本不需要新开冷却，直接顺手插到第 1 排和第 2 排桶的末尾，把原本宽度为 3 的桶撑宽成 `[A, B, C, E]` 和 `[A, B, D, F]` 就行！桶变宽了，相邻两次 `A` 之间的间隔从 2 扩大成了 3，非但绝不违背冷却规则，而且全场一个 `idle` 空转都不需要，总时间片严丝合缝等于任务总数 10！

把「有空转」和「无空转溢出」两种局面合二为一，就诞生了刷题界公认最优雅的贪心公式。

$$\text{ans} = \max\Big(N,\ (\text{maxFreq} - 1) \times (n + 1) + \text{maxCount}\Big)$$

**瓶颈任务搭好最小冷却骨架，其余任务见缝插针填满甚至撑宽骨架，总耗时永远取「任务总数」与「冷却骨架长度」的较大值。**

## 什么时候需要用大根堆加冷却队列真实排班

闭式公式快到极致，可在真实后端调度器里，业务方往往不满足于只拿到一个数字 `8`，它要求你**真正吐出每一拍执行哪个任务的排程清单**，或者扩展成「不同任务冷却时间各不相同」。

![大根堆优先出堆与冷却队列在 t + n + 1 解冻回堆的循环机制](../../../../assets/whiteboard/taskScheduling-heap-cooldown-zh.jpg)

这时候就该请出经典的双结构模拟方案，用**大根堆（按剩余执行次数从大到小排）**搭配**冷却队列（先进先出记录刚跑完正在冷却的任务）**。

每一拍时间推进时只做三步动作。第一步看冷却队列队头有没有任务的解冻时刻刚好等于当前时间，有的话立刻放回大根堆重新参与竞争。第二步如果大根堆非空，弹出剩余次数最多的那位头号瓶颈任务执行一拍，剩余次数减 1 后如果还没清零，就给它贴上解冻时间戳 `time + n + 1` 塞进冷却队列末尾；如果堆空说明所有剩余任务都在冷却中，这一拍只能记录 `idle`。第三步时间片加 1，直到大根堆和冷却队列同时清空。

咱们拿 `tasks = ['A', 'A', 'A', 'B', 'B', 'C']`、`n = 2` 走一遍逐拍模拟，亲眼核对它和公式算出来的结果是否严丝合缝（公式值 $\max(6, (3 - 1) \times 3 + 1) = 7$）。

| 时间片 `t` | 刚解冻回堆 | 执行前大根堆 | 本拍选中任务 | 进冷却队列（含解冻时刻） |
| --- | --- | --- | --- | --- |
| `1` | 无 | `A:3, B:2, C:1` | `A` | `(A:2, t=4)` |
| `2` | 无 | `B:2, C:1` | `B` | `(A:2, 4), (B:1, 5)` |
| `3` | 无 | `C:1` | `C` | `(A:2, 4), (B:1, 5)`（`C` 已清零） |
| `4` | `A:2` | `A:2` | `A` | `(B:1, 5), (A:1, 7)` |
| `5` | `B:1` | `B:1` | `B` | `(A:1, 7)`（`B` 已清零） |
| `6` | 无 | 空 | `idle` | `(A:1, 7)` |
| `7` | `A:1` | `A:1` | `A` | 空（全部完工） |

排出的真实序列是 `A → B → C → A → B → idle → A`，总计 7 拍，同任务间距严格大于等于 3，和冷却桶公式算出的 7 分毫不差！

下面对比两种主流实现的性能与适用边界，面试回答时两者都能信手拈来。

| 实现方案 | 核心数据结构 | 时间复杂度 | 空间复杂度 | 能否输出具体序列 |
| --- | --- | --- | --- | --- |
| 冷却桶数学公式 | 26 槽频次计数数组 | $O(N)$ | $O(1)$（字符集 $|\Sigma| = 26$） | 仅求最短总时间片 |
| 大根堆加冷却队列 | [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 FIFO 队列 | $O(T \log |\Sigma|)$ | $O(|\Sigma|)$ | 输出逐拍完整排程，支持异构冷却 |
| 重排无空转检验 | 大根堆按 `n + 1` 分组弹出 | $O(N \log |\Sigma|)$ | $O(|\Sigma|)$ | 适合 LC 767 / LC 358 字符间隔重排 |

## 真实工程里带冷却调度都在干什么

别以为冷却时间片只是算法题编出来的规则，生产环境里带频控和冷却约束的调度需求随处可见。

第一个高频场景是**分布式爬虫与外部 API 限流调度器**。采集引擎手里攒着来自几十个目标域名的上万条待抓 URL，每个域名都有「同站点两次请求必须间隔 $n$ 秒防封禁」的礼貌冷却策略。调度器把各域名按剩余待抓任务量丢进大根堆，每拍优先发请求给队列最深的站点，冷却期间顺滑穿插抓取其他域名，就能在不触发任何反爬风控的前提下把整机网络带宽拉满。

第二个日常场景是**消息推送防骚扰与渠道冷却排程**。像 [编程导航](https://www.codefather.cn) 和 [面试鸭](https://www.mianshiya.com) 给用户发学习打卡提醒或对接第三方短信通道时，同一账号或同一短信签名通道连续下发之间必须保留冷静期。后台推送任务队列按剩余积压频次交错调度不同用户或不同通道，既守住冷却红线又把送达总耗时压到最低。

第三个底层场景是**操作系统 CPU 调度与多核防热节流**。在异构计算或特定硬件加速卡上，高频访问同一块显存或高功耗计算单元需要插入周期冷却间隙，内核调度器优先交错穿插不同类型作业，避免计算核心陷入成片空转等待。

第四个典型场景是**多租户数据库批处理与 AI 推理队列编排**。当大客户 A 瞬间塞进几万条重查询而小客户 B、C 也有零散请求时，为了避免同一租户的锁冲突和热点页竞争，调度层通过冷却加权重轮询把各租户任务打散交错执行，显著降低长尾响应抖动。

## 任务调度器、活动选择和优先队列怎么联动

很多同学刚学完 [活动选择与区间调度](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 再来看任务调度器，觉得名字很像容易混。记住一条本质差异就能瞬间分清，活动选择是每个任务绑死了固定起止时刻，撞车就只能**舍弃**掉一部分；而任务调度器里的任务没有固定起止点，**全部任务都必须执行完毕**，代价体现在冷却被迫插入的空转时间上。

工程选型时，如果只需要离线评估这批任务在冷却约束下的理论最短完工耗时，闭式公式 $O(N)$ 一步直出；如果还要生成真实派发计划或者扩展成每个任务拥有独立冷却时长，直接基于 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 搭出模拟调度器就行。

## 动手写出冷却公式与大根堆排程模拟器

下面两份代码工坊层层递进。第一份写出极速 $O(N)$ 闭式公式，第二份写出能够吐出真实逐拍排程序列的大根堆加冷却队列模拟器，并在自测里自动校验「同任务冷却间距合法」与「两套算法总耗时完全一致」。

### 1、先写 $O(N)$ 冷却桶闭式公式（LC 621 最优解）

利用任务类型固定在 26 个大写字母（或通用哈希表统计任意任务名）的特点，一趟扫描算出 `maxFreq` 和 `maxCount`，一行 `Math.max` 直接返回精确答案。

#### 💻 冷却桶闭式公式（LC 621 · O(N) 时间 O(1) 空间）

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


### 2、再升级成大根堆加冷却队列真实调度模拟器

这份生产级模拟器不仅返回总耗时，还返回完整的逐拍执行日志 `schedule`，并且支持任意字符串任务名（不局限于单字母 `A-Z`）。如果当前堆为空但冷却队列里还有任务，你甚至可以直接快进跳跃到队头任务的解冻时刻来加速稀疏长冷却场景！为了方便观察每一拍的 `idle` 状态，下面按逐拍模拟写出最清晰的通用骨架。

#### 💻 生产级排程模拟 大根堆 + 冷却队列输出逐拍计划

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


点开运行就能直观看到公式法和堆模拟在带空转、无空转溢出以及 `n = 0` 三大场景下严丝合缝、全部通过冷却合规断言。

## 常见衍生变种与下一步学习路线

吃透任务调度器之后，面试里三道超高频的孪生题立马迎刃而解。

第一种变种是**重构字符串（LC 767）**，要求重排字母让相邻两个字符互不相同。它本质上就是 `n = 1` 且**严禁出现 `idle`** 的任务调度器！只要判断最高频字符次数是否满足 $\text{maxFreq} \le \lceil N / 2 \rceil$，满足就能靠大根堆交替填充（或者先填偶数下标再填奇数下标）在 $O(N)$ 内构造出合法字符串。

第二种变种是**K 距离间隔重排字符串（LC 358）**，把相邻不同推广到「相同字符之间距离至少为 $k$ 且不允许填 `idle`」，直接套用上面第二份代码的大根堆加冷却队列，只要中途遇到堆空但冷却队列非空，就立刻判定无解返回空串 `""`。

第三种变种是**你可以工作的最大周数（LC 1953）**，不再问总时长，而是问如果不能连续两周做同一个项目，最多能连续工作几周。核心直觉和冷却骨架完全一致，只要最大项目周数没超过其余项目总和加 1，所有周都能排满不空转；否则最多只能工作 $2 \times (\text{total} - \text{maxVal}) + 1$ 周。

接下来沿着这条路线把贪心专题彻底收官。

第一步回头对比 [哈夫曼编码](https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与本节对 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的两种经典用法，一个用小根堆合并最小项，一个用大根堆优先消化最大瓶颈。第二步进入贪心专题压轴大戏 [最小生成树贪心策略](https://algo.codefather.cn/algorithms/greedy/minimumSpanningTree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看懂切分定理如何一口气串起 Kruskal 和 Prim。第三步刷两道站内精选堆与频次真题强化编码手感，推荐 [前 K 个高频元素](https://algo.codefather.cn/problems/347-top-k-frequent-elements?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [合并 K 个升序链表](https://algo.codefather.cn/problems/23-merge-k-sorted-lists?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#621 任务调度器](https://leetcode.cn/problems/task-scheduler/) (Medium)
- [#767 重构字符串](https://leetcode.cn/problems/reorganize-string/) (Medium)
- [#358 K 距离间隔重排字符串](https://leetcode.cn/problems/rearrange-string-k-distance-apart/) (Hard)
- [#1834 单线程 CPU](https://leetcode.cn/problems/single-threaded-cpu/) (Medium)
- [#1953 你可以工作的最大周数](https://leetcode.cn/problems/maximum-number-of-weeks-for-which-you-can-work/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么任务调度器每次优先执行「剩余次数最多」的任务就能保证总时间片最少？**

总耗时的唯一瓶颈就是被迫插入的 idle 空转数，而 idle 之所以产生，是因为某类高剩余次数的任务在冷却期间找不到足够多的其他任务来填槽。每拍优先消耗剩余次数最多的任务，能最快拉平各类任务的剩余差距，最大限度避免收尾阶段剩下孤零零一种高频任务被迫连环空转。

**Q: 任务调度器公式里为什么只看最高频次 maxFreq，完全不管第二高频次的任务？**

任何频次严格小于 maxFreq 的任务，最多只出现 maxFreq - 1 次，恰好能每排冷却桶放一个，完全放得进前 maxFreq - 1 排桶里而绝不会自己产生新的冷却冲突。它们要么帮最高频任务填满现有空槽，要么一起把桶撑宽让整体总时长等于任务总数 N。

**Q: 如果题目要求按任务原顺序执行（不能打乱顺序），公式还适用吗？**

不适用！如果必须保持输入顺序（对应 LC 2365 任务调度器 II），就不能自由重排填缝了，做法反倒更简单：直接用一张哈希表记录每种任务「下一次允许执行的最早时间」，顺序遍历时用 curDay = Math.max(curDay + 1, nextReady.get(task)) 往前推进即可，同样是 O(N)。

**Q: 在堆模拟实现中，如果冷却时间 n 高达 100000 但任务只有 10 个，逐拍空转会不会超时？**

会的，这时只需加一行快进优化，当大根堆为空但冷却队列非空时，不需要一拍一拍地把 time 加 1，直接把 time 瞬间跳到冷却队列队头任务的 unlockTime 即可，把时间复杂度从 O(T log k) 压成与 n 无关的 O(N log k)。

**Q: 当有多种任务并列最高频且数量 maxCount > n + 1 时，公式依然成立吗？**

依然严丝合缝！此时任务总数 N 至少等于 maxFreq × maxCount，它必然严格大于 (maxFreq - 1) × (n + 1) + maxCount，所以外层的 Math.max(N, frame) 会自动选出 N，直观上对应所有桶都被轻松填满且零 idle。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
