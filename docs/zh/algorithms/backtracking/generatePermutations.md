# 全排列 (Permutations)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

全排列是把给定集合里的所有元素按不同先后顺序重新排成一列，枚举全部 n! 种排列方案的经典回溯算法。它的核心骨架只有「做选择、递归深入、撤销选择」三步，搭配一个 used 布尔数组就能防止同一元素在同一条路径里被重复挑中。

它的最大优势是能够系统化、不重不漏地遍历整个决策空间，并借助排序和树层去重轻松处理包含重复数字的序列；主要短板是方案总数按阶乘 n! 爆炸增长，通常只适合规模在十几以内的小集合精确枚举。

日常开发里的广告位重排、多事件并发到达顺序测试、小规模货位拣选路线和弱口令规则审计，都在用到全排列思想。刚开始学回溯算法的同学，最先要牢记的直觉就是「回溯本质是在一棵决策树上做深度优先遍历，退出当前分支时必须把现场恢复原样」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n · n!)` | `O(n)` | `O(n · n!)` |

![全排列 Whiteboard Diagram](../../../../assets/whiteboard/generatePermutations-zh.jpg)

## 给首页模块排座次认清全排列

鱼皮最近在改版编程导航的首页顶部入口，手里摆着 3 个核心板块，分别是「题库」「路线」和「简历」。产品同学想看一看，把这 3 个模块横向排成一排，到底能排出多少种不同的展示顺序。

随便拿纸笔试一下就能算明白。第 1 个位置有 3 种摆法；一旦第 1 个位置定下来，第 2 个位置就只剩 2 种可选；等到前两个都摆好，末尾那 1 个位置自然只剩唯一的 1 种。把每一步的选项数乘起来，正好是 $3 \times 2 \times 1 = 6$ 种排法。

像这样把 $n$ 个元素全部用上、且**严格区分先后顺序**的所有排法集合，就是算法面试里回溯专题的第一块敲门砖，**全排列（Permutations）**。

如果只有 3 个元素，你硬写三层 `for` 循环还能勉强应付过去。可一旦题目改成输入长度不固定的数组 `nums`，哪怕变成 8 个元素，你总不能在代码里手敲八层嵌套循环吧？这时候就轮到回溯算法上场，用递归把不定层数的嵌套循环自动撑开。

## 拆解决策树和撤销现场

想彻底看透全排列的代码，最好的办法是在脑海里画出一棵**决策树**。

![回溯路径 path 与 used 标记的对称进出变化及叶子快照拷贝](../../../../assets/whiteboard/generatePermutations-tree-undo-zh.jpg)

假设输入数组是 `[1, 2, 3]`，我们手里攥着两样工具。一样是正在拼接的当前路径 `path`，一开始为空；另一样是布尔标记数组 `used`，用来记录原数组里哪几个下标已经被当前路径领走了，防止出现 `[1, 1, 1]` 这种重复拿同一个数字的乌龙。

站在树的根节点时，面前有 3 条岔路，分别对应挑选 `1`、`2` 或 `3`。鱼皮决定沿着最左边那条路一头扎进去，先选中 `1` 放进 `path`，顺手把 `used[0]` 翻成 `true`。

到了下一层，虽然循环依然从下标 `0` 扫到 `2`，可 `used[0]` 已经挂着「占用中」的牌子，程序直接跳过 `1`，接着挑走 `2`，再下一层挑走 `3`。当 `path.length === nums.length` 时，叶子节点到了，我们把 `[1, 2, 3]` 拍张快照存进结果集。

最关键的一步发生在递归返回那一瞬间。程序退回到只拿着 `[1, 2]` 的分叉口，必须立刻把刚刚塞进去的 `3` 弹出 `path`，同时把 `used[2]` 重新翻回 `false`。退回到只拿着 `[1]` 的分叉口时，也要把 `2` 弹出并释放 `used[1]`，这样紧接着去试 `3` 的时候，`2` 才能在下一层重新被选中，拼出 `[1, 3, 2]`。

**回溯算法没有神秘魔法，核心就是进门前做选择、递归往深处走、出门时原样撤销选择。**

我们可以拿 `[1, 2, 3]` 的前半段执行过程做一次慢动作手算，盯紧 `path` 和 `used` 是怎么一进一出对称变化的。

| 步骤 | 递归深度 | 当前动作 | 路径 `path` | 标记 `used` | 触发结果 |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | 0 → 1 | 选中 `1`（下标 0） | `[1]` | `[T, F, F]` | 继续深入 |
| 第 2 步 | 1 → 2 | 跳过 `1`，选中 `2`（下标 1） | `[1, 2]` | `[T, T, F]` | 继续深入 |
| 第 3 步 | 2 → 3 | 跳过 `1, 2`，选中 `3`（下标 2） | `[1, 2, 3]` | `[T, T, T]` | 抵达叶子，拷贝保存 `[1, 2, 3]` |
| 第 4 步 | 3 → 2 | 撤销 `3`，第 2 层循环结束 | `[1, 2]` | `[T, T, F]` | 退回深度 1 |
| 第 5 步 | 2 → 1 | 撤销 `2`，循环继续选中 `3` | `[1, 3]` | `[T, F, T]` | 进入新分支 |
| 第 6 步 | 1 → 3 | 跳过 `1`，选中 `2`（下标 1） | `[1, 3, 2]` | `[T, T, T]` | 抵达叶子，拷贝保存 `[1, 3, 2]` |

盯紧第 3 步里的「拷贝保存」四个字。很多新手第一次写全排列，代码逻辑全都对，打印出来的答案却是一堆空数组 `[[], [], [], [], [], []]`。原因就在于 `path` 在整趟回溯里始终是同一个数组对象，如果你直接写 `res.push(path)`，存进去的只是引用地址；等到整棵树回溯结束，`path` 被撤回成了空数组，结果里所有引用看到的也就全是空的。所以收集答案那一刻必须拷贝一份独立副本（比如 `path.slice()` 或 `[...path]`）。

## 复杂度为什么卡在阶乘级别

全排列的复杂度算起来非常直观。一棵高度为 $n$ 的决策树，底层的合法叶子节点一共有 $n!$ 个，每一个叶子都需要花费 $O(n)$ 时间把当前路径完整拷贝一份放进答案数组，这部分光拷贝答案的开销就是 $O(n \cdot n!)$。

至于树上所有内部节点加起来的访问次数，数学上可以写成 $\sum_{k=1}^{n} \frac{n!}{(n - k)!}$，这个和严格被常数 $e \cdot n!$ 压住（自然常数 $e \approx 2.718$），比叶子拷贝的总量还要小一个量级。因此全排列的整体时间复杂度就是 $O(n \cdot n!)$。

空间开销方面，如果不算存放所有答案的输出列表，程序在任意时刻只维护一条长度为 $n$ 的路径 `path`、一个长度为 $n$ 的 `used` 数组，以及最深 $n$ 层的递归调用栈，额外辅助空间只有干净的 $O(n)$。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 总排列数量 | $n!$ | 第 $k$ 层有 $n - k + 1$ 个未选元素可选 |
| 时间复杂度 | $O(n \cdot n!)$ | 共生成 $n!$ 个结果，每个结果拷贝长度为 $n$ |
| 额外空间复杂度 | $O(n)$ | 路径数组、`used` 标记与递归栈深度均为 $n$ |
| 实用规模上限 | $n \le 10$ 或 $11$ | $10! \approx 362$ 万，$12! \approx 4.79$ 亿 |

看到这个增长速度，你心里就该有一杆秤。在算法面试或者线上业务里，只要发现输入规模超过 12 还试图枚举全排列，程序大概率会直接超时，必须立刻换用剪枝、[状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或启发式搜索。

## 真实工程里全排列都在干什么

别以为全排列只用来刷面试题，只要候选集合被前置筛选压到了个位数规模，全排列反倒因为能保证找到全局最优解而在不少真实工程系统里大显身手。

推荐系统和信息流精排后的「重排（Re-ranking）」阶段就很常见。比如在面试鸭首页或电商推荐流里，前面几轮模型已经筛出了最贴合用户的 Top 5 或 Top 6 张卡片，可如果把三张同主题卡片紧挨着摆在一起，用户体验会瞬间下降。重排模块会对这 5 张卡片的 $5! = 120$ 种展示顺序快速枚举打分，挑出兼顾点击率和内容多样性的最优排布。

分布式微服务和异步接口的并发测试也爱借这招抓幽灵 Bug。比如一笔订单支付成功时，系统会同时收到「扣款回调」「发券回调」「积分回调」和「物流触发」4 条乱序消息。测试框架把这 4 条消息的 $4! = 24$ 种到达顺序挨个跑一遍状态机，专门用来暴露只有特定到达次序才会触发的竞态条件。

小型仓储拣货车与外卖顺路派单也有类似场景。当一名骑手手里只压了 5 到 6 个待配送点，或者仓库 AGV 小车一趟只需依次停靠 6 个货架时，直接枚举起点出发的排列并结合当前累计距离剪枝，几微秒就能给出绝对最短的巡游路线；等到站点扩大到 15 到 20 个时，再顺势升级成 [状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

在企业安全合规审计里，安全团队也常把用户姓名拼音、部门缩写、常见年份等 3 到 4 个词根碎片做全排列拼接，用来离线检测内部测试账号是否设置了容易被猜中的弱口令组合。

## 遇到重复数字怎么做树层去重

基础全排列假设数组里的数字互不相同，可面试官紧接着一定会抛出进阶追问，如果输入变成了 `[1, 1, 2]`，怎么保证输出里不会出现两份一模一样的 `[1, 1, 2]`？

![数组 (1a, 1b, 2) 中 !used(i-1) 树层剪枝在高层提前截断重复兄弟子树](../../../../assets/whiteboard/generatePermutations-level-dedup-zh.jpg)

这时候最容易写歪的办法是傻傻跑完所有排列再扔进哈希集合去重，既浪费算力又丢掉了回溯剪枝的精髓。真正优雅的做法只需要两步，先给原数组排序让相同元素紧挨在一起，再在循环里加一句**树层去重**判断 `if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;`。

很多同学第一次看见 `!used[i - 1]` 都会犯迷糊，明明想跳过重复元素，为什么这里偏偏要写「前一个相同数字**没有**被使用」呢？

把 `[1a, 1b, 2]` 的决策树摊开看就一目了然。当我们在**同一条树枝**往下走时，第 1 层已经选走了 `1a`，所以此时 `used[0]` 是 `true`；到了第 2 层遇到 `1b` 时，它是作为下一层的合法选择拼成 `[1a, 1b, 2]`，当然不能跳过。

可等 `1a` 领头的整棵子树彻底探索完并撤销现场后，`used[0]` 重新变回了 `false`。现在循环在同一层（树层）里走到了旁边的 `1b`。由于 `1b` 和 `1a` 长得完全一样，以 `1b` 开头能拼出的所有排列，刚才 `1a` 当老大时早已经全部找齐了！此时 `nums[i] === nums[i - 1]` 且 `!used[i - 1]` 刚好成立，程序直接在树顶就把 `1b` 领衔的整片重复子树一刀砍掉。

顺便提一句，如果把条件改成 `used[i - 1]`（树枝去重），虽然最终也能凑出正确答案，但它要一直磨蹭到树底才会把重复分支剪掉，平白多走很多冤枉路。所以在面试里遇到全排列去重，首选的永远是 `!used[i - 1]` 的树层去重。

## 全排列、组合、子集与 DFS 怎么分清

回溯专题里最容易糊涂的两组概念，一组是「排列、组合、子集三兄弟」，另一组是「回溯与普通 DFS」。

全排列在乎先后顺序，`[1, 2]` 和 `[2, 1]` 算两个不同答案，所以每层循环都必须从下标 `0` 重新扫起，靠 `used` 数组避开自己用过的元素。而 [组合与组合总和](https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 不在乎顺序，靠一个不断右移的 `startIndex` 防止回头；[子集与去重子集](https://algo.codefather.cn/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 则是在组合的基础上把整棵决策树的每一个节点都收进结果，而不只盯着叶子节点。

至于回溯和 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的区别，可以这样记，DFS 侧重在已有图或树结构上访问全部节点，走过的点通常永久标成已访问；回溯则是在隐式决策树里试探所有合法组合路径，退出分支时必须撤销状态让别的路径可以继续复用该选项。想看更系统的对比表格，可以顺手翻一遍 [DFS vs 回溯深度对比](https://algo.codefather.cn/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现基础全排列与树层去重版

道理讲透之后，我们分两步亲手把代码敲出来。先写出最干净的基础 `used` 数组全排列，摸熟「做选择、递归、撤销选择」的节奏；再升级成处理重复元素的排序加树层去重版。

### 1、标准全排列模板

写基础版时盯住两个易错点，第一是收集结果时必须拷贝 `path` 快照，第二是递归调用返回后必须同时恢复 `path` 和 `used[i]`，两者缺一不可。下面这份代码支持在六种主流语言之间自由切换，切到 JavaScript 标签页就能直接点运行查看自测结果。

#### 💻 标准全排列回溯模板（LC 46）

<details open>
<summary><b>Python</b></summary>

```python
def permute(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []
    used = [False] * len(nums)

    def backtrack() -> None:
        if len(path) == len(nums):
            res.append(path.copy())
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function permute(nums) {
  const res = [];
  const path = [];
  const used = new Array(nums.length).fill(false);

  function backtrack() {
    if (path.length === nums.length) {
      // 必须浅拷贝副本，防止后续 pop 清空已存结果
      res.push(path.slice());
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      // 1. 做选择
      used[i] = true;
      path.push(nums[i]);
      // 2. 递归深入
      backtrack();
      // 3. 撤销选择，恢复现场
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return res;
}

const r1 = permute([1, 2, 3]);
const r2 = permute([7]);
const r3 = permute([]);

console.log("[1,2,3] 全排列数量:", r1.length);
console.log("具体方案:", JSON.stringify(r1));
console.log("边界单元素:", JSON.stringify(r2), "空数组:", JSON.stringify(r3));

const ok =
  r1.length === 6 &&
  JSON.stringify(r1[0]) === "[1,2,3]" &&
  JSON.stringify(r1[5]) === "[3,2,1]" &&
  JSON.stringify(r2) === "[[7]]" &&
  JSON.stringify(r3) === "[[]]";
console.log(ok ? "✅ 标准全排列回溯自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function permute(nums: number[]): number[][] {
  const res: number[][] = [];
  const path: number[] = [];
  const used: boolean[] = new Array(nums.length).fill(false);

  function backtrack(): void {
    if (path.length === nums.length) {
      res.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PermutationsBasic {
    public static List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        backtrack(nums, used, path, res);
        return res;
    }

    private static void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, used, path, res);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class PermutationsBasic {
public:
    std::vector<std::vector<int>> permute(const std::vector<int>& nums) {
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        std::vector<bool> used(nums.size(), false);
        backtrack(nums, used, path, res);
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, std::vector<bool>& used,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        if (path.size() == nums.size()) {
            res.push_back(path);
            return;
        }
        for (size_t i = 0; i < nums.size(); ++i) {
            if (used[i]) continue;
            used[i] = true;
            path.push_back(nums[i]);
            backtrack(nums, used, path, res);
            path.pop_back();
            used[i] = false;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func Permute(nums []int) [][]int {
	var res [][]int
	path := make([]int, 0, len(nums))
	used := make([]bool, len(nums))

	var backtrack func()
	backtrack = func() {
		if len(path) == len(nums) {
			snap := make([]int, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for i := 0; i < len(nums); i++ {
			if used[i] {
				continue
			}
			used[i] = true
			path = append(path, nums[i])
			backtrack()
			path = path[:len(path)-1]
			used[i] = false
		}
	}

	backtrack()
	return res
}
```

</details>


基础版跑通之后，如果你把测试数据换成 `[1, 1, 2]`，上面那段代码会傻傻吐出 6 个结果，里面包含 3 对一模一样的重复排列。

### 2、含重复元素的排序加树层去重版

我们在进入递归前先把输入数组按升序排好，再补上那行决定性的树层剪枝判断 `i > 0 && nums[i] === nums[i - 1] && !used[i - 1]`，顺手统计被砍掉的重复子树数量，直观感受剪枝省了多少活。

#### 💻 含重复元素的树层去重全排列（LC 47）

<details open>
<summary><b>Python</b></summary>

```python
def permute_unique(nums: list[int]) -> list[list[int]]:
    sorted_nums = sorted(nums)
    res: list[list[int]] = []
    path: list[int] = []
    used = [False] * len(sorted_nums)

    def backtrack() -> None:
        if len(path) == len(sorted_nums):
            res.append(path.copy())
            return
        for i in range(len(sorted_nums)):
            if used[i]:
                continue
            # 同一树层遇到已回溯过的相等兄弟，直接跳过剪枝
            if i > 0 and sorted_nums[i] == sorted_nums[i - 1] and not used[i - 1]:
                continue
            used[i] = True
            path.append(sorted_nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function permuteUnique(nums) {
  const sorted = nums.slice().sort((a, b) => a - b);
  const res = [];
  const path = [];
  const used = new Array(sorted.length).fill(false);
  let prunedBranches = 0;

  function backtrack() {
    if (path.length === sorted.length) {
      res.push(path.slice());
      return;
    }
    for (let i = 0; i < sorted.length; i++) {
      if (used[i]) continue;
      // 树层去重：同层前一个相等元素刚撤销完，再选当前元素必产生重复子树
      if (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1]) {
        prunedBranches++;
        continue;
      }
      used[i] = true;
      path.push(sorted[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return { res, prunedBranches };
}

const r1 = permuteUnique([1, 1, 2]);
const r2 = permuteUnique([2, 2, 1, 1]);

console.log("[1,1,2] 去重排列:", JSON.stringify(r1.res), "剪枝次数:", r1.prunedBranches);
console.log("[2,2,1,1] 去重排列数量:", r2.res.length, "剪枝次数:", r2.prunedBranches);

const uniqueCheck = new Set(r2.res.map((p) => p.join(","))).size === r2.res.length;
const ok =
  r1.res.length === 3 &&
  JSON.stringify(r1.res) === "[[1,1,2],[1,2,1],[2,1,1]]" &&
  r2.res.length === 6 &&
  uniqueCheck &&
  r2.prunedBranches > 0;
console.log(ok ? "✅ 树层去重全排列自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function permuteUnique(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const res: number[][] = [];
  const path: number[] = [];
  const used: boolean[] = new Array(sorted.length).fill(false);

  function backtrack(): void {
    if (path.length === sorted.length) {
      res.push([...path]);
      return;
    }
    for (let i = 0; i < sorted.length; i++) {
      if (used[i]) continue;
      if (i > 0 && sorted[i] === sorted[i - 1] && !used[i - 1]) continue;
      used[i] = true;
      path.push(sorted[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }

  backtrack();
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PermutationsUnique {
    public static List<List<Integer>> permuteUnique(int[] nums) {
        int[] sorted = nums.clone();
        Arrays.sort(sorted);
        List<List<Integer>> res = new ArrayList<>();
        List<Integer> path = new ArrayList<>();
        boolean[] used = new boolean[sorted.length];
        backtrack(sorted, used, path, res);
        return res;
    }

    private static void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == nums.length) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, used, path, res);
            path.remove(path.size() - 1);
            used[i] = false;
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

class PermutationsUnique {
public:
    std::vector<std::vector<int>> permuteUnique(std::vector<int> nums) {
        std::sort(nums.begin(), nums.end());
        std::vector<std::vector<int>> res;
        std::vector<int> path;
        std::vector<bool> used(nums.size(), false);
        backtrack(nums, used, path, res);
        return res;
    }

private:
    void backtrack(const std::vector<int>& nums, std::vector<bool>& used,
                   std::vector<int>& path, std::vector<std::vector<int>>& res) {
        if (path.size() == nums.size()) {
            res.push_back(path);
            return;
        }
        for (size_t i = 0; i < nums.size(); ++i) {
            if (used[i]) continue;
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            used[i] = true;
            path.push_back(nums[i]);
            backtrack(nums, used, path, res);
            path.pop_back();
            used[i] = false;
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

func PermuteUnique(nums []int) [][]int {
	sorted := make([]int, len(nums))
	copy(sorted, nums)
	sort.Ints(sorted)

	var res [][]int
	path := make([]int, 0, len(sorted))
	used := make([]bool, len(sorted))

	var backtrack func()
	backtrack = func() {
		if len(path) == len(sorted) {
			snap := make([]int, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for i := 0; i < len(sorted); i++ {
			if used[i] {
				continue
			}
			if i > 0 && sorted[i] == sorted[i-1] && !used[i-1] {
				continue
			}
			used[i] = true
			path = append(path, sorted[i])
			backtrack()
			path = path[:len(path)-1]
			used[i] = false
		}
	}

	backtrack()
	return res
}
```

</details>


点击上面的运行按钮就能看到，输入 `[1, 1, 2]` 时程序精准输出 3 个不重复排列，输入 `[2, 2, 1, 1]` 时也只输出 6 个不重复排列，并且把重复兄弟分支在高层直接截断了。

## 全排列的常见变种与进阶方向

吃透 `used` 数组版之后，你在刷题和工程里还会遇到三种高频变种。

第一种是**原地交换法全排列**。它连 `used` 数组都省掉了，靠把下标 `first` 后面的元素轮流交换到 `first` 位置来确定当前槽位，递归完再交换回来恢复现场。不过原地交换生成的顺序不会严格保持字典序，遇到带重复元素时去重也略显绕手，所以日常面试还是推荐优先写清晰的 `used` 数组版。

第二种是**字典序下一个排列（Next Permutation）**。如果题目只需要你算出当前排列在字典序里的下一个排列（比如从 `[1, 2, 3]` 推到 `[1, 3, 2]`），根本没必要生成全部 $n!$ 个排列，直接从后往前找第一个下降点、交换略大数再翻转后缀，只需 $O(n)$ 时间和 $O(1)$ 空间就能原地搞定，C++ 标准库的 `std::next_permutation` 底层正是这套算法。

第三种是**康托展开与第 $k$ 个排列**。当你只想知道按字典序排在第 $k$ 位的具体排列时，可以利用阶乘进制直接逐位锁定每个数字该选谁，把 $O(n \cdot n!)$ 暴降到 $O(n^2)$。

## 学完全排列后推荐继续学什么

趁着「做选择、递归、撤销选择」的肌肉记忆还热乎，推荐你沿着下面这条顺滑路线继续推进。

第一步立刻衔接 [组合与组合总和](https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看把 `used` 数组换成 `startIndex` 指针后，怎么把有序排列瞬间变成无序组合，顺便练熟上界剪枝。

第二步顺势拿下 [子集与去重子集](https://algo.codefather.cn/algorithms/backtracking/subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把排列、组合、子集三套核心决策树拼成一张完整地图，以后在面试里一眼就能认出题型模板。

第三步直接动手刷两道站内精选真题巩固手感，先做 [全排列](https://algo.codefather.cn/problems/46-permutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把标准回溯骨架敲顺手，再去挑战 [下一个排列](https://algo.codefather.cn/problems/31-next-permutation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体验 $O(n)$ 字典序构造的巧妙之处。

## 配套 LeetCode 真题

- [#46 全排列](https://leetcode.cn/problems/permutations/) (Medium)
- [#47 全排列 II](https://leetcode.cn/problems/permutations-ii/) (Medium)
- [#31 下一个排列](https://leetcode.cn/problems/next-permutation/) (Medium)
- [#60 排列序列](https://leetcode.cn/problems/permutation-sequence/) (Hard)

## 常见问题 (FAQ)

**Q: 全排列回溯一定要用 used 数组吗，能不能用原地交换代替？**

可以用原地交换代替，每次把下标 first 及之后的元素轮流换到 first 位置，递归结束再换回来，能省掉一个布尔数组。不过原地交换打乱了原本顺序，输出不再保证严格字典序，而且遇上重复元素去重时得在每层单独维护集合；面试手撕时 used 数组版更直观稳妥。

**Q: 去重全排列里写 !used[i - 1] 和写 used[i - 1] 都能过题，为什么更推荐 !used[i - 1]？**

!used[i - 1] 属于树层去重，刚在高层碰到重复的兄弟节点就直接砍掉整棵子树；而 used[i - 1] 属于树枝去重，会把重复路径一路走到快到底层才拦下来。虽然最终保留的合法排列数量一样，树层去重访问的无效节点数要少得多，实际运行更快。

**Q: 输入数组长度大概到多少时，全排列回溯就会明显变慢甚至超时？**

阶乘增长极快，8! 是 40,320，10! 是 362 万，11! 就逼近 4,000 万，到 12! 已经高达 4.79 亿。常规 1 秒时限下，完整枚举全排列的实用上限在 n = 10 到 11 左右，再大就必须靠强剪枝或改用状态压缩 DP 等多项式/指数折中方案。

**Q: 全排列和组合在代码模板上最核心的区别是什么？**

全排列关心元素顺序，因此每层递归循环都必须从下标 0 开始，用 used 数组过滤掉当前路径已经拿走的元素；组合不关心顺序，每层循环从 startIndex 开始往后挑，下一层传入 i + 1，天然杜绝回头选出顺序颠倒的重复集合。

**Q: 如果题目只要求返回按字典序排在第 k 位的排列，需要把全部 n! 个都算出来吗？**

不需要。每确定 1 位数字，剩下 m 个位置就能贡献 m! 种排列。直接用 k 除以 (n - 1)! 就能算出首位该挑剩余候选里的第几个，依此逐位推进就能在 O(n²) 时间内直接锁定第 k 个排列，完全不用跑完整回溯树。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
