# #226 翻转二叉树 (Invert Binary Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/226-invert-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/226-invert-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/invert-binary-tree/](https://leetcode.cn/problems/invert-binary-tree/)

翻转二叉树通过递归或队列遍历，把每个非空节点的左右孩子指针原地互换。不管用自顶向下的前序互换还是自底向上的后序互换，整棵树每个节点都只要交换 1 次指针，就能在 O(n) 时间和 O(h) 空间内完成彻底镜像。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给你一棵二叉树的根节点，请你把整棵树彻底左右镜像翻转一遍，让树里每个节点的左子树和右子树互换位置，最后返回翻转后的根节点。

翻转二叉树在程序员圈子里特别出名，连 Homebrew 作者都曾发推自嘲，说自己没在白板上写出这道题就被拒了。其实一旦换上递归的眼光来看，它的代码干净得让人想笑！

试着把一棵二叉树举到一面竖直镜子前面，镜子里的树到底长啥样？对于当前根节点来说，它的新左子树应该是「原来右子树翻完后的样子」，新右子树应该是「原来左子树翻完后的样子」。

换个更直白的说法，只要让树里的每一个节点都老老实实把左手牵着的孩子和右手牵着的孩子互换 1 次，整棵树从顶到底自然就完成彻底镜像了。

写代码时有两种完全等价的顺序。一种是后序写法，先递归翻好左右两棵子树拿到 `invertedLeft` 和 `invertedRight`，再把 `root.left` 挂成 `invertedRight`、`root.right` 挂成 `invertedLeft`。另一种是前序写法，先直接把当前节点的左右指针互换，再递归去翻新的左右子树。

**这里藏着唯一一个容易中招的暗坑，千万别把交换动作夹在中序遍历正中间！**

你想啊，如果你先翻了左子树，紧接着把左右孩子互换，再去递归翻现在的「右孩子」，那此刻站在右边的其实是刚才已经翻过一遍的老左子树！结果左子树像一件衣服翻正面又翻回反面等于白干，原来的右子树压根一次没动。

只要老老实实选前序、后序，或者用 BFS 队列每次弹出节点互换左右孩子，就绝对不会踩这个坑。

## 手算推演示例

假设咱们有一棵满二叉树，根节点是 `6`，左子树是 `3`（左孩子 `1`、右孩子 `4`），右子树是 `9`（左孩子 `7`、右孩子 `11`）。

用自底向上的后序递归走一遍，先钻进左子树 `3`。叶子 `1` 和 `4` 翻完保持原样，节点 `3` 把左右孩子对调，变成左孩子 `4`、右孩子 `1`。

再钻进右子树 `9`，叶子 `7` 和 `11` 保持不变，节点 `9` 把左右孩子对调，变成左孩子 `11`、右孩子 `7`。

最后回到根节点 `6`，把翻好的右子树 `9` 挂到 `6.left`，翻好的左子树 `3` 挂到 `6.right`。按层读出整棵树，从 `[6, 3, 9, 1, 4, 7, 11]` 利索地镜像成了 `[6, 9, 3, 11, 7, 4, 1]`。

**复杂度分析**: `O(n)` / `O(h)` — 每个节点刚好被访问并互换 1 次左右指针，时间复杂度是 O(n)。递归栈最大深度等于树高 h，平衡树是 O(log n)，最坏退化成单链是 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from __future__ import annotations
from typing import Optional


class TreeNode:
    def __init__(
        self,
        val: int = 0,
        left: Optional[TreeNode] = None,
        right: Optional[TreeNode] = None,
    ) -> None:
        self.val = val
        self.left = left
        self.right = right


def invert_tree(root: Optional[TreeNode]) -> Optional[TreeNode]:
    if root is None:
        return None
    inverted_left = invert_tree(root.left)
    inverted_right = invert_tree(root.right)
    root.left = inverted_right
    root.right = inverted_left
    return root
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function invertTree(root) {
  if (root === null) {
    return null;
  }
  const invertedLeft = invertTree(root.left);
  const invertedRight = invertTree(root.right);
  root.left = invertedRight;
  root.right = invertedLeft;
  return root;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(
    val = 0,
    left: TreeNode | null = null,
    right: TreeNode | null = null
  ) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function invertTree(root: TreeNode | null): TreeNode | null {
  if (root === null) {
    return null;
  }
  const invertedLeft = invertTree(root.left);
  const invertedRight = invertTree(root.right);
  root.left = invertedRight;
  root.right = invertedLeft;
  return root;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
class Solution {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;
        TreeNode(int val) {
            this.val = val;
        }
    }

    public TreeNode invertTree(TreeNode root) {
        if (root == null) {
            return null;
        }
        TreeNode invertedLeft = invertTree(root.left);
        TreeNode invertedRight = invertTree(root.right);
        root.left = invertedRight;
        root.right = invertedLeft;
        return root;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (root == nullptr) {
            return nullptr;
        }
        TreeNode* invertedLeft = invertTree(root->left);
        TreeNode* invertedRight = invertTree(root->right);
        root->left = invertedRight;
        root->right = invertedLeft;
        return root;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

type TreeNode struct {
	Val   int
	Left  *TreeNode
	Right *TreeNode
}

func invertTree(root *TreeNode) *TreeNode {
	if root == nil {
		return nil
	}
	invertedLeft := invertTree(root.Left)
	invertedRight := invertTree(root.Right)
	root.Left = invertedRight
	root.Right = invertedLeft
	return root
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果树特别深担心递归爆栈，迭代版怎么写？**

用队列跑广度优先遍历（BFS）或者拿显式栈模拟深度优先遍历都行。先把根节点放进队列，每次弹出一个节点就互换它的 `left` 和 `right`，再把非空的左右孩子放回队列，一直跑到队列清空就翻完了。

**Q: 如果题目要求不能破坏原来的树，要返回一棵全新的镜像树，代码怎么改？**

把原地修改指针改成每次新建节点就行，遇到非空节点直接返回 `new TreeNode(root.val, invertTree(root.right), invertTree(root.left))`。这样原树原封不动，咱们也拿到了一棵完全独立的镜像副本。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
