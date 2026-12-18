# 二叉树 (Binary Tree)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉树是由一个个节点按层级连接起来的非线性数据结构，它的核心规矩非常单纯，每个节点最多只能挂左、右两个子节点。这种天然的「一分为二」结构，让整棵树里的任意一片子树都和整棵树长得一模一样，特别契合递归分治思维。

日常浏览的网页 DOM 结构、编译器解析代码的抽象语法树、文件压缩用的哈夫曼树，以及游戏引擎里的空间碰撞划分，背后全都站着树形结构。

刚开始学树的同学，最先要建立的核心直觉就是「每个节点都是独立子树的树根」。把这层递归自相似感看透之后，后面学习遍历、最近公共祖先、二叉搜索树和红黑树都会顺滑很多。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(n)` | `O(n)` | `O(n)` |

![二叉树 Whiteboard Diagram](../../../../assets/whiteboard/binary-tree-zh.jpg)

## 从淘汰赛签表看懂二叉树

鱼皮最近在鱼厂组织了一场 16 支队伍参加的编程黑客松淘汰赛，裁判组把对阵签表画在了白板上。站在决赛冠军那格往回看，每一场对决都恰好来自左半区胜者和右半区胜者，这两支队伍又各自来自上一轮的左右两场比拼。

把这张淘汰赛签表摆在眼前，其实你就已经认出**二叉树（Binary Tree）**的长相了。

在数据结构世界里，数组和链表把元素排成一条直线，每个位置后面最多只有 1 个接班人。可现实里的关系往往自带层级，像公司组织架构、电脑里的文件夹、网页标签的层层嵌套，用一条直线根本装不下。二叉树把大树倒过来挂在纸面上，树根朝上，树枝一路往下分叉，而且立了一条铁规矩，**每个节点最多只能拥有左孩子和右孩子两个子节点**。

![二叉树基本结构与核心术语](../../../../assets/whiteboard/binary-tree-zh.jpg)

对照上面这张图，几个高频术语一眼就能分清。站在最顶上的节点 `10` 叫做**根节点（Root）**，它是整棵树的唯一入口。节点 `5` 和 `18` 分别挂在它的左、右两条边下面，所以它们是 `10` 的左孩子和右孩子，而 `10` 就是它们的父节点。像 `2`、`7`、`25` 这样下面再也没有任何分支的末端节点，叫做**叶子节点（Leaf）**。

还有一个概念特别关键，也就是图里虚线圈出来的**子树（Subtree）**。只要你盯住节点 `5`，把 `5`、`2`、`7` 单独拎出来看，它本身又是一棵结构完全合法的二叉树。正是因为树具备这种「大树套小树、结构全一样」的递归基因，写树相关的算法代码时，我们经常只需要想清楚「当前节点怎么结合左右子树的结果」，整棵树的问题就能迎刃而解。

顺手避开一个新手常迷糊的小细节，那就是「深度」和「高度」的区别。**深度（Depth）**是从根节点一路往下数到当前节点走了多少层，树根最浅，叶子最深；**高度（Height）**则刚好反过来，是从最底下的叶子往上数到当前节点有多高，叶子最矮，树根的高度就是整棵树的**树高 $h$**。不同教材里树根高度可能约定从 `1` 开始算（按节点数），也可能从 `0` 开始算（按边数），做题和面试前顺嘴跟面试官确认一句就能避免差 1 位的尴尬。

## 满二叉树和完全二叉树怎么分

二叉树本身只限制「最多两个孩子」，至于长得胖还是长得歪全无约束。可在算法面试和底层存储里，有两种长得格外规整的特殊形态出场率极高，新手经常把它们的名字记混。

![完美二叉树、完全二叉树与非完全二叉树对比](../../../../assets/whiteboard/binary-tree-full-complete-zh.jpg)

左边的**完美二叉树（国内教材常叫满二叉树）**是颜值最工整的一种，除了最底层全都是叶子以外，上面每一层的每个节点都稳稳挂着左右两个孩子，没有半点缺口。如果一棵完美二叉树的高度是 $h$（按节点层数算），第 $k$ 层恰好有 $2^{k-1}$ 个节点，整棵树的总节点数正好等于 $2^h - 1$。换算过来，只要树长得够饱满，哪怕塞进 100 万个节点，树高也才区区 20 层左右，这也是树形结构能把查找压到 $O(\log n)$ 的底气所在。

中间的**完全二叉树（Complete Binary Tree）**比完美二叉树稍微放松了一点点要求。除了最底层之外，上面每一层依然必须塞满；而最底层可以没填满，但所有节点必须**紧贴着从左往右连续排齐，中间绝不能留空洞**。

右边的树就踩了红线，节点 `2` 的右孩子缺了一格，可节点 `3` 下面又挂了孩子 `6`，中间漏出一个空洞，它就不再是完全二叉树。

还有一种极端长相叫**斜树（退化二叉树）**，所有节点都只有左孩子或者都只有右孩子，整棵树歪成一根直棍。一旦二叉树歪成斜树，树高 $h$ 就会暴涨到 $n$，所有原本指望 $O(\log n)$ 完成的查找操作统统退化成和链表一样的 $O(n)$。

## 链式存储还是数组存储

搞清楚形态之后，下一个自然冒出来的问题是，计算机内存里到底怎么存放一棵二叉树？工程里主要有链式和数组两套方案。

最通用的方案是**链式存储**。给每个节点分配一个小对象，里面装三个字段，分别是当前值 `val`、指向左孩子的指针 `left` 和指向右孩子的指针 `right`。无论这棵树长得规不规整、歪不歪斜，有节点就申请一块内存用指针连起来，没孩子的地方直接指向 `null`，非常灵活。

那如果手里正好是一棵**完全二叉树**呢？既然每一层从左往右都排得严丝合缝、中间没有任何空洞，我们就完全可以省掉所有左右指针，直接把节点按层序一股脑铺进一维数组里。

![完全二叉树按层映射到一维数组下标公式](../../../../assets/whiteboard/binary-tree-array-map-zh.jpg)

你看上面这张映射图，从下标 `0` 开始给节点逐层编号之后，神奇的算术规律立刻浮出水面。对于任意处在下标 `i` 的节点，它的左孩子一定稳稳落在 `2i + 1`，右孩子一定落在 `2i + 2`，而它的父节点下标就是 `⌊(i - 1) / 2⌋`。

比如图里下标 `1` 的节点 `5`，算一下 `2 × 1 + 1 = 3` 正好指向左孩子 `2`，`2 × 1 + 2 = 4` 正好指向右孩子 `7`，`⌊(1 - 1) / 2⌋ = 0` 正好回到树根 `10`。**既省下了所有指针占用的额外内存，又吃到了数组连续内存的 CPU 缓存红利**，这正是 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [优先队列](https://algo.codefather.cn/data/linear/priorityQueue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 底层坚持用数组实现完全二叉树的秘密。

把普通二叉树常见操作的耗时汇总成速查表，方便你心里有底。

| 常见操作 | 底层执行方式 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| 按值查找节点 | 普通二叉树无大小规律，需遍历整棵树 | $O(n)$ | $O(h)$ 递归栈 |
| 插入新节点（已知父节点） | 直接挂到空闲的 `left` 或 `right` 指针上 | $O(1)$ | $O(1)$ |
| 删除指定节点 | 需先找到目标节点再处理子树衔接 | $O(n)$ | $O(h)$ |
| 计算树高 / 节点总数 / 翻转 | 递归访问每个节点恰好一次 | $O(n)$ | $O(h)$ |
| 完全二叉树数组找父子节点 | 直接用 `2i+1`、`2i+2`、`⌊(i-1)/2⌋` 算术寻址 | $O(1)$ | $O(n)$ 紧凑数组 |

这里表格里的 $h$ 代表树高。平衡状态下 $h = O(\log n)$，最坏退化成斜树时 $h = O(n)$。

## 真实工程里二叉树在干什么

树形结构听起来像数学课里的抽象图形，其实你每天打开浏览器、写代码、刷视频，底层全都在高频调度各种二叉树与多叉树。

平时写前端页面时，浏览器把 HTML 解析出来的 **DOM 树**和 React 内部的 Fiber 节点树就是最直观的落地。拿鱼皮的 [编程导航](https://www.codefather.cn) 社区页面来说，导航栏、文章卡片、评论区一层套一层挂在根节点下面，浏览器做样式计算和局部更新时，顺着受影响的那一小片子树递归刷新即可，根本不用整页推倒重画。

到了编译器和编程语言底层，**抽象语法树（AST）**直接把你敲下的代码拆解成二叉树。比如计算 `3 + 4 * 5` 时，编译器会把加号 `+` 放在树根，左边挂数字 `3`，右边挂一颗代表 `4 * 5` 的乘法子树。只要自底向上计算子树结果，先乘除后加减的运算优先级连一行额外判断都不用写，树的结构本身就把优先级锁死了。

在文件压缩和网络传输领域，**哈夫曼编码树**是经典的二叉树应用。像 PNG 图片压缩和 Gzip 压缩算法，都会把出现频率极高的字符放到靠近树根的位置，只用短短两三个比特表示；把极少出现的生僻字符放到树底深处，靠这棵不等长的二叉树把文件体积生生砍掉一大截。

再看游戏开发和人工智能，3D 引擎判断角色有没有撞墙时，不会傻傻地把地图里几百万个三角形逐一比对，而是提前用包围体层次树（BVH）把空间不断一分为二，一轮排除掉大面积不相交区域；传统机器学习里的**决策树**和随机森林，也是把特征判断条件排成一棵二叉树，数据从树根一路走「是」或「否」的分支走到叶子就能给出预测结论。

## 容易搞混的概念一次拎清

初学二叉树时，有两组概念最容易让人越看越晕。

第一组是**中英文教材对「满二叉树」和「完全二叉树」的命名错位**。国内教材常把每一层全填满的树叫做「满二叉树」，把底层靠左对齐的叫做「完全二叉树」。可到了英文面试题和国外经典教材里，每一层全填满的树叫 **Perfect Binary Tree（完美二叉树）**，每个节点要么有 0 个孩子、要么有 2 个孩子（哪怕各层深浅不一）的树才叫 **Full Binary Tree**，而底层靠左无空洞的叫 **Complete Binary Tree**。面试时要是碰到英文表述，顺口确认一句定义能省掉大麻烦。

第二组是**普通二叉树和二叉搜索树（BST）的边界**。普通二叉树压根不管节点里的数字谁大谁小，根节点可以是 `10`，左孩子放 `99`、右孩子放 `1` 也完全合法，所以普通二叉树查找一个值只能老老实实全树扫一遍耗时 $O(n)$。给二叉树加上「左子树全比根小、右子树全比根大」这条规矩之后，它才升级成支持 $O(\log n)$ 查找的 [二叉搜索树（BST）](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手写二叉树核心操作与数组映射

纸上看十遍不如亲手敲一遍代码。下面准备了两套循序渐进的代码工坊，先用链式节点实现二叉树建树以及大厂面试高频的三道入门题（求最大深度、翻转二叉树、判断对称二叉树），再亲手写一个基于一维数组的完全二叉树，把下标映射公式跑通验证。

### 1、链式二叉树建树与三大递归高频操作

写二叉树递归代码有个非常好用的「信任子问题」心法。比如写 `maxDepth(root)` 求树高时，不用在脑子里一层层展开完整调用栈，只需要定好两件事。当 `root` 为空时高度显然是 `0`；当 `root` 非空时，先相信递归能把左子树高度和右子树高度准确算出来，当前整棵树的高度自然就是两者取大值再加 `1`。翻转二叉树和判断对称二叉树也是同一套思路。

#### 💻 链式二叉树建树与三大递归操作

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def count_nodes(root: Optional[TreeNode]) -> int:
    if not root:
        return 0
    return 1 + count_nodes(root.left) + count_nodes(root.right)

def max_depth(root: Optional[TreeNode]) -> int:
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))

def invert_tree(root: Optional[TreeNode]) -> Optional[TreeNode]:
    if not root:
        return None
    left = invert_tree(root.left)
    right = invert_tree(root.right)
    root.left, root.right = right, left
    return root

def is_symmetric(root: Optional[TreeNode]) -> bool:
    def is_mirror(a: Optional[TreeNode], b: Optional[TreeNode]) -> bool:
        if not a and not b:
            return True
        if not a or not b or a.val != b.val:
            return False
        return is_mirror(a.left, b.right) and is_mirror(a.right, b.left)
    return not root or is_mirror(root.left, root.right)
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

// 1. 节点总数
function countNodes(root) {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}

// 2. 最大深度（LC 104）
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

// 3. 翻转二叉树（LC 226）
function invertTree(root) {
  if (!root) return null;
  const left = invertTree(root.left);
  const right = invertTree(root.right);
  root.left = right;
  root.right = left;
  return root;
}

// 4. 对称二叉树判定（LC 101）
function isSymmetric(root) {
  function isMirror(a, b) {
    if (!a && !b) return true;
    if (!a || !b || a.val !== b.val) return false;
    return isMirror(a.left, b.right) && isMirror(a.right, b.left);
  }
  return !root || isMirror(root.left, root.right);
}

// 构建测试树: [10, 5, 18, 2, 7, null, 25]
const tree = new TreeNode(
  10,
  new TreeNode(5, new TreeNode(2), new TreeNode(7)),
  new TreeNode(18, null, new TreeNode(25))
);
const symTree = new TreeNode(
  1,
  new TreeNode(2, new TreeNode(3), new TreeNode(4)),
  new TreeNode(2, new TreeNode(4), new TreeNode(3))
);

const total = countNodes(tree);
const depth = maxDepth(tree);
const sym = isSymmetric(symTree);
invertTree(tree);
console.log("节点数:", total, "树高:", depth, "对称校验:", sym, "翻转后左子:", tree.left.val);
console.log(
  total === 6 && depth === 3 && sym === true && tree.left.val === 18 && tree.right.val === 5
    ? "✅ 链式二叉树核心递归操作全部通过"
    : "❌ 请检查二叉树实现"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TreeNode<T = number> {
  constructor(
    public val: T,
    public left: TreeNode<T> | null = null,
    public right: TreeNode<T> | null = null
  ) {}
}

function countNodes<T>(root: TreeNode<T> | null): number {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}

function maxDepth<T>(root: TreeNode<T> | null): number {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

function invertTree<T>(root: TreeNode<T> | null): TreeNode<T> | null {
  if (!root) return null;
  const left = invertTree(root.left);
  const right = invertTree(root.right);
  root.left = right;
  root.right = left;
  return root;
}

function isSymmetric<T>(root: TreeNode<T> | null): boolean {
  const isMirror = (a: TreeNode<T> | null, b: TreeNode<T> | null): boolean => {
    if (!a && !b) return true;
    if (!a || !b || a.val !== b.val) return false;
    return isMirror(a.left, b.right) && isMirror(a.right, b.left);
  };
  return !root || isMirror(root.left, root.right);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
    TreeNode(int val, TreeNode left, TreeNode right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

public class BinaryTreeBasics {
    public static int countNodes(TreeNode root) {
        if (root == null) return 0;
        return 1 + countNodes(root.left) + countNodes(root.right);
    }

    public static int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }

    public static TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        TreeNode left = invertTree(root.left);
        TreeNode right = invertTree(root.right);
        root.left = right;
        root.right = left;
        return root;
    }

    public static boolean isSymmetric(TreeNode root) {
        return root == null || isMirror(root.left, root.right);
    }

    private static boolean isMirror(TreeNode a, TreeNode b) {
        if (a == null && b == null) return true;
        if (a == null || b == null || a.val != b.val) return false;
        return isMirror(a.left, b.right) && isMirror(a.right, b.left);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(v), left(l), right(r) {}
};

int countNodes(TreeNode* root) {
    if (!root) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}

int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + std::max(maxDepth(root->left), maxDepth(root->right));
}

TreeNode* invertTree(TreeNode* root) {
    if (!root) return nullptr;
    TreeNode* l = invertTree(root->left);
    TreeNode* r = invertTree(root->right);
    root->left = r;
    root->right = l;
    return root;
}

bool isMirror(TreeNode* a, TreeNode* b) {
    if (!a && !b) return true;
    if (!a || !b || a->val != b->val) return false;
    return isMirror(a->left, b->right) && isMirror(a->right, b->left);
}

bool isSymmetric(TreeNode* root) {
    return !root || isMirror(root->left, root->right);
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

func countNodes(root *TreeNode) int {
	if root == nil {
		return 0
	}
	return 1 + countNodes(root.Left) + countNodes(root.Right)
}

func maxDepth(root *TreeNode) int {
	if root == nil {
		return 0
	}
	l, r := maxDepth(root.Left), maxDepth(root.Right)
	if l > r {
		return 1 + l
	}
	return 1 + r
}

func invertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}
	l, r := invertTree(root.Left), invertTree(root.Right)
	root.Left, root.Right = r, l
	return root
}

func isSymmetric(root *TreeNode) bool {
	var isMirror func(a, b *TreeNode) bool
	isMirror = func(a, b *TreeNode) bool {
		if a == nil && b == nil {
			return true
		}
		if a == nil || b == nil || a.Val != b.Val {
			return false
		}
		return isMirror(a.Left, b.Right) && isMirror(a.Right, b.Left)
	}
	return root == nil || isMirror(root.Left, root.Right)
}
```

</details>


你可以在 JavaScript 标签页点击「运行代码」立刻看到自测断言结果，也可以点「编辑代码」试着把 `isSymmetric` 的测试树改成不对称形状，看看输出怎么变化。

### 2、用一维数组实现完全二叉树

刚才我们看到，完全二叉树装进数组之后不需要任何 `left` 和 `right` 指针，光靠下标算术就能来回穿梭。下面这段 `ArrayBinaryTree` 演示了按层追加、通过 `2i + 1` 和 `2i + 2` 读取左右孩子以及按公式反推父节点的完整过程。

#### 💻 数组紧凑存储完全二叉树（ArrayBinaryTree）

<details open>
<summary><b>Python</b></summary>

```python
from typing import Generic, List, Optional, TypeVar

T = TypeVar("T")

class ArrayBinaryTree(Generic[T]):
    def __init__(self, values: Optional[List[T]] = None):
        self.data: List[T] = list(values) if values else []

    def insert(self, val: T) -> None:
        self.data.append(val)

    def parent_index(self, i: int) -> int:
        return -1 if i <= 0 else (i - 1) // 2

    def left_index(self, i: int) -> int:
        idx = 2 * i + 1
        return idx if idx < len(self.data) else -1

    def right_index(self, i: int) -> int:
        idx = 2 * i + 2
        return idx if idx < len(self.data) else -1

    def val_at(self, i: int) -> Optional[T]:
        return self.data[i] if 0 <= i < len(self.data) else None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class ArrayBinaryTree {
  constructor(values = []) {
    this.data = [...values];
  }

  size() {
    return this.data.length;
  }

  insert(val) {
    this.data.push(val);
  }

  parentIndex(i) {
    return i <= 0 ? -1 : Math.floor((i - 1) / 2);
  }

  leftIndex(i) {
    const idx = 2 * i + 1;
    return idx < this.data.length ? idx : -1;
  }

  rightIndex(i) {
    const idx = 2 * i + 2;
    return idx < this.data.length ? idx : -1;
  }

  valAt(i) {
    return i >= 0 && i < this.data.length ? this.data[i] : null;
  }
}

const cbt = new ArrayBinaryTree([10, 5, 18, 2, 7]);
cbt.insert(15); // 自动按完全二叉树规矩填进下标 5（18 的左孩子）

const p1 = cbt.valAt(cbt.parentIndex(1));
const l1 = cbt.valAt(cbt.leftIndex(1));
const r1 = cbt.valAt(cbt.rightIndex(1));
const p5 = cbt.valAt(cbt.parentIndex(5));
console.log("节点[1]=5 -> 父:", p1, "左:", l1, "右:", r1, "| 节点[5]=15 的父:", p5);
console.log(
  p1 === 10 && l1 === 2 && r1 === 7 && p5 === 18
    ? "✅ 完全二叉树数组下标映射校验通过"
    : "❌ 下标公式计算异常"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class ArrayBinaryTree<T> {
  private data: T[];

  constructor(values: T[] = []) {
    this.data = [...values];
  }

  insert(val: T): void {
    this.data.push(val);
  }

  parentIndex(i: number): number {
    return i <= 0 ? -1 : Math.floor((i - 1) / 2);
  }

  leftIndex(i: number): number {
    const idx = 2 * i + 1;
    return idx < this.data.length ? idx : -1;
  }

  rightIndex(i: number): number {
    const idx = 2 * i + 2;
    return idx < this.data.length ? idx : -1;
  }

  valAt(i: number): T | null {
    return i >= 0 && i < this.data.length ? this.data[i] : null;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class ArrayBinaryTree {
    private final List<Integer> data = new ArrayList<>();

    public void insert(int val) { data.add(val); }
    public int parentIndex(int i) { return i <= 0 ? -1 : (i - 1) / 2; }
    public int leftIndex(int i) {
        int idx = 2 * i + 1;
        return idx < data.size() ? idx : -1;
    }
    public int rightIndex(int i) {
        int idx = 2 * i + 2;
        return idx < data.size() ? idx : -1;
    }
    public Integer valAt(int i) {
        return (i >= 0 && i < data.size()) ? data.get(i) : null;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <optional>
#include <vector>

class ArrayBinaryTree {
    std::vector<int> data;
public:
    explicit ArrayBinaryTree(std::vector<int> values = {}) : data(std::move(values)) {}
    void insert(int val) { data.push_back(val); }
    int parentIndex(int i) const { return i <= 0 ? -1 : (i - 1) / 2; }
    int leftIndex(int i) const {
        int idx = 2 * i + 1;
        return idx < static_cast<int>(data.size()) ? idx : -1;
    }
    int rightIndex(int i) const {
        int idx = 2 * i + 2;
        return idx < static_cast<int>(data.size()) ? idx : -1;
    }
    std::optional<int> valAt(int i) const {
        if (i >= 0 && i < static_cast<int>(data.size())) return data[i];
        return std::nullopt;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type ArrayBinaryTree struct {
	data []int
}

func (t *ArrayBinaryTree) Insert(val int) {
	t.data = append(t.data, val)
}

func (t *ArrayBinaryTree) ParentIndex(i int) int {
	if i <= 0 {
		return -1
	}
	return (i - 1) / 2
}

func (t *ArrayBinaryTree) LeftIndex(i int) int {
	idx := 2*i + 1
	if idx < len(t.data) {
		return idx
	}
	return -1
}

func (t *ArrayBinaryTree) RightIndex(i int) int {
	idx := 2*i + 2
	if idx < len(t.data) {
		return idx
	}
	return -1
}
```

</details>


跑完上面两份代码，链式二叉树和数组紧凑存储两种思路你就同时拿捏住了。后面学到 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 时，你会发现堆的上浮和下沉全都是在这几行下标公式之上展开的。

## 常见变种与下一步学习路线

二叉树就像树形世界里的总入口，从它往外长出了整个算法面试和后端存储的核心家族。加上「左小右大」顺序规矩，就演化出 [二叉搜索树（BST）](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；为了防止插删把树弄歪，又升级出 [AVL 平衡二叉树](https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；配合完全二叉树数组存储加上父子大小约束，诞生了 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；把每个节点最多 2 个叉放宽到几百个叉，就成了撑起 MySQL 磁盘索引的 [B+ 树](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

刚吃透二叉树的基本概念，推荐沿着下面这条顺滑路线往下推进。

第一步立刻打开 [二叉树遍历专题](https://algo.codefather.cn/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把前序、中序、后序和层序遍历的递归与迭代写法一口气打通，这是解锁全部树题的通用工具箱。

第二步直接刷下方关联的三道 Hot 100 必刷入门真题练手感，分别是 [二叉树的最大深度](https://algo.codefather.cn/problems/104-maximum-depth-of-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[翻转二叉树](https://algo.codefather.cn/problems/226-invert-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [对称二叉树](https://algo.codefather.cn/problems/101-symmetric-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，每道题都只有十几行递归，写顺之后你对树的递归直觉会上一个大台阶。

## 配套 LeetCode 真题

- [#104 二叉树的最大深度](https://leetcode.cn/problems/maximum-depth-of-binary-tree/) (Easy)
- [#226 翻转二叉树](https://leetcode.cn/problems/invert-binary-tree/) (Easy)
- [#101 对称二叉树](https://leetcode.cn/problems/symmetric-tree/) (Easy)
- [#543 二叉树的直径](https://leetcode.cn/problems/diameter-of-binary-tree/) (Easy)
- [#114 二叉树展开为链表](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/) (Medium)

## 常见问题 (FAQ)

**Q: 二叉树的「深度」和「高度」到底怎么区分，面试里容易答混吗？**

深度是「自顶向下」数，看从根节点走到当前节点经过了多少层，根节点的深度最小；高度是「自底向上」数，看从当前节点走到它下面最远叶子经过多少层，叶子节点的高度最小。整个树的高度等于根节点的高度，也等于所有节点里的最大深度。

**Q: 国内教材说的「满二叉树」和英文里的 Full Binary Tree 是一回事吗？**

不是一回事，这是很多同学做英文题踩过的命名坑。国内常说的「满二叉树」（每一层都塞满、共 2^h - 1 个节点）在英文里对应的是 Perfect Binary Tree（完美二叉树）；而英文里的 Full Binary Tree（又称 Strict Binary Tree）只要求每个节点要么有 0 个孩子、要么有 2 个孩子，叶子完全可以分布在不同层。

**Q: 为什么完全二叉树可以放进普通数组里，普通二叉树却不建议这样做？**

完全二叉树除了最底层外全满、最底层靠左连续无空洞，按层序放进数组时空间利用率是 100%，不会浪费任何格子。但如果把一棵包含 100 个节点的单边斜树硬塞进数组，由于右孩子下标每次翻倍，数组长度会暴涨到 2^100 级别，直接把内存撑爆，因此普通形态不确定的二叉树必须用链式指针存储。

**Q: 零基础写二叉树递归总是大脑绕晕，有什么通用思考套路吗？**

秘诀是不要试图在脑子里把整棵树的递归调用栈一层层展开，而是坚持「局部视角 + 相信子问题」。只盯住当前节点 root，先写空节点终止条件，再假设 recursive(root.left) 和 recursive(root.right) 已经帮你把左右子树的答案准确算好了，集中精力思考怎么把左右两个返回值和 root.val 合并成当前答案即可。

**Q: 为什么任意非空二叉树里，叶子节点数一定比度为 2 的节点数多 1？**

把节点总数记作 n = n0 + n1 + n2（按孩子数 0、1、2 分类）。换个角度数树里的边数，除根节点外每个节点头上都有且仅有 1 条入边，所以总边数是 n - 1；从父节点往下数，度为 2 的节点贡献 2 条出边、度为 1 的贡献 1 条，总边数又是 2*n2 + n1。两式相等化简后 n1 消掉，直接得出 n0 = n2 + 1。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
