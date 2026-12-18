# 子集与去重子集 (Subsets (Power Set))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

子集（幂集）是把给定集合中任意数量的元素（从 0 个空集到全部 n 个元素）挑出来组成的所有可能集合，总数恰好为 2ⁿ 个。只要把组合回溯的收集时机从「叶子节点」挪到「每个递归节点入口」，整棵决策树就能一次性吐出全部子集。

它的最大优势是既能用回溯树无缝扩展到含重复数字的树层去重（子集 II），也能在无重复小集合里直接用 0 到 2ⁿ - 1 的二进制位掩码迭代枚举；主要限制在于结果总数按 2ⁿ 指数膨胀，通常只在 n 不超过 20 时适合全量生成。

电商多维筛选条件预热、SQL 数据仓库 GROUP BY CUBE 多维聚合、RBAC 权限越权组合审计以及机器学习特征消融实验，底层都离不开子集枚举。新手学习子集最先要记住的直觉就是「子集问题收集的是整棵决策树上的每一个节点，跟只盯着叶子节点的排列和组合有本质区别」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n · 2ⁿ)` | `O(n)` | `O(n · 2ⁿ)` |

![子集与去重子集 Whiteboard Diagram](../../../../assets/whiteboard/subsets-zh.jpg)

## 点麻辣烫加配菜认清子集

鱼皮加班到晚上八点，打开外卖软件点一份麻辣烫。老板给的配菜勾选项只有 3 样，分别是 `[1: 肥牛, 2: 响铃卷, 3: 宽粉]`。

点单时你面对每样配菜只有「勾上」或者「不勾」两个念头。你可以三样全不勾，来一碗原汁原味的清汤底（对应空集 `[]`）；也可以单挑一样、任挑两样，甚至大手一挥三样全要（对应全集 `[1, 2, 3]`）。把每样配菜的 2 种决定相乘，一共刚好有 $2 \times 2 \times 2 = 2^3 = 8$ 种点单组合。

数学里把这 8 种包含空集和全集在内的全部挑选结果，叫做原集合的**幂集（Power Set）**，在算法面试里统一称为**子集问题（Subsets）**。

## 为什么要在每个递归节点都收集答案

不少刚学完组合的同学上手写子集时，第一反应是套一层外循环把长度 `k = 0, 1, 2, ..., n` 的组合分别跑一遍。能跑通倒是能跑通，可代码显得太啰嗦了。

其实把 `[1, 2, 3]` 对应的 `startIndex` 决策树画出来，你会突然拍大腿笑出声。

根节点手里攥着空路径 `[]`，这本身就是一个合法子集；往下走一层选出 `[1]`、`[2]`、`[3]`，它们全是合法子集；再往下走一层扩成 `[1, 2]`、`[1, 3]`、`[2, 3]`，还是合法子集；一直走到树底 `[1, 2, 3]`，照样是合法子集。

**组合和全排列只在树的叶子节点交卷，子集问题却要在走进每一个节点的瞬间就把当前 `path` 拍张快照收进结果集。**

而且因为 `startIndex` 走到数组末尾时 `for` 循环会自动结束，你甚至连专门的 `if` 终止条件都不用写，递归天然会在树叶处停下脚步。让我们把 `[1, 2, 3]` 的整趟收集过程按时间顺序摊开看看。

| 调用序号 | 入口 `start` | 立刻收集的 `path` | 本层循环尝试的分支 | 动作去向 |
| --- | --- | --- | --- | --- |
| 第 1 次 | `0` | `[]` | `i = 0 (1), 1 (2), 2 (3)` | 先选 `1` 深入 |
| 第 2 次 | `1` | `[1]` | `i = 1 (2), 2 (3)` | 再选 `2` 深入 |
| 第 3 次 | `2` | `[1, 2]` | `i = 2 (3)` | 再选 `3` 深入 |
| 第 4 次 | `3` | `[1, 2, 3]` | 循环区间为空 | 撤销 `3` 退回 |
| 第 5 次 | `3` | `[1, 3]` | 循环区间为空 | 撤销 `3, 1` 回到根 |
| 第 6 次 | `2` | `[2]` | `i = 2 (3)` | 选 `3` 深入 |
| 第 7 次 | `3` | `[2, 3]` | 循环区间为空 | 撤销 `3, 2` 回到根 |
| 第 8 次 | `3` | `[3]` | 循环区间为空 | 全部 8 个节点收齐 |

细心数一下表格，刚好 8 次函数调用、对应 8 个互不重复的子集，一次多余的空转都没有。

因为这 $2^n$ 个子集的平均长度是 $n / 2$，每个节点拷贝当前路径放进结果数组平均花费 $O(n)$ 时间，所以子集枚举的总时间复杂度严格是 $O(n \cdot 2^n)$。辅助空间方面，不计输出列表本身，仅占用长度为 $n$ 的路径数组和最大深度为 $n$ 的递归栈，空间复杂度为 $O(n)$。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 子集总数 | $2^n$ | 每个元素独立决定「选」或「不选」，二项式和 $\sum_{k=0}^{n} \binom{n}{k} = 2^n$ |
| 时间复杂度 | $O(n \cdot 2^n)$ | 共 $2^n$ 个节点，平均路径拷贝长度 $n / 2$ |
| 额外空间复杂度 | $O(n)$ | 活跃路径 `path` 与递归栈最大深度均为 $n$ |
| 实用规模上限 | $n \le 20$ | $2^{10} = 1024$，$2^{20} \approx 104$ 万 |

## 树层去重为什么绝不漏掉合法重复

现实数据经常夹杂着重复元素。假设输入变成 `[1, 2, 2]`，按无重复模板跑完会吐出两份一模一样的 `[2]` 和两份 `[1, 2]`，可同时 `[1, 2, 2]` 和 `[2, 2]` 又是完全合法的答案，不能粗暴地把输入数组提前去重。

![子集 II 在 (1, 2a, 2b) 中放行纵向树枝 (1, 2a, 2b) 并精准剪掉横向重复兄弟 2b](../../../../assets/whiteboard/subsets-level-dedup-zh.jpg)

解决之道和组合总和 II 如出一辙，依然是「先排序 + 树层去重」黄金搭档。

排完序后，两个 `2`（记作 `2a` 和 `2b`）紧挨着站在一起。在循环里加上一句 `if (i > start && nums[i] === nums[i - 1]) continue;`，就能像手术刀一样精准区分两种截然不同的情况。

当程序沿着同一条树枝往下走，上一层刚选完下标 `1` 的 `2a`，下一层入口参数 `start` 就变成了 `2`。此时循环第一项 `i = 2` 刚好指向 `2b`，由于 `i === start`（并不大于 `start`），剪枝条件不成立，程序顺利把 `2b` 接进路径里，稳稳收下 `[2, 2]` 和 `[1, 2, 2]`。

反过来，当 `2a` 领头的整棵子树彻底探索并撤回之后，循环在**同一树层**里横向右移到了 `i = 2` 的 `2b`。此刻 `i > start` 成立且 `nums[2] === nums[1]`，说明同层前面已经拿相同的数值 `2a` 跑遍了所有后缀组合，立刻跳过 `2b`，整片重复子树瞬间消失。

## 二进制位掩码与回溯怎么选

对于没有重复元素的集合，其实还有一种不写一行递归、连计算机底层都会点赞的优雅写法，那就是借助 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 做**二进制位掩码枚举**。

![整数 0 到 7 的 3 位二进制位掩码与数组 (1, 2, 3) 全部 8 个子集一一对应](../../../../assets/whiteboard/subsets-bitmask-map-zh.jpg)

因为每个元素只有「选（`1`）」和「不选（`0`）」两种状态，一个长度为 $n$ 的数组正好和从 `0` 到 `(1 << n) - 1` 的每一个二进制整数一一对应。拿 `[1, 2, 3]` 举例，整数 `0` 到 `7` 的 3 位二进制串就是天然的勾选清单。

| 掩码整数 `mask` | 3 位二进制（低位对应下标 0） | 第 0/1/2 位命中情况 | 生成子集 |
| --- | --- | --- | --- |
| `0` | `000` | 全不选 | `[]` |
| `1` | `001` | 仅选下标 0 | `[1]` |
| `2` | `010` | 仅选下标 1 | `[2]` |
| `3` | `011` | 选下标 0, 1 | `[1, 2]` |
| `4` | `100` | 仅选下标 2 | `[3]` |
| `5` | `101` | 选下标 0, 2 | `[1, 3]` |
| `6` | `110` | 选下标 1, 2 | `[2, 3]` |
| `7` | `111` | 选下标 0, 1, 2 | `[1, 2, 3]` |

只要两层极短的循环，外层让 `mask` 从 `0` 走到 `(1 << n) - 1`，内层用 `(mask >> i) & 1` 检查第 `i` 位是不是 `1`，就能把全部 $2^n$ 个子集扫出来。

既然位掩码这么短小精悍，是不是就不用学回溯了呢？当然不是！位掩码虽然在无重复小集合（$n \le 20$）里没有递归栈开销、代码极简，可一旦题目要求「带重复元素去重」「凑够某个总和提前剪枝」或者「子集内部必须递增」，位掩码只能硬着头皮把所有 $2^n$ 个掩码全跑完再过滤，根本没法像回溯树那样在中途整片剪枝。所以在工程和面试里，**无约束无重复用位掩码最爽，只要带任何去重或剪枝条件一律用回溯**。

## 真实工程里子集枚举都在干什么

别看子集问题在题目里像一道数学脑筋急转弯，真实互联网架构和数据平台里至少有四个核心模块都在直接跑它。

数据仓库的多维统计语法 `GROUP BY CUBE` 就是教科书级应用。当运营同学想从「省份、商品类目、下单渠道」3 个维度一次性统计全口径 GMV 报表时，SQL 引擎在底层执行的就是对这 3 个维度求全部 $2^3 = 8$ 个子集（含空集代表总计、单维度汇总、两两交叉汇总和三维度明细汇总），一趟扫描产出所有维度的聚合数据。

电商和内容社区的多维筛选缓存预热也常借助子集枚举。像编程导航或题库筛选栏里通常有 4 到 5 个高频勾选标签（比如「困难」「热题」「数组」「前端」），离线任务会对这几个核心筛选条件的 $2^5 = 32$ 个子集组合提前跑完查询写入 Redis，用户不管怎么自由勾选，接口响应全都能压在几毫秒以内。

企业安全领域的 RBAC 权限冲突审计同样离不开子集思维。有些高危权限单独拆开看人畜无害，比如「导出脱敏日志」和「查看字典映射表」，可一旦某个角色同时拥有这两项权限就会拼出完整敏感数据。安全扫描器会在高敏权限池里枚举小规模子集，自动告警能触发隐蔽提权的危险权限组合。

机器学习建模阶段的「特征消融实验（Ablation Study）」则是另一个典型例子。算法工程师整理出 6 组核心业务特征后，经常枚举关键特征子集分别训练并跑交叉验证，精准量化每一组特征组合带来的真实效果增益，剔除互相拖后腿的冗余特征。

## 子集、组合与 0-1 背包怎么分清

学到这里，回溯三兄弟已经彻底凑齐了，一分钟就能把它们之间的边界捋顺。

[全排列](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 关心元素先后顺序且拿满全部 $n$ 个，每层从 `0` 扫并用 `used` 判重；[组合与组合总和](https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 不关心顺序，用 `startIndex` 往右走并只在满足目标长度或目标和的叶子节点收集；**子集**同样用 `startIndex` 往右走，差别只在于把收集语句搬到了每个节点入口。

另外还要警惕一道经典伪装题，也就是 [分割等和子集](https://algo.codefather.cn/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。名字里虽然挂着「子集」二字，可数组长度高达 200，而且只问你「能不能挑出一个子集使元素和等于总和的一半」，千万别去跑 $2^{200}$ 的子集回溯，应当直接转化成 [0-1 背包](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 用动态规划解决。

## 动手实现基础子集、树层去重与位掩码版

下面通过两份代码工坊把子集专题彻底吃透。第一份写出最简洁的 `startIndex` 全节点收集版（LC 78）；第二份一次性把含重复元素的树层去重版（LC 90）以及位掩码迭代版放在一起对比运行。

### 1、标准全节点收集子集模板（LC 78）

留意 `res.push(path.slice())` 放在函数第一行这一处点睛之笔，无需任何额外终止判断，走完回溯树正好收齐 $2^n$ 个子集。切到 JavaScript 标签页点击运行即可查看自测校验。

#### 💻 标准全节点收集子集模板（LC 78）

<details open>
<summary><b>Python</b></summary>

```python
def subsets(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        # 每个递归节点本身就是一个合法子集
        res.append(path.copy())
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function subsets(nums) {
  const res = [];
  const path = [];

  function backtrack(start) {
    // 关键：走进决策树每一个节点立刻收集快照，覆盖长度 0..n
    res.push(path.slice());
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}

const r1 = subsets([1, 2, 3]);
const r2 = subsets([]);

console.log("[1,2,3] 子集总数:", r1.length);
console.log("全部子集:", JSON.stringify(r1));
console.log("空集输入:", JSON.stringify(r2));

const ok =
  r1.length === 8 &&
  JSON.stringify(r1[0]) === "[]" &&
  r1.some((s) => JSON.stringify(s) === "[1,2,3]") &&
  JSON.stringify(r2) === "[[]]";
console.log(ok ? "✅ 标准子集回溯自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function subsets(nums: number[]): number[][] {
  const res: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    res.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SubsetsBasic {
    public static List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(nums, 0, path, res);
        return res;
    }

    private static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            backtrack(nums, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class SubsetsBasic {
public:
    std::vector<std::vector<int>> subsets(const std::vector<int>& nums) {
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        backtrack(nums, 0, path, res);
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, size_t start,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        res.push_back(path);
        for (size_t i = start; i < nums.size(); ++i) {
            path.push_back(nums[i]);
            backtrack(nums, i + 1, path, res);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func Subsets(nums []int) [][]int {
	var res [][]int
	path := make([]int, 0, len(nums))

	var backtrack func(start int)
	backtrack = func(start int) {
		snap := make([]int, len(path))
		copy(snap, path)
		res = append(res, snap)
		for i := start; i < len(nums); i++ {
			path = append(path, nums[i])
			backtrack(i + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return res
}
```

</details>


### 2、含重复元素树层去重（LC 90）与位掩码对照

下面这份进阶工坊同时提供了处理重复元素的排序加 `i > start` 树层去重实现，以及面向无重复集合的二进制位掩码枚举函数，点击运行就能验证两者在各自适用场景下全部通过自测。

#### 💻 含重复元素树层去重（LC 90）与位掩码对照

<details open>
<summary><b>Python</b></summary>

```python
def subsets_with_dup(nums: list[int]) -> list[list[int]]:
    sorted_nums = sorted(nums)
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        res.append(path.copy())
        for i in range(start, len(sorted_nums)):
            if i > start and sorted_nums[i] == sorted_nums[i - 1]:
                continue
            path.append(sorted_nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return res

def subsets_bitmask(nums: list[int]) -> list[list[int]]:
    n = len(nums)
    return [
        [nums[i] for i in range(n) if (mask >> i) & 1]
        for mask in range(1 << n)
    ]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 含重复元素的树层去重回溯版（LC 90）
function subsetsWithDup(nums) {
  const sorted = nums.slice().sort((a, b) => a - b);
  const res = [];
  const path = [];

  function backtrack(start) {
    res.push(path.slice());
    for (let i = start; i < sorted.length; i++) {
      // 同树层遇到已搜索过的相等兄弟直接跳过，树枝纵向合法重复不受影响
      if (i > start && sorted[i] === sorted[i - 1]) continue;
      path.push(sorted[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}

// 2. 无重复小集合的二进制位掩码迭代版
function subsetsBitmask(nums) {
  const n = nums.length;
  const total = 1 << n;
  const res = [];
  for (let mask = 0; mask < total; mask++) {
    const cur = [];
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) cur.push(nums[i]);
    }
    res.push(cur);
  }
  return res;
}

const rDup = subsetsWithDup([1, 2, 2]);
const rMask = subsetsBitmask([1, 2, 3]);

console.log("[1,2,2] 去重子集:", JSON.stringify(rDup));
console.log("[1,2,3] 位掩码枚举:", JSON.stringify(rMask));

const ok =
  JSON.stringify(rDup) === "[[],[1],[1,2],[1,2,2],[2],[2,2]]" &&
  rMask.length === 8 &&
  JSON.stringify(rMask[5]) === "[1,3]";
console.log(ok ? "✅ 去重子集与位掩码枚举自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function subsetsWithDup(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const res: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    res.push([...path]);
    for (let i = start; i < sorted.length; i++) {
      if (i > start && sorted[i] === sorted[i - 1]) continue;
      path.push(sorted[i]);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}

export function subsetsBitmask(nums: number[]): number[][] {
  const n = nums.length;
  const res: number[][] = [];
  for (let mask = 0; mask < (1 << n); mask++) {
    const cur: number[] = [];
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) cur.push(nums[i]);
    }
    res.push(cur);
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class SubsetsWithDupAndBitmask {
    public static List<List<Integer>> subsetsWithDup(int[] nums) {
        int[] sorted = nums.clone();
        Arrays.sort(sorted);
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(sorted, 0, path, res);
        return res;
    }

    private static void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
        res.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.add(nums[i]);
            backtrack(nums, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }

    public static List<List<Integer>> subsetsBitmask(int[] nums) {
        int n = nums.length;
        List<List<Integer>> res = new ArrayList<>(1 << n);
        for (int mask = 0; mask < (1 << n); mask++) {
            List<Integer> cur = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                if (((mask >> i) & 1) != 0) cur.add(nums[i]);
            }
            res.add(cur);
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

class SubsetsAdvanced {
public:
    std::vector<std::vector<int>> subsetsWithDup(std::vector<int> nums) {
        std::sort(nums.begin(), nums.end());
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        backtrack(nums, 0, path, res);
        return res;
    }

    std::vector<std::vector<int>> subsetsBitmask(const std::vector<int>& nums) {
        int n = static_cast<int>(nums.size());
        std::vector<std::vector<int>> res;
        res.reserve(1 << n);
        for (int mask = 0; mask < (1 << n); ++mask) {
            std::vector<int> cur;
            for (int i = 0; i < n; ++i) {
                if ((mask >> i) & 1) cur.push_back(nums[i]);
            }
            res.push_back(std::move(cur));
        }
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, size_t start,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        res.push_back(path);
        for (size_t i = start; i < nums.size(); ++i) {
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.push_back(nums[i]);
            backtrack(nums, i + 1, path, res);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

import "sort"

func SubsetsWithDup(nums []int) [][]int {
	sorted := make([]int, len(nums))
	copy(sorted, nums)
	sort.Ints(sorted)

	var res [][]int
	path := make([]int, 0, len(sorted))

	var backtrack func(start int)
	backtrack = func(start int) {
		snap := make([]int, len(path))
		copy(snap, path)
		res = append(res, snap)
		for i := start; i < len(sorted); i++ {
			if i > start && sorted[i] == sorted[i-1] {
				continue
			}
			path = append(path, sorted[i])
			backtrack(i + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return res
}

func SubsetsBitmask(nums []int) [][]int {
	n := len(nums)
	res := make([][]int, 0, 1<<n)
	for mask := 0; mask < (1 << n); mask++ {
		var cur []int
		for i := 0; i < n; i++ {
			if (mask>>i)&1 == 1 {
				cur = append(cur, nums[i])
			}
		}
		res = append(res, cur)
	}
	return res
}
```

</details>


## 子集的常见变种与进阶方向

掌握标准子集与去重子集后，面试里还会冒出两类很有代表性的变种。

第一种是**不允许排序的递增子序列（LC 491）**。题目要求找出原数组里所有长度至少为 2 的非递减子序列，且不能破坏原数组顺序，所以没法先排序再用 `nums[i] === nums[i - 1]` 去重。解法是在**每一层递归内部**新建一个局部哈希集合 `levelUsed`，只记录当前这一树层已经用过哪些数值，同样实现精准的树层去重。

第二种是**二进制子集遍历技巧（枚举某个掩码的全部子掩码）**。在算法竞赛和 [状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，经常需要遍历一个整数 `mask` 二进制位为 `1` 的所有子集，用一行神仙循环 `for (let sub = mask; sub > 0; sub = (sub - 1) & mask)` 就能跳过所有无关位，把枚举全部掩码及其子掩码的总耗时严格压到 $O(3^n)$。

## 学完子集后推荐继续学什么

排列、组合、子集三座入门山头全部翻过去之后，接下来就是把回溯骨架迁移到更丰富的真实结构里。

第一步立刻挑战 [分割回文串](https://algo.codefather.cn/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看一看「挑字符串切分点」和「挑子集元素」在骨子里是多么惊人地一致。

第二步顺路补齐 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把掩码操作、`lowbit` 和子掩码枚举一起打通，后面做 N 皇后和数独极速版时你会用得无比顺手。

第三步直接刷两道站内精选真题巩固记忆，先手撕 [子集](https://algo.codefather.cn/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟全节点收集模板，再去刷一遍 [分割等和子集](https://algo.codefather.cn/problems/416-partition-equal-subset-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 亲身体验什么时候该果断把子集题交给动态规划。

## 配套 LeetCode 真题

- [#78 子集](https://leetcode.cn/problems/subsets/) (Medium)
- [#90 子集 II](https://leetcode.cn/problems/subsets-ii/) (Medium)
- [#491 非递减子序列](https://leetcode.cn/problems/non-decreasing-subsequences/) (Medium)
- [#416 分割等和子集](https://leetcode.cn/problems/partition-equal-subset-sum/) (Medium)
- [#784 字母大小写全排列](https://leetcode.cn/problems/letter-case-permutation/) (Medium)

## 常见问题 (FAQ)

**Q: 子集枚举的两种经典回溯写法「选或不选二叉树」和「startIndex 多叉树」有什么区别？**

两者最终生成的 2ⁿ 个子集完全相同，时间空间复杂度也都是 O(n · 2ⁿ)。选或不选二叉树只在叶子处收集答案，思考起来非常贴近数学定义；而 startIndex 多叉树在每个节点立刻收集，并且和组合、子集 II 树层去重、切割问题高度统一，刷题迁移成本更低。

**Q: 为什么长度为 n 的集合子集总数一定是 2ⁿ，空集算不算子集？**

空集一定算子集，代表所有元素都不选。因为集合里每个元素都有「选进子集」和「不选进子集」2 种相互独立的决定，n 个元素连乘就是 2ⁿ，这也正好等于从 0 个选到 n 个的全部组合数之和。

**Q: 子集 II（LC 90）为什么不能先用 Set 把原数组去重再跑普通子集？**

如果把 [1, 2, 2] 提前去重成 [1, 2]，就会把包含两个 2 的合法子集 [2, 2] 和 [1, 2, 2] 彻底丢掉。正确的做法是保留原数组里的重复元素，先排序，再在回溯的同一树层用 i > start && nums[i] === nums[i - 1] 跳过重复兄弟。

**Q: 位掩码枚举子集的时间复杂度比回溯更快吗？**

渐近复杂度完全一样，都是 O(n · 2ⁿ)，因为每个子集都需要线性构造出来。不过位掩码没有函数递归调用和栈帧压弹的开销，内存访问非常紧凑，在无重复且无需中途剪枝的小规模场景下实际运行常数更小。

**Q: 如果输入数组长度为 30，怎么把枚举子集和的复杂度从 2³⁰ 压到可接受范围？**

面试和竞赛里遇到 n 在 30 到 40 之间的子集和问题，最经典的破局武器叫「折半搜索（Meet in the Middle）」。把数组劈成左右各 15 个元素的两半，分别只需 2¹⁵ ≈ 3.2 万步枚举出左右两半的全部子集和，再排序配合双指针或二分查找合并配对，总耗时瞬间从十亿级降到几十万级。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
