# 二分答案模板 (Binary Search on Answer)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二分答案是把「正面硬算最优数值」降维成「在答案值域上猜一个候选值 `mid` 并用 `check(mid)` 判定可不可行」的高频算法模板。它完全不要求输入数组有序，只要可行性判定结果在答案区间上呈现出严格的两段单调分界，就能把 $O(n \cdot U)$ 的暴力试探压成 $O(n \log U)$。

云集群自动扩缩容规划、分布式大数据分片均衡、视频编码码率调优以及各类「最大值最小化」与「最小值最大化」面试难题，全都在用二分答案。

初学者最先要抓住的核心直觉是「把求最优变成判行不行」。先框定答案上下界，再写一个线性贪心检验函数，十亿级搜索空间三十步就能精准夹出分界点。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n log U)` | `O(1)` | `O(n log U)` |

![二分答案模板 Whiteboard Diagram](../../../../assets/whiteboard/binarySearchAnswer-zh.jpg)

## 咖啡馆买机器的纠结

鱼皮周末帮朋友的精品咖啡馆算一笔账。音乐节当天店里提前接了 `4` 批团队单，杯数分别是 `[3, 6, 7, 11]`，主办方要求 `8` 小时内全部做完，而且每小时只能专心做同一批单子（哪怕这一批只剩 `1` 杯，做完后剩下的零头时间也不会切换到下一批）。

出杯速度越快的商用咖啡机越贵，老板想知道，机器每小时最少能做几杯，才刚好能在 `8` 小时内赶完所有单子？这正是大厂高频题 LeetCode 875 爱吃香蕉的珂珂的翻版。

很多同学一看见「求最小速度」「求最低运载能力」，第一反应要么埋头推数学公式，要么从 `1` 杯每小时开始挨个往上试，直到撞见第一个够用的速度。可一旦某批单量高达 $10^9$，逐个试探的计算量高达 $O(n \cdot U)$，程序当场超时。

二分答案（Binary Search on Answer）换了一套极其巧妙的思路。既然正面推最优值很难，那就**把一道最优化计算题降维成一道判断题**。

## 二段性与四步通用模板

你不用正面硬算「刚好够用的最低速度是多少」，反过来问自己一句，如果买一台每小时出 `mid` 杯的咖啡机，能不能在 `8` 小时内做完 `[3, 6, 7, 11]`？

![最小化最大值找左边界向下取整对比最大化最小值找右边界向上取整防死循环](../../../../assets/whiteboard/binarySearchAnswer-min-vs-max-zh.jpg)

回答「行不行」太轻松了！对每一批订单 `p`，需要花费的小时数就是向上取整 `ceil(p / mid)`，把四批单子耗时加起来，看看总耗时是不是小于等于 `8` 小时就行，一次 $O(n)$ 线性扫描立刻出答案。

更妙的是，这个「行不行」的判定结果在答案的值域 `[1, 11]` 上自带完美的**二段单调性**。

- 速度为 `1, 2, 3` 时都来不及交货，判定全是 `❌`。
- 一旦速度达到 `4` 刚好来得及，后面更高的速度 `5, 6, ..., 11` 肯定也都来得及，判定全是 `✅`。

整条答案值域呈现出清晰的 `❌ ❌ ❌ ✅ ✅ ✅ ✅ ✅ ✅ ✅ ✅` 分布！我们要找的「最小可行速度」，本质上就是在寻找第一个 `✅` 的左边界。

我们拿 `piles = [3, 6, 7, 11]`、`h = 8`、初始区间 `[lo, hi] = [1, 11]` 手算一遍，看看 4 轮就如何把答案锁死在 `4`。

| 轮次 | 当前候选区间 `[lo, hi]` | 中点 `mid` | 四批订单总耗时 `sum(ceil(p / mid))` | 是否 `<= 8` | 区间收缩决策 |
| --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `[1, 11]` | `6` | `1 + 1 + 2 + 2 = 6` | `✅` 够用 | `6` 可能是答案，尝试压更低，`hi = 6` |
| 第 2 轮 | `[1, 6]` | `3` | `1 + 2 + 3 + 4 = 10` | `❌` 太慢 | `3` 及更慢都不行，淘汰左侧，`lo = 4` |
| 第 3 轮 | `[4, 6]` | `5` | `1 + 2 + 2 + 3 = 8` | `✅` 够用 | `5` 够用，继续压更低，`hi = 5` |
| 第 4 轮 | `[4, 5]` | `4` | `1 + 2 + 2 + 3 = 8` | `✅` 够用 | `hi = 4`，此时 `lo === hi === 4` 锁定答案 |

就算订单最大规模达到十亿（$U = 10^9$），$\log_2(10^9)$ 也只有大约 `30` 轮！几亿次试探瞬间砍成 `30` 次线性校验，这就是二分答案能把 $O(n \cdot U)$ 碾压成 $O(n \log U)$ 的秘密。

**无论题目包装成吃香蕉、运包裹、切木头还是分数组，二分答案的核心永远是四步走，确定答案上下界、写出单调 `check(mid)`、认清求左边界还是右边界、防溢出并防止死循环。**

把「找最小可行值」和「找最大可行值」两套最常用模板放在同一张速查表里，以后写代码绝对不会再把 `+1` 和收缩方向写反。

| 题目问法特征 | 值域可行性分布 | 中点取整方式 | `check(mid)` 成立时 | `check(mid)` 失败时 | 典型真题 |
| --- | --- | --- | --- | --- | --- |
| 最小速度、最小运力、最小化最大值 | `❌ ❌ ✅ ✅ ✅`（找左边界） | 向下取整 `lo + ((hi - lo) >> 1)` | `hi = mid` | `lo = mid + 1` | 爱吃香蕉、船运包裹、分割数组最大值 |
| 最大间距、最长切割、最大化最小值 | `✅ ✅ ✅ ❌ ❌`（找右边界） | 向上取整 `lo + ((hi - lo + 1) >> 1)` | `lo = mid` | `hi = mid - 1` | 磁力球最大间距、切绳子、种花间距 |

这里一定要盯紧第二行里的向上取整 `lo + Math.floor((hi - lo + 1) / 2)`。当区间缩到只剩两个相邻整数 `[4, 5]` 时，如果你用了向下取整算出 `mid = 4`，恰好 `check(4)` 成立又执行了 `lo = mid`，区间就永远卡死在 `[4, 5]` 陷入死循环！牢记一条铁律，**分支里一旦出现 `lo = mid`，计算中点就必须向上取整补 `+ 1`**。

## 真实工程里二分答案都在干什么

二分答案听起来像竞赛技巧，其实在云计算调度、大数据分片和音视频工程里天天都在帮你省钱省算力。

在云原生微服务的自动扩缩容规划里，运维团队手头有一批可预估耗时的批处理作业清单和严格的 SLA 截止时间，需要测算「最少采购多少台容器节点，才能确保所有队列在截止前按时清空」。调度器只需把节点数设为 `mid`，用贪心模拟派发任务判定能否在 SLA 内收工，二分几十轮就能得出既不浪费云账单又不违约的最小集群规模。

在分布式数据库与大数据引擎（如 Spark、MapReduce）的任务分片均衡里，系统常要把按主键有序排列的 `n` 个数据块切分成 `k` 个连续分片交给 `k` 台计算节点并行处理。为了避免出现「一台慢节点拖垮整个作业」的木桶效应，调度器希望让最重那台节点的负载尽可能小。这和 LeetCode 410 分割数组的最大值一字不差，直接对单机最大负载上限做二分答案即可 $O(n \log S)$ 算出最优切分点。

在音视频转码平台（如 FFmpeg 和 x264 的二次编码码控）里，如果业务要求把一段高清视频压进 `20 MB` 以内同时尽量保留最高画质，码控模块会在量化参数 `QP` 的取值区间里运行二分答案，用预测编码体积作为判定函数，快速锁定不超文件大小上限的最高画质参数。

在类似 [编程导航](https://www.codefather.cn) 的在线评测与排课资源分配场景中，遇到「把一堆时长不等的课程切分成连续 `D` 天学完，每天最少需要预留多少学习分钟数」这类排期优化功能，底层也是这套二分答案加贪心装桶模板。

## 普通二分查找和二分答案怎么分清

很多新手一听「二分」两个字，脑子里第一反应就是「必须先把输入数组排好序」，结果看到分割数组最大值（LC 410，题目明令禁止打乱数组顺序）就彻底懵了。

普通 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 是在已经排好序的输入数组下标里寻找某个目标值或边界，每次只看一个元素，总耗时 $O(\log n)$；而**二分答案二分的根本不是输入数组，而是「假想的答案值域区间 `[lo, hi]`」**！原数组完全可以无序、甚至禁止排序，只要你的判定函数 `check(mid)` 在答案值域上满足二段单调性，就能照样二分，每轮校验花 $O(n)$，总耗时 $O(n \log U)$。

另外在写下界 `lo` 和上界 `hi` 时也要格外留神。比如分割数组最大值（LC 410）或船运包裹（LC 1011），单次承载上限 `mid` 至少得装得下最重的那一件货物，所以 `lo = max(nums)`（写成 `1` 会让装不下单件货物时出现逻辑漏判），上界则是所有货物一口气装完的 `hi = sum(nums)`。定好精准边界不仅安全，还能少跑好几轮二分。

## 动手实现最小速度与分割数组最大值

接下来我们从基础的「最小出杯速度」写起，再拿下大厂面试里常考的 Hard 题「分割数组的最大值」，把两套核心判定写法练熟。

### 1、基础实战最小出杯速度（LC 875）

注意代码里计算向上取整的纯整数写法 `Math.floor((pile + speed - 1) / speed)`（在 Java/C++/Go 里就是 `(pile + speed - 1) / speed`），既能避开浮点数精度误差，执行速度也比浮点除法 `Math.ceil` 更干脆。

#### 💻 左边界二分答案求最小出杯速度（LC 875 爱吃香蕉的珂珂）

<details open>
<summary><b>Python</b></summary>

```python
def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)

    def can_finish(speed: int) -> bool:
        hours = 0
        for p in piles:
            hours += (p + speed - 1) // speed
            if hours > h:
                return False
        return True

    while lo < hi:
        mid = lo + (hi - lo) // 2
        if can_finish(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function minEatingSpeed(piles, h) {
  let lo = 1;
  let hi = 0;
  for (const p of piles) {
    if (p > hi) hi = p;
  }

  // 判定：每小时出 speed 杯，能否在 h 小时内做完所有订单
  const canFinish = (speed) => {
    let hours = 0;
    for (const p of piles) {
      hours += Math.floor((p + speed - 1) / speed);
      if (hours > h) return false;
    }
    return true;
  };

  // 值域分布 ❌ ❌ ❌ ✅ ✅ ✅，向下取整找第一个 ✅
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canFinish(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}

// 运行多组自测
const r1 = minEatingSpeed([3, 6, 7, 11], 8);          // 4
const r2 = minEatingSpeed([30, 11, 23, 4, 20], 5);    // 30
const r3 = minEatingSpeed([30, 11, 23, 4, 20], 6);    // 23
console.log("最小速度结果:", { r1, r2, r3 });
console.log(r1 === 4 && r2 === 30 && r3 === 23 ? "✅ 二分答案最小速度模板自测通过" : "❌ 请检查判定函数与边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function minEatingSpeed(piles: number[], h: number): number {
  let lo = 1;
  let hi = Math.max(...piles);

  const canFinish = (speed: number): boolean => {
    let hours = 0;
    for (const p of piles) {
      hours += Math.floor((p + speed - 1) / speed);
      if (hours > h) return false;
    }
    return true;
  };

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canFinish(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MinEatingSpeed {
    public static int minEatingSpeed(int[] piles, int h) {
        int lo = 1, hi = 0;
        for (int p : piles) hi = Math.max(hi, p);

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (canFinish(piles, h, mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    private static boolean canFinish(int[] piles, int h, int speed) {
        long hours = 0;
        for (int p : piles) {
            hours += (p + speed - 1L) / speed;
            if (hours > h) return false;
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

int minEatingSpeed(const std::vector<int>& piles, int h) {
    int lo = 1;
    int hi = *std::max_element(piles.begin(), piles.end());

    auto canFinish = [&](int speed) {
        long long hours = 0;
        for (int p : piles) {
            hours += (static_cast<long long>(p) + speed - 1) / speed;
            if (hours > h) return false;
        }
        return true;
    };

    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (canFinish(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func MinEatingSpeed(piles []int, h int) int {
	lo, hi := 1, 0
	for _, p := range piles {
		if p > hi {
			hi = p
		}
	}

	canFinish := func(speed int) bool {
		var hours int64 = 0
		for _, p := range piles {
			hours += int64((p + speed - 1) / speed)
			if hours > int64(h) {
				return false
			}
		}
		return true
	}

	for lo < hi {
		mid := lo + (hi-lo)/2
		if canFinish(mid) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}
```

</details>


### 2、进阶实战分割数组的最大值（LC 410）

给定非负整数数组 `nums` 和正整数 `k`，要求把数组切成 `k` 个非空连续子数组，使这 `k` 段各自和里面的最大值尽可能小。

![分割数组最大值中贪心检验 check(18) 把 (7, 2, 5, 10, 8) 切分成两段验证可行](../../../../assets/whiteboard/binarySearchAnswer-split-greedy-zh.jpg)

把问题反过来判定，给定单段上限 `limit`，我们从左往右贪心往当前段里塞数字，只要再塞一个就会超过 `limit` 就另开新段，统计一共需要切出多少段 `pieces`。如果 `pieces <= k` 说明上限 `limit` 够宽裕（甚至切得更少也能通过拆段凑满 `k` 份），尝试把 `hi` 往左压；否则说明 `limit` 太紧，把 `lo` 往右抬高。

#### 💻 最小化最大值经典之分割数组的最大值（LC 410）

<details open>
<summary><b>Python</b></summary>

```python
def split_array(nums: list[int], k: int) -> int:
    lo, hi = max(nums), sum(nums)

    def can_split(limit: int) -> bool:
        pieces = 1
        cur_sum = 0
        for x in nums:
            if cur_sum + x > limit:
                pieces += 1
                cur_sum = x
                if pieces > k:
                    return False
            else:
                cur_sum += x
        return True

    while lo < hi:
        mid = lo + (hi - lo) // 2
        if can_split(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function splitArray(nums, k) {
  // 下界至少装得下单个最大值，上界是所有元素合为 1 段的总和
  let lo = 0;
  let hi = 0;
  for (const x of nums) {
    if (x > lo) lo = x;
    hi += x;
  }

  // 判定：每段和不超过 limit，最少需要切成几段，能否 <= k
  const canSplit = (limit) => {
    let pieces = 1;
    let curSum = 0;
    for (const x of nums) {
      if (curSum + x > limit) {
        pieces++;
        curSum = x;
        if (pieces > k) return false;
      } else {
        curSum += x;
      }
    }
    return true;
  };

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canSplit(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}

// 运行多组自测
const s1 = splitArray([7, 2, 5, 10, 8], 2); // [7,2,5] 与 [10,8] -> 18
const s2 = splitArray([1, 2, 3, 4, 5], 2);  // [1,2,3] 与 [4,5] -> 9
const s3 = splitArray([1, 4, 4], 3);        // [1], [4], [4] -> 4
console.log("分割数组最小化最大和:", { s1, s2, s3 });
console.log(s1 === 18 && s2 === 9 && s3 === 4 ? "✅ 分割数组最大值二分答案自测通过" : "❌ 请检查贪心切段逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function splitArray(nums: number[], k: number): number {
  let lo = 0;
  let hi = 0;
  for (const x of nums) {
    if (x > lo) lo = x;
    hi += x;
  }

  const canSplit = (limit: number): boolean => {
    let pieces = 1;
    let curSum = 0;
    for (const x of nums) {
      if (curSum + x > limit) {
        pieces++;
        curSum = x;
        if (pieces > k) return false;
      } else {
        curSum += x;
      }
    }
    return true;
  };

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canSplit(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SplitArrayLargestSum {
    public static int splitArray(int[] nums, int k) {
        long lo = 0, hi = 0;
        for (int x : nums) {
            lo = Math.max(lo, x);
            hi += x;
        }

        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            if (canSplit(nums, k, mid)) hi = mid;
            else lo = mid + 1;
        }
        return (int) lo;
    }

    private static boolean canSplit(int[] nums, int k, long limit) {
        int pieces = 1;
        long curSum = 0;
        for (int x : nums) {
            if (curSum + x > limit) {
                pieces++;
                curSum = x;
                if (pieces > k) return false;
            } else {
                curSum += x;
            }
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

int splitArray(const std::vector<int>& nums, int k) {
    long long lo = 0, hi = 0;
    for (int x : nums) {
        lo = std::max<long long>(lo, x);
        hi += x;
    }

    auto canSplit = [&](long long limit) {
        int pieces = 1;
        long long curSum = 0;
        for (int x : nums) {
            if (curSum + x > limit) {
                ++pieces;
                curSum = x;
                if (pieces > k) return false;
            } else {
                curSum += x;
            }
        }
        return true;
    };

    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        if (canSplit(mid)) hi = mid;
        else lo = mid + 1;
    }
    return static_cast<int>(lo);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SplitArray(nums []int, k int) int {
	var lo, hi int64 = 0, 0
	for _, x := range nums {
		if int64(x) > lo {
			lo = int64(x)
		}
		hi += int64(x)
	}

	canSplit := func(limit int64) bool {
		pieces := 1
		var curSum int64 = 0
		for _, x := range nums {
			if curSum+int64(x) > limit {
				pieces++
				curSum = int64(x)
				if pieces > k {
					return false
				}
			} else {
				curSum += int64(x)
			}
		}
		return true
	}

	for lo < hi {
		mid := lo + (hi-lo)/2
		if canSplit(mid) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return int(lo)
}
```

</details>


## 常见二分答案变种与下一步路线

把上面两道代表题写顺之后，下面三类高频进阶变种几乎覆盖了二分答案的全部考法。

第一类是**「最大化最小值」右边界模板**（如磁力球最大间距 LC 1552、切绳子）。记住分支出现 `lo = mid` 时中点必须向上取整 `lo + Math.floor((hi - lo + 1) / 2)`，否则相邻两数必定死循环。

第二类是**实数域浮点二分答案**（如求平方根、切蛋糕最大圆半径）。浮点二分不再写整数 `lo + 1`，而是直接循环固定 `100` 次（$2^{-100}$ 精度早已远超 64 位双精度浮点极限）或者判断 `hi - lo > 1e-7`，彻底告别死循环。

第三类是**二分答案搭配图搜索判定**（如最小体力消耗路径 LC 1631）。把最大允许高度差设为 `mid`，在 `check(mid)` 里跑一遍 BFS 或并查集验证能不能从左上角走到右下角，把带权图最优化秒变无权图连通性判定。

趁热打铁，推荐你按这条路径继续巩固二分全家桶。先回过头把基础 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [活动选择与区间调度](https://algo.codefather.cn/algorithms/greedy/activitySelection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的贪心直觉串联起来，再去刷站内的 [搜索插入位置](https://algo.codefather.cn/problems/35-search-insert-position?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[排序数组查找起止位置](https://algo.codefather.cn/problems/34-find-first-and-last-position-of-element-in-sorted-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及同样基于值域二分的 [寻找重复数](https://algo.codefather.cn/problems/287-find-the-duplicate-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再配合下方 LC 875 与 LC 410，二分答案就能稳稳变成你的面试杀手锏。

## 配套 LeetCode 真题

- [#875 爱吃香蕉的珂珂](https://leetcode.cn/problems/koko-eating-bananas/) (Medium)
- [#1011 在 D 天内送达包裹的能力](https://leetcode.cn/problems/capacity-to-ship-packages-within-d-days/) (Medium)
- [#410 分割数组的最大值](https://leetcode.cn/problems/split-array-largest-sum/) (Hard)
- [#1482 制作 m 束花所需的最少天数](https://leetcode.cn/problems/minimum-number-of-days-to-make-m-bouquets/) (Medium)
- [#287 寻找重复数](https://leetcode.cn/problems/find-the-duplicate-number/) (Medium)

## 常见问题 (FAQ)

**Q: 刷题时看到什么典型句式，应该第一时间想到二分答案？**

凡是题目里出现「最小化最大值」「最大化最小值」「最少需要多快的速度」「最低运载能力」「最多能切多长」，而且要求把元素分成 k 段、安排在 d 天内完成或保持最小间距，十有八九都是标准二分答案模板题。

**Q: 二分答案的 check(mid) 判定函数怎么写才不会超时？**

因为外层二分只跑大约 30 轮（log U），只要内层 check(mid) 能在线性 O(n) 甚至 O(n log n) 内给出「行不行」，总时间就稳稳在百万次运算以内。绝大多数题目的 check 都是顺着数组做一次贪心扫描（能装就装、装不下就新开一天或新开一段），少数图论题会搭配一次 BFS 或并查集。

**Q: 整数向上取整为什么推荐写 (a + b - 1) / b，不直接用 Math.ceil(a / b)？**

在 C++、Java 和 Go 里整型除法本身会截断小数，强转 double 再调 ceil 既有额外转换开销，在数值超过 2^53 时还会出现 IEEE 754 浮点精度丢失导致少 1 或多 1 的隐蔽错误。纯整数公式 (a + b - 1) / b（前提 a, b 均为正整数且注意防加法溢出）既精确又极快。

**Q: 为什么寻找重复数（LC 287）在原数组无序的情况下也能用二分答案解？**

数组里有 n + 1 个数且值全落在 [1, n] 内。我们对值域 [1, n] 二分猜测 mid，然后遍历原数组统计「小于等于 mid 的元素个数 cnt」。按照抽屉原理，如果重复数大于 mid，cnt 最多只有 mid 个；一旦 cnt > mid，说明重复数一定挤在左半值域 [1, mid] 里，这就是一条完美的单调二段性，O(n log n) 时间且只用 O(1) 空间就能夹出重复数。

**Q: 如果答案是小数（浮点数），二分答案的循环条件应该怎么写才不会陷入死循环？**

浮点二分有两个稳妥写法，最省心的是固定迭代 80 到 100 次（for (let iter = 0; iter < 100; iter++)），因为区间长度每轮减半，100 轮之后精度已经达到 2^-100，远超双精度浮点有效位数，绝对不可能因为浮点精度卡死在 while (hi - lo > eps) 上。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
