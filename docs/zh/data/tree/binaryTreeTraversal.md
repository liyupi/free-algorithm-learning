# 二叉树遍历专题 (Binary Tree Traversals)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

二叉树遍历就是按照确定且不遗漏的顺序把树里每个节点都走一遍，核心分为深度优先的前序、中序、后序遍历，以及广度优先的层序遍历四大路线。

前中后序递归走的是完全相同的轮廓路线，区别只在记录当前节点的时机；用显式栈就能把递归改成不爆栈的迭代版本，而层序遍历依靠队列按层推进，Morris 遍历还能借用空指针把额外空间压到 O(1)。

刷树题和做工程树处理时，最核心的直觉就是「根据需要父节点先下发信息，还是子节点先向上汇总」，一眼定出该选前序、中序、后序还是层序。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(n)` | `O(h)` | `O(n)` |

![二叉树遍历专题 Whiteboard Diagram](../../../../assets/whiteboard/binaryTreeTraversal-zh.jpg)

## 逛复式办公室秒懂四种遍历

鱼皮带新入职的同学参观鱼厂的复式办公区，每个房间都连着左、右两扇门，通往更里面的小房间。要是不按规矩乱串门，很容易漏掉角落里的工位或者把同一个会议室逛上两遍。

二叉树遍历干的正是「按固定路线不重不漏把全树逛完」这件事。整套体系里只有两大阵营，一边是一条路扎到底再折返的**深度优先搜索（DFS，衍生出前序、中序、后序三种顺序）**，另一边是一层层横向扫过去的**广度优先搜索（BFS，也就是层序遍历）**。

![同一棵二叉树的四种遍历结果对照](../../../../assets/whiteboard/binaryTreeTraversal-zh.jpg)

很多人刚接触前序、中序、后序时，靠死记「根左右、左根右、左右根」的口诀应付考试，过了两天就忘得一干二净。其实根本不用死背，只要看懂下面这张「绕树散步路线图」，你一辈子都不会再搞混。

![DFS 欧拉绕树路线与前中后序三个收集时机](../../../../assets/whiteboard/binaryTreeTraversal-dfs-order-zh.jpg)

你看图里那条沿着节点外围贴着走的虚线箭头，递归执行 DFS 时，程序每次都会路过同一个节点**整整三次**。刚从上面推门进来碰到的蓝色左点，叫做**前序位置**；把左子树全部逛完折返回来碰到的黄色下点，叫做**中序位置**；等右子树也逛完、准备彻底离开这个节点时碰到的绿色右点，叫做**后序位置**。

**前序、中序、后序递归走过的物理路线一模一样，唯一区别只是你在三个时间点里的哪一刻把节点值记进结果列表。**

看懂这一点之后，递归代码的规律瞬间透亮，三段代码长得几乎一字不差，仅仅是把 `res.push(root.val)` 那一行放在递归调用的前面、中间还是后面而已。

## 为什么大厂面试爱追问迭代与队列

递归写起来固然优雅，只有区区五六行，可到了面试现场和生产环境里，面试官常常会接着追问一句，如果这棵树歪成一条包含十万个节点的长链，递归调用栈直接爆掉（StackOverflowError），怎么改写成纯循环的迭代版本？

这时候就要请出 [栈](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [队列](https://algo.codefather.cn/data/linear/queue?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 两位老搭档了。

![迭代 DFS 显式栈与 BFS 层序队列工作机制对比](../../../../assets/whiteboard/binaryTreeTraversal-stack-queue-zh.jpg)

先看左边的**迭代 DFS 栈**。函数递归之所以能原路返回，本质上是操作系统替我们维护了一个隐式调用栈；改写迭代版时，我们自己开一个显式栈就能完全接管这套流程。

写前序迭代时有一个特别经典的手滑点，弹出当前节点 `1` 之后，必须**先把右孩子 `3` 压进栈，再把左孩子 `2` 压进栈**。因为栈是后进先出（LIFO），后进去的 `2` 会压在栈顶，下一轮立刻被优先弹出处理，这样才能保住「先左后右」的顺序。

写中序迭代时思路稍微转个弯，指针先一路向左把沿途节点全压进栈，直到撞见空指针才从栈顶弹出一个节点记录下来，然后切换去它的右子树继续重复「一路向左」。写后序迭代既可以用一个 `prev` 指针记住刚访问过的节点防止死循环，也可以巧用前序「根→右→左」再整体反转，或者给待输出节点在栈里压一个 `null` 标记，一套统一模板通吃前中后序。

再看右边的**BFS 层序队列**。队列讲究先进先出（FIFO），把根节点放进队尾，每轮从队头取出节点并把它的左右孩子依次塞回队尾，整棵树就会一层接一层被整齐扫过。

这里藏着一个高频面试必考细节，如果你想按二维数组 `[[1], [2, 3], [4, 5]]` 一层一层分组输出，在每层循环开始前**必须先用变量锁定当前队列长度 `const levelSize = queue.length`**。要是不锁定长度直接写 `i < queue.length`，循环中途新入队的下一层孩子会把队列撑大，整棵树就糊成一锅粥了。

## 把额外空间压到 O(1) 的 Morris 遍历

普通递归、显式栈 DFS 和队列 BFS，时间复杂度都是每个节点访问一次的 $O(n)$，空间复杂度则分别是树高 $O(h)$ 或树宽 $O(w)$，最坏都要吃掉 $O(n)$ 额外内存。

有没有办法在不改坏原树的前提下，连栈和队列都不用开，只靠 $O(1)$ 额外空间就把二叉树完整遍历一遍？这就是大厂高阶面试偶尔会亮出来考察内功的 **Morris 遍历**。

Morris 的脑洞极其巧妙。我们平时用栈，说到底只是为了「逛完左子树后，能记得怎么回到父节点」。可仔细瞅瞅一棵二叉树，里面有超过一半的指针其实是浪费掉的 `null`！Morris 在往左子树扎下去之前，先找到左子树里最靠右的那个节点（也就是当前节点的中序前驱），借用它空闲的 `right` 指针搭一座临时便桥，直接指回当前节点。

等左子树彻底逛完，程序顺着这座临时便桥就能一步跨回父节点；第二次回到这里发现便桥已经搭过时，顺手把 `predecessor.right = null` 拆桥复原，再优雅地转身走进右子树。整个过程每个节点最多经过 3 次，时间稳稳保持 $O(n)$，额外空间降到极致 $O(1)$。

我们把四种遍历实现的性能与特点并排对照，方便你在写业务和面试时一眼选型。

| 遍历实现方式 | 时间复杂度 | 额外空间复杂度 | 核心优势与适用场景 |
| --- | --- | --- | --- |
| 递归 DFS（前/中/后） | $O(n)$ | $O(h)$ 调用栈 | 代码极简直观，日常刷题和浅树默认首选 |
| 显式栈迭代 DFS | $O(n)$ | $O(h)$ 堆内存 | 彻底规避深树爆栈风险，可随时暂停做迭代器 |
| 队列 BFS 层序遍历 | $O(n)$ | $O(w)$ 最大层宽 | 天然按层分组，求最小深度、最短步数最快 |
| Morris 线索化遍历 | $O(n)$ | $O(1)$ | 零栈零队列，适合内存极度受限的底层环境 |

## 工程实战里四种顺序各自干什么

前序、中序、后序和层序绝不是为了凑数发明的四套花架子，它们在真实系统里各司其职，缺一不可。

需要**自顶向下传递信息、复制结构或做序列化**时，几乎清一色用**前序遍历**。比如把一棵树存进磁盘或通过网络发给前端渲染，必须先写出根节点再写左右子树，反序列化时才能顺着流一步步把整棵树重新拼出来；在 [编程导航](https://www.codefather.cn) 后台导出知识库多级目录大纲时，先印大章节再展开子小节也是标准的前序思维。

需要**按从小到大顺序导出数据**时，**中序遍历**是 [二叉搜索树（BST）](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的黄金搭档。只要对 BST 跑一遍中序，输出天然就是严格升序序列，像 Java 的 `TreeMap` 迭代器、数据库索引范围扫描，底层都是在按中序节奏逐个吐出有序记录。

需要**先算完子节点再汇总给父节点，或者安全销毁整棵树**时，非**后序遍历**莫属。写 C++ 析构一棵动态分配的语法树时，如果傻乎乎用前序先把父节点 `delete` 掉，左右孩子的内存地址当场丢失，立刻酿成内存泄漏；用后序先把左右子树清理干净，再安全释放当前节点，干干净净不留垃圾。后面学到的计算树高、求树直径以及大厂压轴题 [最近公共祖先（LCA）](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，骨子里全都是后序汇总。

需要**按层级展示或寻找离树根最近的目标**时，**层序遍历（BFS）**优势拉满。像企业组织架构图逐级展开、社交网络一度二度人脉扩散，以及求二叉树的最小深度（一遇到第一个叶子节点当场结束，不用白白钻完其他深枝），队列 BFS 都是最优解。

## DFS 和 BFS 空间复杂度容易踩的反直觉对比

很多同学背书时以为「DFS 永远比 BFS 省内存」，其实这是一句只对了一半的结论，具体谁更省内存完全取决于树长得胖还是长得瘦。

面对一棵**满二叉树**时，树高 $h = \log_2 n$，最底层宽度却占了整棵树的一半（约 $n/2$ 个节点）。这时 DFS 栈最深只压 $O(\log n)$ 个节点，BFS 队列却要在最底层一口气塞进 $O(n)$ 个节点，确实是 DFS 省得多。

可一旦遇上一棵**单边斜树**，局势瞬间反转。树高 $h = n$，每一层宽度却只有区区 `1` 个节点。此时 DFS 递归栈暴涨到 $O(n)$ 甚至爆栈，BFS 队列里从头到尾却永远只躺着 `1` 个节点，空间直接降成 $O(1)$。想把深搜与广搜的图论、寻路差异一并吃透，可以顺路看一遍 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手写全套遍历递归、迭代栈与 Morris

下面两套代码工坊把二叉树遍历最值钱的工程写法全部打包在一起。第一份把前序、中序、后序的递归版和显式栈迭代版放在一起交叉对拍，确认两者输出逐位完全一致；第二份带你亲手跑通 BFS 分层遍历和 $O(1)$ 空间 Morris 中序遍历，同时校验原树结构丝毫未损。

### 1、前中后序递归版与显式栈迭代版对拍

仔细对比 `preorderIter`、`inorderIter` 和 `postorderIter` 三段迭代代码，你会摸透手动压栈和回溯的精准节奏。

#### 💻 前中后序递归与显式栈迭代对拍

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def preorder_iter(root: Optional[TreeNode]) -> List[int]:
    if not root:
        return []
    res, stack = [], [root]
    while stack:
        node = stack.pop()
        res.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return res

def inorder_iter(root: Optional[TreeNode]) -> List[int]:
    res, stack, curr = [], [], root
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        res.append(curr.val)
        curr = curr.right
    return res

def postorder_iter(root: Optional[TreeNode]) -> List[int]:
    res, stack, curr, prev = [], [], root, None
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        top = stack[-1]
        if top.right and top.right is not prev:
            curr = top.right
        else:
            res.append(top.val)
            prev = stack.pop()
    return res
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

// 递归统一骨架：区别仅在 res.push(node.val) 的位置
function dfsRecursive(root) {
  const pre = [], ino = [], post = [];
  function walk(node) {
    if (!node) return;
    pre.push(node.val);   // 刚到达（前序）
    walk(node.left);
    ino.push(node.val);   // 左子树回来（中序）
    walk(node.right);
    post.push(node.val);  // 右子树回来（后序）
  }
  walk(root);
  return { pre, ino, post };
}

// 显式栈迭代：前序（先压右、再压左）
function preorderIter(root) {
  if (!root) return [];
  const res = [], stack = [root];
  while (stack.length) {
    const node = stack.pop();
    res.push(node.val);
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return res;
}

// 显式栈迭代：中序（一路向左压栈，弹栈记录再转右）
function inorderIter(root) {
  const res = [], stack = [];
  let curr = root;
  while (curr || stack.length) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop();
    res.push(curr.val);
    curr = curr.right;
  }
  return res;
}

// 显式栈迭代：后序（借助 prev 记录刚完成的右子树）
function postorderIter(root) {
  const res = [], stack = [];
  let curr = root, prev = null;
  while (curr || stack.length) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    const top = stack[stack.length - 1];
    if (top.right && top.right !== prev) {
      curr = top.right;
    } else {
      res.push(top.val);
      prev = stack.pop();
    }
  }
  return res;
}

// 测试树: 1 -> (2 -> (4, 5), 3)
const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
const rec = dfsRecursive(root);
const p = preorderIter(root), i = inorderIter(root), po = postorderIter(root);
console.log("前序:", p, "中序:", i, "后序:", po);
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
console.log(
  eq(rec.pre, p) && eq(rec.ino, i) && eq(rec.post, po) && eq(p, [1, 2, 4, 5, 3])
    ? "✅ 前中后序递归与迭代栈完全一致通过"
    : "❌ 遍历结果不匹配"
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

function preorderIter(root: TreeNode | null): number[] {
  if (!root) return [];
  const res: number[] = [];
  const stack: TreeNode[] = [root];
  while (stack.length > 0) {
    const node = stack.pop()!;
    res.push(node.val);
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
  return res;
}

function inorderIter(root: TreeNode | null): number[] {
  const res: number[] = [];
  const stack: TreeNode[] = [];
  let curr = root;
  while (curr || stack.length > 0) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop()!;
    res.push(curr.val);
    curr = curr.right;
  }
  return res;
}

function postorderIter(root: TreeNode | null): number[] {
  const res: number[] = [];
  const stack: TreeNode[] = [];
  let curr = root;
  let prev: TreeNode | null = null;
  while (curr || stack.length > 0) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    const top = stack[stack.length - 1];
    if (top.right && top.right !== prev) {
      curr = top.right;
    } else {
      res.push(top.val);
      prev = stack.pop()!;
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TreeTraversalsDFS {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    public static List<Integer> preorderIter(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        if (root == null) return res;
        Deque<TreeNode> stack = new ArrayDeque<>();
        stack.push(root);
        while (!stack.isEmpty()) {
            TreeNode node = stack.pop();
            res.add(node.val);
            if (node.right != null) stack.push(node.right);
            if (node.left != null) stack.push(node.left);
        }
        return res;
    }

    public static List<Integer> inorderIter(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode curr = root;
        while (curr != null || !stack.isEmpty()) {
            while (curr != null) {
                stack.push(curr);
                curr = curr.left;
            }
            curr = stack.pop();
            res.add(curr.val);
            curr = curr.right;
        }
        return res;
    }

    public static List<Integer> postorderIter(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode curr = root, prev = null;
        while (curr != null || !stack.isEmpty()) {
            while (curr != null) {
                stack.push(curr);
                curr = curr.left;
            }
            TreeNode top = stack.peek();
            if (top.right != null && top.right != prev) {
                curr = top.right;
            } else {
                res.add(top.val);
                prev = stack.pop();
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>
#include <vector>

struct TreeNode {
    int val;
    TreeNode *left, *right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr) : val(v), left(l), right(r) {}
};

std::vector<int> preorderIter(TreeNode* root) {
    std::vector<int> res;
    if (!root) return res;
    std::stack<TreeNode*> st;
    st.push(root);
    while (!st.empty()) {
        TreeNode* node = st.top(); st.pop();
        res.push_back(node->val);
        if (node->right) st.push(node->right);
        if (node->left) st.push(node->left);
    }
    return res;
}

std::vector<int> inorderIter(TreeNode* root) {
    std::vector<int> res;
    std::stack<TreeNode*> st;
    TreeNode* curr = root;
    while (curr || !st.empty()) {
        while (curr) { st.push(curr); curr = curr->left; }
        curr = st.top(); st.pop();
        res.push_back(curr->val);
        curr = curr->right;
    }
    return res;
}

std::vector<int> postorderIter(TreeNode* root) {
    std::vector<int> res;
    std::stack<TreeNode*> st;
    TreeNode *curr = root, *prev = nullptr;
    while (curr || !st.empty()) {
        while (curr) { st.push(curr); curr = curr->left; }
        TreeNode* top = st.top();
        if (top->right && top->right != prev) {
            curr = top->right;
        } else {
            res.push_back(top->val);
            prev = top;
            st.pop();
        }
    }
    return res;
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

func preorderIter(root *TreeNode) []int {
	if root == nil {
		return nil
	}
	res := []int{}
	stack := []*TreeNode{root}
	for len(stack) > 0 {
		node := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		res = append(res, node.Val)
		if node.Right != nil {
			stack = append(stack, node.Right)
		}
		if node.Left != nil {
			stack = append(stack, node.Left)
		}
	}
	return res
}

func inorderIter(root *TreeNode) []int {
	res := []int{}
	stack := []*TreeNode{}
	curr := root
	for curr != nil || len(stack) > 0 {
		for curr != nil {
			stack = append(stack, curr)
			curr = curr.Left
		}
		curr = stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		res = append(res, curr.Val)
		curr = curr.Right
	}
	return res
}
```

</details>


### 2、BFS 按层遍历与 O(1) 空间 Morris 遍历

看一看 `levelOrder` 里提前保存 `const levelSize = queue.length` 的经典套路，再对照 `morrisInorder` 里「搭临时右桥 → 遍历左子树 → 拆桥复原」的精妙手法。

#### 💻 BFS 分层队列与 O(1) 空间 Morris 遍历

<details open>
<summary><b>Python</b></summary>

```python
from collections import deque
from typing import List, Optional

class TreeNode:
    def __init__(self, val: int, left: Optional["TreeNode"] = None, right: Optional["TreeNode"] = None):
        self.val = val
        self.left = left
        self.right = right

def level_order(root: Optional[TreeNode]) -> List[List[int]]:
    if not root:
        return []
    levels, q = [], deque([root])
    while q:
        level_size = len(q)
        layer = []
        for _ in range(level_size):
            node = q.popleft()
            layer.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        levels.append(layer)
    return levels

def morris_inorder(root: Optional[TreeNode]) -> List[int]:
    res, curr = [], root
    while curr:
        if not curr.left:
            res.append(curr.val)
            curr = curr.right
        else:
            pred = curr.left
            while pred.right and pred.right is not curr:
                pred = pred.right
            if not pred.right:
                pred.right = curr
                curr = curr.left
            else:
                pred.right = None
                res.append(curr.val)
                curr = curr.right
    return res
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

// BFS 按层分组遍历（头指针 head 避免 shift() 退化）
function levelOrder(root) {
  if (!root) return [];
  const levels = [];
  const queue = [root];
  let head = 0;
  while (head < queue.length) {
    const levelSize = queue.length - head; // 锁定当前层节点个数
    const layer = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      layer.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    levels.push(layer);
  }
  return levels;
}

// O(1) 额外空间 Morris 中序遍历（搭临时桥 -> 遍历 -> 拆桥复原）
function morrisInorder(root) {
  const res = [];
  let curr = root;
  while (curr) {
    if (!curr.left) {
      res.push(curr.val);
      curr = curr.right;
    } else {
      let pred = curr.left;
      while (pred.right && pred.right !== curr) pred = pred.right;
      if (!pred.right) {
        pred.right = curr; // 搭起返回当前节点的临时便桥
        curr = curr.left;
      } else {
        pred.right = null; // 拆桥恢复原树结构
        res.push(curr.val);
        curr = curr.right;
      }
    }
  }
  return res;
}

const root = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
const layers = levelOrder(root);
const morris = morrisInorder(root);
const afterLayers = levelOrder(root); // 校验 Morris 后原树完好无损
console.log("BFS 分层:", JSON.stringify(layers), "Morris 中序:", morris);
console.log(
  JSON.stringify(layers) === "[[1],[2,3],[4,5]]" &&
  JSON.stringify(morris) === "[4,2,5,1,3]" &&
  JSON.stringify(afterLayers) === JSON.stringify(layers)
    ? "✅ BFS 层序与 O(1) 空间 Morris 遍历全部通过"
    : "❌ 请检查遍历实现"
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

function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return [];
  const levels: number[][] = [];
  const queue: TreeNode[] = [root];
  let head = 0;
  while (head < queue.length) {
    const levelSize = queue.length - head;
    const layer: number[] = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];
      layer.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    levels.push(layer);
  }
  return levels;
}

function morrisInorder(root: TreeNode | null): number[] {
  const res: number[] = [];
  let curr = root;
  while (curr) {
    if (!curr.left) {
      res.push(curr.val);
      curr = curr.right;
    } else {
      let pred = curr.left;
      while (pred.right && pred.right !== curr) pred = pred.right;
      if (!pred.right) {
        pred.right = curr;
        curr = curr.left;
      } else {
        pred.right = null;
        res.push(curr.val);
        curr = curr.right;
      }
    }
  }
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TreeBfsAndMorris {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    public static List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> levels = new ArrayList<>();
        if (root == null) return levels;
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        while (!q.isEmpty()) {
            int levelSize = q.size();
            List<Integer> layer = new ArrayList<>(levelSize);
            for (int i = 0; i < levelSize; i++) {
                TreeNode node = q.poll();
                layer.add(node.val);
                if (node.left != null) q.offer(node.left);
                if (node.right != null) q.offer(node.right);
            }
            levels.add(layer);
        }
        return levels;
    }

    public static List<Integer> morrisInorder(TreeNode root) {
        List<Integer> res = new ArrayList<>();
        TreeNode curr = root;
        while (curr != null) {
            if (curr.left == null) {
                res.add(curr.val);
                curr = curr.right;
            } else {
                TreeNode pred = curr.left;
                while (pred.right != null && pred.right != curr) pred = pred.right;
                if (pred.right == null) {
                    pred.right = curr;
                    curr = curr.left;
                } else {
                    pred.right = null;
                    res.add(curr.val);
                    curr = curr.right;
                }
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <queue>
#include <vector>

struct TreeNode {
    int val;
    TreeNode *left, *right;
    explicit TreeNode(int v, TreeNode* l = nullptr, TreeNode* r = nullptr) : val(v), left(l), right(r) {}
};

std::vector<std::vector<int>> levelOrder(TreeNode* root) {
    std::vector<std::vector<int>> levels;
    if (!root) return levels;
    std::queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int levelSize = static_cast<int>(q.size());
        std::vector<int> layer;
        for (int i = 0; i < levelSize; ++i) {
            TreeNode* node = q.front(); q.pop();
            layer.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        levels.push_back(std::move(layer));
    }
    return levels;
}

std::vector<int> morrisInorder(TreeNode* root) {
    std::vector<int> res;
    TreeNode* curr = root;
    while (curr) {
        if (!curr->left) {
            res.push_back(curr->val);
            curr = curr->right;
        } else {
            TreeNode* pred = curr->left;
            while (pred->right && pred->right != curr) pred = pred->right;
            if (!pred->right) {
                pred->right = curr;
                curr = curr->left;
            } else {
                pred->right = nullptr;
                res.push_back(curr->val);
                curr = curr->right;
            }
        }
    }
    return res;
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

func levelOrder(root *TreeNode) [][]int {
	if root == nil {
		return nil
	}
	levels := [][]int{}
	q := []*TreeNode{root}
	for len(q) > 0 {
		levelSize := len(q)
		layer := make([]int, 0, levelSize)
		for i := 0; i < levelSize; i++ {
			node := q[0]
			q = q[1:]
			layer = append(layer, node.Val)
			if node.Left != nil {
				q = append(q, node.Left)
			}
			if node.Right != nil {
				q = append(q, node.Right)
			}
		}
		levels = append(levels, layer)
	}
	return levels
}

func morrisInorder(root *TreeNode) []int {
	res := []int{}
	curr := root
	for curr != nil {
		if curr.Left == nil {
			res = append(res, curr.Val)
			curr = curr.Right
		} else {
			pred := curr.Left
			for pred.Right != nil && pred.Right != curr {
				pred = pred.Right
			}
			if pred.Right == nil {
				pred.Right = curr
				curr = curr.Left
			} else {
				pred.Right = nil
				res = append(res, curr.Val)
				curr = curr.Right
			}
		}
	}
	return res
}
```

</details>


点击「运行代码」看看控制台校验输出，你也可以点「编辑代码」把 `levelOrder` 改造成锯齿形（偶数层从左到右、奇数层从右到左）遍历练练手。

## 常见衍生题型与下一步学习路线

吃透这四大遍历骨架之后，面试里八成以上的二叉树中等题本质上都是在遍历框架里塞进两三行业务逻辑。比如把前序和中序序列合起来就能唯一反推出整棵树（[从前序与中序遍历序列构造二叉树](https://algo.codefather.cn/problems/105-construct-binary-tree-from-preorder-and-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)），把 BFS 每层最末尾那个节点拎出来就是 [二叉树的右视图](https://algo.codefather.cn/problems/199-binary-tree-right-side-view?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

建议趁热沿着这条路线继续闯关。

第一步先刷下方两道核心热身题 [二叉树的中序遍历](https://algo.codefather.cn/problems/94-binary-tree-inorder-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [二叉树的层序遍历](https://algo.codefather.cn/problems/102-binary-tree-level-order-traversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，闭眼就能在 3 分钟内写出无 Bug 的迭代版和分层 BFS 版。

第二步立刻进阶大厂高频压轴考点 [最近公共祖先（LCA）](https://algo.codefather.cn/data/tree/lca?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲身体验后序遍历「先收集左右子树情报、再向上汇报」的真正威力。

## 配套 LeetCode 真题

- [#94 二叉树的中序遍历](https://leetcode.cn/problems/binary-tree-inorder-traversal/) (Easy)
- [#102 二叉树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/) (Medium)
- [#105 从前序与中序遍历序列构造二叉树](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) (Medium)
- [#199 二叉树的右视图](https://leetcode.cn/problems/binary-tree-right-side-view/) (Medium)
- [#114 二叉树展开为链表](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/) (Medium)

## 常见问题 (FAQ)

**Q: 前序、中序、后序遍历的时间复杂度为什么全都是 O(n)？**

不管采用哪种顺序，每个节点都只会被进入和离开常数次，每条边只会被向下和向上各走一次。整棵有 n 个节点的树恰好有 n - 1 条边，因此总工作量严格正比于节点数 n，时间复杂度稳稳落在 O(n)。

**Q: 写迭代版前序遍历时，为什么必须先压右孩子再压左孩子？**

前序要求访问完根之后紧接着访问左子树，再去访问右子树。因为显式栈是「后进先出」的结构，只有把右孩子垫在下面、把左孩子压在栈顶，下一轮 pop 弹出来的才是左孩子。

**Q: 面试官只给前序和后序结果，能把原来的二叉树唯一还原出来吗？**

一般二叉树不行。原因在于遇到只有 1 个孩子的节点时，前序和后序分不清这个孩子到底挂在左边还是右边。只有当题目额外保证「树里每个非叶子节点都严格有 2 个孩子」（英文 Full Binary Tree）时，前序加后序才能唯一还原。

**Q: 刷树题时怎么在 5 秒内决定用 DFS 还是用 BFS？**

凡是题目出现「按层输出」「每一层的最大值」「右视图」「最小深度 / 离根最近」这类按层扩散的特征词，优先写队列 BFS；凡是涉及「路径和」「子树汇总」「树高 / 直径」「翻转 / 验证 / 最近公共祖先」，直接写 DFS 递归往往更简洁顺手。

**Q: Morris 遍历临时改了树里的指针，跑完之后会把原二叉树弄坏吗？**

只要完整跑完遍历就不会。Morris 每次借用前驱节点空闲的 right 指针指回当前节点，等左子树走完再次回到当前节点时，一定会立刻把这条临时指针重新置回 null，遍历结束时树的结构与初始状态完全一模一样。唯一要注意的是多线程并发读同一棵树时不能用 Morris。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
