# 最近公共祖先（LCA） (Lowest Common Ancestor (LCA))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

最近公共祖先（Lowest Common Ancestor，简称 LCA）指的是在一棵有根树里，同时拥有两个目标节点作为后代、且深度最深（离它们最近）的那个共同祖先节点，节点本身也可以算作自己的祖先。

它最核心的解法分为两条路线，单次查询靠自底向上的后序递归在 O(n) 内一次扫出，面对百万次高频在线查询则靠二进制倍增预处理把单次查询压到 O(log n)。

平时敲 Git 合并分支找共同基线、浏览器算两个 DOM 元素的最小公共容器、TypeScript 推导联合对象的共同父类，背后都在跑 LCA。新手最该记住的直觉是「从两个节点各自往树根爬，第一次碰头的分叉口就是答案」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(n)` | `O(h)` | `O(n)` |

![最近公共祖先（LCA） Whiteboard Diagram](../../../../assets/whiteboard/lca-zh.jpg)

## 从公司汇报线看懂最近公共祖先

鱼厂里前端组的同学 `p` 和小程序组的同学 `q` 要联合上线一个跨端功能，需要找一位同时管着这两条线的「最小直属老大」拍板定案。

大老板鱼皮当然同时管着全公司，确实是两人的公共上级，可芝麻大点联调需求都跑去麻烦 CEO 显然绕太远了。如果让两位同学从各自工位出发，沿着汇报关系一路往上找，**两人路线第一次汇合的那位技术总监，就是最近公共祖先（LCA）**。

![从 p 和 q 一路向上追溯首次相遇的分叉点就是 LCA](../../../../assets/whiteboard/lca-zh.jpg)

对照上面这张经典二叉树看一眼，节点 `3` 和节点 `5` 都是 `6` 和 `4` 的公共祖先，可节点 `5` 的深度比 `3` 更深、离 `6` 和 `4` 更近，因此 `LCA(6, 4) = 5`。

定义里还有一条容易漏掉的小规矩，**一个节点也可以算作它自己的祖先**。比如在这棵树里查 `LCA(5, 4)`，节点 `4` 本身就在节点 `5` 的子树下面，节点 `5` 同时管着 `5` 自己和 `4`，所以答案直接就是 `5`。

## 自底向上后序递归的精妙之处

很多同学第一次做 LeetCode 236 题时，会很自然地想到一个朴素办法，先用哈希表把每个节点的父指针存下来，把 `p` 一路爬到根的所有祖先塞进集合，再让 `q` 往上爬，第一个撞进集合里的节点就是 LCA。这套哈希表思路完全正确，耗时 $O(n)$，只是需要额外开一张 $O(n)$ 的父节点表。

到了大厂面试现场，面试官真正想看你写出来的，是那段仅仅六七行、不用额外哈希表的**后序递归神技**。

![后序递归自底向上透传返回值找到分叉节点 5](../../../../assets/whiteboard/lca-postorder-zh.jpg)

我们跟着上面这张返回值冒泡图，彻底看透每一行代码在干嘛。把函数 `lowestCommonAncestor(root, p, q)` 的任务定义得清清楚楚，也就是「在以 `root` 为根的这棵子树里找 `p` 或 `q`，找到谁就把谁汇报上去，如果两边都找到了，就把当前分叉口自己汇报上去，什么都没找到就返回 `null`」。

1. 递归一路扎进左下角节点 `6`，撞上目标 `p`，节点 `6` 立刻向上汇报「返回 `6`」。
2. 右边分支扎到节点 `7` 没找到任何目标，返回 `null`；扎到节点 `4` 撞上目标 `q`，立刻向上汇报「返回 `4`」。
3. 节点 `2` 收集完左右情报，左边是 `null`、右边是 `4`，于是老老实实把非空的 `4` 往上透传给父节点 `5`。
4. 关键一刻发生在节点 `5`！它的左子树汇报回来了 `6`，右子树汇报回来了 `4`，**左右返回值同时不为空，说明 `p` 和 `q` 恰好一左一右分居在 `5` 的两侧**，节点 `5` 当场就能拍板宣布「我就是最近公共祖先」，然后把 `5` 一路往上透传到根节点 `3`。
5. 根节点 `3` 的右子树 `1` 里面空空如也返回 `null`，于是 `3` 原封不动把左子树传上来的 `5` 作为最终答案交出去。

看到这里，爱动脑筋的同学一定会冒出一个灵魂追问。如果 `q` 本身就藏在 `p` 的子树下面（比如查 `LCA(5, 4)`），代码刚碰到 `root === p`（节点 `5`）就直接 `return root` 停下来了，压根没继续往下搜 `4`，这难道不会出错吗？

**前提只要保证 `p` 和 `q` 确实都存在于这棵树里，提前返回恰恰百分百正确！**你想想，既然程序已经找到了 `5`，节点 `4` 要么藏在 `5` 的子树里面（那答案本来就是 `5`），要么躲在树的其他分支里（那等回到更高层分叉节点时，另一边会把 `4` 汇报上来，高层分叉点会把两个非空结果拦下来宣布自己是真正的 LCA）。这一步提前剪枝既省了时间，又把代码压缩到了极致。

## 如果是二叉搜索树和百万次查询怎么提速

刚才的后序递归适合任意普通二叉树，单次查询需要扫遍整棵树耗时 $O(n)$。可一旦换了两种更具体的工程条件，我们手里还有两把快得多的加速武器。

![二进制倍增按 2^k 步长快速上跳对齐深度并汇合于 LCA](../../../../assets/whiteboard/lca-binary-lifting-zh.jpg)

第一种特殊情况是 [二叉搜索树（BST）](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。因为 BST 满足「左子树全小、右子树全大」，站在当前节点 `curr` 只需要比对数值大小。如果 `p` 和 `q` 都比 `curr` 小，答案一定在左子树，直接往左拐；如果都比 `curr` 大，答案一定在右子树，直接往右拐；**一旦发现一个比 `curr` 小、一个比 `curr` 大（或者刚好踩中其中一个），当下站着的 `curr` 就是分叉口 LCA**。用一个小 `while` 循环就能跑完，时间复杂度压到 $O(h)$，额外空间直接降到 $O(1)$。

第二种场景是工程和竞赛里的高频在线查询。想象一棵拥有 10 万个节点的树，线上服务每秒要发起 50 万次任意两点 `LCA(u, v)` 查询。每次都跑一遍 $O(n)$ 后序遍历，服务器当场就扛不住了。

破解办法叫**二进制倍增（Binary Lifting）**，思路特别像查高速路里程表。既然一步一步往父节点爬太慢，我们在预处理阶段干脆给每个节点 `u` 建一张跳跃表 `up[u][k]`，记录「从 `u` 往上跳 $2^k$ 步会落在哪个祖先节点上」。表里的状态转移方程只有一行：

$$\text{up}[u][k] = \text{up}[\,\text{up}[u][k - 1]\,][k - 1]$$

意思特别直白，想从 `u` 往上跳 4 步，只要先跳 2 步落到中转站，再从那个中转站跳 2 步就到了！

查询 `LCA(u, v)` 时分两步走。第一步先看谁更深，比如 `u` 在第 6 层、`v` 在第 2 层，深度差 `4` 拆成二进制就是 $2^2$，`u` 一步大跳 4 层瞬间和 `v` 对齐到同一高度。第二步如果此时还没重合，就让 `u` 和 `v` 从最大步长往最小步长试探着同步往上跳，**只要跳完还没撞到一起就放心跳，撞到一起说明跳过了头就不跳**。循环结束时两人正好并排停在 LCA 的正下方，再一起往上迈出 1 步（`up[u][0]`）就精准落在 LCA 身上。

预处理花 $O(n \log n)$ 建好这张表之后，哪怕面对一百万次在线查询，每一次都能稳稳在 $O(\log n)$ 内给出答案。顺手还能解锁一个高频树上距离公式，任意两节点 `u` 和 `v` 之间的最短路径边数等于：

$$\text{dist}(u, v) = \text{depth}[u] + \text{depth}[v] - 2 \times \text{depth}[\text{LCA}(u, v)]$$

我们把四种常见 LCA 解法并排对比，选型一目了然。

| 解法方案 | 预处理耗时 | 单次查询时间 | 额外空间 | 适用场景 |
| --- | --- | --- | --- | --- |
| 父指针哈希表追溯 | $O(n)$ | $O(h)$ | $O(n)$ | 直观易懂，节点自带 parent 指针时零额外遍历 |
| 普通二叉树后序递归 | 无 | $O(n)$ | $O(h)$ | 单次查询标准解，LC 236 面试最推荐 |
| 二叉搜索树（BST）迭代 | 无 | $O(h)$ | $O(1)$ | 利用 BST 大小性质直接剪枝，LC 235 最优解 |
| 二进制倍增（Binary Lifting） | $O(n \log n)$ | $O(\log n)$ | $O(n \log n)$ | 静态大树面对海量高频在线 LCA 与树上距离查询 |

## 真实工程里 LCA 藏在哪里

LCA 听着像一道纯算法竞赛题，其实你每天写代码和提交版本时几乎都在依赖它。

写工程代码最常见的场景就是 **`git merge-base` 三方合并**。当你和同事从主干切出两条开发分支各自改了一堆代码，准备合并时，Git 会顺着提交历史图寻找两条分支的最近公共祖先提交（Base Commit）。只有精准揪出这个分叉基线，Git 才能算清「哪几行是你改的、哪几行是同事改的、哪几行两边同时改了需要报冲突」。

在前端浏览器和富文本编辑器里，DOM 树天天要做选区计算。当你在网页上用鼠标从某个段落文字一路拖选到另一块代码块时，浏览器必须迅速找到包裹起点元素和终点元素的**最小公共 DOM 容器节点**（`Range.commonAncestorContainer`），用来界定复制范围和样式作用边界。

到了编程语言编译器和静态类型检查器（比如 TypeScript、Java 和 Kotlin），当你写下 `const pets = [new Cat(), new Dog()]` 时，类型推导引擎会在类继承树里计算 `Cat` 和 `Dog` 的 LCA，自动把数组元素类型推断为它们最近的共同父类 `Animal`，而不会粗暴地直接退化成顶层基类 `Object`。

在大规模物流路由和网络拓扑分析系统里，把树状骨干网做一次二进制倍增预处理，就能用 `depth[u] + depth[v] - 2 * depth[lca]` 在微秒级算清任意两台路由器之间的最小跳数和必经汇聚节点。

## 动手实现后序 LCA、BST 剪枝与二进制倍增

下面两套代码工坊由浅入深带你全部敲通。第一份涵盖面试必考的普通二叉树后序递归 LCA 以及 BST $O(1)$ 空间迭代 LCA，并同时验证了「分居两侧」和「互为祖孙」两种核心场景；第二份带你完整写出二进制倍增预处理表、$O(\log n)$ 在线查询以及树上两点距离计算。

### 1、普通二叉树后序 LCA 与 BST 迭代 LCA

仔细体会 `lcaBinaryTree` 里那短短几行是如何靠后序冒泡同时搞定两种情况的，再对比 `lcaBST` 如何不占栈空间一路向下剪枝。

#### 💻 普通二叉树后序 LCA 与 BST 迭代 LCA

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def lca_binary_tree(root: Optional[TreeNode], p: TreeNode, q: TreeNode) -> Optional[TreeNode]:
    if not root or root is p or root is q:
        return root
    left = lca_binary_tree(root.left, p, q)
    right = lca_binary_tree(root.right, p, q)
    if left and right:
        return root
    return left or right

def lca_bst(root: Optional[TreeNode], p_val: int, q_val: int) -> Optional[TreeNode]:
    curr = root
    while curr:
        if p_val < curr.val and q_val < curr.val:
            curr = curr.left
        elif p_val > curr.val and q_val > curr.val:
            curr = curr.right
        else:
            return curr
    return None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// 1. 普通二叉树后序递归 LCA（LC 236）
function lcaBinaryTree(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lcaBinaryTree(root.left, p, q);
  const right = lcaBinaryTree(root.right, p, q);
  if (left && right) return root; // p 与 q 分居两侧，当前节点即 LCA
  return left || right;           // 将非空一侧的线索一路透传向上
}

// 2. 二叉搜索树迭代 LCA（LC 235，空间 O(1)）
function lcaBST(root, pVal, qVal) {
  let curr = root;
  while (curr) {
    if (pVal < curr.val && qVal < curr.val) curr = curr.left;
    else if (pVal > curr.val && qVal > curr.val) curr = curr.right;
    else return curr; // 出现分叉或命中目标，立即锁定 LCA
  }
  return null;
}

// 构造 LC 236 示例树: 3 -> (5 -> (6, 2 -> (7, 4)), 1 -> (0, 8))
const n6 = new TreeNode(6), n7 = new TreeNode(7), n4 = new TreeNode(4);
const n2 = new TreeNode(2, n7, n4);
const n5 = new TreeNode(5, n6, n2);
const n1 = new TreeNode(1, new TreeNode(0), new TreeNode(8));
const root = new TreeNode(3, n5, n1);

const ans1 = lcaBinaryTree(root, n6, n4); // 分居两侧 -> 5
const ans2 = lcaBinaryTree(root, n5, n4); // 互为祖孙 -> 5
const ans3 = lcaBinaryTree(root, n6, n1); // 跨根节点 -> 3

// 构造 BST: 20 -> (10 -> (5, 15), 30)
const bst = new TreeNode(20, new TreeNode(10, new TreeNode(5), new TreeNode(15)), new TreeNode(30));
const ansBst = lcaBST(bst, 5, 15);

console.log("LCA(6,4):", ans1.val, "LCA(5,4):", ans2.val, "LCA(6,1):", ans3.val, "BST LCA(5,15):", ansBst.val);
console.log(
  ans1.val === 5 && ans2.val === 5 && ans3.val === 3 && ansBst.val === 10
    ? "✅ 二叉树后序 LCA 与 BST 迭代 LCA 校验全部通过"
    : "❌ LCA 结果异常"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TreeNode {
  constructor(
    public val: number,
    public left: TreeNode | null = null,
    public right: TreeNode | null = null
  ) {}
}

function lcaBinaryTree(
  root: TreeNode | null,
  p: TreeNode,
  q: TreeNode
): TreeNode | null {
  if (!root || root === p || root === q) return root;
  const left = lcaBinaryTree(root.left, p, q);
  const right = lcaBinaryTree(root.right, p, q);
  if (left && right) return root;
  return left ?? right;
}

function lcaBST(root: TreeNode | null, pVal: number, qVal: number): TreeNode | null {
  let curr = root;
  while (curr) {
    if (pVal < curr.val && qVal < curr.val) curr = curr.left;
    else if (pVal > curr.val && qVal > curr.val) curr = curr.right;
    else return curr;
  }
  return null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class TreeLCA {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    public static TreeNode lcaBinaryTree(TreeNode root, TreeNode p, TreeNode q) {
        if (root == null || root == p || root == q) return root;
        TreeNode left = lcaBinaryTree(root.left, p, q);
        TreeNode right = lcaBinaryTree(root.right, p, q);
        if (left != null && right != null) return root;
        return left != null ? left : right;
    }

    public static TreeNode lcaBST(TreeNode root, int pVal, int qVal) {
        TreeNode curr = root;
        while (curr != null) {
            if (pVal < curr.val && qVal < curr.val) curr = curr.left;
            else if (pVal > curr.val && qVal > curr.val) curr = curr.right;
            else return curr;
        }
        return null;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct TreeNode {
    int val;
    TreeNode *left, *right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr) : val(v), left(l), right(r) {}
};

TreeNode* lcaBinaryTree(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lcaBinaryTree(root->left, p, q);
    TreeNode* right = lcaBinaryTree(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}

TreeNode* lcaBST(TreeNode* root, int pVal, int qVal) {
    TreeNode* curr = root;
    while (curr) {
        if (pVal < curr->val && qVal < curr->val) curr = curr->left;
        else if (pVal > curr->val && qVal > curr->val) curr = curr->right;
        else return curr;
    }
    return nullptr;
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

func lcaBinaryTree(root, p, q *TreeNode) *TreeNode {
	if root == nil || root == p || root == q {
		return root
	}
	left := lcaBinaryTree(root.Left, p, q)
	right := lcaBinaryTree(root.Right, p, q)
	if left != nil && right != nil {
		return root
	}
	if left != nil {
		return left
	}
	return right
}

func lcaBST(root *TreeNode, pVal, qVal int) *TreeNode {
	curr := root
	for curr != nil {
		if pVal < curr.Val && qVal < curr.Val {
			curr = curr.Left
		} else if pVal > curr.Val && qVal > curr.Val {
			curr = curr.Right
		} else {
			return curr
		}
	}
	return nil
}
```

</details>


### 2、用二进制倍增实现 O(log n) 在线查询

这份 `BinaryLiftingLCA` 完整实现了深度统计、`up[u][k]` 倍增跳转表构建、`query(u, v)` 对数级查询以及树上距离 `distance(u, v)`，直接点「运行代码」就能看到深树上的精准校验输出。

#### 💻 二进制倍增 O(log n) 在线 LCA 与树上距离

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque
from typing import List

class BinaryLiftingLCA:
    def __init__(self, parent: List[int]):
        n = len(parent)
        self.LOG = max(1, n.bit_length())
        self.depth = [0] * n
        self.up = [[-1] * self.LOG for _ in range(n)]
        children: List[List[int]] = [[] for _ in range(n)]
        root = 0
        for i, p in enumerate(parent):
            self.up[i][0] = p
            if p == -1:
                root = i
            else:
                children[p].append(i)

        q = deque([root])
        while q:
            u = q.popleft()
            for v in children[u]:
                self.depth[v] = self.depth[u] + 1
                q.append(v)

        for k in range(1, self.LOG):
            for u in range(n):
                mid = self.up[u][k - 1]
                self.up[u][k] = -1 if mid == -1 else self.up[mid][k - 1]

    def query(self, u: int, v: int) -> int:
        if self.depth[u] < self.depth[v]:
            u, v = v, u
        diff = self.depth[u] - self.depth[v]
        for k in range(self.LOG):
            if (diff >> k) & 1:
                u = self.up[u][k]
        if u == v:
            return u
        for k in range(self.LOG - 1, -1, -1):
            if self.up[u][k] != self.up[v][k]:
                u = self.up[u][k]
                v = self.up[v][k]
        return self.up[u][0]

    def distance(self, u: int, v: int) -> int:
        ancestor = self.query(u, v)
        return self.depth[u] + self.depth[v] - 2 * self.depth[ancestor]
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BinaryLiftingLCA {
  // parent[i] 表示节点 i 的父节点（根的 parent 为 -1），节点编号 0..n-1
  constructor(parent) {
    const n = parent.length;
    this.LOG = Math.max(1, Math.ceil(Math.log2(n + 1)));
    this.depth = new Array(n).fill(0);
    this.up = Array.from({ length: n }, () => new Array(this.LOG).fill(-1));

    const children = Array.from({ length: n }, () => []);
    let root = 0;
    for (let i = 0; i < n; i++) {
      this.up[i][0] = parent[i];
      if (parent[i] === -1) root = i;
      else children[parent[i]].push(i);
    }

    // BFS 统计每个节点深度
    const q = [root];
    for (let head = 0; head < q.length; head++) {
      const u = q[head];
      for (const v of children[u]) {
        this.depth[v] = this.depth[u] + 1;
        q.push(v);
      }
    }

    // 外层从小到大枚举步长 k，内层枚举所有节点 u
    for (let k = 1; k < this.LOG; k++) {
      for (let u = 0; u < n; u++) {
        const mid = this.up[u][k - 1];
        this.up[u][k] = mid === -1 ? -1 : this.up[mid][k - 1];
      }
    }
  }

  query(u, v) {
    if (this.depth[u] < this.depth[v]) [u, v] = [v, u];
    // 第一步：按二进制位把更深的 u 抬到与 v 同一深度
    let diff = this.depth[u] - this.depth[v];
    for (let k = 0; k < this.LOG; k++) {
      if ((diff >> k) & 1) u = this.up[u][k];
    }
    if (u === v) return u;

    // 第二步：从大到小同步试跳，停在 LCA 正下方
    for (let k = this.LOG - 1; k >= 0; k--) {
      if (this.up[u][k] !== this.up[v][k]) {
        u = this.up[u][k];
        v = this.up[v][k];
      }
    }
    return this.up[u][0];
  }

  distance(u, v) {
    const ancestor = this.query(u, v);
    return this.depth[u] + this.depth[v] - 2 * this.depth[ancestor];
  }
}

// 构造深树: 0->1->2->3->4->5->6，同时 1->7（v=7 在深度 2，u=6 在深度 6）
const parent = [-1, 0, 1, 2, 3, 4, 5, 1];
const bl = new BinaryLiftingLCA(parent);
const lca67 = bl.query(6, 7);
const dist67 = bl.distance(6, 7);
const lca63 = bl.query(6, 3);
console.log("LCA(6, 7):", lca67, "树上距离:", dist67, "LCA(6, 3):", lca63);
console.log(
  lca67 === 1 && dist67 === 6 && lca63 === 3
    ? "✅ 二进制倍增 LCA 与树上距离计算全部通过"
    : "❌ 倍增表计算有误"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class BinaryLiftingLCA {
  private readonly LOG: number;
  private readonly depth: number[];
  private readonly up: number[][];

  constructor(parent: number[]) {
    const n = parent.length;
    this.LOG = Math.max(1, Math.ceil(Math.log2(n + 1)));
    this.depth = new Array<number>(n).fill(0);
    this.up = Array.from({ length: n }, () => new Array<number>(this.LOG).fill(-1));

    const children: number[][] = Array.from({ length: n }, () => []);
    let root = 0;
    for (let i = 0; i < n; i++) {
      this.up[i][0] = parent[i];
      if (parent[i] === -1) root = i;
      else children[parent[i]].push(i);
    }

    const q = [root];
    for (let head = 0; head < q.length; head++) {
      const u = q[head];
      for (const v of children[u]) {
        this.depth[v] = this.depth[u] + 1;
        q.push(v);
      }
    }

    for (let k = 1; k < this.LOG; k++) {
      for (let u = 0; u < n; u++) {
        const mid = this.up[u][k - 1];
        this.up[u][k] = mid === -1 ? -1 : this.up[mid][k - 1];
      }
    }
  }

  query(u: number, v: number): number {
    if (this.depth[u] < this.depth[v]) [u, v] = [v, u];
    const diff = this.depth[u] - this.depth[v];
    for (let k = 0; k < this.LOG; k++) {
      if ((diff >> k) & 1) u = this.up[u][k];
    }
    if (u === v) return u;
    for (let k = this.LOG - 1; k >= 0; k--) {
      if (this.up[u][k] !== this.up[v][k]) {
        u = this.up[u][k];
        v = this.up[v][k];
      }
    }
    return this.up[u][0];
  }

  distance(u: number, v: number): number {
    const ancestor = this.query(u, v);
    return this.depth[u] + this.depth[v] - 2 * this.depth[ancestor];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BinaryLiftingLCA {
    private final int LOG;
    private final int[] depth;
    private final int[][] up;

    public BinaryLiftingLCA(int[] parent) {
        int n = parent.length;
        this.LOG = Math.max(1, 32 - Integer.numberOfLeadingZeros(n));
        this.depth = new int[n];
        this.up = new int[n][LOG];
        List<List<Integer>> children = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            Arrays.fill(up[i], -1);
            children.add(new ArrayList<>());
        }
        int root = 0;
        for (int i = 0; i < n; i++) {
            up[i][0] = parent[i];
            if (parent[i] == -1) root = i;
            else children.get(parent[i]).add(i);
        }
        Queue<Integer> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : children.get(u)) {
                depth[v] = depth[u] + 1;
                q.offer(v);
            }
        }
        for (int k = 1; k < LOG; k++) {
            for (int u = 0; u < n; u++) {
                int mid = up[u][k - 1];
                up[u][k] = mid == -1 ? -1 : up[mid][k - 1];
            }
        }
    }

    public int query(int u, int v) {
        if (depth[u] < depth[v]) { int t = u; u = v; v = t; }
        int diff = depth[u] - depth[v];
        for (int k = 0; k < LOG; k++) {
            if (((diff >> k) & 1) == 1) u = up[u][k];
        }
        if (u == v) return u;
        for (int k = LOG - 1; k >= 0; k--) {
            if (up[u][k] != up[v][k]) {
                u = up[u][k];
                v = up[v][k];
            }
        }
        return up[u][0];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <queue>
#include <vector>

class BinaryLiftingLCA {
    int LOG;
    std::vector<int> depth;
    std::vector<std::vector<int>> up;

public:
    explicit BinaryLiftingLCA(const std::vector<int>& parent) {
        int n = static_cast<int>(parent.size());
        LOG = std::max(1, static_cast<int>(std::ceil(std::log2(n + 1))));
        depth.assign(n, 0);
        up.assign(n, std::vector<int>(LOG, -1));
        std::vector<std::vector<int>> children(n);
        int root = 0;
        for (int i = 0; i < n; ++i) {
            up[i][0] = parent[i];
            if (parent[i] == -1) root = i;
            else children[parent[i]].push_back(i);
        }
        std::queue<int> q;
        q.push(root);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : children[u]) { depth[v] = depth[u] + 1; q.push(v); }
        }
        for (int k = 1; k < LOG; ++k) {
            for (int u = 0; u < n; ++u) {
                int mid = up[u][k - 1];
                up[u][k] = mid == -1 ? -1 : up[mid][k - 1];
            }
        }
    }

    int query(int u, int v) const {
        if (depth[u] < depth[v]) std::swap(u, v);
        int diff = depth[u] - depth[v];
        for (int k = 0; k < LOG; ++k) if ((diff >> k) & 1) u = up[u][k];
        if (u == v) return u;
        for (int k = LOG - 1; k >= 0; --k) {
            if (up[u][k] != up[v][k]) { u = up[u][k]; v = up[v][k]; }
        }
        return up[u][0];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math/bits"

type BinaryLiftingLCA struct {
	log   int
	depth []int
	up    [][]int
}

func NewBinaryLiftingLCA(parent []int) *BinaryLiftingLCA {
	n := len(parent)
	log := bits.Len(uint(n))
	if log < 1 {
		log = 1
	}
	depth := make([]int, n)
	up := make([][]int, n)
	children := make([][]int, n)
	root := 0
	for i := 0; i < n; i++ {
		up[i] = make([]int, log)
		for k := range up[i] {
			up[i][k] = -1
		}
		up[i][0] = parent[i]
		if parent[i] == -1 {
			root = i
		} else {
			children[parent[i]] = append(children[parent[i]], i)
		}
	}
	q := []int{root}
	for len(q) > 0 {
		u := q[0]
		q = q[1:]
		for _, v := range children[u] {
			depth[v] = depth[u] + 1
			q = append(q, v)
		}
	}
	for k := 1; k < log; k++ {
		for u := 0; u < n; u++ {
			mid := up[u][k-1]
			if mid != -1 {
				up[u][k] = up[mid][k-1]
			}
		}
	}
	return &BinaryLiftingLCA{log: log, depth: depth, up: up}
}

func (b *BinaryLiftingLCA) Query(u, v int) int {
	if b.depth[u] < b.depth[v] {
		u, v = v, u
	}
	diff := b.depth[u] - b.depth[v]
	for k := 0; k < b.log; k++ {
		if (diff>>k)&1 == 1 {
			u = b.up[u][k]
		}
	}
	if u == v {
		return u
	}
	for k := b.log - 1; k >= 0; k-- {
		if b.up[u][k] != b.up[v][k] {
			u = b.up[u][k]
			v = b.up[v][k]
		}
	}
	return b.up[u][0]
}
```

</details>


## 高频面试变种与下一步学习路线

大厂面试官特别喜欢在原题 LC 236 上加一道小弯弯，考察你是不是真的理解了提前返回的前提。

第一个高频变种是 **`p` 或 `q` 可能根本不在树里（LC 1644）**。一旦去掉「保证两者一定存在」的前提，遇到 `root === p` 就提前 `return` 会直接翻车，因为你还没核实 `q` 到底存不存在！破解办法很简单，强制跑完完整的左右子树后序递归，绝不提前截断，同时用两个布尔标记 `foundP` 和 `foundQ` 确认两人都真的出现过，才返回最终结果。

第二个高频变种是 **节点自带 `parent` 父指针但没给你树根（LC 1650）**。这道题瞬间退化成经典的「两条链表找第一个相交节点」，让两个指针 `a = p`、`b = q` 各自沿着 `.parent` 往上走，走到头就换到对方起点继续走，两人消除长度差后必然在 LCA 处精准相遇，时间 $O(h)$、空间 $O(1)$。

学完 LCA，推荐你立刻按下面两步巩固战果。

第一步直接去刷站内精讲真题 [二叉树的最近公共祖先](https://algo.codefather.cn/problems/236-lowest-common-ancestor-of-a-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，顺手用自己的话复述一遍为什么 `p` 是 `q` 祖先时不需要继续往下搜。

第二步无缝过渡到 [二叉搜索树（BST）](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 深入理解有序树的增删查规律；如果你对 $O(1)$ 离线/在线区间最值查询感兴趣，也可以顺路看看 [稀疏表（ST 表 / RMQ）](https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把树转成欧拉序再套 ST 表甚至能把 LCA 单次查询压到极限 $O(1)$。

## 配套 LeetCode 真题

- [#236 二叉树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/) (Medium)
- [#235 二叉搜索树的最近公共祖先](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-search-tree/) (Medium)
- [#1644 二叉树的最近公共祖先 II](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-ii/) (Medium)
- [#1650 二叉树的最近公共祖先 III](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree-iii/) (Medium)

## 常见问题 (FAQ)

**Q: 写 LC 236 时碰到 root === p 就立刻返回，万一 q 藏在 p 的子树下面不会漏掉吗？**

只要题目保证 p 和 q 都一定在树里，提前返回完全正确。如果 q 真的在 p 的子树里，按定义 p 自己就是 LCA，直接返回 p 刚好答对；如果 q 不在 p 的子树里，那 q 一定在另一片分支里会被另一条递归链汇报上来，两者在更上层的分叉口汇合时，那个分叉节点会收到左右两个非空值并把自己作为真正答案向上覆盖。

**Q: 如果面试官改口说「p 或 q 可能压根不在树里」，代码要怎么改？**

绝对不能在碰到 p 或 q 时提前 return！必须先无条件递归跑完 left 和 right 两棵子树，再在后序位置检查当前节点是否等于 p 或 q（同时点亮 foundP / foundQ 布尔标记）。整棵树扫完之后，只有当 foundP && foundQ 同时为真才返回结果，否则返回 null。

**Q: 二叉搜索树（BST）求 LCA 为什么能比普通二叉树快得多？**

普通二叉树没有数值大小规律，想找 p 和 q 只能老老实实搜遍左右两半，耗时 O(n)。而 BST 保证左小右大，每一步只需把 p、q 的值和当前节点比大小，两者都小就只走左边、两者都大就只走右边，直接砍掉一半搜索空间，时间压缩到 O(h) 且用循环只需 O(1) 额外空间。

**Q: 什么情况下值得专门上二进制倍增（Binary Lifting）来求 LCA？**

如果整棵树只查一次或几次 LCA，直接写 7 行后序递归省心又快，根本没必要花 O(n log n) 建倍增表。只有当树结构基本固定、却需要在线回答成千上万次任意两点 LCA 或树上距离查询（如大型路由拓扑、算法竞赛多组询问）时，二进制倍增才体现出碾压级速度优势。

**Q: 已知一棵树和两个节点 u、v，怎么利用 LCA 快速求出两点之间的路径长度？**

在树里任意两点之间有且仅有一条简单路径，它必然从 u 一路向上走到 LCA(u, v)，再从 LCA 一路向下走到 v。因此如果提前记录好每个节点到根的深度 depth，两点间边数直接套公式 depth[u] + depth[v] - 2 * depth[LCA(u, v)]，带权树同理换成根节点到各点的累加权重 distFromRoot 即可。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
