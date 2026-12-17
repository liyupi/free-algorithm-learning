# 二叉搜索树（BST） (Binary Search Tree (BST))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉搜索树（BST）（Binary Search Tree (BST)）是左子树全小于根、右子树全大于根，中序遍历直接输出有序序列，平均 O(log n) 查插删。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**二叉搜索树（BST）** 属于「树形结构」核心板块。用最通俗的大白话来理解，左子树全小于根、右子树全大于根，中序遍历直接输出有序序列，平均 O(log n) 查插删。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **二叉搜索树（BST）**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「二叉搜索树（BST）、Binary Search Tree (BST)、binary-search-tree、BST」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **二叉搜索树（BST）** 来打破性能瓶颈。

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
