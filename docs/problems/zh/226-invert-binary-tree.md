# #226 翻转二叉树 (Invert Binary Tree)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/226-invert-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/226-invert-binary-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/invert-binary-tree/](https://leetcode.cn/problems/invert-binary-tree/)

翻转二叉树通过递归或队列遍历把每个非空节点的左右孩子指针原地互换。无论采用自顶向下的前序互换还是自底向上的后序互换，整棵树每个节点都只需交换一次指针，即可在 O(n) 时间和 O(h) 空间内完成全局镜像。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Easy | binary-tree | `O(n)` | `O(h)` |

## 题目核心要求

给定一棵二叉树的根节点，请你将整棵树做一次完整的左右镜像翻转，让每个节点的左子树与右子树互换位置，最后返回翻转后的根节点。

翻转二叉树是一道在开发者圈子里颇具传奇色彩的经典面试题，因为 Homebrew 作者曾幽默调侃自己没在白板上写出它。其实只要用递归的眼光去看待镜像这件事，整道题的逻辑干净得不可思议。

想象你把一棵二叉树放到一面竖直的镜子前，整棵树的镜像结果究竟由什么决定？对于当前的根节点来说，它的新左子树应该是“原本右子树翻转之后的模样”，它的新右子树应该是“原本左子树翻转之后的模样”。换句话说，只要我们确保树里的每一个节点都老老实实地把自己的左孩子指针和右孩子指针互换一次，整棵树从上到下、从里到外就会自动完成彻底的左右镜像。

实现的时候，我们有两种完全等价的顺序。我们可以先递归翻转左子树和右子树拿到 `invertedLeft` 和 `invertedRight`，再把 `root.left` 设为 `invertedRight`、把 `root.right` 设为 `invertedLeft`；也可以先直接交换当前节点的左右指针，然后再分别对新的左子树和右子树递归执行翻转。

这里唯独要注意一个非常隐蔽的小坑：千万不要把交换动作放在中序遍历的中间！如果你先翻转了左子树，接着把左右孩子互换，然后再去递归翻转“右孩子”，那么此时站在右边位置上的其实是刚才已经翻过一遍的老左子树，结果左边被翻了两次变回原样，原来的右子树却一次都没翻过。只要坚持使用前序或后序遍历，或者采用 BFS 队列逐个弹出节点互换左右孩子，就绝对不会掉进这个陷阱。

## 手算推演示例

假设我们有一棵满二叉树，根节点是 `6`，左子树是 `3`（左孩子 `1`、右孩子 `4`），右子树是 `9`（左孩子 `7`、右孩子 `11`）。

采用自底向上的后序递归时，先进入左子树 `3`：叶子 `1` 和 `4` 翻转后保持自身不变，节点 `3` 把左右孩子互换后变成左孩子 `4`、右孩子 `1`。

接着进入右子树 `9`：叶子 `7` 和 `11` 保持不变，节点 `9` 把左右孩子互换后变成左孩子 `11`、右孩子 `7`。

最后回到根节点 `6`，把翻转好的右子树 `9` 挂到 `6.left`，把翻转好的左子树 `3` 挂到 `6.right`。最终按层读出整棵树，从原本的 `[6, 3, 9, 1, 4, 7, 11]` 完美镜像成了 `[6, 9, 3, 11, 7, 4, 1]`。

**复杂度分析**: `O(n)` / `O(h)` — 每个节点只被访问并交换左右指针一次，时间复杂度为 O(n)；递归调用栈的最大深度等于树的高度 h，最坏情况为 O(n)，平衡树下为 O(log n)。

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

**Q: 如果树特别深担心递归栈溢出，迭代写法该怎么实现？**

我们可以用队列执行广度优先遍历（BFS），或者用显式栈模拟深度优先遍历。把根节点放入队列后，每次弹出一个节点就把它的 left 和 right 互换，然后再把非空的左右孩子重新放回队列，直到队列为空即可完成整棵树的镜像翻转。

**Q: 如果要求不破坏原来的树，而是返回一棵全新的翻转二叉树，代码该怎么调整？**

只需要把原地赋值改成每次创建新节点即可：遇到非空节点时直接返回 new TreeNode(root.val, invertTree(root.right), invertTree(root.left))。这样原树保持完全只读，同时得到了一棵全新的镜像副本。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
