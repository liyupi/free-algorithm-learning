# 差分数组 (Difference Array)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

差分数组是前缀和的精确逆运算，它把频繁对连续区间 `[L, R]` 统一加上或减去某个增量 `v` 的操作，从 $O(n)$ 逐格修改压缩成只需改头尾两个端点的 $O(1)$ 打标。等全部批量区间修改结束后，只需跑一遍 $O(n)$ 前缀和就能把最终结果完整还原。

机票高铁分段座位余量统计、拼车并发载荷核验、云资源高峰配额估算以及二维热力图批量叠色，全都在用差分思想。

初学者最需要记住的核心直觉是「起点上车加 `v`，终点下一站下车减 `v`」。只要把区间修改当成公交车上下客记账，收尾从头到尾累加一遍，每个位置的真实数值自然水落石出。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![差分数组 Whiteboard Diagram](../../../../assets/whiteboard/differenceArray-zh.jpg)

## 巡回沙龙大巴的上下车记账法

鱼皮组织了一场 [编程导航](https://www.codefather.cn) 线下技术沙龙巡回大巴，全程经过 `5` 座站点（编号 `0` 到 `4`）。每收到一张团体报名单「从第 `L` 站坐到第 `R` 站，共 `v` 位同学」，运营都要统计大巴在每一站上的真实乘客数。

要是按最朴素的办法记账，每来一张跨越多站的订单，你都要从 `L` 到 `R` 逐站把人数加上 `v`。如果一共有十万张订单、路线拉长到上万个时段，逐格刷表的时间复杂度直接飙到 $O(n \cdot q)$，机器根本跑不过来。

大巴司机其实有套极省事的「上下车登记表」。不管一张订单跨越了 `3` 站还是 `3000` 站，司机只记两笔变化，在起点站 `L` 写上「上车 `+v` 人」，在终点站 `R` 的下一站 `R + 1` 写上「下车 `-v` 人」，中间经过的站点一个字都不用改！

等所有订单全部登记完毕，从第 `0` 站出发一路把每站的净增减人数累加起来，大巴在每一站的准确载客量就一次性全部算清了。这张只记录「相邻两项差值」的登记表，就是**差分数组（Difference Array）**。

![前缀和与差分数组实现区间求和与批量修改](../../../../assets/whiteboard/array-prefix-diff-zh.jpg)

## 前缀和的逆运算与手算推演

看上面白板图下半部分你就能一眼悟透差分数组和 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 之间绝妙的互逆关系。

对于任意原数组 `nums`，我们把它的差分数组 `diff` 定义为相邻元素之差，也就是 `diff[0] = nums[0]`，其余位置 `diff[i] = nums[i] - nums[i - 1]`。反过来，只要对 `diff` 做一次前缀和累加，`nums[i] = diff[0] + diff[1] + ... + diff[i]` 就能一分不差地还原回原数组。

正因为累加效应会从左向右一直往后传递，想给原数组闭区间 `[L, R]` 里的每一个元素统统加上 `v`，在差分数组里只需改动两个点。

1. 给 `diff[L] += v`，相当于让从 `L` 开始往后的所有元素在还原时全部加上 `v`。
2. 给 `diff[R + 1] -= v`（前提是 `R + 1 < n`），把从 `R + 1` 开始往后那一段不该加的元素精准抵消回原样。

我们拿一个初始全为 `0`、长度为 `5` 的数组，连续执行 `3` 条区间修改命令手算一遍，亲眼看看两步打标怎么叠加生效。

| 操作顺序 | 区间修改指令 | 对 `diff` 执行的 $O(1)$ 打标 | 当前 `diff` 数组状态 |
| --- | --- | --- | --- |
| 初始状态 | 无 | 全 `0` | `[0, 0, 0, 0, 0]` |
| 第 1 条 | `[1, 3]` 全体 `+5` | `diff[1] += 5`，`diff[4] -= 5` | `[0, 5, 0, 0, -5]` |
| 第 2 条 | `[2, 4]` 全体 `+2` | `diff[2] += 2`（`4 + 1 = 5` 越界省略） | `[0, 5, 2, 0, -5]` |
| 第 3 条 | `[0, 1]` 全体 `-1` | `diff[0] -= 1`，`diff[2] += 1` | `[-1, 5, 3, 0, -5]` |
| 统一还原 | 对 `diff` 求前缀和 | 逐项累加还原最终数组 | `[-1, 4, 7, 7, 2]` |

拿笔验证一下最终结果 `[-1, 4, 7, 7, 2]`，下标 `2` 同时落在 `[1, 3] +5` 和 `[2, 4] +2` 里，结果刚好是 `7`；下标 `1` 落在 `[1, 3] +5` 和 `[0, 1] -1` 里，结果刚好是 `4`，分毫不差！

**不管中途涌来一万次还是百万次区间批量加减，差分数组每次都只改头尾两个格子耗时 $O(1)$，全部改完后再花一次 $O(n)$ 前缀和统一交卷。**

对比一下不同区间修改方案的耗时，就能立刻看出差分数组的黄金生态位。

| 处理方案 | 单次区间增减 `[L, R] += v` | 处理 $q$ 次修改加最终查询 | 适用工作负载 |
| --- | --- | --- | --- |
| 暴力循环遍历修改 | $O(n)$ | $O(n \cdot q)$ | 仅适合极短数组或寥寥几次修改 |
| 差分数组 | $O(1)$ | $O(q + n)$ | 高频批量区间修改，收尾统一读取结果 |
| 树状数组或线段树（懒标记） | $O(\log n)$ | $O(q \log n)$ | 修改和区间查询频繁穿插交替进行 |

## 真实工程里差分数组都在干什么

差分数组在后端库存、云调度和数据可视化里都是极为实用的性能利器。

最贴近现实的场景是航空高铁分段座控与网约车拼车容量校验。一趟高铁从北京开往上海途经十几个站，每卖出一张「南京到苏州」的车票，就意味着南京到苏州这一段区间的剩余座位数减 1。后台用差分数组把成千上万笔订单映射到站段上下车变化里，只需 $O(1)$ 记录起止站，扫描一遍就能立刻判断全线有没有任何一段超载，这正是 LeetCode 1109 航班预订统计和 LC 1094 拼车的真实工业原型。

在云计算和微服务运维里，并发配额峰值与会议室占用统计也离不开发事件差分。比如 [编程导航](https://www.codefather.cn) 后台要评估一天内所有定时任务和直播活动的并发资源峰值，只要把每个任务的启动时间标成 `+所需核心数`、结束时间标成 `-所需核心数`，按时间排序累加一遍，就能秒算全天最高并发水位，不用把一整天切分成几十万个秒级槽位硬加。

在监控告警与灰度流量调权平台里，运营经常会在同一条时间轴上叠加几十条重叠的「促销时段限流规则」或「大盘维护静默窗口」，服务端用差分数组 $O(1)$ 写入每条规则的起止变化，展示前做一次前缀和就能画出平滑的叠加策略曲线。

到了地理信息热力图（GIS）和游戏开发里，**二维差分矩阵**可以把「给一片矩形区域内所有网格统一增加热度或范围技能伤害」从 $O(mn)$ 压成只改四个角坐标的 $O(1)$ 操作，渲染前做一次二维前缀和即可全局生效。

## 差分数组、前缀和与闭开区间边界怎么分清

很多同学刚学完 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和差分数组，一上考场就容易写串，记住一句口诀就能彻底拎清。

![闭区间 (L, R) 减标在 R + 1 对比拼车左闭右开 (from, to) 减标在 to](../../../../assets/whiteboard/differenceArray-endpoint-boundary-zh.jpg)

「静态数组反复查区间总和」找前缀和；「大批量修改区间增减、收尾统一查结果」找差分数组；要是面试官加码说「每次改完区间还要立刻查最新区间和」，那就毫不犹豫升级到带懒惰标记的 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [树状数组](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。更细致的对比案例放在 [前缀和 vs 差分数组深度对比](https://algo.codefather.cn/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，强烈建议顺手对照一遍。

写差分代码时还有一道极其隐蔽的边界分水岭，那就是**「闭区间 `[L, R]`」和「左闭右开区间 `[from, to)`」的区别**。

拿航班预订统计（LC 1109）和拼车（LC 1094）对比就一清二楚。航班预订里 `[first, last, seats]` 表示第 `first` 趟到第 `last` 趟航班全都订了座位，属于闭区间，所以减标打在 `last + 1`（转换 0 下标后对应 `r + 1`）。而拼车里的 `[num, from, to]` 表示乘客在 `from` 站上车、在 `to` 站已经下车了，他占用座位的真实区间是左闭右开 `[from, to)`，所以在 `to` 站那一刻座位就已经释放了，减标必须打在 `diff[to] -= num`，千万不能多加 `1` 写成 `to + 1`！

## 动手实现基础差分工具类与拼车核验

下面我们亲手写出两段差分实战代码。第一段支持任意非零初始数组构建并封装航班预订批量打标，第二段完整演示拼车左闭右开区间的容量核验。

### 1、基础差分数组类支持非零初值与批量加减

很多同学只练过初始全零的差分，一旦题目给了非零初始数组 `[10, 20, 30, 40, 50]` 就懵了。其实只要在构造函数里用 `diff[i] = nums[i] - nums[i - 1]` 建出初始差分数组，后面的 `addRange` 和 `result` 逻辑完全一模一样。

#### 💻 基础差分数组工具类与航班预订（LC 1109）

<details open>
<summary><b>Python</b></summary>

```python
class DifferenceArray:
    def __init__(self, nums: list[int]):
        self.n = len(nums)
        self.diff = [0] * (self.n + 1)
        if self.n > 0:
            self.diff[0] = nums[0]
            for i in range(1, self.n):
                self.diff[i] = nums[i] - nums[i - 1]

    def add_range(self, left: int, right: int, val: int) -> None:
        self.diff[left] += val
        self.diff[right + 1] -= val

    def result(self) -> list[int]:
        res = [0] * self.n
        cur = 0
        for i in range(self.n):
            cur += self.diff[i]
            res[i] = cur
        return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class DifferenceArray {
  constructor(nums) {
    this.n = nums.length;
    // 多开一格缓冲位 diff[n]，省去 r + 1 < n 的越界判断
    this.diff = new Array(this.n + 1).fill(0);
    if (this.n > 0) {
      this.diff[0] = nums[0];
      for (let i = 1; i < this.n; i++) {
        this.diff[i] = nums[i] - nums[i - 1];
      }
    }
  }

  // O(1) 给闭区间 [left, right] 全体加上 val
  addRange(left, right, val) {
    this.diff[left] += val;
    this.diff[right + 1] -= val;
  }

  // O(n) 求一次前缀和还原最终数组
  result() {
    const res = new Array(this.n);
    let cur = 0;
    for (let i = 0; i < this.n; i++) {
      cur += this.diff[i];
      res[i] = cur;
    }
    return res;
  }
}

// 测试 1：非零初值数组批量增减
const d1 = new DifferenceArray([10, 20, 30, 40, 50]);
d1.addRange(1, 3, 5);
d1.addRange(0, 2, -10);
const out1 = d1.result(); // [0, 15, 25, 45, 50]

// 测试 2：航班预订 LC 1109（1-based 转 0-based）
const d2 = new DifferenceArray(new Array(5).fill(0));
const bookings = [[1, 2, 10], [2, 3, 20], [2, 5, 25]];
for (const [first, last, seats] of bookings) {
  d2.addRange(first - 1, last - 1, seats);
}
const out2 = d2.result(); // [10, 55, 45, 25, 25]
console.log("非零初值还原:", JSON.stringify(out1), "| 航班预订:", JSON.stringify(out2));
const ok = JSON.stringify(out1) === "[0,15,25,45,50]" && JSON.stringify(out2) === "[10,55,45,25,25]";
console.log(ok ? "✅ 差分数组工具类与航班预订自测通过" : "❌ 请检查差分边界");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class DifferenceArray {
  private diff: number[];
  private n: number;

  constructor(nums: number[]) {
    this.n = nums.length;
    this.diff = new Array<number>(this.n + 1).fill(0);
    if (this.n > 0) {
      this.diff[0] = nums[0];
      for (let i = 1; i < this.n; i++) {
        this.diff[i] = nums[i] - nums[i - 1];
      }
    }
  }

  addRange(left: number, right: number, val: number): void {
    this.diff[left] += val;
    this.diff[right + 1] -= val;
  }

  result(): number[] {
    const res = new Array<number>(this.n);
    let cur = 0;
    for (let i = 0; i < this.n; i++) {
      cur += this.diff[i];
      res[i] = cur;
    }
    return res;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class DifferenceArray {
    private final int n;
    private final int[] diff;

    public DifferenceArray(int[] nums) {
        this.n = nums.length;
        this.diff = new int[n + 1];
        if (n > 0) {
            diff[0] = nums[0];
            for (int i = 1; i < n; i++) {
                diff[i] = nums[i] - nums[i - 1];
            }
        }
    }

    public void addRange(int left, int right, int val) {
        diff[left] += val;
        diff[right + 1] -= val;
    }

    public int[] result() {
        int[] res = new int[n];
        int cur = 0;
        for (int i = 0; i < n; i++) {
            cur += diff[i];
            res[i] = cur;
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class DifferenceArray {
    int n;
    std::vector<int> diff;

public:
    explicit DifferenceArray(const std::vector<int>& nums)
        : n(static_cast<int>(nums.size())), diff(nums.size() + 1, 0) {
        if (n > 0) {
            diff[0] = nums[0];
            for (int i = 1; i < n; ++i) diff[i] = nums[i] - nums[i - 1];
        }
    }

    void addRange(int left, int right, int val) {
        diff[left] += val;
        diff[right + 1] -= val;
    }

    std::vector<int> result() const {
        std::vector<int> res(n);
        int cur = 0;
        for (int i = 0; i < n; ++i) {
            cur += diff[i];
            res[i] = cur;
        }
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

type DifferenceArray struct {
	n    int
	diff []int
}

func NewDifferenceArray(nums []int) *DifferenceArray {
	n := len(nums)
	diff := make([]int, n+1)
	if n > 0 {
		diff[0] = nums[0]
		for i := 1; i < n; i++ {
			diff[i] = nums[i] - nums[i-1]
		}
	}
	return &DifferenceArray{n: n, diff: diff}
}

func (d *DifferenceArray) AddRange(left, right, val int) {
	d.diff[left] += val
	d.diff[right+1] -= val
}

func (d *DifferenceArray) Result() []int {
	res := make([]int, d.n)
	cur := 0
	for i := 0; i < d.n; i++ {
		cur += d.diff[i]
		res[i] = cur
	}
	return res
}
```

</details>


### 2、业务实战拼车容量校验（LC 1094）

拼车这道题把左闭右开区间和实时超载检查考得非常透彻。我们把所有行程按站点打好 `+num` 和 `-num` 标记后，从起点一路求前缀和，只要在任意一站车上人数超过 `capacity` 就立刻返回 `false`。

#### 💻 左闭右开区间差分实现拼车容量核验（LC 1094）

<details open>
<summary><b>Python</b></summary>

```python
def car_pooling(trips: list[list[int]], capacity: int) -> bool:
    max_stop = max((to for _, _, to in trips), default=0)
    diff = [0] * (max_stop + 1)

    for num, start, end in trips:
        diff[start] += num
        diff[end] -= num  # 左闭右开 [start, end)，到站即下车

    passengers = 0
    for delta in diff:
        passengers += delta
        if passengers > capacity:
            return False
    return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function carPooling(trips, capacity) {
  let maxStop = 0;
  for (const [, , to] of trips) {
    if (to > maxStop) maxStop = to;
  }

  // 站点区间是左闭右开 [from, to)：to 站已经下车，减标打在 to 不打在 to + 1
  const diff = new Array(maxStop + 1).fill(0);
  for (const [num, from, to] of trips) {
    diff[from] += num;
    diff[to] -= num;
  }

  let passengers = 0;
  for (let stop = 0; stop <= maxStop; stop++) {
    passengers += diff[stop];
    if (passengers > capacity) return false;
  }
  return true;
}

// 运行多组业务边界自测
const c1 = carPooling([[2, 1, 5], [3, 3, 7]], 4);            // 3..5 站共 5 人超载 -> false
const c2 = carPooling([[2, 1, 5], [3, 3, 7]], 5);            // 刚好满载 -> true
const c3 = carPooling([[2, 1, 5], [3, 5, 7]], 3);            // 5 站先下后上，最大 3 人 -> true
console.log("拼车核验结果:", { c1, c2, c3 });
console.log(c1 === false && c2 === true && c3 === true ? "✅ 拼车左闭右开差分自测通过" : "❌ 请检查上下车端点");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function carPooling(trips: number[][], capacity: number): boolean {
  let maxStop = 0;
  for (const [, , to] of trips) {
    if (to > maxStop) maxStop = to;
  }

  const diff = new Array<number>(maxStop + 1).fill(0);
  for (const [num, from, to] of trips) {
    diff[from] += num;
    diff[to] -= num;
  }

  let passengers = 0;
  for (let stop = 0; stop <= maxStop; stop++) {
    passengers += diff[stop];
    if (passengers > capacity) return false;
  }
  return true;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class CarPooling {
    public static boolean carPooling(int[][] trips, int capacity) {
        int maxStop = 0;
        for (int[] t : trips) maxStop = Math.max(maxStop, t[2]);

        int[] diff = new int[maxStop + 1];
        for (int[] t : trips) {
            diff[t[1]] += t[0];
            diff[t[2]] -= t[0];
        }

        int passengers = 0;
        for (int delta : diff) {
            passengers += delta;
            if (passengers > capacity) return false;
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

bool carPooling(const std::vector<std::vector<int>>& trips, int capacity) {
    int maxStop = 0;
    for (const auto& t : trips) maxStop = std::max(maxStop, t[2]);

    std::vector<int> diff(maxStop + 1, 0);
    for (const auto& t : trips) {
        diff[t[1]] += t[0];
        diff[t[2]] -= t[0];
    }

    int passengers = 0;
    for (int delta : diff) {
        passengers += delta;
        if (passengers > capacity) return false;
    }
    return true;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func CarPooling(trips [][]int, capacity int) bool {
	maxStop := 0
	for _, t := range trips {
		if t[2] > maxStop {
			maxStop = t[2]
		}
	}
	diff := make([]int, maxStop+1)
	for _, t := range trips {
		diff[t[1]] += t[0]
		diff[t[2]] -= t[0]
	}
	passengers := 0
	for _, delta := range diff {
		passengers += delta
		if passengers > capacity {
			return false
		}
	}
	return true
}
```

</details>


## 常见差分变种与下一步路线

把一维差分数组练熟之后，下面三款工程高频变种能帮你直接跨过进阶门槛。

![二维差分矩阵在子矩形四个角打标 +v / -v / -v / +v 后求二维前缀和还原](../../../../assets/whiteboard/differenceArray-2d-corners-zh.jpg)

第一款是**坐标跨度极大时的扫描线事件差分**。如果题目的起止区间不是 `0..1000`，而是高达 $10^9$ 的时间戳，直接开十亿长度的差分数组肯定爆内存。这时只要把差分数组换成「哈希表或事件数组 `[[pos, +v], [end, -v]]`」，把所有端点按坐标从小到大排序再顺序累加，空间复杂度立刻从 $O(\text{值域})$ 压回 $O(q)$，也就是大名鼎鼎的扫描线算法。

第二款是**二维差分矩阵**（如 LC 2536 子矩阵元素加 1）。想给子矩阵 `(r1, c1)` 到 `(r2, c2)` 全体加 `v`，只要在四个角做 4 次 $O(1)$ 修改，分别是 `diff[r1][c1] += v`、`diff[r1][c2+1] -= v`、`diff[r2+1][c1] -= v` 和 `diff[r2+1][c2+1] += v`，全部改完跑一遍二维前缀和就能还原整张矩阵。

第三款是**区间合并与调度协同**。很多日程安排和重叠区间问题既可以用排序扫描（[合并区间](https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)）也能用事件差分统计最大重叠层数，把两者放在一起学手感特别顺。

推荐接下来趁热打铁，先回头巩固它的逆运算 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 并阅读 [前缀和 vs 差分数组深度对比](https://algo.codefather.cn/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，想挑战动态边改边查再顺手了解 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。刷题方面，立刻练习站内的 [合并区间](https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [和为 K 的子数组](https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，顺手在下方刷掉 LC 1109 和 LC 1094，区间专题就稳稳拿下了。

## 配套 LeetCode 真题

- [#1109 航班预订统计](https://leetcode.cn/problems/corporate-flight-bookings/) (Medium)
- [#1094 拼车](https://leetcode.cn/problems/car-pooling/) (Medium)
- [#370 区间加法](https://leetcode.cn/problems/range-addition/) (Medium)
- [#2536 子矩阵元素加 1](https://leetcode.cn/problems/increment-submatrices-by-one/) (Medium)
- [#56 合并区间](https://leetcode.cn/problems/merge-intervals/) (Medium)

## 常见问题 (FAQ)

**Q: 差分数组对初始数组有要求吗，原数组不是全 0 也能用差分吗？**

完全不需要全 0。任何非零初始数组 nums 只要先花 O(n) 建出 diff[0] = nums[0]、diff[i] = nums[i] - nums[i - 1]，之后照样可以 O(1) 做任意次区间加减，收尾跑一遍前缀和就能精准叠加到原有数值之上。

**Q: 如果题目既有区间批量加减，又要求在每次修改中途随时查询某个区间和，差分数组还能胜任吗？**

不能直接胜任，因为每次查询都要花 O(n) 从头还原一遍，混合读写会退化成 O(n · q)。遇到「边区间改、边区间查」的动态需求，需要使用带懒惰标记的线段树，或者用两个树状数组维护一阶与加权差分来做到双 O(log n)。

**Q: 二维差分矩阵四个角的加减符号老是记混，有没有好记的规律？**

想象在网格左上角 (r1, c1) 放了一个 +v 的颜料滴，做二维前缀和时它会向右、向下铺满整个右下象限。为了把颜料框死在 (r1, c1)..(r2, c2) 矩形里，需要在右边界外 (r1, c2 + 1) 放 -v 挡住向右蔓延，在下边界外 (r2 + 1, c1) 放 -v 挡住向下蔓延；但右下角 (r2 + 1, c2 + 1) 被两个 -v 减了两遍，所以再补放一个 +v 抵消回来，四点符号就是左上 +、右上外 -、左下外 -、右下外 +。

**Q: 差分数组和扫描线算法（Sweep Line）之间是什么关系？**

两者在数学思想上完全同源。当坐标范围较小且是离散整数（如 0 到 10^5）时，直接用定长数组存增减变化就是标准差分数组；当坐标范围极大（如 10^9 时间戳或浮点数）时，把每个区间的起点 +v 和终点 -v 存成事件按坐标排序再从左向右累加，就是扫描线算法。

**Q: 写航班预订统计（LC 1109）这类题目时，怎么避免每次判断 R + 1 < n 的麻烦？**

一个特别好用的小技巧是直接把 diff 数组的长度多开一格成 n + 1，这样即便修改覆盖到最末尾下标 n - 1，往 diff[n] 里减 v 也绝对不会越界。还原结果时只循环累加前 n 格（0 到 n - 1），丢弃最末尾那个虚拟缓冲格即可。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
