# AVL 平衡二叉树 (AVL Tree)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

AVL 树是计算机历史上第一款自平衡二叉搜索树，它在每个节点上维护子树高度，并死死守住「任意节点的左右子树高度差（平衡因子）绝对值不超过 1」的严格红线。

每当插入或删除节点打破平衡，AVL 树就会按失衡形态执行 LL 右旋、RR 左旋、LR 先左后右旋或 RL 先右后左旋，原地把歪斜的子树掰正，从而把树高严格压在 1.44 log2(n) 以内，彻底消灭 BST 退化成 O(n) 链表的隐患。

它特别适合读多写少、对查询延迟极度敏感的内存检索字典与路由表。新手最需要记住的核心直觉是「旋转只挪父子指针、绝不破坏中序升序顺序，而单旋解直链、双旋先拉直折线再单旋」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

![AVL 平衡二叉树 Whiteboard Diagram](../../../../assets/whiteboard/avl-tree-zh.jpg)

## 给二叉搜索树装上一把「水平仪」

学完 [二叉搜索树（BST）](https://algo.codefather.cn/data/tree/binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 后，大家最头疼的痛点肯定挥之不去，只要输入数据稍微有序一点，好端端的搜索树瞬间就会歪成一根单向链表，查询耗时从 $O(\log n)$ 崩盘成 $O(n)$。

鱼皮打个比方，普通 BST 就像一棵没人修剪的盆景，谁一直往右边浇水它就一直往右长歪。1962 年两位苏联科学家 Adelson-Velsky 和 Landis 给它装了一把近乎强迫症的「水平仪」，造出了人类历史上第一棵自平衡二叉搜索树，用两人姓氏首字母命名为 **AVL 树**。

这把水平仪的核心指标叫做**平衡因子（Balance Factor，简称 BF）**：

$$\text{BF}(u) = \text{height}(u.\text{left}) - \text{height}(u.\text{right})$$

AVL 树给整棵树上的**每一个节点**都立下铁规矩，**平衡因子只能取 `-1`、`0`、`+1` 三个值**。左子树比右子树高 1 层没问题，矮 1 层也没问题，一旦插删节点让某个节点的平衡因子冲到 `+2`（左边太重）或者 `-2`（右边太重），程序当场亮红灯，顺着回溯路径把这片歪掉的小子树就地「拧正」。

靠着这套极其严苛的平衡契约，哪怕塞进 100 万个完全升序排列的数字，AVL 树的高度也绝对超不过 $1.44 \log_2(n + 2)$（不到 29 层），彻底断绝了退化成链表的可能。

## 旋转为什么能掰直树高还不破坏顺序

很多同学初学 AVL 树，一看到「左旋」「右旋」和满屏指针赋值就发晕。其实只要盯紧一件事，旋转的本质一点都不神秘，它就像抓着一根拧歪的链条提起来换个手拎，**改变的是树高，绝对不会改变节点从小到大的中序顺序**。

![LL 失衡单次右旋过程与中介子树 T2 的无缝交接](../../../../assets/whiteboard/avl-tree-ll-rotate-zh.jpg)

拿最经典的 **右旋（Right Rotate）** 来说，假设节点 `30` 左边太重（`BF = +2`），它的左孩子是 `20`，`20` 自己挂着左子树 `A` 和右子树 `T2`，`30` 的右子树是 `T3`。按 BST 规则，五块内容从小到大永远排成：

$$A < 20 < T_2 < 30 < T_3$$

执行右旋时只需要做两步干净利落的指针交接。第一步把 `20` 提上来当新的子树根，把 `30` 放下去当 `20` 的右孩子；第二步最容易被新手忘掉，`20` 原先的右子树 `T2` 夹在 `20` 和 `30` 之间，现在恰好顺理成章接盘成为 `30` 的新左孩子！

旋转完毕后重新扫一遍中序序列，依然稳稳是 `A < 20 < T2 < 30 < T3`，顺序纹丝不动，可整棵子树的高度却立竿见影降了下来。**左旋（Left Rotate）** 则是把这套动作照镜子完全左右对调过来，把右孩子提上去当根，原右孩子的左子树交接给旧根当新右孩子。

## 四种失衡形态不用死背一张口诀全打通

插入或删除导致某个节点 `z` 失衡（`|BF(z)| = 2`）时，沿着更高那棵子树往下看两步，只会撞见四款形状，分别用两步方向起名：**LL、RR、LR、RL**。

![LR 折线双旋：先对左孩子左旋拉直成 LL，再对根节点右旋平衡](../../../../assets/whiteboard/avl-tree-lr-rotate-zh.jpg)

根本不用拿小本本死背对照表，只要看它是「一条直线」还是「一道折线」就能秒断解法：

1. **LL 型（左孩子的左边更重，直线倾斜）**，`BF(z) = +2` 且 `BF(z.left) >= 0`。整片结构往左下方笔直歪倒，对 `z` 执行一次**右旋**一步到位。
2. **RR 型（右孩子的右边更重，直线倾斜）**，`BF(z) = -2` 且 `BF(z.right) <= 0`。整片结构往右下方笔直歪倒，对 `z` 执行一次**左旋**一步到位。
3. **LR 型（左孩子的右边更重，折线拐弯）**，`BF(z) = +2` 且 `BF(z.left) < 0`。比如 `30 → 左 10 → 右 20` 像一道向左凸出的折线，直接对 `30` 右旋压根解不开这个弯。正确套路是**先对左孩子 `10` 执行一次左旋，把折线拉直成 `30 → 20 → 10` 的标准 LL 直线，再对 `30` 执行一次右旋**，`20` 稳稳升上顶点，左右挂 `10` 和 `30`，瞬间齐平！
4. **RL 型（右孩子的左边更重，折线拐弯）**，`BF(z) = -2` 且 `BF(z.right) > 0`。和 LR 完全对称，**先对右孩子执行一次右旋拉直成 RR 直线，再对 `z` 执行一次左旋**即可收工。

记住这句万能直觉，**直链（LL / RR）单旋直接掰平，折线（LR / RL）先旋下面把拐弯拉直，再旋上面彻底平衡**。

## 插入和删除时的旋转次数差异

理解四种旋转后，还有一个大厂面试特别爱考的深水知识点，那就是 **AVL 树插入和删除在调平开销上的显著差异**。

往 AVL 树里**插入**一个新节点后，沿着插入路径往回更新高度，只要在最低的那个失衡祖先节点做完 1 次单旋（LL / RR）或 1 次双旋（LR / RL），这棵子树的高度就会精准恢复到插入前的原高度！更上层的祖先看到的子树高度压根没变，因此**AVL 插入永远最多只需要 1 次局部旋转（常数级 $O(1)$ 次旋转）就能收手**。

可到了**删除**节点时，情况就没这么轻松了。删掉节点把某棵子树变矮之后，局部旋转完虽然救活了当前节点，但这片子树整体高度比删除前矮了 1 层，可能会导致它的父节点、爷爷节点一路连锁失衡。因此在最坏情况下，**AVL 删除可能需要从叶子一路向上旋转回树根，累计触发 $O(\log n)$ 次旋转**。

| 常见操作 | 平均时间复杂度 | 最坏时间复杂度 | 旋转调整次数上限 | 关键说明 |
| --- | --- | --- | --- | --- |
| 按值查找 `search` | $O(\log n)$ | $O(\log n)$ | 0 次 | 严格树高 $\le 1.44 \log_2(n+2)$，查得极稳 |
| 插入节点 `insert` | $O(\log n)$ | $O(\log n)$ | 最多 1 次单旋或双旋 | 旋转后局部树高复原，无需继续向上旋转 |
| 删除节点 `delete` | $O(\log n)$ | $O(\log n)$ | 最多 $O(\log n)$ 次 | 变矮可能沿父路径连锁传播至根节点 |
| 有序遍历 `inorder` | $O(n)$ | $O(n)$ | 0 次 | 与普通 BST 相同，天然严格升序 |

## 真实工程里 AVL 树适合哪些战场

既然删除时可能一路冒泡旋转，AVL 树在工程里的定位就变得格外鲜明，也就是**读操作远多于写操作、对查询尾延迟和树高极其苛刻的场景**。

第一个经典落地是**操作系统内核的虚拟地址索引**。历史上 Windows NT 内核管理每个进程虚拟内存区间用的 VAD（Virtual Address Descriptor）树就长期采用过 AVL 树变种，因为内存缺页异常触发的地址查找频率远远高过进程分配释放虚拟段的频率，更矮的树高能实打实减少指针跳转和 CPU 缓存未命中。

第二个场景是**高频内存只读字典与网络静态路由表**。配置数据一次加载好、每天只偶尔热更新几次，线上接口却每秒要查几十万次精确值或前驱区间，用 AVL 树把树高死死压到最矮，每次查询省下来的两三层指针跳转在千万级 QPS 下就是可观的延迟红利。

第三个场景是**计算几何的扫描线（Sweep Line）算法**。在做地图多边形求交、芯片 EDA 布线冲突检查时，程序需要动态维护一条垂直扫描线上相交线段的上下顺序，频繁查询某条线段的紧邻前驱和后继线段，严格平衡的 AVL 树能稳稳保证每一步查询都不抖动。

第四个价值是**算法学习体系里最好的平衡树教练**。比起规则繁杂的红黑树，AVL 树的平衡因子和四套旋转逻辑一目了然。把 AVL 树的左旋、右旋和高度回溯亲手敲明白之后，后面再攻克 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 会轻松一大截。

## AVL 树和红黑树到底怎么取舍

聊到平衡树，几乎每一场后端面试都会问「AVL 树和红黑树有什么区别，Java 的 `TreeMap` 为什么选红黑树不选 AVL 树」。

答案就藏在上面刚算清的旋转账里。AVL 树像位极度自律的完美主义者，死守高度差不超过 1，换来的是全平衡二叉树里最矮的树高（$\le 1.44 \log_2 n$），**纯查询速度最快**；代价是插入删除为了维持这份严苛完美，经常要动手旋转，尤其删除时可能一路向上连环旋转 $O(\log n)$ 次。

[红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 则聪明地放宽了要求，只要「最长路径不超过最短路径 2 倍」就放行，靠极便宜的节点改色消化掉了大半失衡，把删除时的旋转次数硬生生锁死在**最多 3 次**，更适合写入删除频繁的通用标准库容器。想看逐维度的面试满分答法，可以直接读一遍 [AVL 树 vs 红黑树深度对比](https://algo.codefather.cn/compare/avl-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现完整 AVL 树旋转、插入与删除校验

下面两套代码工坊带你把 AVL 树从零写到能跑能自检。第一份实现 `rightRotate`、`leftRotate` 与覆盖 LL / RR / LR / RL 全部四种失衡的 `insert`，并故意把严格升序数组 `[10, 20, 30, 40, 50, 25]` 塞进去，验证树不仅没歪，反而稳稳压缩在高度 3；第二份补全带回溯再平衡的 `delete` 方法，并配上一枚严格的 `isValidAVL` 全树体检函数，自动校验每个节点的 BST 顺序和 `|BF| <= 1`。

### 1、四大旋转与自动调平插入

仔细观察 `rightRotate` 里 `y.right = x; x.left = T2;` 这两行指针交接，以及旋转完一定要**先更新旧根 `x` 的高度、再更新新根 `y` 的高度**（顺序写反高度就会算错！）。

#### 💻 AVL 树四大旋转与自动调平插入

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class AVLNode:
    def __init__(self, val: int):
        self.val = val
        self.left: Optional["AVLNode"] = None
        self.right: Optional["AVLNode"] = None
        self.height = 1

class AVLTree:
    def __init__(self):
        self.root: Optional[AVLNode] = None

    def _h(self, node: Optional[AVLNode]) -> int:
        return node.height if node else 0

    def _bf(self, node: Optional[AVLNode]) -> int:
        return self._h(node.left) - self._h(node.right) if node else 0

    def _update(self, node: AVLNode) -> None:
        node.height = 1 + max(self._h(node.left), self._h(node.right))

    def _right_rotate(self, x: AVLNode) -> AVLNode:
        y = x.left
        assert y is not None
        t2 = y.right
        y.right = x
        x.left = t2
        self._update(x)
        self._update(y)
        return y

    def _left_rotate(self, x: AVLNode) -> AVLNode:
        y = x.right
        assert y is not None
        t2 = y.left
        y.left = x
        x.right = t2
        self._update(x)
        self._update(y)
        return y

    def _rebalance(self, node: AVLNode) -> AVLNode:
        self._update(node)
        bal = self._bf(node)
        if bal > 1:
            if self._bf(node.left) < 0:
                assert node.left is not None
                node.left = self._left_rotate(node.left)
            return self._right_rotate(node)
        if bal < -1:
            if self._bf(node.right) > 0:
                assert node.right is not None
                node.right = self._right_rotate(node.right)
            return self._left_rotate(node)
        return node

    def insert(self, val: int) -> None:
        def put(node: Optional[AVLNode], v: int) -> AVLNode:
            if not node:
                return AVLNode(v)
            if v < node.val:
                node.left = put(node.left, v)
            elif v > node.val:
                node.right = put(node.right, v)
            else:
                return node
            return self._rebalance(node)
        self.root = put(self.root, val)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AVLNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class AVLTree {
  constructor() {
    this.root = null;
  }

  h(node) {
    return node ? node.height : 0;
  }

  bf(node) {
    return node ? this.h(node.left) - this.h(node.right) : 0;
  }

  updateHeight(node) {
    node.height = 1 + Math.max(this.h(node.left), this.h(node.right));
  }

  // 右旋（解决 LL）：y 升为新根，y.right 交接给 x.left
  rightRotate(x) {
    const y = x.left;
    const t2 = y.right;
    y.right = x;
    x.left = t2;
    this.updateHeight(x); // 务必先更新降下去的旧根 x
    this.updateHeight(y); // 再更新升上来的新根 y
    return y;
  }

  // 左旋（解决 RR）：y 升为新根，y.left 交接给 x.right
  leftRotate(x) {
    const y = x.right;
    const t2 = y.left;
    y.left = x;
    x.right = t2;
    this.updateHeight(x);
    this.updateHeight(y);
    return y;
  }

  rebalance(node) {
    this.updateHeight(node);
    const balance = this.bf(node);
    if (balance > 1) {
      if (this.bf(node.left) < 0) node.left = this.leftRotate(node.left); // LR 先拉直
      return this.rightRotate(node);                                      // LL 单右旋
    }
    if (balance < -1) {
      if (this.bf(node.right) > 0) node.right = this.rightRotate(node.right); // RL 先拉直
      return this.leftRotate(node);                                           // RR 单左旋
    }
    return node;
  }

  insert(val) {
    const put = (node, v) => {
      if (!node) return new AVLNode(v);
      if (v < node.val) node.left = put(node.left, v);
      else if (v > node.val) node.right = put(node.right, v);
      else return node;
      return this.rebalance(node);
    };
    this.root = put(this.root, val);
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

  isStrictlyBalanced(node = this.root) {
    if (!node) return true;
    return Math.abs(this.bf(node)) <= 1 &&
      this.isStrictlyBalanced(node.left) &&
      this.isStrictlyBalanced(node.right);
  }
}

// 故意输入会让普通 BST 退化的有序数据 + 触发 LR/RL 折线旋转的 25
const avl = new AVLTree();
[10, 20, 30, 40, 50, 25].forEach((v) => avl.insert(v));
const sorted = avl.inorder();
const balanced = avl.isStrictlyBalanced();
console.log("AVL 新根:", avl.root.val, "压缩后树高:", avl.h(avl.root), "中序:", sorted);
console.log(
  avl.root.val === 30 && avl.h(avl.root) === 3 && balanced && JSON.stringify(sorted) === "[10,20,25,30,40,50]"
    ? "✅ AVL 树四大旋转与严格平衡插入全部通过"
    : "❌ AVL 平衡校验未通过"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class AVLNode {
  left: AVLNode | null = null;
  right: AVLNode | null = null;
  height = 1;
  constructor(public val: number) {}
}

class AVLTree {
  root: AVLNode | null = null;

  private h(node: AVLNode | null): number { return node ? node.height : 0; }
  private bf(node: AVLNode | null): number { return node ? this.h(node.left) - this.h(node.right) : 0; }
  private update(node: AVLNode): void { node.height = 1 + Math.max(this.h(node.left), this.h(node.right)); }

  private rightRotate(x: AVLNode): AVLNode {
    const y = x.left!;
    const t2 = y.right;
    y.right = x;
    x.left = t2;
    this.update(x);
    this.update(y);
    return y;
  }

  private leftRotate(x: AVLNode): AVLNode {
    const y = x.right!;
    const t2 = y.left;
    y.left = x;
    x.right = t2;
    this.update(x);
    this.update(y);
    return y;
  }

  private rebalance(node: AVLNode): AVLNode {
    this.update(node);
    const balance = this.bf(node);
    if (balance > 1) {
      if (this.bf(node.left) < 0) node.left = this.leftRotate(node.left!);
      return this.rightRotate(node);
    }
    if (balance < -1) {
      if (this.bf(node.right) > 0) node.right = this.rightRotate(node.right!);
      return this.leftRotate(node);
    }
    return node;
  }

  insert(val: number): void {
    const put = (node: AVLNode | null, v: number): AVLNode => {
      if (!node) return new AVLNode(v);
      if (v < node.val) node.left = put(node.left, v);
      else if (v > node.val) node.right = put(node.right, v);
      else return node;
      return this.rebalance(node);
    };
    this.root = put(this.root, val);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class AVLTree {
    static class Node {
        int val, height = 1;
        Node left, right;
        Node(int v) { val = v; }
    }

    private Node root;
    private int h(Node n) { return n == null ? 0 : n.height; }
    private int bf(Node n) { return n == null ? 0 : h(n.left) - h(n.right); }
    private void update(Node n) { n.height = 1 + Math.max(h(n.left), h(n.right)); }

    private Node rightRotate(Node x) {
        Node y = x.left, t2 = y.right;
        y.right = x; x.left = t2;
        update(x); update(y);
        return y;
    }

    private Node leftRotate(Node x) {
        Node y = x.right, t2 = y.left;
        y.left = x; x.right = t2;
        update(x); update(y);
        return y;
    }

    private Node rebalance(Node node) {
        update(node);
        int bal = bf(node);
        if (bal > 1) {
            if (bf(node.left) < 0) node.left = leftRotate(node.left);
            return rightRotate(node);
        }
        if (bal < -1) {
            if (bf(node.right) > 0) node.right = rightRotate(node.right);
            return leftRotate(node);
        }
        return node;
    }

    public void insert(int val) { root = put(root, val); }
    private Node put(Node node, int val) {
        if (node == null) return new Node(val);
        if (val < node.val) node.left = put(node.left, val);
        else if (val > node.val) node.right = put(node.right, val);
        else return node;
        return rebalance(node);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>

struct AVLNode {
    int val, height = 1;
    AVLNode *left = nullptr, *right = nullptr;
    explicit AVLNode(int v) : val(v) {}
};

class AVLTree {
    AVLNode* root = nullptr;
    int h(AVLNode* n) const { return n ? n->height : 0; }
    int bf(AVLNode* n) const { return n ? h(n->left) - h(n->right) : 0; }
    void update(AVLNode* n) { n->height = 1 + std::max(h(n->left), h(n->right)); }

    AVLNode* rightRotate(AVLNode* x) {
        AVLNode* y = x->left;
        AVLNode* t2 = y->right;
        y->right = x; x->left = t2;
        update(x); update(y);
        return y;
    }

    AVLNode* leftRotate(AVLNode* x) {
        AVLNode* y = x->right;
        AVLNode* t2 = y->left;
        y->left = x; x->right = t2;
        update(x); update(y);
        return y;
    }

    AVLNode* rebalance(AVLNode* node) {
        update(node);
        int bal = bf(node);
        if (bal > 1) {
            if (bf(node->left) < 0) node->left = leftRotate(node->left);
            return rightRotate(node);
        }
        if (bal < -1) {
            if (bf(node->right) > 0) node->right = rightRotate(node->right);
            return leftRotate(node);
        }
        return node;
    }

    AVLNode* put(AVLNode* node, int val) {
        if (!node) return new AVLNode(val);
        if (val < node->val) node->left = put(node->left, val);
        else if (val > node->val) node->right = put(node->right, val);
        else return node;
        return rebalance(node);
    }

public:
    void insert(int val) { root = put(root, val); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type AVLNode struct {
	Val, Height int
	Left, Right *AVLNode
}

func h(n *AVLNode) int {
	if n == nil {
		return 0
	}
	return n.Height
}

func bf(n *AVLNode) int {
	if n == nil {
		return 0
	}
	return h(n.Left) - h(n.Right)
}

func updateHeight(n *AVLNode) {
	lh, rh := h(n.Left), h(n.Right)
	if lh > rh {
		n.Height = 1 + lh
	} else {
		n.Height = 1 + rh
	}
}

func rightRotate(x *AVLNode) *AVLNode {
	y := x.Left
	t2 := y.Right
	y.Right, x.Left = x, t2
	updateHeight(x)
	updateHeight(y)
	return y
}

func leftRotate(x *AVLNode) *AVLNode {
	y := x.Right
	t2 := y.Left
	y.Left, x.Right = x, t2
	updateHeight(x)
	updateHeight(y)
	return y
}

func rebalance(n *AVLNode) *AVLNode {
	updateHeight(n)
	b := bf(n)
	if b > 1 {
		if bf(n.Left) < 0 {
			n.Left = leftRotate(n.Left)
		}
		return rightRotate(n)
	}
	if b < -1 {
		if bf(n.Right) > 0 {
			n.Right = rightRotate(n.Right)
		}
		return leftRotate(n)
	}
	return n
}
```

</details>


### 2、带连锁再平衡的 AVL 删除与全树体检

跑一下下面这份包含删除逻辑的完整版，看看连续删掉节点后，整棵树依然严守每个节点 `|BF| <= 1` 且中序严格升序。

#### 💻 AVL 删除连锁再平衡与全树严格校验

<details open>
<summary><b>Python</b></summary>

```python
from typing import Optional

class AVLNode:
    def __init__(self, val: int):
        self.val = val
        self.left: Optional["AVLNode"] = None
        self.right: Optional["AVLNode"] = None
        self.height = 1

def delete_avl(node: Optional[AVLNode], val: int, rebalance) -> Optional[AVLNode]:
    if not node:
        return None
    if val < node.val:
        node.left = delete_avl(node.left, val, rebalance)
    elif val > node.val:
        node.right = delete_avl(node.right, val, rebalance)
    else:
        if not node.left or not node.right:
            return node.left or node.right
        succ = node.right
        while succ.left:
            succ = succ.left
        node.val = succ.val
        node.right = delete_avl(node.right, succ.val, rebalance)
    return rebalance(node)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class AVLNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

class FullAVLTree {
  constructor() { this.root = null; }
  h(n) { return n ? n.height : 0; }
  bf(n) { return n ? this.h(n.left) - this.h(n.right) : 0; }
  update(n) { n.height = 1 + Math.max(this.h(n.left), this.h(n.right)); }

  rightRotate(x) {
    const y = x.left, t2 = y.right;
    y.right = x; x.left = t2;
    this.update(x); this.update(y);
    return y;
  }

  leftRotate(x) {
    const y = x.right, t2 = y.left;
    y.left = x; x.right = t2;
    this.update(x); this.update(y);
    return y;
  }

  rebalance(node) {
    this.update(node);
    const b = this.bf(node);
    // 注意：删除时子节点 bf 可能为 0，仍按 LL / RR 单旋处理
    if (b > 1) {
      if (this.bf(node.left) < 0) node.left = this.leftRotate(node.left);
      return this.rightRotate(node);
    }
    if (b < -1) {
      if (this.bf(node.right) > 0) node.right = this.rightRotate(node.right);
      return this.leftRotate(node);
    }
    return node;
  }

  insert(val) {
    const put = (n, v) => {
      if (!n) return new AVLNode(v);
      if (v < n.val) n.left = put(n.left, v);
      else if (v > n.val) n.right = put(n.right, v);
      else return n;
      return this.rebalance(n);
    };
    this.root = put(this.root, val);
  }

  delete(val) {
    const remove = (n, v) => {
      if (!n) return null;
      if (v < n.val) n.left = remove(n.left, v);
      else if (v > n.val) n.right = remove(n.right, v);
      else {
        if (!n.left || !n.right) return n.left || n.right;
        let succ = n.right;
        while (succ.left) succ = succ.left;
        n.val = succ.val;
        n.right = remove(n.right, succ.val);
      }
      return this.rebalance(n); // 回溯一路校验并连锁调平
    };
    this.root = remove(this.root, val);
  }

  isValidAVL() {
    const check = (n, lo, hi) => {
      if (!n) return { ok: true, height: 0 };
      if (n.val <= lo || n.val >= hi) return { ok: false, height: 0 };
      const L = check(n.left, lo, n.val);
      const R = check(n.right, n.val, hi);
      const realH = 1 + Math.max(L.height, R.height);
      const ok = L.ok && R.ok && Math.abs(L.height - R.height) <= 1 && n.height === realH;
      return { ok, height: realH };
    };
    return check(this.root, -Infinity, Infinity).ok;
  }
}

const tree = new FullAVLTree();
for (let i = 1; i <= 15; i++) tree.insert(i);
[4, 8, 12, 1, 2, 3].forEach((k) => tree.delete(k));
const ok = tree.isValidAVL();
console.log("连续插 15 个再删 6 个后，新根:", tree.root.val, "高度:", tree.h(tree.root), "全树校验:", ok);
console.log(
  ok && tree.h(tree.root) <= 4
    ? "✅ AVL 树连锁删除再平衡与全树严格校验全部通过"
    : "❌ AVL 删除校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class AVLNode {
  left: AVLNode | null = null;
  right: AVLNode | null = null;
  height = 1;
  constructor(public val: number) {}
}

function deleteAVL(
  node: AVLNode | null,
  val: number,
  rebalance: (n: AVLNode) => AVLNode
): AVLNode | null {
  if (!node) return null;
  if (val < node.val) node.left = deleteAVL(node.left, val, rebalance);
  else if (val > node.val) node.right = deleteAVL(node.right, val, rebalance);
  else {
    if (!node.left || !node.right) return node.left ?? node.right;
    let succ = node.right;
    while (succ.left) succ = succ.left;
    node.val = succ.val;
    node.right = deleteAVL(node.right, succ.val, rebalance);
  }
  return rebalance(node);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class AVLDeleteHelper {
    static class Node {
        int val, height = 1;
        Node left, right;
        Node(int v) { val = v; }
    }

    public static Node deleteNode(Node node, int val, java.util.function.UnaryOperator<Node> rebalance) {
        if (node == null) return null;
        if (val < node.val) node.left = deleteNode(node.left, val, rebalance);
        else if (val > node.val) node.right = deleteNode(node.right, val, rebalance);
        else {
            if (node.left == null || node.right == null) {
                return node.left != null ? node.left : node.right;
            }
            Node succ = node.right;
            while (succ.left != null) succ = succ.left;
            node.val = succ.val;
            node.right = deleteNode(node.right, succ.val, rebalance);
        }
        return rebalance.apply(node);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
template <typename Node, typename RebalanceFn>
Node* deleteAVL(Node* node, int val, RebalanceFn rebalance) {
    if (!node) return nullptr;
    if (val < node->val) node->left = deleteAVL(node->left, val, rebalance);
    else if (val > node->val) node->right = deleteAVL(node->right, val, rebalance);
    else {
        if (!node->left || !node->right) {
            Node* child = node->left ? node->left : node->right;
            delete node;
            return child;
        }
        Node* succ = node->right;
        while (succ->left) succ = succ->left;
        node->val = succ->val;
        node->right = deleteAVL(node->right, succ->val, rebalance);
    }
    return rebalance(node);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func deleteAVL(node *AVLNode, val int) *AVLNode {
	if node == nil {
		return nil
	}
	if val < node.Val {
		node.Left = deleteAVL(node.Left, val)
	} else if val > node.Val {
		node.Right = deleteAVL(node.Right, val)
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
		node.Right = deleteAVL(node.Right, succ.Val)
	}
	return rebalance(node)
}
```

</details>


## 下一步学习路线

把 AVL 树的左右旋和高度维护吃透之后，你已经跨过了数据结构里第一道真正硬核的平衡树门槛。

第一步可以趁热刷两道站内关联题巩固手感，先做 [将有序数组转换为二叉搜索树](https://algo.codefather.cn/problems/108-convert-sorted-array-to-binary-search-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会怎么一次性建出高度平衡的 BST，再去 LeetCode 练练 LC 110「平衡二叉树」和 LC 1382「将二叉搜索树变平衡」。

第二步立刻挺进大厂后端面试的压轴王者 [红黑树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，带着刚才的旋转手感，你会发现红黑树的神秘面纱瞬间就揭开了。

## 配套 LeetCode 真题

- [#110 平衡二叉树](https://leetcode.cn/problems/balanced-binary-tree/) (Easy)
- [#1382 将二叉搜索树变平衡](https://leetcode.cn/problems/balance-a-binary-search-tree/) (Medium)
- [#108 将有序数组转换为二叉搜索树](https://leetcode.cn/problems/convert-sorted-array-to-binary-search-tree/) (Easy)
- [#450 删除二叉搜索树中的节点](https://leetcode.cn/problems/delete-node-in-a-bst/) (Medium)

## 常见问题 (FAQ)

**Q: AVL 树的左旋和右旋把父子节点位置都换了，为什么绝对不会破坏 BST 左小右大的性质？**

以右旋为例，旋转前中序顺序是「y 的左子树 < y < y 的右子树 T2 < x < x 的右子树」。右旋只是把 y 提作根、x 放到 y 的右侧，并把夹在 y 和 x 中间的 T2 改挂成 x 的左子树。改完之后中序顺序一字未变，依然满足严格左小右大。

**Q: LL、RR、LR、RL 四种旋转老是记混，有没有最不容易错的判断方法？**

根本不用硬背字母表，直接看平衡因子正负号即可。设当前失衡节点为 z，如果 BF(z) > 1 说明左边太重，接着看左孩子，BF(z.left) >= 0 代表顺着同一方向往左倾（LL 直链，单右旋），BF(z.left) < 0 代表拐向右边了（LR 折线，先左旋左孩子再右旋 z）。右边太重 BF(z) < -1 时完全左右对称判断。

**Q: 为什么 AVL 树的树高上限是大约 1.44 log2(n)，这个 1.44 是怎么算出来的？**

构造高度为 h 且节点数最少的极端 AVL 树（斐波那契树），左右子树高度必须差 1，递推公式为 N(h) = N(h-1) + N(h-2) + 1，解出来节点数随黄金分割比 φ ≈ 1.618 指数增长。反解出 h 约等于 log_φ(n) = log2(n) / log2(1.618) ≈ 1.44 log2(n)。

**Q: 既然 AVL 树查得比红黑树还快一点，为什么 Java TreeMap 和 C++ std::map 都不用 AVL 树？**

因为通用标准库容器面对的是读写均衡甚至高频增删的混合流量。AVL 树虽然把查询树高压到了 1.44 log n，但每次删除最坏可能触发 O(log n) 次一路向上冒泡的旋转，写性能抖动更大；而红黑树用略微放宽的 2 log n 树高换取了插入最多 2 次旋转、删除最多 3 次旋转的常数级结构修改，综合吞吐和工程稳定性更胜一筹。

**Q: 面试会要求现场完整手撕一整棵带删除的 AVL 树吗？**

绝大多数大厂常规面试不会让你在 20 分钟内手撕带删除的完整 AVL 树，面试官更常考三件事，分别是能清晰画图讲出 LL / LR 旋转过程（特别是 T2 子树去向）、能说清 AVL 与红黑树的读写取舍，以及会写基于树高递归的 LC 110 平衡二叉树判定题。当然，自己课下亲手跑通一遍完整 AVL 代码，面试聊起来底气完全不一样。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
