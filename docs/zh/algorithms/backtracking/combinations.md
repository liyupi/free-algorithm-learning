# 组合与组合总和 (Combinations & Combination Sum)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

组合与组合总和是从候选集合中按规则挑选若干元素、且不区分元素先后顺序的经典回溯算法家族。它靠一个只往右推进的 startIndex 指针彻底杜绝回头挑出顺序颠倒的重复集合，再结合剩余个数上界和排序后的目标值截断大幅削减无效分支。

它的核心优势是用极简的递归骨架同时覆盖定长选 k 个、可重复凑目标和与去重凑目标和三大高频题型；主要局限在于组合数量 C(n, k) 在大规模输入下依然呈指数级增长，只适合需要输出具体方案的场景。

日常开发中的电商优惠券凑单、财务零散发票自动核销、云计算容器规格拼装和参数组合测试，背后都能见到它的影子。新手学组合问题时，最先要刻进脑海的直觉就是「强制按单调递增下标往后选，就能让每个无序组合在决策树里只拥有唯一的合法路径」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(C(n,k) · k)` | `O(k)` | `O(C(n,k) · k)` |

![组合与组合总和 Whiteboard Diagram](../../../../assets/whiteboard/combinations-zh.jpg)

## 给黑客松挑队友认清组合

鱼皮组织了一场周末黑客松活动，手里有编号 `1, 2, 3, 4` 共 4 位报名同学，打算挑 2 个人组成一支小队。

想一想这和排座位有什么本质差别？把 1 号和 2 号分在一队，跟把 2 号和 1 号分在一队，其实是完全同一支队伍，根本不分谁先谁后。所以从 4 个人里选 2 个人，一共只有 `[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]` 这 6 种组合，数量记作组合数 $C(4, 2) = 6$。

如果直接照搬全排列的代码，每层都从 `1` 扫到 `4`，程序就会傻傻地把 `[1, 2]` 和 `[2, 1]` 全都吐出来，答案直接多出一倍。

破解办法干净得令人拍案叫绝，既然组合不在乎顺序，我们就人为立一条死规矩，**队伍成员必须按编号从小到大依次挑人**。一旦这一步挑了编号 `i`，下一层只能从 `i + 1` 及之后的人里继续挑，绝不回头看前面已经路过的人。靠这根不断右移的 `startIndex` 指针，每一个无序组合就只剩一条唯一的合法生成路径。

## 靠起始下标和上界剪枝砍掉废分支

把 `startIndex` 加进回溯模板之后，代码已经能保证不重不漏了，可认真看一眼决策树，你会发现里面依然藏着不少白跑一趟的死胡同。

![剩余所需个数 need 决定组合循环最大合法起点 i <= n - need + 1](../../../../assets/whiteboard/combinations-upper-bound-zh.jpg)

比如现在要从 `1..4` 里选 3 个人（也就是 $C(4, 3)$）。站在根节点时 `path` 还是空的，一共还需要再凑齐 `3` 个人。如果外层循环傻傻走到 `i = 3`，就算把后面的 `3` 和 `4` 全部打包收进来，加起来也只有 2 个人，怎么都凑不够 3 个！走到 `i = 4` 就更荒唐了，后面压根没人了。

所以每层循环完全没必要一直跑到 `n`。我们来算一笔简单的账，当前已经选了 `path.length` 个，还差 `need = k - path.length` 个才能交卷。既然剩下的元素必须从区间 `[i, n]` 里凑齐，这个区间里的候选总个数 `n - i + 1` 就必须大于等于 `need`。

把不等式移项整理一下，就能得出组合回溯最值钱的一行**上界剪枝公式**。

$$i \le n - (k - \text{path.length}) + 1$$

只要循环变量 `i` 超过这个天花板，直接停手退出，连递归门都不用进。拿 $C(4, 2)$ 现场走一遍慢动作推演，感受一下 `startIndex` 和上界剪枝怎么默契配合。

| 步骤 | 当前 `startIndex` | 已选 `path` | 还需个数 `need` | 剪枝上界 `4 - need + 1` | 本层实际尝试与结果 |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `1` | `[]` | `2` | `3` | 仅尝试 `i = 1, 2, 3`，直接跳过废分支 `i = 4` |
| 第 2 步 | `2` | `[1]` | `1` | `4` | 依次选 `2, 3, 4`，收获 `[1, 2], [1, 3], [1, 4]` |
| 第 3 步 | `3` | `[2]` | `1` | `4` | 依次选 `3, 4`，收获 `[2, 3], [2, 4]` |
| 第 4 步 | `4` | `[3]` | `1` | `4` | 选 `4`，收获 `[3, 4]`，全部收工 |

在 $C(4, 2)$ 这种小数据里，上界剪枝只帮我们省了 1 条废枝。可一旦规模变成从 20 个里选 10 个，这条一行公式能帮程序一口气砍掉超过一半的无效递归调用！

## 组合总和里的重复元素与排序剪枝

面试里光考定长选 $k$ 个（LC 77）往往只是热身，面试官紧接着就会把问题升级成**组合总和家族**，给你一个候选价格数组 `candidates` 和目标金额 `target`，找出所有加起来刚好等于 `target` 的组合。

![组合总和 II 排序后同层去重跳过相邻相等数并在超出 remain 时整体 break 截断](../../../../assets/whiteboard/combinations-sum-prune-zh.jpg)

这个家族其实只围绕两个开关变化，摸透之后所有变体全都能秒杀。

第一个开关决定**同一个数字能不能反复拿**。在组合总和 I（LC 39）里，数字允许无限次重复使用（就像买同款商品可以买多件），那递归进入下一层时，传给 `startIndex` 的就保持当前下标 `i`（不再推进到 `i + 1`）。这样既能反复挑选当前数字，又绝不回头去碰 `0..i-1`，照样不会出现 `[2, 3]` 和 `[3, 2]` 这种重复组合。

第二个开关处理**原数组自带重复数字且每个位置只能用一次**（LC 40）。跟全排列去重一脉相承，先给 `candidates` 升序排序，再在同一层循环里加上树层去重判断 `if (i > start && candidates[i] === candidates[i - 1]) continue`。这里连 `used` 数组都省掉了，因为 `i > start` 本身就精准标记了「你正在同一树层横向往右看第二个相同数字」，而竖着往深处递归时新一层从 `i = start` 开始，合法的重复元素依然能被顺利选进同一条组合里。

排序还顺手送给我们一把威力巨大的剪枝利器。当剩余目标值 `remain` 已经小于当前数字 `candidates[i]` 时，既然数组已经按从小到大排好序，后面所有数字肯定只会更大、绝不可能凑出 `remain`，所以直接用 `break` 截断整层剩余循环！

| 题型变体 | 下一层起始下标 | 关键剪枝条件 | 时间复杂度上界 |
| --- | --- | --- | --- |
| 经典定长组合 $C(n, k)$ | `i + 1` | `i <= n - (k - path.length) + 1` | $O(C(n, k) \cdot k)$ |
| 组合总和 I（可复选） | `i` | 排序后 `candidates[i] > remain` 立刻 `break` | 取决于目标值与最小候选比值 $O(S)$ |
| 组合总和 II（含重单选） | `i + 1` | 排序后 `> remain` `break` + `i > start` 树层去重 | $O(2^n \cdot n)$ 最坏，剪枝后远小 |

## 真实工程里组合回溯都在干什么

组合与组合总和的业务落地比很多人想象得更接地气，下面四个企业级场景几乎天天都在跑这套算法。

电商购物车凑单和优惠券最优叠算就是最贴身的例子。用户在结算页勾选了五六张可用满减券或凑单小商品，定价引擎需要在满足「券互斥规则」的前提下，用组合总和加剩余额度剪枝找出「实付金额最低且刚好跨过满 300 门槛」的组合方案，让凑单推荐又快又准。

企业财务对账和发票自动核销也离不开它。做 ToB 业务时，客户经常合并打过来一笔 18,450 元的对公回款，却没在备注里写清到底结了哪几张历史应收单。财务中台会把该客户名下待核销的十几张零散发票按金额排序，跑一遍带容差剪枝的组合总和，自动帮财务同学匹配出金额严丝合缝的发票清单。

云计算与容器编排里的资源规格拼装同样如此。当用户申请一份特定配额的离线计算集群时，调度器需要从几种标准机型模板里挑选可复用的组合凑出目标核数与内存，借助排序后超额即 `break` 的组合总和策略，可以在几毫秒内给出成本最低的机型清单。

质量保障团队做兼容性矩阵测试时，也会用定长组合生成测试用例。比如一个前端页面要适配操作系统、浏览器、网络环境和登录态等参数，全量笛卡尔积太庞大，测试工具会提取核心两两因子组合（Pairwise Testing），靠组合算法把几千条用例压到几十条就能覆盖绝大多数兼容缺陷。

## 组合、排列与背包 DP 怎么分清

刷题时最容易犯的选择困难症有两个。

第一是把组合和 [全排列](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 混着写。记住一句铁律就行，只要题目说 `[1, 2]` 和 `[2, 1]` 算同一种方案，立刻用 `startIndex` 往右单调推进；只有题目明确区分先后次序时，才从 `0` 重新扫描配合 `used` 数组。

第二是分不清「组合总和回溯」和动态规划里的 [0-1 背包](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[完全背包](https://algo.codefather.cn/algorithms/dp/unboundedKnapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。它们其实就像一枚硬币的两面。如果你需要把**所有具体的元素组合清单**一条条打印返回，只能老老实实走回溯枚举；可如果题目只问你「一共能凑出**多少种方案**」或者「**最少需要几枚硬币**」，压根不需要具体名单，那用动态规划把重叠子问题合并掉能把指数时间直接压成多项式时间，千万别拿回溯去硬扛。

## 动手实现定长剪枝组合与去重组合总和

接下来我们通过两份递进代码把组合家族的核心技巧全部敲实。第一份写出带数量上界剪枝的经典 $C(n, k)$，顺带对比加剪枝前后访问节点数的差距；第二份直接攻克排序剪枝加树层去重的组合总和 II（LC 40）。

### 1、带上界剪枝的定长组合（LC 77）

留意循环条件 `i <= n - (k - path.length) + 1`，这行表达式把所有「后面剩的人全加上都凑不够 $k$ 个」的废枝全部拦在了递归门外。切到 JavaScript 标签页点击运行，你可以直接看到开启剪枝前后递归调用次数的直观对比。

#### 💻 带上界剪枝的组合枚举（LC 77）

<details open>
<summary><b>Python</b></summary>

```python
def combine(n: int, k: int) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int) -> None:
        if len(path) == k:
            res.append(path.copy())
            return
        # 剩余所需个数决定最大合法起点
        upper = n - (k - len(path)) + 1
        for i in range(start, upper + 1):
            path.append(i)
            backtrack(i + 1)
            path.pop()

    backtrack(1)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function combine(n, k, enablePrune = true) {
  const res = [];
  const path = [];
  let visitedNodes = 0;

  function backtrack(start) {
    visitedNodes++;
    if (path.length === k) {
      res.push(path.slice());
      return;
    }
    // 还差 need = k - path.length 个，起点最晚只能到 n - need + 1
    const upper = enablePrune ? n - (k - path.length) + 1 : n;
    for (let i = start; i <= upper; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(1);
  return { res, visitedNodes };
}

const rSmall = combine(4, 2, true);
const rNoPrune = combine(6, 3, false);
const rPruned = combine(6, 3, true);

console.log("C(4, 2) 全部组合:", JSON.stringify(rSmall.res));
console.log("C(6, 3) 节点访问对比 -> 未剪枝:", rNoPrune.visitedNodes, "次 vs 剪枝后:", rPruned.visitedNodes, "次");

const ok =
  rSmall.res.length === 6 &&
  rPruned.res.length === 20 &&
  JSON.stringify(rNoPrune.res) === JSON.stringify(rPruned.res) &&
  rPruned.visitedNodes < rNoPrune.visitedNodes;
console.log(ok ? "✅ 上界剪枝组合枚举自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function combine(n: number, k: number): number[][] {
  const res: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number): void {
    if (path.length === k) {
      res.push([...path]);
      return;
    }
    const upper = n - (k - path.length) + 1;
    for (let i = start; i <= upper; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  }

  backtrack(1);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CombinationsPruned {
    public static List<List<Integer>> combine(int n, int k) {
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(1, n, k, path, res);
        return res;
    }

    private static void backtrack(int start, int n, int k, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == k) {
            res.add(new ArrayList<>(path));
            return;
        }
        int upper = n - (k - path.size()) + 1;
        for (int i = start; i <= upper; i++) {
            path.add(i);
            backtrack(i + 1, n, k, path, res);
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

class CombinationsPruned {
public:
    std::vector<std::vector<int>> combine(int n, int k) {
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        backtrack(1, n, k, path, res);
        return res;
    }

private:
    void backtrack(int start, int n, int k, std::vector<int>& path,
                   std::vector<std::vector<int>>& res) {
        if (static_cast<int>(path.size()) == k) {
            res.push_back(path);
            return;
        }
        int upper = n - (k - static_cast<int>(path.size())) + 1;
        for (int i = start; i <= upper; ++i) {
            path.push_back(i);
            backtrack(i + 1, n, k, path, res);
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

func Combine(n, k int) [][]int {
	var res [][]int
	path := make([]int, 0, k)

	var backtrack func(start int)
	backtrack = func(start int) {
		if len(path) == k {
			snap := make([]int, k)
			copy(snap, path)
			res = append(res, snap)
			return
		}
		upper := n - (k - len(path)) + 1
		for i := start; i <= upper; i++ {
			path = append(path, i)
			backtrack(i + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(1)
	return res
}
```

</details>


搞定定长组合后，把「凑够 $k$ 个元素」换成「凑够目标金额 `target`」，同时放进可能包含重复数字的候选数组，就是大厂面试出镜率极高的组合总和 II。

### 2、排序剪枝与树层去重组合总和 II（LC 40）

这段代码把组合回溯最精华的三招揉在了一起，排序、`candidates[i] > remain` 直接 `break` 截断，以及 `i > start && candidates[i] === candidates[i - 1]` 树层去重。每一行都短小精悍，建议在下面亲自点运行并试着修改 `target` 观察输出变化。

#### 💻 排序剪枝与树层去重组合总和 II（LC 40）

<details open>
<summary><b>Python</b></summary>

```python
def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:
    sorted_nums = sorted(candidates)
    res: list[list[int]] = []
    path: list[int] = []

    def backtrack(start: int, remain: int) -> None:
        if remain == 0:
            res.append(path.copy())
            return
        for i in range(start, len(sorted_nums)):
            if sorted_nums[i] > remain:
                break
            if i > start and sorted_nums[i] == sorted_nums[i - 1]:
                continue
            path.append(sorted_nums[i])
            backtrack(i + 1, remain - sorted_nums[i])
            path.pop()

    backtrack(0, target)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function combinationSum2(candidates, target) {
  const sorted = candidates.slice().sort((a, b) => a - b);
  const res = [];
  const path = [];

  function backtrack(start, remain) {
    if (remain === 0) {
      res.push(path.slice());
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      // 排序后只要当前数大于剩余目标，后续全部更大，直接截断整层
      if (sorted[i] > remain) break;
      // 同层遇到相同数值直接跳过，避免重复组合
      if (i > start && sorted[i] === sorted[i - 1]) continue;

      path.push(sorted[i]);
      backtrack(i + 1, remain - sorted[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return res;
}

const r1 = combinationSum2([10, 1, 2, 7, 6, 1, 5], 8);
const r2 = combinationSum2([2, 5, 2, 1, 2], 5);

console.log("目标 8 的去重组合:", JSON.stringify(r1));
console.log("目标 5 的去重组合:", JSON.stringify(r2));

const ok =
  JSON.stringify(r1) === "[[1,1,6],[1,2,5],[1,7],[2,6]]" &&
  JSON.stringify(r2) === "[[1,2,2],[5]]";
console.log(ok ? "✅ 组合总和 II 剪枝与去重自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function combinationSum2(candidates: number[], target: number): number[][] {
  const sorted = [...candidates].sort((a, b) => a - b);
  const res: number[][] = [];
  const path: number[] = [];

  function backtrack(start: number, remain: number): void {
    if (remain === 0) {
      res.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      if (sorted[i] > remain) break;
      if (i > start && sorted[i] === sorted[i - 1]) continue;
      path.push(sorted[i]);
      backtrack(i + 1, remain - sorted[i]);
      path.pop();
    }
  }

  backtrack(0, target);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class CombinationSumDedup {
    public static List<List<Integer>> combinationSum2(int[] candidates, int target) {
        int[] sorted = candidates.clone();
        Arrays.sort(sorted);
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        backtrack(sorted, 0, target, path, res);
        return res;
    }

    private static void backtrack(int[] nums, int start, int remain, List<Integer> path, List<List<Integer>> res) {
        if (remain == 0) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < nums.length; i++) {
            if (nums[i] > remain) break;
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.add(nums[i]);
            backtrack(nums, i + 1, remain - nums[i], path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <vector>

class CombinationSumDedup {
public:
    std::vector<std::vector<int>> combinationSum2(std::vector<int> candidates, int target) {
        std::sort(candidates.begin(), candidates.end());
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        backtrack(candidates, 0, target, path, res);
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, size_t start, int remain,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        if (remain == 0) {
            res.push_back(path);
            return;
        }
        for (size_t i = start; i < nums.size(); ++i) {
            if (nums[i] > remain) break;
            if (i > start && nums[i] == nums[i - 1]) continue;
            path.push_back(nums[i]);
            backtrack(nums, i + 1, remain - nums[i], path, res);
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

func CombinationSum2(candidates []int, target int) [][]int {
	sorted := make([]int, len(candidates))
	copy(sorted, candidates)
	sort.Ints(sorted)

	var res [][]int
	path := make([]int, 0)

	var backtrack func(start, remain int)
	backtrack = func(start, remain int) {
		if remain == 0 {
			snap := make([]int, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for i := start; i < len(sorted); i++ {
			if sorted[i] > remain {
				break
			}
			if i > start && sorted[i] == sorted[i-1] {
				continue
			}
			path = append(path, sorted[i])
			backtrack(i+1, remain-sorted[i])
			path = path[:len(path)-1]
		}
	}

	backtrack(0, target)
	return res
}
```

</details>


## 组合家族的常见变种

顺着这套骨架往下延展，还有三道非常经典的变种题值得顺手打通。

第一种是**多组候选池依次选一个**，比如经典的 [电话号码的字母组合](https://algo.codefather.cn/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。每一层面对的候选集合各不相同（第 0 层是数字 `2` 对应的 `abc`，第 1 层是数字 `3` 对应的 `def`），连 `startIndex` 都不用纠结，直接按层号 `index` 取对应字母串循环就行。

第二种是**带合法性约束的括号生成**，比如 [括号生成](https://algo.codefather.cn/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。本质上是在 $2n$ 个位置里组合左括号和右括号，加上两条铁打的剪枝规矩，左括号数量不超过 $n$，右括号数量在任何时刻都不能超过已放的左括号，决策树上所有非法前缀立刻蒸发。

第三种是**定长且定和的组合总和 III（LC 216）**，从 `1..9` 里挑 `k` 个互不相同的数字凑出 `n`，恰好把「数量上界剪枝」和「剩余金额剪枝」合二为一。

## 学完组合后推荐继续学什么

组合和子集几乎是双胞胎兄弟，趁着 `startIndex` 和树层去重的手感正热，推荐按下面三步顺势往下走。

第一步马上学习 [子集与去重子集](https://algo.codefather.cn/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，你会惊讶地发现只要把组合代码里的收集时机挪到递归入口处，整棵树瞬间就能吐出全部 $2^n$ 个子集。

第二步进阶到 [分割回文串](https://algo.codefather.cn/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体验如何把「挑数组元素」的组合思维无缝迁移到「挑字符串切割缝隙」上。

第三步去刷两道站内精选高频题验收成果，先拿下 [组合总和](https://algo.codefather.cn/problems/39-combination-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固可复选回溯与排序剪枝，再顺手做完 [电话号码的字母组合](https://algo.codefather.cn/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 拓宽多集合回溯视野。

## 配套 LeetCode 真题

- [#77 组合](https://leetcode.cn/problems/combinations/) (Medium)
- [#39 组合总和](https://leetcode.cn/problems/combination-sum/) (Medium)
- [#40 组合总和 II](https://leetcode.cn/problems/combination-sum-ii/) (Medium)
- [#216 组合总和 III](https://leetcode.cn/problems/combination-sum-iii/) (Medium)
- [#17 电话号码的字母组合](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/) (Medium)

## 常见问题 (FAQ)

**Q: 组合回溯里的上界剪枝公式 i <= n - (k - path.length) + 1 总是记不住，有没有直观推法？**

用一句大白话现场推就行，还差 need = k - path.length 个名额，那么从当前位置 i 数到末尾 n 至少得够 need 个人，也就是 n - i + 1 >= need。把 i 移到不等式右边，立刻就得到 i <= n - need + 1，永远不会背错符号。

**Q: 为什么组合总和 II 去重不需要 used 数组，只靠 i > start 就够了？**

因为组合递归总是把 startIndex 严格向右推到 i + 1。在当前这一层递归里，循环起点 start 正好是上一层选完之后紧接着的第一个合法候选，因此 i === start 代表竖向进入下一层树枝，而只要 i > start，就说明前一个元素 candidates[i - 1] 刚在同一层试完并回溯完毕，直接跳过即可。

**Q: 组合总和里如果候选数组可能包含 0 或负数，排序加 break 剪枝还能用吗？**

不能直接照搬。如果允许重复选且包含 0，会陷入无限加 0 的死循环；如果包含负数，当前和超过 target 后后面加个负数还能再拉回来，提前 break 会漏掉正解。标准组合总和题都默认候选数组全为正整数，工程里遇到含负数需求必须先做好符号约束或改用搜索上限控制。

**Q: 遇到「凑出目标和」的面试题，怎么一眼判断该用回溯还是动态规划？**

看题目要什么返回值就行。如果要求输出「所有具体方案列表」（比如返回二维数组），必须用回溯；如果只问「能不能凑出」「一共有多少种凑法」或者「最少用几个数」，且数值范围可控，首选 0-1 背包或完全背包动态规划，效率高出好几个数量级。

**Q: 组合数 C(n, k) 的时间复杂度怎么估算才准确？**

合法叶子节点共有 C(n, k) 个，每个叶子需要 O(k) 时间拷贝长度为 k 的路径，因此结果拷贝开销是 O(C(n, k) · k)。加上上界剪枝后，每个内部节点都会至少通向一个合法叶子，整棵树的总访问节点数严格被叶子数乘以常数压住，因此总时间复杂度就是 O(C(n, k) · k)。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
