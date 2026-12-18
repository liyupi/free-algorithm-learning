# 树形 DP (Tree DP)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

树形 DP 是把动态规划搬到树形结构上运行的经典高阶范式。它充分利用树天然没有环路、每棵子树彼此完全独立的优良特性，借助后序遍历把所有子节点的状态结果自底向上汇总给父节点，一口气拿下打家劫舍 III、二叉树直径与最大路径和等大厂难题。

每个树节点在后序遍历中只需访问一次，所以绝大多数树形 DP 都能以严格的 $O(n)$ 线性时间完成，额外内存只占递归调用栈深度 $O(h)$；当题目要求对树里每个节点轮流当根算答案时，补上一趟自顶向下的「换根 DP」，照样能把 $O(n^2)$ 暴力压回 $O(n)$。

在 CDN 机房选址、前端虚拟 DOM 布局尺寸汇总、编译器抽象语法树静态推导以及系统发育树演化代价分析里，自底向上的树形状态合并每天都在高速运转。

刚学树形 DP 的同学，只要先问清楚「子节点需要向父节点汇报哪几个数字」，再套上标准的后序遍历递归骨架，就能告别写树题时思绪一团乱麻的困扰。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 动态规划 | `O(n)` | `O(h)` | `O(n)` |

![树形 DP Whiteboard Diagram](../../../../assets/whiteboard/treeDp-zh.jpg)

## 从鱼厂团建晚会的汇报制度认清树形 DP

鱼皮打算在「鱼厂」组织一场年终晚会，公司汇报线正好是一棵层次分明的组织架构树，每位员工节点上都标着一个「上台活跃度分数」。晚会有一条搞笑规矩，**直属上级和直属下属不能同时上台**，不然下属站在老板旁边太拘束放不开。

鱼皮站在根节点犯了难。树不像数组那样排成整齐的一条直线，没法写一个 `for (i = 0..n-1)` 从左到右填表。如果在根节点硬拍脑袋决定自己上不上台，又不知道下面几个部门各自怎么凑人分数更高。

换一种「逐级向上汇报」的思路，整棵树立刻变得井然有序。

让最底层的实习生先各自向直属组长汇报两个数字：如果**自己不上台（`skip`）**，我这一支能拿到多少分？如果**自己上台（`take`）**，我这一支又能拿到多少分？

组长把旗下所有直属下属交上来的这两张账单凑齐后，就能立刻算出自己这个小组的最终答案，再原封不动打包成同样的两个数字 `[skip, take]` 汇报给总监：
- 如果组长**选择上台（`take`）**，直属下属全都不许上台，只能把自己分数加上所有下属的 `child.skip`。
- 如果组长**选择不上台（`skip`）**，直属下属爱上不上全凭自由，每个下属各自挑 `max(child.skip, child.take)` 累加起来就行！

$$\text{skip}(u) = \sum_{v \in \text{children}(u)} \max\big(\text{skip}(v), \; \text{take}(v)\big)$$

$$\text{take}(u) = \text{val}(u) + \sum_{v \in \text{children}(u)} \text{skip}(v)$$

**这就是树形 DP 的灵魂骨架，借用 [二叉树遍历专题](https://algo.codefather.cn/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里的后序遍历（左 → 右 → 根），先把所有子树的状态收齐，再在当前节点做一次汇总并向上汇报。**

因为树里压根不存在环路，每个节点只进出递归函数各一次，时间复杂度天然锁死在漂亮的线性 $O(n)$！

## 手算一棵 5 节点树的后序状态汇总

我们拿「打家劫舍 III（LeetCode 337）」的经典 5 节点二叉树走一遍完整后序汇报：根节点值 `3`，左孩子值 `2`（带右叶子 `3`），右孩子值 `3`（带右叶子 `1`）。空节点 `null` 默认汇报 `[skip = 0, take = 0]`。

| 后序访问顺序 | 节点值 | 左子树汇报 `[skip, take]` | 右子树汇报 `[skip, take]` | 计算当前节点 `skip` | 计算当前节点 `take` | 向上汇报结果 |
| --- | --- | --- | --- | --- | --- | --- |
| 第 1 步（叶） | `3`（2 的右叶） | `[0, 0]` | `[0, 0]` | `0 + 0 = 0` | `3 + 0 + 0 = 3` | `[0, 3]` |
| 第 2 步 | `2`（根左子） | `[0, 0]` | `[0, 3]` | `0 + max(0, 3) = 3` | `2 + 0 + 0 = 2` | `[3, 2]` |
| 第 3 步（叶） | `1`（3 的右叶） | `[0, 0]` | `[0, 0]` | `0 + 0 = 0` | `1 + 0 + 0 = 1` | `[0, 1]` |
| 第 4 步 | `3`（根右子） | `[0, 0]` | `[0, 1]` | `0 + max(0, 1) = 1` | `3 + 0 + 0 = 3` | `[1, 3]` |
| 第 5 步（根） | `3`（树根） | `[3, 2]` | `[1, 3]` | `max(3,2)+max(1,3) = 6` | `3 + 3 + 1 = 7` | `[6, 7]` |

根节点收到完整汇报 `[6, 7]`，取两者较大值就是全场最高收益 `7`（选中根节点 `3` 加两个底部叶子 `3` 与 `1`）。整个过程不需要哈希表做记忆化，也没有重复递归，一趟走完干脆利落。

## 两大进阶套路 路径拐弯型与换根 DP

学会了「选与不选」这种状态机树形 DP 后，大厂面试和竞赛里还有两大看家绝活必须装进武器库。

![路径拐弯型树形 DP 中节点内双侧拼接更新全局最优与向上只汇报较优单链的区别](../../../../assets/whiteboard/treeDp-path-bend-zh.jpg)

第一个高频套路是**树上路径拐弯型（二叉树直径 LC 543、最大路径和 LC 124）**。这类题最容易让新手绕晕的地方，在于「**在当前节点内部结算的答案**」和「**汇报给父节点的返回值**」不是同一个东西！

想象一条穿过当前节点 `u` 呈倒 V 字形拐弯的路径，它可以同时把左子树贡献的最大单链 `leftGain`、自己 `val(u)` 以及右子树贡献的最大单链 `rightGain` 串成一条完整路径来刷新全局最大值 `globalMax`。可当 `u` 准备向上汇报给父节点时，因为合法路径绝不能在半路分叉成三叉戟，`u` **只能挑左右较长（或较大）的那一条单链**连同自己打包向上交差！碰到负数节点（如最大路径和）时，如果某侧子树算出来的贡献是负数，果断用 `Math.max(0, gain)` 截断不要它。

第二个压轴神技是**换根 DP（Rerooting DP / 二次扫描法）**，典型代表是 Hard 名题「树中距离之和（LeetCode 834）」，要求一次性算出树中**每一个节点**到其余所有节点的距离总和。

要是傻傻地把 `n` 个节点轮流当根各跑一遍 DFS，总时间直接飙到 $O(n^2)$ 超时。换根 DP 只跑**两趟线性 DFS**就能 $O(n)$ 通吃全场！

第一趟自底向上**后序 DFS**固定以 `0` 为根，算出每个节点 `u` 的子树节点总数 `size[u]` 以及 `0` 号根到全树的总距离 `ans[0]`。

第二趟自顶向下**前序 DFS**把树根沿着边从父节点 `u` 轻轻挪到相邻子节点 `v`。仔细数一数全树 `n` 个节点到新根 `v` 的距离变化，你会发现极其优美的规律：`v` 自己子树里的全部 `size[v]` 个节点离新根都**近了 1 步**，而子树外剩余的 `n - size[v]` 个节点离新根都**远了 1 步**！

$$\text{ans}[v] = \text{ans}[u] - \text{size}[v] + (n - \text{size}[v])$$

仅仅一行 $O(1)$ 算术换根公式，就把原本平方级难题直接压扁成严格线性 $O(n)$！

把树形 DP 三大高频模型做一张速查表对比，以后见题就能秒匹配。

| 树形 DP 模型 | 节点向上汇报什么 | 典型代表题 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- | --- |
| 节点状态选/不选型 | 固定长度状态元组 `[skip, take]` | 打家劫舍 III（LC 337）、监控二叉树（LC 968） | $O(n)$ | $O(h)$ |
| 路径拐弯贡献型 | 向下延伸的**单链**最大长度/权重 | 二叉树直径（LC 543）、最大路径和（LC 124） | $O(n)$ | $O(h)$ |
| 二次扫描换根 DP | 一趟后序算子树 `size`，二趟前序 $O(1)$ 换根 | 树中距离之和（LC 834）、最小高度树心 | $O(n)$ | $O(n)$ |

## 企业级工程里树形 DP 都在驱动什么系统

在真实系统架构里，组织结构、页面组件、语法树和网络拓扑全都是天然的树，树形 DP 每天都在后台悄悄跑着。

第一个极具工程价值的场景是**分布式 CDN 与边缘计算中心机房选址**。当企业骨干网或校园网呈现树形主干拓扑时，架构师需要评估把核心缓存节点部署在哪个机房，能让全网所有终端节点到中心机房的平均通信跳数最小。这正是上面刚学完的「换根 DP 求树中距离之和」，一趟 $O(n)$ 扫描就能给出全拓扑所有候选机房的综合延迟榜单。

第二个前端和客户端工程师天天打交道的场景是**浏览器 DOM 布局计算与组件树渲染更新**。无论是 React 组件树计算虚拟节点子树脏标记，还是 Flexbox 布局引擎自底向上汇总每个子容器的最小宽高、再自顶向下把剩余可用空间分配给子节点（两趟树遍历），本质上就是标准的「后序汇总 + 前序下发」双趟树形 DP 架构。

第三个底层基础设施场景是**编译器抽象语法树（AST）的静态推导与寄存器需求估算**。在编译表达式树时，后端代码生成器会按后序遍历计算 Ershov 数（算完当前子树表达式最少需要几个 CPU 寄存器），通过比较左右子树所需寄存器数量决定先算哪一侧，大幅减少内存溢写指令。

第四个科研与数据科学场景是**生物信息学系统发育树的最大简约法（Fitch / Sankoff 算法）**。演化生物学家根据物种叶子节点的基因序列，利用后序加前序两趟树形 DP，线性推断出整棵演化树上各个祖先节点的基因状态以及最少的突变演化步数。

## 树形 DP、普通 DFS 和 LCA 怎么分清

很多同学把树形 DP 写出来后会忍不住犯嘀咕，这不就是写了个递归 DFS 吗？确实，树形 DP 的**遍历载体**就是 [深度优先搜索（DFS）](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，但思考层次完全不同。

普通树 DFS 只关心把节点走一遍或者带一个标量往下传；[最近公共祖先（LCA）](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 虽然同样利用后序遍历自底向上汇报，但汇报的是「子树里是否包含目标节点」这类结构信号；而树形 DP 是把 [股票 / 状态机 DP](https://algo.codefather.cn/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的多状态转移思想嫁接到树的后序回溯节点上，每次在父节点合并的是**来自所有子树的多维最优化决策状态**。

## 动手实现打家劫舍 III 与换根 DP 树中距离之和

下面两份代码覆盖树形 DP 最核心的一正一反两大能力。第一份用极致精简的后序返回二元组 `[skip, take]` 写出零记忆化开销的打家劫舍 III；第二份直接带你手撕大厂 Hard 级标杆题「树中距离之和（LC 834）」，完整跑通二次扫描换根 DP。

### 1、先写后序状态合并版解决打家劫舍 III（LC 337）

不少新手写 LC 337 时喜欢用「递归加 `HashMap<TreeNode, Integer>` 记忆化」甚至手动跳两层去偷 `node.left.left`，既慢又容易写空指针异常。直接让每个节点返回 `[不偷当前节点的最大值, 偷当前节点的最大值]` 后，每个节点严格只访问一次，代码不到 15 行，优雅又快。

#### 💻 后序状态合并解打家劫舍 III（LC 337，O(n)）

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional, Tuple


class TreeNode:
    def __init__(self, val: int = 0, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right


def rob_tree(root: Optional[TreeNode]) -> int:
    def dfs(node: Optional[TreeNode]) -> Tuple[int, int]:
        if node is None:
            return (0, 0)
        skip_l, take_l = dfs(node.left)
        skip_r, take_r = dfs(node.right)
        skip = max(skip_l, take_l) + max(skip_r, take_r)
        take = node.val + skip_l + skip_r
        return (skip, take)

    return max(dfs(root))


if __name__ == "__main__":
    t1 = TreeNode(3, TreeNode(2, None, TreeNode(3)), TreeNode(3, None, TreeNode(1)))
    assert rob_tree(t1) == 7
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 树形 DP 经典模板：打家劫舍 III（LC 337）
// 后序遍历每个节点向上汇报二元组 [skip, take]（不选当前最大收益，选当前最大收益）
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function robTree(root) {
  function postOrder(node) {
    if (!node) return [0, 0];
    const [skipL, takeL] = postOrder(node.left);
    const [skipR, takeR] = postOrder(node.right);

    // 不偷当前节点：左右孩子各自自由选择较优解
    const skip = Math.max(skipL, takeL) + Math.max(skipR, takeR);
    // 偷当前节点：左右孩子都不能偷，只能叠加 skipL 与 skipR
    const take = node.val + skipL + skipR;
    return [skip, take];
  }

  const [skipRoot, takeRoot] = postOrder(root);
  return Math.max(skipRoot, takeRoot);
}

// 构造测试树 1：[3, 2, 3, null, 3, null, 1] -> 最优 3 + 3 + 1 = 7
const tree1 = new TreeNode(
  3,
  new TreeNode(2, null, new TreeNode(3)),
  new TreeNode(3, null, new TreeNode(1))
);
// 构造测试树 2：[3, 4, 5, 1, 3, null, 1] -> 最优 4 + 5 = 9
const tree2 = new TreeNode(
  3,
  new TreeNode(4, new TreeNode(1), new TreeNode(3)),
  new TreeNode(5, null, new TreeNode(1))
);

console.log("测试树 1 最高收益:", robTree(tree1));
console.log("测试树 2 最高收益:", robTree(tree2));

const ok = robTree(tree1) === 7 && robTree(tree2) === 9 && robTree(null) === 0;
console.log(ok ? "✅ 后序状态合并树形 DP（打家劫舍 III）全部自测通过" : "❌ 自测失败，请检查后序转移方程");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class TreeNode {
  constructor(
    public val: number,
    public left: TreeNode | null = null,
    public right: TreeNode | null = null
  ) {}
}

export function robTree(root: TreeNode | null): number {
  const dfs = (node: TreeNode | null): [number, number] => {
    if (!node) return [0, 0];
    const [skipL, takeL] = dfs(node.left);
    const [skipR, takeR] = dfs(node.right);
    const skip = Math.max(skipL, takeL) + Math.max(skipR, takeR);
    const take = node.val + skipL + skipR;
    return [skip, take];
  };
  const [skipRoot, takeRoot] = dfs(root);
  return Math.max(skipRoot, takeRoot);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class HouseRobberTreeDP {
    public static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int val) { this.val = val; }
    }

    public static int rob(TreeNode root) {
        int[] res = dfs(root);
        return Math.max(res[0], res[1]);
    }

    private static int[] dfs(TreeNode node) {
        if (node == null) return new int[]{0, 0};
        int[] left = dfs(node.left);
        int[] right = dfs(node.right);
        int skip = Math.max(left[0], left[1]) + Math.max(right[0], right[1]);
        int take = node.val + left[0] + right[0];
        return new int[]{skip, take};
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

static std::pair<int, int> dfsRob(TreeNode* node) {
    if (!node) return {0, 0};
    auto [skipL, takeL] = dfsRob(node->left);
    auto [skipR, takeR] = dfsRob(node->right);
    int skip = std::max(skipL, takeL) + std::max(skipR, takeR);
    int take = node->val + skipL + skipR;
    return {skip, take};
}

int robTree(TreeNode* root) {
    auto [skip, take] = dfsRob(root);
    return std::max(skip, take);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func robTree(root *TreeNode) int {
	var dfs func(node *TreeNode) (skip, take int)
	dfs = func(node *TreeNode) (int, int) {
		if node == nil {
			return 0, 0
		}
		skipL, takeL := dfs(node.Left)
		skipR, takeR := dfs(node.Right)
		bestL := skipL
		if takeL > bestL {
			bestL = takeL
		}
		bestR := skipR
		if takeR > bestR {
			bestR = takeR
		}
		return bestL + bestR, node.Val + skipL + skipR
	}
	s, t := dfs(root)
	if t > s {
		return t
	}
	return s
}
```

</details>


吃透单趟后序汇报后，接下来我们挑战需要「自底向上汇总 + 自顶向下换根」双剑合璧的换根 DP。

### 2、再升级成二次扫描换根 DP 攻克树中距离之和（LC 834）

这道题给的是无向树边列表 `edges`，记得用 [邻接表](https://algo.codefather.cn/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 建双向边，并在两次 DFS 时传入 `parent` 参数防止沿着无向边走回父节点死循环。看清第二次前序 DFS 里那行 `ans[v] = ans[u] - size[v] + (n - size[v])`，你就会明白换根 DP 的精妙之处。

![换根 DP 将树根从父节点 u 挪到子节点 v 时子树内全近 1 步而子树外全远 1 步](../../../../assets/whiteboard/treeDp-rerooting-shift-zh.jpg)

#### 💻 二次扫描换根 DP 解树中距离之和（LC 834，O(n)）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List


def sum_of_distances_in_tree(n: int, edges: List[List[int]]) -> List[int]:
    graph: List[List[int]] = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)

    size = [1] * n
    ans = [0] * n

    def post_order(u: int, parent: int, depth: int) -> None:
        ans[0] += depth
        for v in graph[u]:
            if v == parent:
                continue
            post_order(v, u, depth + 1)
            size[u] += size[v]

    def reroot(u: int, parent: int) -> None:
        for v in graph[u]:
            if v == parent:
                continue
            ans[v] = ans[u] - size[v] + (n - size[v])
            reroot(v, u)

    post_order(0, -1, 0)
    reroot(0, -1)
    return ans


if __name__ == "__main__":
    assert sum_of_distances_in_tree(6, [[0, 1], [0, 2], [2, 3], [2, 4], [2, 5]]) == [8, 12, 6, 10, 10, 10]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 换根 DP（二次扫描法）：一次性求出树中每个节点到其余所有节点的距离之和（LC 834）
function sumOfDistancesInTree(n, edges) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const size = new Array(n).fill(1); // size[u]：以 0 为根时，u 子树的节点总数
  const ans = new Array(n).fill(0);

  // 第一趟后序 DFS：算出每个节点的子树大小 size[u] 以及根节点 0 的总距离 ans[0]
  function postOrder(u, parent, depth) {
    ans[0] += depth;
    for (const v of graph[u]) {
      if (v === parent) continue;
      postOrder(v, u, depth + 1);
      size[u] += size[v];
    }
  }

  // 第二趟前序 DFS：把根从父节点 u 挪到子节点 v，O(1) 换根推导 ans[v]
  function reroot(u, parent) {
    for (const v of graph[u]) {
      if (v === parent) continue;
      ans[v] = ans[u] - size[v] + (n - size[v]);
      reroot(v, u);
    }
  }

  postOrder(0, -1, 0);
  reroot(0, -1);
  return ans;
}

// 运行演示与自测校验
const res6 = sumOfDistancesInTree(6, [
  [0, 1],
  [0, 2],
  [2, 3],
  [2, 4],
  [2, 5],
]);
const res1 = sumOfDistancesInTree(1, []);
const res2 = sumOfDistancesInTree(2, [[1, 0]]);
console.log("6 节点树各节点总距离:", JSON.stringify(res6));

const ok =
  JSON.stringify(res6) === JSON.stringify([8, 12, 6, 10, 10, 10]) &&
  JSON.stringify(res1) === JSON.stringify([0]) &&
  JSON.stringify(res2) === JSON.stringify([1, 1]);
console.log(ok ? "✅ 二次扫描换根 DP（LC 834）全部自测通过" : "❌ 自测失败，请检查换根公式与 parent 判重");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function sumOfDistancesInTree(n: number, edges: number[][]): number[] {
  const graph: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const size = new Array<number>(n).fill(1);
  const ans = new Array<number>(n).fill(0);

  const postOrder = (u: number, parent: number, depth: number): void => {
    ans[0] += depth;
    for (const v of graph[u]) {
      if (v === parent) continue;
      postOrder(v, u, depth + 1);
      size[u] += size[v];
    }
  };

  const reroot = (u: number, parent: number): void => {
    for (const v of graph[u]) {
      if (v === parent) continue;
      ans[v] = ans[u] - size[v] + (n - size[v]);
      reroot(v, u);
    }
  };

  postOrder(0, -1, 0);
  reroot(0, -1);
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class RerootingTreeDP {
    private static List<List<Integer>> graph;
    private static int[] size, ans;
    private static int N;

    public static int[] sumOfDistancesInTree(int n, int[][] edges) {
        N = n;
        graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        for (int[] e : edges) {
            graph.get(e[0]).add(e[1]);
            graph.get(e[1]).add(e[0]);
        }
        size = new int[n];
        Arrays.fill(size, 1);
        ans = new int[n];

        postOrder(0, -1, 0);
        reroot(0, -1);
        return ans;
    }

    private static void postOrder(int u, int parent, int depth) {
        ans[0] += depth;
        for (int v : graph.get(u)) {
            if (v == parent) continue;
            postOrder(v, u, depth + 1);
            size[u] += size[v];
        }
    }

    private static void reroot(int u, int parent) {
        for (int v : graph.get(u)) {
            if (v == parent) continue;
            ans[v] = ans[u] - size[v] + (N - size[v]);
            reroot(v, u);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <functional>
#include <vector>

std::vector<int> sumOfDistancesInTree(int n, const std::vector<std::vector<int>>& edges) {
    std::vector<std::vector<int>> graph(n);
    for (const auto& e : edges) {
        graph[e[0]].push_back(e[1]);
        graph[e[1]].push_back(e[0]);
    }

    std::vector<int> size(n, 1), ans(n, 0);

    std::function<void(int, int, int)> postOrder = [&](int u, int parent, int depth) {
        ans[0] += depth;
        for (int v : graph[u]) {
            if (v == parent) continue;
            postOrder(v, u, depth + 1);
            size[u] += size[v];
        }
    };

    std::function<void(int, int)> reroot = [&](int u, int parent) {
        for (int v : graph[u]) {
            if (v == parent) continue;
            ans[v] = ans[u] - size[v] + (n - size[v]);
            reroot(v, u);
        }
    };

    postOrder(0, -1, 0);
    reroot(0, -1);
    return ans;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func sumOfDistancesInTree(n int, edges [][]int) []int {
	graph := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		graph[u] = append(graph[u], v)
		graph[v] = append(graph[v], u)
	}
	size := make([]int, n)
	for i := range size {
		size[i] = 1
	}
	ans := make([]int, n)

	var postOrder func(u, parent, depth int)
	postOrder = func(u, parent, depth int) {
		ans[0] += depth
		for _, v := range graph[u] {
			if v == parent {
				continue
			}
			postOrder(v, u, depth+1)
			size[u] += size[v]
		}
	}

	var reroot func(u, parent int)
	reroot = func(u, parent int) {
		for _, v := range graph[u] {
			if v == parent {
				continue
			}
			ans[v] = ans[u] - size[v] + (n - size[v])
			reroot(v, u)
		}
	}

	postOrder(0, -1, 0)
	reroot(0, -1)
	return ans
}
```

</details>


点击「运行代码」看看 6 节点树一次线性算出全部 6 个节点距离之和 `[8, 12, 6, 10, 10, 10]`，再拿暴力逐点算的结果做交叉校验，彻底建立换根自信。

## 常见衍生变种与下一步学习路线

树形 DP 家族还有三个极具区分度的高频变种。

第一种是**三状态树形 DP（监控二叉树 LC 968）**。每个节点拆成「未覆盖」「已覆盖无相机」「已装相机」三种状态，后序向上汇报三个数字，把树上最小支配集问题压进 $O(n)$。

第二种是**树上背包 DP**（例如选修先修课学分最大化）。父节点把每棵子树当成「分组背包里的一组物品」，在合并子树状态时套用 [0-1 背包问题](https://algo.codefather.cn/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的倒序容量循环，如果按当前已合并子树大小上下界剪枝，整棵树合并总复杂度能神奇地压到 $O(nK)$！

第三种是**无向多叉树求树的直径**。既可以用两次 BFS/DFS 找最远端点，也可以用树形 DP 对每个节点维护「最长的两条向下子树链 `max1 + max2`」一趟后序直接刷新全局直径，而且树形 DP 版天然支持**负权边**（两次 BFS 遇到负权边会失效！）。

学完树形 DP 后，推荐趁热沿着这条路线实战检验。

第一步直接攻克两道站内超高频真题，先用 [二叉树的直径](https://algo.codefather.cn/problems/543-diameter-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练手单链汇报与拐弯刷新全局解，再挑战 [二叉树中的最大路径和](https://algo.codefather.cn/problems/124-binary-tree-maximum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 掌握负数子树截断细节。

第二步回看 [最近公共祖先（LCA）](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固后序信息汇总手感，接着就去解锁动态规划专题的终极武器 [状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)！

## 配套 LeetCode 真题

- [#337 打家劫舍 III](https://leetcode.cn/problems/house-robber-iii/) (Medium)
- [#124 二叉树中的最大路径和](https://leetcode.cn/problems/binary-tree-maximum-path-sum/) (Hard)
- [#543 二叉树的直径](https://leetcode.cn/problems/diameter-of-binary-tree/) (Easy)
- [#834 树中距离之和](https://leetcode.cn/problems/sum-of-distances-in-tree/) (Hard)
- [#968 监控二叉树](https://leetcode.cn/problems/binary-tree-cameras/) (Hard)

## 常见问题 (FAQ)

**Q: 写树形 DP 时，怎么快速确定递归函数应该返回几个状态值？**

盯着「父节点和子节点之间的约束关系」看就行！如果父节点决策只依赖子树的单个极值（如直径、最大路径和），返回 1 个数字；如果存在相邻选/不选互斥（打家劫舍 III），返回 2 个数字 [skip, take]；如果像监控二叉树那样节点本身有被子覆盖、被父覆盖、装相机三种身份，就返回 3 个数字。

**Q: 什么样的题目特征能让我一眼认出应该用「换根 DP」？**

只要同时出现两个特征基本就能锁定，一是题目给了一棵无根树（通常给 n 个节点和 n - 1 条无向边），二是要求对「树里的每一个节点分别当作树根」算出某种全局统计量（如总距离和、最远节点距离、需要反转的最少有向边数），且 n 高达 10⁴ 甚至 10⁵ 导致逐点跑 DFS 的 O(n²) 必然超时。

**Q: 在极度退化成一条长链的树（比如 10⁵ 个节点连成一根直线）上写递归树形 DP 会不会爆栈？**

会的！JavaScript、Python 和 Java 默认调用栈深度通常在几千到一万层左右，遇到十万级链状退化树极易触发 StackOverflowError。在工程或严格竞赛环境遇到大 n 树时，可以先用 BFS/显式栈求出拓扑序（父节点在前、子节点在后），再把顺序倒过来迭代自底向上算树形 DP，空间仍是 O(n) 且绝对不会爆栈。

**Q: 打家劫舍 III 用「递归 + 哈希表记忆化」和「后序返回 [skip, take] 二元组」有什么差别？**

记忆化版本在每个节点里还要去访问孙子节点（node.left.left 等），不仅代码分支繁琐，还要额外维护哈希表占 O(n) 堆内存和哈希计算开销；后序返回 [skip, take] 二元组把选择逻辑直接下沉到直接父子边上，不需要哈希表、每个节点严格只踩一次，速度和内存全面胜出。

**Q: 求多叉树的直径时，什么时候该用两次 BFS，什么时候必须改用树形 DP？**

当树上所有边权均为正数（或无权边）时，两次 BFS 非常简洁直观，且顺带就能拿到直径的两个具体端点；但只要边权里允许出现负数，两次 BFS 找最远端点的性质就会立刻失效，此时必须使用树形 DP，在每个节点维护最长和次长两条向下单链来求解。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
