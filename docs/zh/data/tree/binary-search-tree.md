# 二叉搜索树（BST） (Binary Search Tree (BST))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉搜索树（BST）（Binary Search Tree (BST)），左子树全小于根、右子树全大于根，中序遍历直接输出有序序列，平均 O(log n) 查插删。它的典型操作复杂度为访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 为什么需要它

鱼皮在给编程导航后台做一个用户积分榜，每天都有两个高频需求。一个是要快速查找某个积分存不存在，另一个是要随时插入新用户的积分，还要删除退榜用户的记录。

如果直接用有序数组来存，二分查找确实很快，可每次插入或者删除一个中间元素，后面几万条数据都得跟着一起挪动位置，效率太低了。换成长长的普通链表，插入和删除倒是省事，可查找的时候压根儿没法跳着找，只能从头到尾慢慢遍历。

**二叉搜索树就是为了把「查找快」和「增删快」这两件好事凑到一起而诞生的。**

## 记住一条铁律

二叉搜索树英文简称 BST，它是一棵特别讲规矩的二叉树。你只需要死死记住一条规则，这棵树就彻底看懂了。

对于树里的任意一个节点，它左子树里所有节点的值都比它小，它右子树里所有节点的值都比它大。而且它的左子树和右子树本身，也必须遵守一模一样的规则。

这条规则带来一个很爽的副产品。只要你按照「左孩子、自己、右孩子」的中序遍历去读取整棵树，吐出来的数字天然就是从小到大排好序的。

## 跟着手算一遍

光听概念还是有点飘，咱们拿 `50、30、70、20、40、60` 这 6 个数字亲手建一棵树。

先把 `50` 放上去当根节点。接着来了一个 `30`，比 `50` 小，乖乖挂到 `50` 的左边。

再来一个 `70`，比 `50` 大，挂到 `50` 的右边。

后面来的 `20` 先跟根 `50` 比较，偏小往左走到 `30`，还是比 `30` 小，挂到 `30` 左边。同样道理，`40` 挂到 `30` 右边，`60` 挂到 `70` 左边。

现在鱼皮想查找 `40`，根本不用把 6 个数全看一遍。从 `50` 出发发现 `40` 更小，直接排除整棵右子树往左走；来到 `30` 发现 `40` 更大，往右走一步就精准命中 `40`。每走一层就能砍掉一半搜索范围，理想状态下耗时只有 `O(log n)`。

删除节点稍微讲究一点，分 3 种情况处理。如果目标节点没有孩子，直接移除就行；如果只有一个孩子，让孩子直接顶替它的位置；如果左右孩子都在，就去右子树里找到最小的那个节点替换上来，整棵树的规矩纹丝不动。

## 真实应用和避坑

像 C++ 的 `std::map`、Java 的 `TreeMap` 以及数据库里的各种有序索引，最底层的思想起点全都是二叉搜索树。

不过新手刚用它，最容易踩到一个致命大坑。如果你按从小到大的顺序依次插入 `10、20、30、40`，每个新节点都会一路往右边挂，整棵树直接退化成一根歪斜的单链表，查找速度瞬间跌回 `O(n)`。

另外写代码验证一棵树是不是合法 BST 时，千万别只检查「左孩子小于父节点、右孩子大于父节点」，因为左子树深处冒出一个比爷爷还大的数字同样违规，必须把合法的上下界范围一路传下去校验。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class BSTNode:
    def __init__(self, val: int):
        self.val, self.left, self.right = val, None, None

def insert_bst(root: BSTNode | None, val: int) -> BSTNode:
    if not root:
        return BSTNode(val)
    if val < root.val:
        root.left = insert_bst(root.left, val)
    elif val > root.val:
        root.right = insert_bst(root.right, val)
    return root

def search_bst(root: BSTNode | None, target: int) -> BSTNode | None:
    cur = root
    while cur:
        if cur.val == target:
            return cur
        cur = cur.left if target < cur.val else cur.right
    return None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BSTNode {
  constructor(val) { this.val = val; this.left = null; this.right = null; }
}

function insertBST(root, val) {
  if (!root) return new BSTNode(val);
  if (val < root.val) root.left = insertBST(root.left, val);
  else if (val > root.val) root.right = insertBST(root.right, val);
  return root;
}

function searchBST(root, target) {
  let cur = root;
  while (cur) {
    if (cur.val === target) return cur;
    cur = target < cur.val ? cur.left : cur.right;
  }
  return null;
}

function inorder(root, out = []) {
  if (!root) return out;
  inorder(root.left, out);
  out.push(root.val);
  inorder(root.right, out);
  return out;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class BSTNode {
  left: BSTNode | null = null;
  right: BSTNode | null = null;
  constructor(public val: number) {}
}

export function insertBST(root: BSTNode | null, val: number): BSTNode {
  if (!root) return new BSTNode(val);
  if (val < root.val) root.left = insertBST(root.left, val);
  else if (val > root.val) root.right = insertBST(root.right, val);
  return root;
}

export function searchBST(root: BSTNode | null, target: number): BSTNode | null {
  let cur = root;
  while (cur) {
    if (cur.val === target) return cur;
    cur = target < cur.val ? cur.left : cur.right;
  }
  return null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BinarySearchTree {
    static class Node {
        int val; Node left, right;
        Node(int v) { val = v; }
    }
    public static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.val) root.left = insert(root.left, val);
        else if (val > root.val) root.right = insert(root.right, val);
        return root;
    }
    public static Node search(Node root, int target) {
        while (root != null && root.val != target) {
            root = target < root.val ? root.left : root.right;
        }
        return root;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct BSTNode {
    int val;
    BSTNode *left = nullptr, *right = nullptr;
    explicit BSTNode(int v) : val(v) {}
};

BSTNode* insertBST(BSTNode* root, int val) {
    if (!root) return new BSTNode(val);
    if (val < root->val) root->left = insertBST(root->left, val);
    else if (val > root->val) root->right = insertBST(root->right, val);
    return root;
}

BSTNode* searchBST(BSTNode* root, int target) {
    while (root && root->val != target) {
        root = target < root->val ? root->left : root->right;
    }
    return root;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package tree

type BSTNode struct {
	Val         int
	Left, Right *BSTNode
}

func InsertBST(root *BSTNode, val int) *BSTNode {
	if root == nil {
		return &BSTNode{Val: val}
	}
	if val < root.Val {
		root.Left = InsertBST(root.Left, val)
	} else if val > root.Val {
		root.Right = InsertBST(root.Right, val)
	}
	return root
}

func SearchBST(root *BSTNode, target int) *BSTNode {
	for root != nil && root.Val != target {
		if target < root.Val {
			root = root.Left
		} else {
			root = root.Right
		}
	}
	return root
}
```

</details>

## 配套 LeetCode 真题

- [#700 二叉搜索树中的搜索](https://leetcode.cn/problems/search-in-a-binary-search-tree/) (Easy)
- [#98 验证二叉搜索树](https://leetcode.cn/problems/validate-binary-search-tree/) (Medium)

## 常见问题 (FAQ)

**Q: 二叉搜索树（BST） 的时间和空间复杂度分别是多少？**

二叉搜索树（BST） 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 二叉搜索树（BST）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 二叉搜索树（BST）？**

左子树全小于根、右子树全大于根，中序遍历直接输出有序序列，平均 O(log n) 查插删。在树形结构相关的刷题或工程研发中，当你遇到与 二叉搜索树（BST）、Binary Search Tree (BST)、binary-search-tree 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，二叉搜索树（BST） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 二叉搜索树（BST） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 二叉搜索树（BST） 在真实后端或前端软件工程中有哪些应用？**

作为树形结构中的基础构建模块，二叉搜索树（BST） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 二叉搜索树（BST） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「树形结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
