# 二叉搜索树（BST） (Binary Search Tree (BST))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉搜索树（Binary Search Tree，简称 BST）是在普通二叉树基础上立下一条铁规矩的有序树，任意节点的整棵左子树所有值都严格小于它，整棵右子树所有值都严格大于它。

凭借这条序性质，BST 在树形均衡时可以做到平均 O(log n) 的查找、插入、删除和范围查询，而且对它跑一遍中序遍历就能直接得到从小到大的有序序列。

它是内存有序索引、股票价格区间检索以及 AVL 树、红黑树、B+ 树等工业级平衡树的共同地基。新手一定要第一时间牢记「整棵子树都要满足上下界，且连续有序插入会让普通 BST 退化成 O(n) 链表」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

![二叉搜索树（BST） Whiteboard Diagram](../../../../assets/whiteboard/binary-search-tree-zh.jpg)

## 把二分查找的路线凝固成一棵树

鱼皮整理 [面试鸭](https://www.mianshiya.com) 题库的编号索引时，曾经纠结过一个很实在的选型难题。如果把题目编号放进有序 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，配合 [二分查找](https://algo.codefather.cn/algorithms/search/binarySearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 查起来飞快只要 $O(\log n)$，可每往中间插一道新题就得把后面几千个编号整体右移；要是改用 [单向链表](https://algo.codefather.cn/data/linear/linked?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，插删不用搬家，可查一道题又得从头挨个翻耗时 $O(n)$。

有没有一种结构，既能像二分查找那样每一步砍掉一半搜索范围，又能像链表那样只改几根指针就动态插删数据？

**二叉搜索树（BST）**正是为了打破这个僵局而生的。你可以把它想象成把有序数组的「二分查找决策路线」直接画成了一棵树。比如在 `[20, 30, 40, 50, 60, 70, 80]` 里做二分查找，第一眼盯住正中间的 `50`，比 `50` 小就去左半边看 `30`，比 `50` 大就去右半边看 `70`。把这些中点用左右指针连起来，一棵标准的二叉搜索树就立在了眼前。

它的核心规矩只有两条，但每一个字都极其讲究。

对于树上的**任意一个节点 `x`**：
- 它的**整棵左子树**里所有节点的值，都严格小于 `x.val`；
- 它的**整棵右子树**里所有节点的值，都严格大于 `x.val`。

请你把「整棵」这两个字在脑海里狠狠划上重点！无数人在面试手写 [验证二叉搜索树](https://algo.codefather.cn/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 时翻车，就是因为只检查了 `node.left.val < node.val < node.right.val` 这层局部父子关系。试想一下，根节点是 `5`，右孩子是 `6`，右孩子 `6` 的左孩子却是 `3`，局部看 `3 < 6` 好像没毛病，可 `3` 身在 `5` 的右子树里却比 `5` 还小，早就破坏了全局 BST 规则！验证 BST 时，必须把祖先传下来的合法上下界区间 `(min, max)` 一路往下递送。

由这条左小右大规则还能直接推出 BST 最迷人的一条神级推论，**对任意合法的二叉搜索树执行一遍中序遍历（左 → 根 → 右），输出的结果必定是严格递增的有序序列**。找第 `k` 小的元素、按区间 `[low, high]` 批量查数据、找某个值的前驱和后继，全都是顺着这条中序规律水到渠成。

## 查、插、删三大动作的底层走法

查找和插入在 BST 里特别丝滑。

![删除 BST 双孩子节点：找右子树最左下角中序后继替身覆写再删除](../../../../assets/whiteboard/binary-search-tree-delete-zh.jpg)

查找目标值 `target` 时，从树根出发一路比大小，撞见相等直接返回，`target < curr.val` 就拐进左子树，`target > curr.val` 就拐进右子树，直到撞见 `null` 说明树里压根没这个数。

插入新值 `val` 时走的是同一条路，沿着左小右大一直顺藤摸瓜走到某个空位 `null`，直接把新节点挂上去就行，不用搬动任何其他节点。

真正让新手容易发怵、面试官最爱考手撕的，是 **BST 的删除操作（LeetCode 450）**。想删掉目标节点 `target` 且不破坏整棵树的左小右大规矩，按它手下有几个孩子分成三种情况来拆解，瞬间就清晰了：

1. **没有孩子（叶子节点）**，最省事，直接把父节点指向它的指针改成 `null` 删掉即可。
2. **只有 1 个孩子**，也非常简单，让它唯一的左孩子或右孩子直接「子承父业」顶替上来，接上原父节点的指针就行。
3. **同时有左、右 2 个孩子**，这是唯一需要动点脑筋的情况。不能直接把节点抽走，否则下面两片子树会同时断线。工程和教材通用做法是找一个「最接近当前值、替换进来后绝对不破坏左小右大顺序」的替身，这个人选恰好有两个，要么是**右子树里最小的节点（中序后继，一路往右子树最左下角走就能找到）**，要么是**左子树里最大的节点（中序前驱）**。把替身的数值直接拷贝覆盖到当前节点上，再去右子树里把那个替身节点删掉。最妙的地方在于，右子树最左下角的节点一定没有左孩子，所以删除替身瞬间退化成了刚才极其简单的情况 1 或情况 2！

## 普通 BST 的致命弱点与复杂度表

BST 在数据随机插入时表现非常亮眼，树长得胖瘦均匀，树高稳稳维持在 $O(\log n)$，查、插、删全都只需走二十步左右就能搞定百万数据。

![均衡 BST 查找 O(log n) 与有序插入退化成斜链 O(n) 对比](../../../../assets/whiteboard/binary-search-tree-skew-zh.jpg)

可普通 BST 藏着一个足以让线上服务崩溃的致命弱点，那就是**它不会自己调平衡**。

假如你把已经排好序的数据 `[10, 20, 30, 40, 50]` 顺次插进一棵空 BST，`10` 当了树根，`20` 挂右边，`30` 继续挂右边，`40` 和 `50` 排着队往右下方斜着长，整棵树活生生退化成了一条单向链表！这时候树高 $h$ 暴涨到 $n$，所有原本指望 $O(\log n)$ 完成的查找、插入、删除统统劣化成 $O(n)$。

| 常见操作 | 平衡 / 随机平均复杂度 | 最坏退化（斜树）复杂度 | 核心说明 |
| --- | --- | --- | --- |
| 按值查找 `search` | $O(\log n)$ | $O(n)$ | 每层比较一次砍掉另一半子树 |
| 插入节点 `insert` | $O(\log n)$ | $O(n)$ | 沿查找路径落到空叶子位置挂接 |
| 删除节点 `delete` | $O(\log n)$ | $O(n)$ | 双孩子时借中序后继替身覆写再删替身 |
| 查最小值 / 最大值 | $O(\log n)$ | $O(n)$ | 分别一路向左或一路向右走到尽头 |
| 范围查询 `[low, high]` | $O(\log n + k)$ | $O(n)$ | 仅剪枝进入区间覆盖的子树，$k$ 为命中个数 |

正因为普通 BST 扛不住有序输入的退化打击，计算机科学家才在它身上装上了自动旋转调平机制，诞生了后面两篇主角 [AVL 平衡二叉树](https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 真实工程里有序搜索树的用武之地

虽然生产代码几乎不会裸用「无平衡保护」的普通 BST，但 BST 这套「动态维护有序性 + 范围剪枝」的能力模型支撑着无数高并发业务。

第一个典型场景是**内存级有序排行榜与分数段检索**。拿 [编程导航](https://www.codefather.cn) 的刷题积分榜来说，如果要一边实时更新用户分数，一边瞬间查出「积分在 800 到 1200 分之间的所有同学」或者「刚好比鱼皮高一名的前驱用户」，普通哈希表根本答不上来，而基于搜索树的有序容器顺着中序指针轻轻一扫就能在 $O(\log n + k)$ 里捞出完整清单。

第二个典型场景是**金融撮合引擎与电商价格档位匹配**。高频交易系统里不断涌入新买单和卖单，撮合引擎需要快速查到「大于等于当前报价的最低卖单（`ceiling`）」或「小于等于出价的最高买单（`floor`）」，并随手删掉已成交订单，搜索树天然把这些动态有序操作一网打尽。

第三个场景是**日程预约与区间冲突检查**。在线会议系统判断新预定的 `[14:00, 15:00]` 有没有撞上现有会议，把已有会议按开始时间塞进搜索树（像 LeetCode 729 经典日程表题），查一次相邻前驱和后继区间就能在 $O(\log n)$ 内给出明确答复。

第四个身份更是重中之重，BST 是几乎所有工业级平衡树（AVL、红黑树、Treap、Splay、B+ 树）的共同内核，把 BST 增删查和前驱后继摸透之后，后面学平衡树只需要多学一套「防歪斜旋转策略」就行。

## BST、哈希表与二叉堆到底怎么选

大厂面试做系统设计题时，经常会把 BST、[链地址哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [二叉堆](https://algo.codefather.cn/data/tree/binary-heap?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 摆在同一张桌子上让你做选型。

先对比 **BST 和哈希表**。如果你的业务只需要精准点查 `get(key)` 和去重，压根不在乎顺序，哈希表的均摊 $O(1)$ 速度稳稳碾压搜索树。可一旦业务冒出「按顺序遍历」「查大于等于 `x` 的最小值」「查 `[L, R]` 区间内的全部记录」这三类需求，哈希表就束手无策了，必须请出平衡 BST。想看更细致的面试答题维度，可以顺手读一遍 [哈希表 vs 二叉搜索树深度对比](https://algo.codefather.cn/compare/hash-table-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

再对比 **BST 和二叉堆**。很多同学刚学堆时会纳闷，堆不是也能放数字吗？区别特别清晰，二叉堆只盯住最顶上的全局最大值或最小值，看堆顶只要 $O(1)$，可它不管左右子树谁大谁小，想在堆里查任意一个指定值或者把全堆从小到大完整输出，它完全做不到 $O(\log n)$ 查找；而 BST 虽然拿最值要走 $O(\log n)$，却支持任意值查找、任意值删除和有序范围遍历。详情可以对照 [堆 vs 二叉搜索树深度对比](https://algo.codefather.cn/compare/heap-vs-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现完整 BST 与面试双核高频题

下面两份代码工坊带你把 BST 从底层实现到面试必杀技一网打尽。第一份手写一个带 `insert`、`search`、`delete`（覆盖叶子、单孩子、双孩子后继替身全部三种分支）和 `rangeQuery` 区间查询的完整 `BinarySearchTree`；第二份直接攻克大厂面试最爱考的组合拳，用上下界区间法严格校验 BST（LC 98）并配合迭代中序高效求第 `k` 小元素（LC 230）。

### 1、完整二叉搜索树（含双孩子删除与区间查询）

重点留意 `_deleteNode` 里处理双孩子节点时，如何用 `_findMin(node.right)` 揪出中序后继并优雅地完成替身覆写。

#### 💻 完整二叉搜索树（增删查与范围剪枝）

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Optional

class TreeNode:
    def __init__(self, val: int):
        self.val = val
        self.left: Optional["TreeNode"] = None
        self.right: Optional["TreeNode"] = None

class BinarySearchTree:
    def __init__(self):
        self.root: Optional[TreeNode] = None

    def insert(self, val: int) -> None:
        def put(node: Optional[TreeNode], v: int) -> TreeNode:
            if not node:
                return TreeNode(v)
            if v < node.val:
                node.left = put(node.left, v)
            elif v > node.val:
                node.right = put(node.right, v)
            return node
        self.root = put(self.root, val)

    def search(self, target: int) -> bool:
        curr = self.root
        while curr:
            if target == curr.val:
                return True
            curr = curr.left if target < curr.val else curr.right
        return False

    def delete(self, val: int) -> None:
        def find_min(node: TreeNode) -> TreeNode:
            while node.left:
                node = node.left
            return node

        def remove(node: Optional[TreeNode], v: int) -> Optional[TreeNode]:
            if not node:
                return None
            if v < node.val:
                node.left = remove(node.left, v)
            elif v > node.val:
                node.right = remove(node.right, v)
            else:
                if not node.left:
                    return node.right
                if not node.right:
                    return node.left
                succ = find_min(node.right)
                node.val = succ.val
                node.right = remove(node.right, succ.val)
            return node

        self.root = remove(self.root, val)

    def range_query(self, low: int, high: int) -> List[int]:
        res: List[int] = []
        def walk(node: Optional[TreeNode]) -> None:
            if not node:
                return
            if node.val > low:
                walk(node.left)
            if low <= node.val <= high:
                res.append(node.val)
            if node.val < high:
                walk(node.right)
        walk(self.root)
        return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(val) {
    const insertNode = (node, v) => {
      if (!node) return new TreeNode(v);
      if (v < node.val) node.left = insertNode(node.left, v);
      else if (v > node.val) node.right = insertNode(node.right, v);
      return node;
    };
    this.root = insertNode(this.root, val);
  }

  search(target) {
    let curr = this.root;
    while (curr) {
      if (target === curr.val) return true;
      curr = target < curr.val ? curr.left : curr.right;
    }
    return false;
  }

  delete(val) {
    const findMin = (node) => {
      while (node.left) node = node.left;
      return node;
    };
    const removeNode = (node, v) => {
      if (!node) return null;
      if (v < node.val) {
        node.left = removeNode(node.left, v);
      } else if (v > node.val) {
        node.right = removeNode(node.right, v);
      } else {
        // 情况 1 & 2：叶子或单孩子
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        // 情况 3：双孩子 -> 用右子树最小节点（中序后继）顶替并删掉原后继
        const succ = findMin(node.right);
        node.val = succ.val;
        node.right = removeNode(node.right, succ.val);
      }
      return node;
    };
    this.root = removeNode(this.root, val);
  }

  inorder() {
    const res = [];
    const walk = (n) => {
      if (!n) return;
      walk(n.left);
      res.push(n.val);
      walk(n.right);
    };
    walk(this.root);
    return res;
  }

  rangeQuery(low, high) {
    const res = [];
    const walk = (n) => {
      if (!n) return;
      if (n.val > low) walk(n.left);
      if (n.val >= low && n.val <= high) res.push(n.val);
      if (n.val < high) walk(n.right);
    };
    walk(this.root);
    return res;
  }
}

const bst = new BinarySearchTree();
[50, 30, 70, 20, 40, 60, 80].forEach((v) => bst.insert(v));
const range = bst.rangeQuery(30, 65);
bst.delete(50); // 删除双孩子根节点 50，应由 60 顶替
const sorted = bst.inorder();
console.log("范围[30,65]:", range, "删 50 后新根:", bst.root.val, "中序:", sorted);
console.log(
  JSON.stringify(range) === "[30,40,50,60]" &&
  bst.root.val === 60 &&
  !bst.search(50) &&
  JSON.stringify(sorted) === "[20,30,40,60,70,80]"
    ? "✅ BST 增删查、双孩子后继替换与范围查询全部通过"
    : "❌ 请检查 BST 实现"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TreeNode {
  left: TreeNode | null = null;
  right: TreeNode | null = null;
  constructor(public val: number) {}
}

class BinarySearchTree {
  root: TreeNode | null = null;

  insert(val: number): void {
    const put = (node: TreeNode | null, v: number): TreeNode => {
      if (!node) return new TreeNode(v);
      if (v < node.val) node.left = put(node.left, v);
      else if (v > node.val) node.right = put(node.right, v);
      return node;
    };
    this.root = put(this.root, val);
  }

  search(target: number): boolean {
    let curr = this.root;
    while (curr) {
      if (target === curr.val) return true;
      curr = target < curr.val ? curr.left : curr.right;
    }
    return false;
  }

  delete(val: number): void {
    const findMin = (node: TreeNode): TreeNode => {
      while (node.left) node = node.left;
      return node;
    };
    const remove = (node: TreeNode | null, v: number): TreeNode | null => {
      if (!node) return null;
      if (v < node.val) node.left = remove(node.left, v);
      else if (v > node.val) node.right = remove(node.right, v);
      else {
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        const succ = findMin(node.right);
        node.val = succ.val;
        node.right = remove(node.right, succ.val);
      }
      return node;
    };
    this.root = remove(this.root, val);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BinarySearchTree {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    private TreeNode root;

    public void insert(int val) { root = put(root, val); }

    private TreeNode put(TreeNode node, int val) {
        if (node == null) return new TreeNode(val);
        if (val < node.val) node.left = put(node.left, val);
        else if (val > node.val) node.right = put(node.right, val);
        return node;
    }

    public boolean search(int target) {
        TreeNode curr = root;
        while (curr != null) {
            if (target == curr.val) return true;
            curr = target < curr.val ? curr.left : curr.right;
        }
        return false;
    }

    public void delete(int val) { root = remove(root, val); }

    private TreeNode remove(TreeNode node, int val) {
        if (node == null) return null;
        if (val < node.val) node.left = remove(node.left, val);
        else if (val > node.val) node.right = remove(node.right, val);
        else {
            if (node.left == null) return node.right;
            if (node.right == null) return node.left;
            TreeNode succ = node.right;
            while (succ.left != null) succ = succ.left;
            node.val = succ.val;
            node.right = remove(node.right, succ.val);
        }
        return node;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct TreeNode {
    int val;
    TreeNode *left = nullptr, *right = nullptr;
    explicit TreeNode(int v) : val(v) {}
};

class BinarySearchTree {
    TreeNode* root = nullptr;

    TreeNode* insertNode(TreeNode* node, int val) {
        if (!node) return new TreeNode(val);
        if (val < node->val) node->left = insertNode(node->left, val);
        else if (val > node->val) node->right = insertNode(node->right, val);
        return node;
    }

    TreeNode* removeNode(TreeNode* node, int val) {
        if (!node) return nullptr;
        if (val < node->val) node->left = removeNode(node->left, val);
        else if (val > node->val) node->right = removeNode(node->right, val);
        else {
            if (!node->left) { TreeNode* r = node->right; delete node; return r; }
            if (!node->right) { TreeNode* l = node->left; delete node; return l; }
            TreeNode* succ = node->right;
            while (succ->left) succ = succ->left;
            node->val = succ->val;
            node->right = removeNode(node->right, succ->val);
        }
        return node;
    }

public:
    void insert(int val) { root = insertNode(root, val); }
    void remove(int val) { root = removeNode(root, val); }
    bool search(int target) const {
        TreeNode* curr = root;
        while (curr) {
            if (target == curr->val) return true;
            curr = target < curr->val ? curr->left : curr->right;
        }
        return false;
    }
};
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

func insertBST(node *TreeNode, val int) *TreeNode {
	if node == nil {
		return &TreeNode{Val: val}
	}
	if val < node.Val {
		node.Left = insertBST(node.Left, val)
	} else if val > node.Val {
		node.Right = insertBST(node.Right, val)
	}
	return node
}

func deleteBST(node *TreeNode, val int) *TreeNode {
	if node == nil {
		return nil
	}
	if val < node.Val {
		node.Left = deleteBST(node.Left, val)
	} else if val > node.Val {
		node.Right = deleteBST(node.Right, val)
	} else {
		if node.Left == nil {
			return node.Right
		}
		if node.Right == nil {
			return node.Left
		}
		succ := node.Right
		for succ.Left != nil {
			succ = succ.Left
		}
		node.Val = succ.Val
		node.Right = deleteBST(node.Right, succ.Val)
	}
	return node
}
```

</details>


### 2、验证 BST（避开局部校验陷阱）与第 k 小元素

下面这段测试专门构造了经典陷阱树 `[5, 4, 6, null, null, 3, 7]`（局部父子都合法，却在根 `5` 的右子树里藏着一个更小的 `3`），跑一遍就能亲眼见证上下界校验法如何一剑识破伪 BST。

#### 💻 严格验证 BST（LC 98）与第 k 小元素（LC 230）

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def is_valid_bst(root: Optional[TreeNode], lo: float = float("-inf"), hi: float = float("inf")) -> bool:
    if not root:
        return True
    if not (lo < root.val < hi):
        return False
    return is_valid_bst(root.left, lo, root.val) and is_valid_bst(root.right, root.val, hi)

def kth_smallest(root: Optional[TreeNode], k: int) -> int:
    stack, curr = [], root
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        k -= 1
        if k == 0:
            return curr.val
        curr = curr.right
    return -1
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

// 透传祖先 (min, max) 区间严格校验 BST（LC 98）
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}

// 迭代中序遍历：找到第 k 小立即收工，不扫剩余子树（LC 230）
function kthSmallest(root, k) {
  const stack = [];
  let curr = root;
  while (curr || stack.length) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop();
    if (--k === 0) return curr.val;
    curr = curr.right;
  }
  return -1;
}

const validTree = new TreeNode(
  50,
  new TreeNode(30, new TreeNode(20), new TreeNode(40)),
  new TreeNode(70, new TreeNode(60), new TreeNode(80))
);
// 经典陷阱树：右子树 6 的左孩子是 3（局部 3 < 6，但全局 3 < 5 违法！）
const trapTree = new TreeNode(5, new TreeNode(4), new TreeNode(6, new TreeNode(3), new TreeNode(7)));

const ok1 = isValidBST(validTree);
const ok2 = isValidBST(trapTree);
const third = kthSmallest(validTree, 3);
console.log("合法树校验:", ok1, "陷阱树识破:", !ok2, "第 3 小元素:", third);
console.log(
  ok1 === true && ok2 === false && third === 40
    ? "✅ BST 上下界校验与第 k 小元素全部通过"
    : "❌ 校验失败"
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

function isValidBST(root: TreeNode | null, min = -Infinity, max = Infinity): boolean {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}

function kthSmallest(root: TreeNode | null, k: number): number {
  const stack: TreeNode[] = [];
  let curr = root;
  while (curr || stack.length > 0) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop()!;
    if (--k === 0) return curr.val;
    curr = curr.right;
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BSTInterviewPatterns {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    public static boolean isValidBST(TreeNode root) {
        return check(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private static boolean check(TreeNode node, long min, long max) {
        if (node == null) return true;
        if (node.val <= min || node.val >= max) return false;
        return check(node.left, min, node.val) && check(node.right, node.val, max);
    }

    public static int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode curr = root;
        while (curr != null || !stack.isEmpty()) {
            while (curr != null) { stack.push(curr); curr = curr.left; }
            curr = stack.pop();
            if (--k == 0) return curr.val;
            curr = curr.right;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <climits>
#include <stack>

struct TreeNode {
    int val;
    TreeNode *left, *right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr) : val(v), left(l), right(r) {}
};

bool isValidBST(TreeNode* root, long long lo = LLONG_MIN, long long hi = LLONG_MAX) {
    if (!root) return true;
    if (root->val <= lo || root->val >= hi) return false;
    return isValidBST(root->left, lo, root->val) && isValidBST(root->right, root->val, hi);
}

int kthSmallest(TreeNode* root, int k) {
    std::stack<TreeNode*> st;
    TreeNode* curr = root;
    while (curr || !st.empty()) {
        while (curr) { st.push(curr); curr = curr->left; }
        curr = st.top(); st.pop();
        if (--k == 0) return curr->val;
        curr = curr->right;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "math"

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func isValidBST(root *TreeNode) bool {
	var check func(n *TreeNode, lo, hi int64) bool
	check = func(n *TreeNode, lo, hi int64) bool {
		if n == nil {
			return true
		}
		v := int64(n.Val)
		if v <= lo || v >= hi {
			return false
		}
		return check(n.Left, lo, v) && check(n.Right, v, hi)
	}
	return check(root, math.MinInt64, math.MaxInt64)
}

func kthSmallest(root *TreeNode, k int) int {
	stack := []*TreeNode{}
	curr := root
	for curr != nil || len(stack) > 0 {
		for curr != nil {
			stack = append(stack, curr)
			curr = curr.Left
		}
		curr = stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		k--
		if k == 0 {
			return curr.Val
		}
		curr = curr.Right
	}
	return -1
}
```

</details>


## 常见衍生与下一步学习路线

摸清普通 BST 的全部脾气和「有序输入退化成链表」的痛点之后，下一步的水到渠成感就拉满了。

第一步先刷下方三道站内精讲 Hot 100 真题把基础焊牢，按顺序推荐做 [验证二叉搜索树](https://algo.codefather.cn/problems/98-validate-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[二叉搜索树中第 K 小的元素](https://algo.codefather.cn/problems/230-kth-smallest-element-in-a-bst?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [将有序数组转换为二叉搜索树](https://algo.codefather.cn/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第二步立刻解锁普通 BST 的第一个硬核进化形态 [AVL 平衡二叉树](https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲眼看看科学家是怎么用 LL、RR、LR、RL 四招优雅旋转把歪掉的搜索树瞬间掰直的。

## 配套 LeetCode 真题

- [#98 验证二叉搜索树](https://leetcode.cn/problems/validate-binary-search-tree/) (Medium)
- [#230 二叉搜索树中第 K 小的元素](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/) (Medium)
- [#108 将有序数组转换为二叉搜索树](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/) (Easy)
- [#450 删除二叉搜索树中的节点](https://leetcode.cn/problems/delete-node-in-a-bst/) (Medium)
- [#701 二叉搜索树中的插入操作](https://leetcode.cn/problems/insert-into-a-binary-search-tree/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么验证 BST 时不能只判断左孩子小于根、右孩子大于根？**

BST 要求的是整棵左子树都小于根、整棵右子树都大于根。如果只看父子相邻一层，像根为 5、右子为 6、右子的左子为 3 这种结构，3 小于 6 局部合法，可 3 处在 5 的右子树里却小于 5，整体已经违法。正确做法是递归往下传递上下界 (min, max)，或检查中序遍历是否严格递增。

**Q: 普通 BST 为什么会退化成 O(n)，工业界是怎么解决的？**

普通 BST 只管按大小挂新节点，从不调整树的形状。一旦业务数据按升序、降序或接近有序的顺序插进来，所有节点会偏倒在同一边变成单链。工业界会在每次插删后自动维护高度平衡，比如 Java TreeMap 和 C++ std::map 用的红黑树、读多写少场景用的 AVL 树，或者数据库磁盘索引里的 B+ 树。

**Q: BST 删除带有两个孩子的节点时，用右子树最小节点顶替还是左子树最大节点顶替更好？**

两者在正确性和时间复杂度上完全等价。右子树最左下角的中序后继只可能没有左孩子，左子树最右下角的中序前驱只可能没有右孩子，替换后再删替身都非常简单。在连续大规模随机删除的理论实验里，交替使用前驱和后继还能稍微减缓普通无平衡 BST 偏向一侧倾斜的速度。

**Q: 如果业务数据里存在重复的键值，二叉搜索树该怎么处理？**

工程上有三种常见做法。最干净推荐的是在节点里额外存一个 count 计数（或挂载值列表），插到相同键直接 count++，删的时候先 count--，减到 0 再真正摘除节点；也可以统一规定相等值一律放进右子树（如 C++ std::multimap 的策略），查询和删除时保持同一套方向约定即可。

**Q: 面试里同时能用哈希表和 BST 解决的问题，怎么跟面试官讲清楚取舍？**

直接从「是否需要有序性」和「最坏延迟要求」两个维度对比。哈希表点查均摊 O(1) 更快，但无序且偶发扩容 rehash 抖动和哈希冲突风险；平衡 BST 虽然单次 O(log n) 略慢一拍，却天生支持升序遍历、区间扫描、前驱后继和排名统计，且最坏延迟稳如泰山没有扩容毛刺。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
