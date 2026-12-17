# #114 二叉树展开为链表 (Flatten Binary Tree to Linked List)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/114-flatten-binary-tree-to-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/114-flatten-binary-tree-to-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/)

二叉树展开为链表（LC 114）采用类 Morris 原地前驱嫁接法，对每个存在左子树的节点把原右子树接到左子树最右节点后面，再把左子树整体移到右侧，做到 O(n) 时间与 O(1) 额外空间。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | binary-tree | `O(n)` | `O(1)` |

## 题目核心要求

给你一棵二叉树的根节点，请你在不创建新节点的前提下，把整棵树原地拉直成一条单向链表。拉直后每个节点的左指针都必须清空，右指针要严格按照前序遍历的顺序串起下一个节点。

如果题目允许用额外内存，这道题其实特别好写。我们先跑一遍标准的前序遍历，把所有节点按顺序放进数组，再遍历数组把每个节点的左指针清空、右指针指向下一个节点就完事了。

不过这种写法需要 $O(n)$ 的额外空间，面试官出这道题时，十有八九会紧跟着问你，能不能不建数组也不用递归栈，直接用 $O(1)$ 空间在原地完成改造？

你可以把整棵树想象成一条不断分岔的铁轨，火车要严格按前序遍历的顺序先把左边支线跑完，才能接回右边主线。

站在当前节点 `curr` 来看，前序遍历访问完 `curr` 之后，会先钻进它的左子树，把整棵左子树跑完，才会轮到 `curr` 原来的右子树。也就是说，`curr` 原来的右子树入口，刚好应该焊在「左子树前序遍历的最后一个节点」的右边！

那这个尾巴节点藏在哪里呢？因为前序遍历在每个节点上都是先左后右，只要我们从 `curr.left` 出发一路往右拐到底，撞墙前停下的那个最右节点 `predecessor`，就是我们要找的嫁接点。

找到 `predecessor` 之后，我们直接做三步干脆的嫁接动作。先把 `curr` 原来的整棵右子树挂到 `predecessor.right` 上，再把 `curr.left` 整体挪到 `curr.right` 上，最后把 `curr.left` 置空。

**三步嫁接完，`curr` 的左边就彻底干净了，而它右边的整棵树依然严格保持着原来的前序遍历顺序！**

接下来我们只需要把主指针 `curr` 沿着右指针往前推一格，对下一个节点重复同样的检查和嫁接，直到 `curr` 走到空为止。

很多新手会担心，外层循环里又套了一层找 `predecessor` 的 `while` 循环，时间会不会退化成 $O(n^2)$？完全不会！整棵树里每条向右的边最多只会被找前驱时走一次、再被主指针 `curr` 走一次，合起来依然是稳稳的 $O(n)$ 时间和 $O(1)$ 额外空间。

## 手算推演示例

我们来跟一遍根节点为 `10` 的二叉树，它的左孩子是 `5`、右孩子是 `14`，节点 `5` 有左孩子 `2` 和右孩子 `7`，节点 `14` 有右孩子 `18`。这棵树的前序遍历顺序应该是 `10 -> 5 -> 2 -> 7 -> 14 -> 18`。

一开始主指针 `curr` 停在 `10`，它有左孩子 `5`。我们从 `5` 出发一路向右走到尽头，找到前驱节点 `7`。

于是我们把 `10` 原来的右子树（以 `14` 为根）挂到 `7` 的右边，再把 `5` 移到 `10` 的右边，并清空 `10` 的左指针。此时 `10` 的右边变成了 `5`，而且 `5` 顺着 `7` 已经连上了 `14` 和 `18`。

接着主指针 `curr` 前进到 `5`，它有左孩子 `2`。节点 `2` 自己没有右孩子，所以前驱节点就是 `2` 本身。我们把 `5` 原来的右子树 `7 -> 14 -> 18` 挂到 `2` 的右边，把 `2` 挪到 `5` 的右边，再清空 `5` 的左指针。

到这里，整条链表已经顺滑地接成了 `10 -> 5 -> 2 -> 7 -> 14 -> 18`。此后 `curr` 依次经过 `2`、`7`、`14`、`18`，它们的左指针全都是空的，程序一路向右滑到末尾收工，没有多申请哪怕一格数组内存。

**复杂度分析**: `O(n)` / `O(1)` — 整棵树的每个节点最多被主指针 curr 访问一次，也最多在寻找左子树最右前驱时被路过一次，总步数不超过 2n，所以时间复杂度是 O(n)。算法全程只维护了 curr 和 predecessor 两个临时指针，额外空间复杂度是严格的 O(1)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional


class TreeNode:
    def __init__(
        self,
        val: int = 0,
        left: Optional["TreeNode"] = None,
        right: Optional["TreeNode"] = None,
    ):
        self.val = val
        self.left = left
        self.right = right


def flatten(root: Optional[TreeNode]) -> None:
    curr = root
    while curr:
        if curr.left:
            predecessor = curr.left
            while predecessor.right:
                predecessor = predecessor.right
            predecessor.right = curr.right
            curr.right = curr.left
            curr.left = None
        curr = curr.right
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

function flatten(root) {
  let curr = root;
  while (curr) {
    if (curr.left) {
      let predecessor = curr.left;
      while (predecessor.right) {
        predecessor = predecessor.right;
      }
      predecessor.right = curr.right;
      curr.right = curr.left;
      curr.left = null;
    }
    curr = curr.right;
  }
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
  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function flatten(root: TreeNode | null): void {
  let curr: TreeNode | null = root;
  while (curr !== null) {
    if (curr.left !== null) {
      let predecessor: TreeNode = curr.left;
      while (predecessor.right !== null) {
        predecessor = predecessor.right;
      }
      predecessor.right = curr.right;
      curr.right = curr.left;
      curr.left = null;
    }
    curr = curr.right;
  }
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
        TreeNode(int val) { this.val = val; }
        TreeNode(int val, TreeNode left, TreeNode right) {
            this.val = val;
            this.left = left;
            this.right = right;
        }
    }

    public void flatten(TreeNode root) {
        TreeNode curr = root;
        while (curr != null) {
            if (curr.left != null) {
                TreeNode predecessor = curr.left;
                while (predecessor.right != null) {
                    predecessor = predecessor.right;
                }
                predecessor.right = curr.right;
                curr.right = curr.left;
                curr.left = null;
            }
            curr = curr.right;
        }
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
    TreeNode(int x = 0, TreeNode* l = nullptr, TreeNode* r = nullptr)
        : val(x), left(l), right(r) {}
};

class Solution {
public:
    void flatten(TreeNode* root) {
        TreeNode* curr = root;
        while (curr) {
            if (curr->left) {
                TreeNode* predecessor = curr->left;
                while (predecessor->right) {
                    predecessor = predecessor->right;
                }
                predecessor->right = curr->right;
                curr->right = curr->left;
                curr->left = nullptr;
            }
            curr = curr->right;
        }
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

func flatten(root *TreeNode) {
	curr := root
	for curr != nil {
		if curr.Left != nil {
			predecessor := curr.Left
			for predecessor.Right != nil {
				predecessor = predecessor.Right
			}
			predecessor.Right = curr.Right
			curr.Right = curr.Left
			curr.Left = nil
		}
		curr = curr.Right
	}
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 如果左子树最右节点下面还挂着左孩子，这套原地嫁接法会不会把顺序搞乱？**

完全不会乱！举个例子，就算节点 5 的右孩子 7 下面还挂着左孩子 6，前序遍历里确实应该是 7 后面紧跟 6，再接原来的右子树。我们先把原右子树挂在 7 的右边，等后面主指针 `curr` 走到 7 时，算法又会把 7 的左孩子 6 挪到 7 和原右子树中间，最终顺序丝毫不差。

**Q: 除了这种原地嫁接法，还有没有更好写的递归解法？**

有的，我们可以按「右子树、左子树、当前节点」的反前序顺序递归，同时维护一个指向已展开链表头部的变量 `prev`。每次处理当前节点时，让它的右指针指向 `prev`、左指针置空，再把 `prev` 更新为当前节点，代码特别短，代价是需要 O(h) 的递归栈空间。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
