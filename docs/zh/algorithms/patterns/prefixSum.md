# 前缀和 (Prefix Sum)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

前缀和是通过 $O(n)$ 预处理一条累计求和数组，把任意连续区间 `[L, R]` 的求和查询从 $O(n)$ 循环累加降为 $O(1)$ 一次减法的高频算法技巧。它的核心特点是用一份线性辅助空间换取极速静态区间查询，搭配哈希表还能轻松攻克包含负数的子数组计数问题。

BI 数据看板的任意时间段营收汇总、计算机视觉的积分图滤波以及加权随机负载均衡路由，底层全都在用前缀和。

初学者最需要记住的核心直觉是「开头多留一个零号哨兵位」。把前缀和数组开成 `n + 1` 长度并设 `pre[0] = 0`，就能用统一的减法公式 `pre[R + 1] - pre[L]` 通杀所有边界，绝不会漏算首位元素。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(n) / O(1)` | `O(n)` | `O(n) / O(1)` |

![前缀和 Whiteboard Diagram](../../../../assets/whiteboard/prefixSum-zh.jpg)

## 营收看板上的记账本智慧

鱼皮在给 [编程导航](https://www.codefather.cn) 做运营数据看板，数据库里记着连续 4 天的新增收入流水 `[2, 1, 4, 3]`（下标分别是 `0, 1, 2, 3`）。

如果运营同学只随口问一次「第 `1` 天到第 `3` 天一共进了多少流水」，拿计算器把 `1 + 4 + 3 = 8` 加一下眨眼就算出来了。可要是大促期间几十万用户和报表脚本每秒疯狂拉取不同起止日期的汇总数据，每次查询都从 `L` 老老实实循环加到 `R`，接口计算量立刻飙成 $O(n \cdot q)$，数据库和 CPU 直接被拖垮。

聪明的账房先生绝不会每次重拨算盘，而是提前多抄了一列累计账本，也就是**前缀和数组（Prefix Sum）** `pre`。每格都记好「从第 0 天一路累计到当前位置一共攒了多少钱」。花 $O(n)$ 抄好这列账本之后，后面不管问哪一段 `[L, R]`，用右端累计减去左端之前的累计，一次 $O(1)$ 减法立刻出数。

![前缀和与差分数组实现区间求和与批量修改](../../../../assets/whiteboard/array-prefix-diff-zh.jpg)

## 零号哨兵位与区间减法公式

看一眼上面的白板对照图，原数组 `[2, 1, 4, 3]` 只有 `4` 个数字，为什么前缀和数组 `pre = [0, 2, 3, 7, 10]` 却故意多开了一格、把 `pre[0]` 填成 `0` 呢？

这里藏着写前缀和最省心的一条工程约定。我们把 `pre[i]` 定义为「原数组前 `i` 个元素的总和」，也就是 `nums[0] + nums[1] + ... + nums[i - 1]`。既然前 `0` 个元素的和天然等于 `0`，`pre[0] = 0` 就成了完美兜底。

于是任意闭区间 `[L, R]` 的元素总和都可以写成同一条极其干净的公式。

$$\text{sum}(L, R) = \text{pre}[R + 1] - \text{pre}[L]$$

我们拿 `nums = [2, 1, 4, 3]` 核对几组典型区间，看看零号哨兵位有多好用。

| 查询区间 `[L, R]` | 对应原数组元素 | 套用公式 `pre[R + 1] - pre[L]` | 计算结果 |
| --- | --- | --- | --- |
| `[1, 3]` | `1, 4, 3` | `pre[4] - pre[1] = 10 - 2` | `8` |
| `[0, 2]` | `2, 1, 4` | `pre[3] - pre[0] = 7 - 0` | `7` |
| `[2, 2]` | `4` | `pre[3] - pre[2] = 7 - 3` | `4` |
| `[0, 3]` | `2, 1, 4, 3` | `pre[4] - pre[0] = 10 - 0` | `10` |

你会发现哪怕 `L = 0` 从数组最开头查起，也不用额外写 `if (L === 0)` 特判分支，因为 `pre[0]` 刚好等于 `0`，大大降低了数组越界 `pre[-1]` 的翻车风险。

## 前缀和配哈希表破解负数难题

如果前缀和只能算算静态区间总和，它在大厂面试里的出镜率还不至于这么高。真正让前缀和身价翻倍的黄金组合，是**前缀和搭配哈希表**。

![前缀和配哈希表利用 curSum - K 查找历史频次破解含负数子数组计数](../../../../assets/whiteboard/prefixSum-hashmap-k-zh.jpg)

在前面学 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 时我们碰过一堵硬墙，一旦数组里允许出现负数和 `0`，统计「和恰好等于 $K$ 的连续子数组有多少个」（LeetCode 560）就没法直接滑窗了，因为窗口变长不一定让总和变大。

换上前缀和视角，把区间 `[i, j]` 的和等于 $K$ 写成数学等式，世界瞬间豁然开朗。

$$\text{pre}[j + 1] - \text{pre}[i] = K \iff \text{pre}[i] = \text{pre}[j + 1] - K$$

盯着等式右边看三秒钟。当我们从左往右一边扫描一边维护当前累计前缀和 `curSum` 时，想找「以当前位置结尾、和恰好为 $K$ 的子数组有几个」，等价于问一句「在当前位置之前，值恰好等于 `curSum - K` 的历史前缀和出现过几次？」

这道题一秒就变成了两数之和同款的哈希表频次查找！我们顺手用一张哈希表 `map` 记录每个前缀和值出现过的次数，每到一个新元素只需 `O(1)` 查一次 `map.get(curSum - K)` 并累加到答案里，再把当前的 `curSum` 存进哈希表，哪怕数组里全是正负交替的乱序数字，整趟依然稳稳 $O(n)$ 拿下。

**写前缀和配哈希表时，初始化必须先塞入 `map.set(0, 1)`，代表空前缀 `0` 已经出现过 1 次，否则从下标 0 开始刚好凑出 $K$ 的子数组会全部漏计。**

把几种区间求和方案放在一起对照，各种复杂度取舍一目了然。

| 方案 | 预处理耗时 | 单次区间查询 | 单点修改耗时 | 适用前提 |
| --- | --- | --- | --- | --- |
| 朴素循环累加 | $O(1)$ | $O(n)$ | $O(1)$ | 查询极少或数组极短 |
| 一维前缀和 | $O(n)$ | $O(1)$ | $O(n)$ | 数组静态不变，查询极其频繁 |
| 二维前缀和 | $O(mn)$ | $O(1)$ | $O(mn)$ | 静态二维矩阵高频求子矩形和 |
| 前缀和配哈希表 | $O(n)$ 边扫边建 | 整题 $O(n)$ | 不涉及 | 含负数或零的子数组和计数问题 |
| 树状数组或线段树 | $O(n)$ 或 $O(n \log n)$ | $O(\log n)$ | $O(\log n)$ | 既要高频单点或区间改，又要高频区间查 |

## 真实工程里前缀和都在干什么

前缀和看似简单，在图形学、数据分析和分布式流量调度里却立了大功。

计算机视觉里的**积分图（Integral Image，也叫 Summed-Area Table）**就是二维前缀和的经典工业应用。像 OpenCV 的均值模糊滤镜和经典人脸检测算法，需要对一张高分辨率图片上成千上万个不同尺寸的矩形区域求像素总和。提前花一次扫描算出二维积分图之后，不管方框是 5×5 还是 500×500，算出框内像素均值永远只要 4 次查表加减、严格 $O(1)$ 耗时。

在 BI 商业分析与金融时序报表里，像 [面试鸭](https://www.mianshiya.com) 的学习刷题统计或电商大促流水看板，按天汇总的表在入库阶段就能顺手维护按日期累加的累计指标列。当业务人员在页面上拖动任意日期区间查累计营收或新增用户时，服务端只需读取首尾两天的累计值做一次减法就能秒回结果。

在高并发后端的**加权随机路由与广告抽样**里，前缀和也是标配组件。假设三台后端服务器权重分别是 `[10, 30, 60]`，按权重分配流量时先把权重转成前缀和 `[10, 40, 100]`，每次请求在 `[1, 100]` 里掷一个随机数，再用 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 定位第一个大于等于随机数的桶，就能在 $O(\log n)$ 时间内实现精准加权分流，连 A/B 实验分桶和游戏抽卡保底池底层都是这套写法。

到了生物信息学领域，科研人员分析长达数亿碱基对的染色体序列时，会提前对 A、C、G、T 四种碱基分别建立前缀计数数组，查询任意基因片段的 GC 含量比例就能瞬间 $O(1)$ 命中。

## 前缀和、差分数组与树状数组怎么选

初学区间专题时，很容易把前缀和、差分数组和树状数组搞混，其实按「读多还是写多」一条主线就能一刀切清。

前缀和与 [差分数组](https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 是一对互为逆运算的亲兄弟。前缀和解决的是「数据定死不动、频繁问区间总和」；差分数组解决的是「频繁给区间批量加减、全部改完再统一还原结果」。想对照详细案例，可以翻阅 [前缀和 vs 差分数组深度对比](https://algo.codefather.cn/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

那如果业务需求更苛刻，既要不断修改数组里的值，又要随时立刻查最新区间总和怎么办？普通前缀和改一个元素就得花 $O(n)$ 重建后缀，完全扛不住。这时候就要请出支持双 $O(\log n)$ 动态维护的 [树状数组](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [线段树](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，具体选型可以看 [线段树 vs 树状数组深度对比](https://algo.codefather.cn/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现基础前缀和与和为 K 的子数组

接下来我们分两步把前缀和写进肌肉记忆。先封装一个干净的一维前缀和查询类，再升级成大厂面试最高频的「前缀和加哈希表」解 LC 560。

### 1、基础封装一维区间求和查询

下面这份 `PrefixSumArray` 严格采用 `n + 1` 长度加零号哨兵位，完美对应前面白板图里的 `[2, 1, 4, 3]` 演算过程。

#### 💻 基础一维前缀和实现 O(1) 区间求和（LC 303）

<details open>
<summary><b>Python</b></summary>

```python
class PrefixSumArray:
    def __init__(self, nums: list[int]):
        self.pre = [0] * (len(nums) + 1)
        for i, val in enumerate(nums):
            self.pre[i + 1] = self.pre[i] + val

    def sum_range(self, left: int, right: int) -> int:
        return self.pre[right + 1] - self.pre[left]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class PrefixSumArray {
  constructor(nums) {
    // 多留一个零号哨兵位 pre[0] = 0，消灭 L = 0 边界特判
    this.pre = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.pre[i + 1] = this.pre[i] + nums[i];
    }
  }

  // O(1) 查询闭区间 [left, right] 的元素总和
  sumRange(left, right) {
    return this.pre[right + 1] - this.pre[left];
  }
}

// 运行白板样例 [2, 1, 4, 3] 自测
const ps = new PrefixSumArray([2, 1, 4, 3]);
const q1 = ps.sumRange(1, 3); // 1 + 4 + 3 = 8
const q2 = ps.sumRange(0, 2); // 2 + 1 + 4 = 7
const q3 = ps.sumRange(2, 2); // 4
console.log("前缀和 pre:", JSON.stringify(ps.pre), "| 区间查询:", { q1, q2, q3 });
console.log(q1 === 8 && q2 === 7 && q3 === 4 ? "✅ 一维前缀和区间查询自测通过" : "❌ 请检查公式下标");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class PrefixSumArray {
  private pre: number[];

  constructor(nums: number[]) {
    this.pre = new Array<number>(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.pre[i + 1] = this.pre[i] + nums[i];
    }
  }

  sumRange(left: number, right: number): number {
    return this.pre[right + 1] - this.pre[left];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class PrefixSumArray {
    private final long[] pre;

    public PrefixSumArray(int[] nums) {
        this.pre = new long[nums.length + 1];
        for (int i = 0; i < nums.length; i++) {
            pre[i + 1] = pre[i] + nums[i];
        }
    }

    public long sumRange(int left, int right) {
        return pre[right + 1] - pre[left];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class PrefixSumArray {
    std::vector<long long> pre;

public:
    explicit PrefixSumArray(const std::vector<int>& nums) : pre(nums.size() + 1, 0) {
        for (size_t i = 0; i < nums.size(); ++i) {
            pre[i + 1] = pre[i] + nums[i];
        }
    }

    long long sumRange(int left, int right) const {
        return pre[right + 1] - pre[left];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

type PrefixSumArray struct {
	pre []int64
}

func NewPrefixSumArray(nums []int) *PrefixSumArray {
	pre := make([]int64, len(nums)+1)
	for i, val := range nums {
		pre[i+1] = pre[i] + int64(val)
	}
	return &PrefixSumArray{pre: pre}
}

func (p *PrefixSumArray) SumRange(left, right int) int64 {
	return p.pre[right+1] - p.pre[left]
}
```

</details>


### 2、进阶实战前缀和配哈希表（LC 560）

面对可以包含负数和零的数组，我们在遍历途中实时累加 `curSum`，同时查询历史前缀和哈希表里 `curSum - k` 出现了多少次。记住先查历史表再写入当前 `curSum`，防止 `k = 0` 时把自己误算成一个非空子数组！

#### 💻 进阶前缀和配哈希表解和为 K 的子数组（LC 560）

<details open>
<summary><b>Python</b></summary>

```python
def subarray_sum(nums: list[int], k: int) -> int:
    prefix_count: dict[int, int] = {0: 1}
    cur_sum = 0
    total = 0

    for num in nums:
        cur_sum += num
        total += prefix_count.get(cur_sum - k, 0)
        prefix_count[cur_sum] = prefix_count.get(cur_sum, 0) + 1
    return total
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subarraySum(nums, k) {
  // 初始化空前缀 0 出现 1 次，确保从下标 0 开始凑出 k 的子数组被计入
  const prefixCount = new Map([[0, 1]]);
  let curSum = 0;
  let total = 0;

  for (const num of nums) {
    curSum += num;
    // 先查历史前缀表再写入 curSum，避免 k = 0 时把自己算进去
    total += prefixCount.get(curSum - k) || 0;
    prefixCount.set(curSum, (prefixCount.get(curSum) || 0) + 1);
  }
  return total;
}

// 运行包含负数与零的多组自测
const s1 = subarraySum([1, 1, 1], 2);       // [1,1] 两段 -> 2
const s2 = subarraySum([1, 2, 3], 3);       // [1,2], [3] -> 2
const s3 = subarraySum([3, -3, 3], 3);      // [3], [3,-3,3], [3] -> 3
const s4 = subarraySum([0, 0, 0], 0);       // 6 个子数组 -> 6
console.log("和为 K 子数组个数:", { s1, s2, s3, s4 });
console.log(s1 === 2 && s2 === 2 && s3 === 3 && s4 === 6 ? "✅ 前缀和配哈希表自测全部通过" : "❌ 请检查哈希表更新顺序");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function subarraySum(nums: number[], k: number): number {
  const prefixCount = new Map<number, number>([[0, 1]]);
  let curSum = 0;
  let total = 0;

  for (const num of nums) {
    curSum += num;
    total += prefixCount.get(curSum - k) ?? 0;
    prefixCount.set(curSum, (prefixCount.get(curSum) ?? 0) + 1);
  }
  return total;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class SubarraySumEqualsK {
    public static int subarraySum(int[] nums, int k) {
        Map<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1);
        int curSum = 0, total = 0;

        for (int num : nums) {
            curSum += num;
            total += prefixCount.getOrDefault(curSum - k, 0);
            prefixCount.put(curSum, prefixCount.getOrDefault(curSum, 0) + 1);
        }
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>
#include <vector>

int subarraySum(const std::vector<int>& nums, int k) {
    std::unordered_map<int, int> prefixCount;
    prefixCount[0] = 1;
    int curSum = 0, total = 0;

    for (int num : nums) {
        curSum += num;
        auto it = prefixCount.find(curSum - k);
        if (it != prefixCount.end()) total += it->second;
        ++prefixCount[curSum];
    }
    return total;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SubarraySum(nums []int, k int) int {
	prefixCount := map[int]int{0: 1}
	curSum, total := 0, 0

	for _, num := range nums {
		curSum += num
		total += prefixCount[curSum-k]
		prefixCount[curSum]++
	}
	return total
}
```

</details>


## 常见前缀和变种与下一步路线

吃透一维前缀和加哈希表后，下面四款高频进阶变种几乎覆盖了面试里的全部变形题。

![二维前缀和容斥原理示意：大矩形减上方减左侧再补回左上角](../../../../assets/whiteboard/prefixSum-2d-inclusion-zh.jpg)

第一款是**二维矩阵前缀和**（LC 304）。预处理 `pre[r + 1][c + 1]` 表示左上角 `(0, 0)` 到 `(r, c)` 的矩形和，查询任意子矩形 `(r1, c1)` 到 `(r2, c2)` 时套用容斥公式 `pre[r2+1][c2+1] - pre[r1][c2+1] - pre[r2+1][c1] + pre[r1][c1]`，减去上方和左侧两块，再把多减了一遍的左上角加回来即可。

第二款是**前缀异或和**。因为异或满足自反律 `a ^ a = 0`，把加减换成按位异或，就能用 `pxor[R + 1] ^ pxor[L]` 在 $O(1)$ 内秒算任意区间异或值。

第三款是**前后缀分解**（对应除自身以外数组的乘积 LC 238）。题目不允许用除法时，先从左到右乘一遍前缀积，再从右到左乘一遍后缀积，把两者相乘就能绕开零除陷阱。

第四款是**树上路径前缀和**（对应路径总和 III LC 437）。把数组一维遍历换成二叉树深搜，顺着根到当前节点的路径维护前缀和哈希表，递归返回父节点前记得把当前节点的路径前缀和频次减一做好回溯撤销。

趁热打铁，下一步立刻学习前缀和的逆运算 [差分数组](https://algo.codefather.cn/algorithms/patterns/differenceArray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，读一遍 [前缀和 vs 差分数组深度对比](https://algo.codefather.cn/compare/prefix-sum-vs-difference-array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把静态查与批量改彻底打通。刷题方面，马上攻克站内精讲 [和为 K 的子数组](https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[除自身以外数组的乘积](https://algo.codefather.cn/problems/238-product-of-array-except-self?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [路径总和 III](https://algo.codefather.cn/problems/437-path-sum-iii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，前缀和专题就能圆满收官。

## 配套 LeetCode 真题

- [#303 区域和检索 - 数组不可变](https://leetcode.cn/problems/range-sum-query-immutable/) (Easy)
- [#304 二维区域和检索 - 矩阵不可变](https://leetcode.cn/problems/range-sum-query-2d-immutable/) (Medium)
- [#560 和为 K 的子数组](https://leetcode.cn/problems/subarray-sum-equals-k/) (Medium)
- [#238 除自身以外数组的乘积](https://leetcode.cn/problems/product-of-array-except-self/) (Medium)
- [#437 路径总和 III](https://leetcode.cn/problems/path-sum-iii/) (Medium)

## 常见问题 (FAQ)

**Q: 前缀和只能用来做加法求和吗，能不能算区间乘积或者区间异或？**

只要某种运算满足「存在逆运算」且满足结合律，都可以套前缀思想。加法有减法做逆运算，按位异或的逆运算是它自身（a ^ a = 0），因此前缀异或极其好用。乘法虽然有除法，但一旦数组里包含 0 就无法直接做除法，遇到带 0 的区间乘积通常会改用「前后缀乘积分解」（如 LC 238）；而求区间最大值因为没有逆运算，无法用普通前缀和，需要改用稀疏表（ST 表）或线段树。

**Q: 求「和可被 K 整除的子数组个数（LC 974）」也是前缀和加哈希表吗，遇到负数取模怎么处理？**

完全是同一套思想。两个前缀和之差能被 K 整除，等价于它们对 K 同余。需要注意 JavaScript、Java 和 C++ 里负数取模结果会保留负号（如 -1 % 5 = -1），必须统一用 ((curSum % k) + k) % k 转成 [0, k - 1] 的非负余数再存入哈希表，并提前放入 map.set(0, 1)。

**Q: 如果题目在频繁查询区间和的同时，还会高频修改原数组里的单个数字，前缀和还适用吗？**

不适用了。因为修改 nums[i] 会连带影响从 pre[i + 1] 到 pre[n] 的全部后缀，单次修改要花 O(n) 重算。只要读写都是高频混合操作，立刻升级为树状数组（Fenwick Tree）或线段树，把单点修改和区间求和双双控制在 O(log n)。

**Q: 二叉树上的路径总和 III（LC 437）是怎么把一维前缀和搬到树上的？**

沿着 DFS 从根节点一路往下走到当前节点，经过的祖先链条其实就构成了一个临时一维数组。进入节点时累计当前路径和 curSum、查询 map[curSum - target] 并把 curSum 频次加一；递归完左右子树准备退回父节点时，一定要把 curSum 的频次减一撤销，避免把左分支的前缀和污染到右分支。

**Q: 二维前缀和数组的大小应该开多少，构建递推公式容易写错怎么办？**

同样建议多留一行零和一列零，把 m × n 矩阵的前缀和表开成 (m + 1) × (n + 1)。构建时记住「当前格加上方、加左方、减重复算的左上方」，即 pre[r+1][c+1] = mat[r][c] + pre[r][c+1] + pre[r+1][c] - pre[r][c]，查询时符号刚好相反，用容斥画个十字小方框一秒就能推出来绝不背混。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
