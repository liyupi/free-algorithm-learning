# Tree DP (树形 DP)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/dp/treeDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tree DP runs dynamic programming directly over hierarchical tree structures. Because trees are cycle-free and every subtree forms an independent subproblem, post-order DFS aggregates state summaries from children up to their parent in a single linear O(n) pass using O(h) recursion stack space.

It cleanly solves iconic interview classics including House Robber III, Binary Tree Diameter, and Binary Tree Maximum Path Sum—and when a problem asks for an answer rooted at every single node, adding a second top-down Rerooting pass cuts O(n²) brute force straight down to O(n).

Real-world engineering relies on bottom-up tree DP for CDN hub placement, browser DOM layout calculation, compiler AST static analysis, and phylogenetic evolutionary parsimony.

Hold onto one guiding question whenever designing a Tree DP: what small tuple of numbers must each child report upward to its parent? Answer that cleanly, and the post-order code writes itself.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Dynamic Programming | `O(n)` | `O(h)` | `O(n)` |

![Tree DP Whiteboard Diagram](../../../../assets/whiteboard/treeDp-en.jpg)

## Understanding Tree DP Through a Company Party Hierarchy

Imagine planning a company party whose reporting structure forms a tree. Every employee has a fun score, with one hilarious rule: **a direct manager and their direct report cannot both perform on stage**.

Unlike arrays, a tree has no flat left-to-right index order. Instead, let every leaf employee report two numbers up to their manager: the best total score for their subtree if they **skip** performing (`skip`), and the best total score if they **take** the stage (`take`).

Once a manager collects `[skip, take]` from every direct report, computing their own summary is immediate:
- If the manager **takes** the stage, every child must skip: `take(u) = val(u) + sum(skip(v))`.
- If the manager **skips**, each child freely chooses its better option: `skip(u) = sum(max(skip(v), take(v)))`.

$$\text{skip}(u) = \sum_{v \in \text{children}(u)} \max\big(\text{skip}(v), \; \text{take}(v)\big), \qquad \text{take}(u) = \text{val}(u) + \sum_{v \in \text{children}(u)} \text{skip}(v)$$

**That is the essence of Tree DP: post-order DFS solves every child subtree first, merges their state summaries at the parent, and returns a compact state tuple upward in strict $O(n)$ time and $O(h)$ stack space.**

## Post-Order Trace on a 5-Node House Robber III Tree

Let's trace LC 337 on root `3`, left child `2` (with right leaf `3`), and right child `3` (with right leaf `1`):

| Visit Order | Node | Left `[skip, take]` | Right `[skip, take]` | `skip` | `take` | Returned Tuple |
| --- | --- | --- | --- | --- | --- | --- |
| 1 (leaf) | `3` | `[0, 0]` | `[0, 0]` | `0` | `3` | `[0, 3]` |
| 2 | `2` | `[0, 0]` | `[0, 3]` | `3` | `2` | `[3, 2]` |
| 3 (leaf) | `1` | `[0, 0]` | `[0, 0]` | `0` | `1` | `[0, 1]` |
| 4 | `3` | `[0, 0]` | `[0, 1]` | `1` | `3` | `[1, 3]` |
| 5 (root) | `3` | `[3, 2]` | `[1, 3]` | `3 + 3 = 6` | `3 + 3 + 1 = 7` | `[6, 7]` |

Taking `max(6, 7) = 7` solves the entire tree in one zero-overhead traversal.

## Two Signature Extensions Path Bending & Rerooting DP

**Path-bending problems** (Binary Tree Diameter LC 543, Max Path Sum LC 124) separate two quantities: an **inverted-V path through `u`** combines both left and right branches to update `globalMax`, while the value **returned to `u`'s parent** may only pick the single best downward branch (since paths cannot fork). Clamp negative child gains with `Math.max(0, gain)`.

![Distinguishing the inverted-V global path update from the single downward branch returned to the parent](../../../../assets/whiteboard/treeDp-path-bend-en.jpg)

**Rerooting DP (Two-Pass Tree DP)** solves problems asking for the answer rooted at **every** node (such as Sum of Distances in Tree, LC 834) in $O(n)$ instead of $O(n^2)$. Pass 1 (post-order) roots the tree at `0` to compute every subtree size `size[u]` and `ans[0]`. Pass 2 (pre-order) slides the root along edge `u -> v`: all `size[v]` nodes inside `v`'s subtree move 1 step closer, while all `n - size[v]` outside nodes move 1 step farther:

$$\text{ans}[v] = \text{ans}[u] - \text{size}[v] + (n - \text{size}[v])$$

| Tree DP Family | Child Return Value | Classic Problems | Time | Space |
| --- | --- | --- | --- | --- |
| Node State Tuple | `[skip, take]` (or 3 states) | House Robber III (LC 337), Binary Tree Cameras (LC 968) | $O(n)$ | $O(h)$ |
| Path Bending | Single downward branch gain | Diameter (LC 543), Max Path Sum (LC 124) | $O(n)$ | $O(h)$ |
| Two-Pass Rerooting | Subtree `size` + $O(1)$ root shift | Sum of Distances in Tree (LC 834) | $O(n)$ | $O(n)$ |

## Real-World Engineering Scenarios Powered by Tree DP

**CDN & network hub placement** runs Rerooting DP over tree-shaped backbones to rank every candidate node by total client hop latency in $O(n)$.

**Browser DOM layout & UI reconciliation** aggregates minimum child dimensions bottom-up (post-order) and distributes remaining flex space top-down (pre-order).

**Compiler AST register allocation (Ershov numbers)** computes minimum registers per expression subtree bottom-up to pick evaluation order and cut stack spills.

**Bioinformatics phylogenetic parsimony (Fitch / Sankoff algorithms)** uses bottom-up and top-down tree DP passes to reconstruct ancestral DNA states with minimum mutations.

## Tree DP vs. Plain DFS and LCA

Tree DP travels on top of [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and shares the bottom-up rhythm of [Binary Tree Traversals](https://algo.codefather.cn/en/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [LCA](https://algo.codefather.cn/en/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), yet embeds multi-state optimization recurrences directly into each post-order merge—bringing [State-Machine DP](https://algo.codefather.cn/en/algorithms/dp/stateMachineDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) onto hierarchical structures.

## Build House Robber III, Then Master Rerooting DP (LC 834)

### 1. Post-Order State Merge for House Robber III (LC 337)

Returning `[skip, take]` cleanly visits every node once with zero HashMap memoization overhead.

#### 💻 Post-Order Tree DP: House Robber III (LC 337, O(n))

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


### 2. Two-Pass Rerooting DP for Sum of Distances in Tree (LC 834)

Build an undirected [Adjacency List](https://algo.codefather.cn/en/data/graph/adjacencyList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), pass `parent` to prevent backtracking across undirected edges, compute `size` and `ans[0]` in Pass 1, and shift the root in $O(1)$ per edge during Pass 2.

![Rerooting DP shifting root from u to v: subtree v moves 1 step closer while all outside nodes move 1 step farther](../../../../assets/whiteboard/treeDp-rerooting-shift-en.jpg)

#### 💻 Two-Pass Rerooting DP: Sum of Distances in Tree (LC 834, O(n))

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


## Variants and What to Learn Next

Explore **3-state Binary Tree Cameras (LC 968)**, **Tree Knapsack DP** (merging child subtrees like grouped [0-1 Knapsack](https://algo.codefather.cn/en/algorithms/dp/knapsack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), and **negative-weight tree diameter** where Tree DP handles negative edges that break two-BFS diameter algorithms.

Next steps:
1. Solve [Diameter of Binary Tree](https://algo.codefather.cn/en/problems/543-diameter-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Binary Tree Maximum Path Sum](https://algo.codefather.cn/en/problems/124-binary-tree-maximum-path-sum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Level up to the final DP powerhouse: [Bitmask DP](https://algo.codefather.cn/en/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#337 House Robber III](https://leetcode.com/problems/house-robber-iii/) (Medium)
- [#124 Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) (Hard)
- [#543 Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) (Easy)
- [#834 Sum of Distances in Tree](https://leetcode.com/problems/sum-of-distances-in-tree/) (Hard)
- [#968 Binary Tree Cameras](https://leetcode.com/problems/binary-tree-cameras/) (Hard)

## Frequently Asked Questions

**Q: How do I decide how many state values a Tree DP DFS function should return?**

Look strictly at parent-child constraints: single branch gain needs 1 number (Diameter / Max Path Sum), select/skip exclusion needs 2 numbers (House Robber III), and cover/camera status needs 3 numbers (LC 968).

**Q: What problem clues immediately tell me to use Rerooting DP?**

Two classic signals: an unrooted tree (n nodes, n - 1 edges) with n up to 10⁴–10⁵, asking for an aggregate metric computed with every node treated as the root.

**Q: Can recursive Tree DP overflow the call stack on a skewed 10⁵-node chain tree?**

Yes! Default call stacks in JS, Python, and Java can overflow on 10⁵-deep chains. In production, collect a BFS/iterative-stack ordering first and iterate backward bottom-up for zero recursion-stack risk.

**Q: What is the difference between HashMap memoization and returning [skip, take] in House Robber III?**

Memoization reaches down to grandchildren and pays O(n) HashMap overhead. Returning [skip, take] only touches direct children, visits every node once, and uses only O(h) stack space.

**Q: When finding a tree's diameter, when should I use two BFS passes vs. Tree DP?**

Two BFS passes work cleanly on unweighted or positive-weighted trees and expose the exact endpoints. Once negative edge weights exist, two-BFS fails and Tree DP tracking top-two downward branches is mandatory.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
