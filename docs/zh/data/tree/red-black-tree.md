# 红黑树 (Red-Black Tree)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

红黑树（Red-Black Tree）是一种近似平衡的二叉搜索树，它给每个节点涂上红、黑两种颜色并立下 5 条颜色约束，确保从树根到任意空叶子的最长路径绝不超过最短路径的 2 倍，从而在最坏情况下也稳稳锁住 O(log n) 性能。

相比严格死守高度差不超过 1 的 AVL 树，红黑树用极便宜的「重新涂色」消化掉了大半失衡，把每次插入限制在最多 2 次旋转、每次删除限制在最多 3 次旋转，写入吞吐和综合工程稳定性非常出色。

Java 的 TreeMap 与 HashMap 桶树化、C++ 的 std::map、Linux 内核 CFS 调度器与 epoll 事件表底层全都在用红黑树。学习红黑树最该牢记的直觉是「以黑高对齐保底线、靠红叔变色避旋转、黑叔才动手旋转」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(n)` | `O(log n)` |

![红黑树 Whiteboard Diagram](../../../../assets/whiteboard/red-black-tree-zh.jpg)

## 为什么大厂基础设施全都爱红黑树

每次讲完 [AVL 平衡二叉树](https://algo.codefather.cn/data/tree/avl-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，鱼皮都会收到同一个高频追问，既然 AVL 树把树高压得那么矮、查找速度更快，为什么 Java 的 `TreeMap`、`HashMap` 链表树化、C++ 的 `std::map`、Linux 内核进程调度器以及 Nginx 定时器，几乎清一色选了**红黑树（Red-Black Tree）**呢？

答案其实像极了带研发团队。AVL 树像一位强迫症主管，任何两个小组的进度差只要超过 1 天，立刻拉全员停工重组架构，虽然队形天天整齐划一，可频繁折腾的沟通成本实在太高；红黑树则更懂**工程妥协**，它只划了一条务实底线，也就是**最长分支绝不超过最短分支的 2 倍**，平时的小失衡靠改改节点颜色（几乎零开销）就悄悄化解，实在压不住底线才动手旋转，把增删时的结构扰动压到了常数级。

## 5 条红黑规则怎么推导出「最长不超最短 2 倍」

很多教材一上来就把红黑树的 5 条定义硬拍在脸上，背完也不知道为什么要这么定。其实把这 5 条串起来看，每一条都是为了拼出那句「最长不超过最短 2 倍」的数学保证：

1. **每个节点非红即黑**，只多占 1 个比特位就能存下颜色，连 AVL 树的整型 `height` 字段都省了。
2. **根节点永远是黑色**，给整棵树定好黑色的锚点。
3. **所有空叶子（NIL 哨兵节点）默认都是黑色**，方便边界统一处理，不用到处写判空分支。
4. **红色节点的两个孩子必须是黑色**，大白话就是**绝不允许出现父子两个红节点手拉手（不能双红相邻）**。
5. **从任意节点出发，走到它下面任何一条空叶子路径，沿途经过的黑色节点总数必须完全相等**，这个相等的黑色个数叫做**黑高（Black-Height，记作 $bh$）**。

请停下来两秒钟，欣赏一下第 4 条和第 5 条联手爆出来的数学魔法！

假如整棵树的黑高是 $bh = 3$。从根到叶子**最短**可能走几步？整条路清一色全是黑节点，恰好走 $bh = 3$ 步。那**最长**可能走几步呢？因为第 5 条锁死了黑节点只能有 3 个，第 4 条又禁止红节点连续挨在一起，最多只能黑红交替插空排成「黑 → 红 → 黑 → 红 → 黑 → 红」，总步数绝对不会超过 $2 \times bh = 6$ 步！

**靠这短短两条规矩，红黑树天然把最长路径牢牢锁在最短路径的 2 倍以内，整棵树的高度严格满足 $h \le 2 \log_2(n + 1)$。**哪怕塞进 100 万条严格有序的数据，查找、插入、删除也绝对稳稳落在 $O(\log n)$。

顺便送你一个极好懂的底层等价视角，如果你把红黑树里每一条「黑父连红子」的红边横向拉平、把它们揉进同一个大节点里，一棵红黑树其实和 **2-3-4 树（4 阶 [B 树](https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)）** 一一对应！黑高相等本质上就是 2-3-4 树所有叶子严格处在同一层，红黑树其实就是用标准二叉指针巧妙模拟出 2-3-4 树的高级技巧。

## 为什么新节点一定要涂红色，以及插入修复两板斧

往红黑树里插入新节点时，第一个灵魂问题是，**新插进来的节点默认该涂黑色还是涂红色？**

![红黑树 2 倍路径宽松平衡（少旋转）与 AVL 树严格平衡（最矮树高）对比](../../../../assets/whiteboard/red-black-tree-vs-avl-zh.jpg)

![双红修复两板斧：红叔纯变色（0 旋转）vs 黑叔旋转加换色](../../../../assets/whiteboard/red-black-tree-fixup-zh.jpg)

答案是**一律先涂红色**！你想啊，如果把新节点涂成黑色，它所在的那条路径黑高瞬间加 1，当场直接破坏全树最难伺候的第 5 条「黑高一致」规矩，全树大面积遭殃；相反，如果把新节点涂成红色，所有路径的黑高丝毫没变！只要它的父节点恰好是黑色，插完直接收工零操作；只有当它的父节点也是红色时，才仅仅在局部撞出了一处「双红相邻」违例，修复起来省事得多。

遇到「新红节点 `N` 撞上红父亲 `P`」怎么修？根本不用死记六七种分类，盯紧 `P` 的亲兄弟，也就是**叔叔节点 `U`（祖父 `G` 的另一个孩子）的颜色**，全部归结为两板斧：

1. **叔叔 `U` 是红色（红叔变色，零旋转）**。既然父亲 `P` 和叔叔 `U` 都是红的，祖父 `G` 必然是黑的。直接执行一次极其便宜的「颜色下放」，把父亲 `P` 和叔叔 `U` 同时涂黑，把祖父 `G` 涂红！你会发现这片子树的黑高纹丝不动，局部双红瞬间消失。唯一需要防备的是变红的祖父 `G` 可能和它的父节点又撞出双红，于是把当前指针移到 `G` 继续向上检查；要是冒泡到根节点，直接把根节点强制染黑收尾即可（此时整棵树黑高集体加 1）。
2. **叔叔 `U` 是黑色或 NIL（黑叔旋转 + 换色，直接收工）**。纯涂色救不了场了，轮到熟悉的 AVL 四款旋转登场。如果 `N`、`P`、`G` 排成折线（LR 或 RL 型），先对 `P` 做一次旋转把折线拉直成 LL 或 RR；接着对祖父 `G` 做一次反向单旋把 `P` 提上新顶，再把升上去的新顶 `P` 涂黑、降下去的旧祖父 `G` 涂红。最痛快的是，新顶 `P` 已经是黑色了，绝不会跟更上层父节点产生双红，**循环当场彻底结束**！

算一笔总账，红黑树插入修复最多只做 **2 次旋转**，删除修复哪怕把所有边界算齐也最多只做 **3 次旋转**，彻底杜绝了 AVL 树删除时可能一路冒泡 $O(\log n)$ 次旋转的尴尬。

| 核心对比维度 | 普通 BST | AVL 平衡二叉树 | 红黑树（Red-Black Tree） |
| --- | --- | --- | --- |
| 平衡条件 | 无任何平衡约束 | 任意节点左右高度差 $\le 1$ | 最长路径 $\le 2 \times$ 最短路径（黑高一致） |
| 树高上限 | 最坏 $n$ | $\le 1.44 \log_2(n+2)$ | $\le 2 \log_2(n+1)$ |
| 查询速度 | 最坏 $O(n)$ | $O(\log n)$（树更矮，略快） | $O(\log n)$（常数极小） |
| 插入旋转次数 | 0 | 最多 1 次单旋或双旋 | 最多 2 次旋转（大量靠变色消化） |
| 删除旋转次数 | 0 | 最坏 $O(\log n)$ 次连锁旋转 | 严格最多 3 次旋转 |
| 典型生产代表 | 教学与极简原型 | Windows VAD、高频只读字典 | Java `TreeMap`/`HashMap`、C++ `std::map`、Linux CFS/`epoll` |

## 大厂真实生产环境里的红黑树名场面

后端面试里聊红黑树，能随口抖出下面四个真实架构落地，面试官看你的眼神立马就不一样了。

第一个是 Java 开发者最耳熟能详的 **`TreeMap` / `TreeSet` 与 JDK 8 `HashMap` 链表树化**。`TreeMap` 直接靠红黑树撑起有序键映射和 `ceilingKey` / `subMap` 范围扫描；而在 [哈希表（链地址法）](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，JDK 8 为了防御恶意哈希碰撞攻击把单个桶的链表拖垮成 $O(n)$，规定当单个桶里节点数达到 8 且哈希数组容量不小于 64 时，把单链表原地转换成红黑树，把极端退化查询一把压回 $O(\log n)$，节点降到 6 以下再悄悄退回链表省内存。

第二个是 **C++ STL 标准库的 `std::map`、`std::set` 与 `std::multimap`**。几乎所有主流 C++ 编译器标准库底层全用红黑树，既稳保最坏 $O(\log n)$ 增删查，又能让指向已有元素的迭代器在其他元素插删时保持有效不失效。

第三个是 **Linux 内核的 CFS 进程调度器与 `epoll` 多路复用**。Linux 的完全公平调度器（CFS）把所有就绪进程按「已占用的虚拟运行时间 `vruntime`」插进一棵红黑树，CPU 每次只挑最左下角 `vruntime` 最小的进程上台执行（还额外缓存了最左节点指针做到 $O(1)$ 秒取）；而支撑百万并发连接的 `epoll` 内核模块，也是拿红黑树管理成千上万个注册进来的文件描述符，海量连接高频上线下线时，红黑树极少的旋转开销成了稳住低延迟的关键。

第四个是 **Nginx 事件定时器管理**。一台 Nginx 网关同时扛着数十万条长连接的超时心跳事件，每收到一个数据包就要删旧定时器、插新超时时间，高频动态写删正是红黑树最如鱼得水的主场。

## 红黑树、跳表和 B+ 树怎么分场景选型

面试官经常在红黑树之后顺手抛出两道跨结构对比题，提前把底层逻辑捋顺就能对答如流。

第一题是**Redis 的有序集合（ZSet）为什么选 [跳表（Skip List）](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 不选红黑树？** 两者在时间复杂度上都是 $O(\log n)$，可跳表有三大工程甜点，一是代码实现简单直观得多、不牵扯复杂旋转变色；二是底层本身就是有序双向链表，执行 `ZRANGE` 范围扫描时顺着指针一路往后读，缓存局部性远胜红黑树来回上下爬树；三是并发修改时跳表只需锁住局部几个节点，而红黑树一旦旋转会牵动上层多个祖先。完整对比可以看 [跳表 vs 红黑树深度对比](https://algo.codefather.cn/compare/skip-list-vs-red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第二题是**MySQL InnoDB 数据库索引为什么选 [B+ 树](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 不选红黑树？** 核心分水岭在于**数据躺在内存里还是磁盘上**。红黑树一个节点只存 1 个键、最多分 2 个叉，存 2000 万行数据时树高达二十几层，如果节点放在机械硬盘或 SSD 上，查一条数据要发起二十多次随机磁盘 I/O，速度直接崩盘；而 B+ 树把每个节点做成一个 16KB 磁盘页，塞进上千个索引键，2000 万行数据稳稳压在 3 层高度，3 次磁盘读取就能直达目标行，叶子还用双向链表串起来加速 `BETWEEN` 范围查询。

## 动手实现完整红黑树插入修复与有序区间查询

很多教程讲红黑树只画图不给能跑的完整代码，总让人觉得高不可攀。下面两份代码工坊带你亲手落地！第一份用标准的 `NIL` 黑色哨兵写出完整的 `RedBlackTree`（包含 `leftRotate`、`rightRotate`、`insert` 以及覆盖红叔变色和黑叔旋转的 `fixInsert`），并且附带一枚全自动 5 规则体检器 `validateRBTree`，逐条核验「根黑、无双红、全树所有路径黑高严格一致、中序升序」；第二份在红黑树之上写出 `TreeMap` 同款的 `ceiling`、`floor` 与 `rangeQuery` 有序查询接口。

### 1、完整红黑树插入、红黑双斧修复与 5 规则自动体检

特意按升序连续插入 `1..20`（足以把普通 BST 彻底压垮的数据），点一下「运行代码」，亲眼见证红黑树如何靠变色和极少旋转把它稳稳压在高度 6 以内并通过全部 5 条红黑规则检验。

#### 💻 完整红黑树插入修复与 5 规则自动校验

<details open>
<summary><b>Python</b></summary>

```python
RED = True
BLACK = False

class RBNode:
    def __init__(self, val: int, color: bool = RED):
        self.val = val
        self.color = color
        self.left: "RBNode" = self
        self.right: "RBNode" = self
        self.parent: "RBNode" = self

class RedBlackTree:
    def __init__(self):
        self.NIL = RBNode(0, BLACK)
        self.root = self.NIL

    def _left_rotate(self, x: RBNode) -> None:
        y = x.right
        x.right = y.left
        if y.left is not self.NIL:
            y.left.parent = x
        y.parent = x.parent
        if x.parent is self.NIL:
            self.root = y
        elif x is x.parent.left:
            x.parent.left = y
        else:
            x.parent.right = y
        y.left = x
        x.parent = y

    def _right_rotate(self, x: RBNode) -> None:
        y = x.left
        x.left = y.right
        if y.right is not self.NIL:
            y.right.parent = x
        y.parent = x.parent
        if x.parent is self.NIL:
            self.root = y
        elif x is x.parent.right:
            x.parent.right = y
        else:
            x.parent.left = y
        y.right = x
        x.parent = y

    def insert(self, val: int) -> None:
        z = RBNode(val, RED)
        z.left = z.right = z.parent = self.NIL
        y, x = self.NIL, self.root
        while x is not self.NIL:
            y = x
            if val < x.val:
                x = x.left
            elif val > x.val:
                x = x.right
            else:
                return
        z.parent = y
        if y is self.NIL:
            self.root = z
        elif val < y.val:
            y.left = z
        else:
            y.right = z
        self._fix_insert(z)

    def _fix_insert(self, z: RBNode) -> None:
        while z.parent.color == RED:
            grand = z.parent.parent
            if z.parent is grand.left:
                uncle = grand.right
                if uncle.color == RED:
                    z.parent.color = BLACK
                    uncle.color = BLACK
                    grand.color = RED
                    z = grand
                else:
                    if z is z.parent.right:
                        z = z.parent
                        self._left_rotate(z)
                    z.parent.color = BLACK
                    grand.color = RED
                    self._right_rotate(grand)
            else:
                uncle = grand.left
                if uncle.color == RED:
                    z.parent.color = BLACK
                    uncle.color = BLACK
                    grand.color = RED
                    z = grand
                else:
                    if z is z.parent.left:
                        z = z.parent
                        self._right_rotate(z)
                    z.parent.color = BLACK
                    grand.color = RED
                    self._left_rotate(grand)
        self.root.color = BLACK
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const RED = true;
const BLACK = false;

class RBNode {
  constructor(val, color = RED, left = null, right = null, parent = null) {
    this.val = val;
    this.color = color;
    this.left = left;
    this.right = right;
    this.parent = parent;
  }
}

class RedBlackTree {
  constructor() {
    this.NIL = new RBNode(null, BLACK); // 统一黑色空哨兵
    this.root = this.NIL;
    this.rotations = 0;
  }

  leftRotate(x) {
    this.rotations++;
    const y = x.right;
    x.right = y.left;
    if (y.left !== this.NIL) y.left.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent.left) x.parent.left = y;
    else x.parent.right = y;
    y.left = x;
    x.parent = y;
  }

  rightRotate(x) {
    this.rotations++;
    const y = x.left;
    x.left = y.right;
    if (y.right !== this.NIL) y.right.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent.right) x.parent.right = y;
    else x.parent.left = y;
    y.right = x;
    x.parent = y;
  }

  insert(val) {
    const z = new RBNode(val, RED, this.NIL, this.NIL, this.NIL);
    let y = this.NIL;
    let x = this.root;
    while (x !== this.NIL) {
      y = x;
      if (val < x.val) x = x.left;
      else if (val > x.val) x = x.right;
      else return; // 去重
    }
    z.parent = y;
    if (y === this.NIL) this.root = z;
    else if (val < y.val) y.left = z;
    else y.right = z;
    this.fixInsert(z);
  }

  fixInsert(z) {
    while (z.parent.color === RED) {
      const grand = z.parent.parent;
      if (z.parent === grand.left) {
        const uncle = grand.right;
        if (uncle.color === RED) {
          // 情况 1：红叔 -> 纯变色，0 旋转，焦点上移到祖父
          z.parent.color = BLACK;
          uncle.color = BLACK;
          grand.color = RED;
          z = grand;
        } else {
          // 情况 2：黑叔 -> LR 先左旋拉直，再右旋祖父并换色
          if (z === z.parent.right) {
            z = z.parent;
            this.leftRotate(z);
          }
          z.parent.color = BLACK;
          grand.color = RED;
          this.rightRotate(grand);
        }
      } else {
        const uncle = grand.left;
        if (uncle.color === RED) {
          z.parent.color = BLACK;
          uncle.color = BLACK;
          grand.color = RED;
          z = grand;
        } else {
          if (z === z.parent.left) {
            z = z.parent;
            this.rightRotate(z);
          }
          z.parent.color = BLACK;
          grand.color = RED;
          this.leftRotate(grand);
        }
      }
    }
    this.root.color = BLACK; // 兜底守住规则 2：根必为黑
  }

  // 全自动校验 5 条红黑规则与 BST 有序性
  validate() {
    if (this.root !== this.NIL && this.root.color !== BLACK) return { ok: false, blackHeight: 0, maxDepth: 0 };
    const check = (node, lo, hi) => {
      if (node === this.NIL) return { ok: true, bh: 1, depth: 0 };
      if (node.val <= lo || node.val >= hi) return { ok: false, bh: 0, depth: 0 };
      if (node.color === RED && (node.left.color === RED || node.right.color === RED)) {
        return { ok: false, bh: 0, depth: 0 }; // 禁止双红相邻
      }
      const L = check(node.left, lo, node.val);
      const R = check(node.right, node.val, hi);
      if (!L.ok || !R.ok || L.bh !== R.bh) return { ok: false, bh: 0, depth: 0 };
      return {
        ok: true,
        bh: L.bh + (node.color === BLACK ? 1 : 0),
        depth: 1 + Math.max(L.depth, R.depth),
      };
    };
    const res = check(this.root, -Infinity, Infinity);
    return { ok: res.ok, blackHeight: res.bh, maxDepth: res.depth };
  }
}

// 连续插入 1..20（最容易让普通 BST 退化的数据）
const rbt = new RedBlackTree();
for (let i = 1; i <= 20; i++) rbt.insert(i);
const report = rbt.validate();
console.log("插入 1..20 后最大深度:", report.maxDepth, "黑高:", report.blackHeight, "累计旋转:", rbt.rotations);
console.log(
  report.ok && report.maxDepth <= 6
    ? "✅ 红黑树 5 条规则体检与插入修复全部通过"
    : "❌ 红黑树规则校验失败"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
const RED = true;
const BLACK = false;

class RBNode {
  constructor(
    public val: number,
    public color: boolean = RED,
    public left: RBNode | null = null,
    public right: RBNode | null = null,
    public parent: RBNode | null = null
  ) {}
}

class RedBlackTree {
  readonly NIL: RBNode;
  root: RBNode;

  constructor() {
    this.NIL = new RBNode(0, BLACK);
    this.NIL.left = this.NIL.right = this.NIL.parent = this.NIL;
    this.root = this.NIL;
  }

  private leftRotate(x: RBNode): void {
    const y = x.right!;
    x.right = y.left;
    if (y.left !== this.NIL) y.left!.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent!.left) x.parent!.left = y;
    else x.parent!.right = y;
    y.left = x;
    x.parent = y;
  }

  private rightRotate(x: RBNode): void {
    const y = x.left!;
    x.left = y.right;
    if (y.right !== this.NIL) y.right!.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent!.right) x.parent!.right = y;
    else x.parent!.left = y;
    y.right = x;
    x.parent = y;
  }

  insert(val: number): void {
    const z = new RBNode(val, RED, this.NIL, this.NIL, this.NIL);
    let y = this.NIL, x = this.root;
    while (x !== this.NIL) {
      y = x;
      if (val < x.val) x = x.left!;
      else if (val > x.val) x = x.right!;
      else return;
    }
    z.parent = y;
    if (y === this.NIL) this.root = z;
    else if (val < y.val) y.left = z;
    else y.right = z;
    this.fixInsert(z);
  }

  private fixInsert(z: RBNode): void {
    while (z.parent!.color === RED) {
      const grand = z.parent!.parent!;
      if (z.parent === grand.left) {
        const uncle = grand.right!;
        if (uncle.color === RED) {
          z.parent!.color = BLACK; uncle.color = BLACK; grand.color = RED; z = grand;
        } else {
          if (z === z.parent!.right) { z = z.parent!; this.leftRotate(z); }
          z.parent!.color = BLACK; grand.color = RED; this.rightRotate(grand);
        }
      } else {
        const uncle = grand.left!;
        if (uncle.color === RED) {
          z.parent!.color = BLACK; uncle.color = BLACK; grand.color = RED; z = grand;
        } else {
          if (z === z.parent!.left) { z = z.parent!; this.rightRotate(z); }
          z.parent!.color = BLACK; grand.color = RED; this.leftRotate(grand);
        }
      }
    }
    this.root.color = BLACK;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class RedBlackTree {
    private static final boolean RED = true, BLACK = false;
    static class Node {
        int val;
        boolean color;
        Node left, right, parent;
        Node(int v, boolean c) { val = v; color = c; }
    }

    private final Node NIL = new Node(0, BLACK);
    private Node root = NIL;

    private void leftRotate(Node x) {
        Node y = x.right;
        x.right = y.left;
        if (y.left != NIL) y.left.parent = x;
        y.parent = x.parent;
        if (x.parent == NIL) root = y;
        else if (x == x.parent.left) x.parent.left = y;
        else x.parent.right = y;
        y.left = x;
        x.parent = y;
    }

    private void rightRotate(Node x) {
        Node y = x.left;
        x.left = y.right;
        if (y.right != NIL) y.right.parent = x;
        y.parent = x.parent;
        if (x.parent == NIL) root = y;
        else if (x == x.parent.right) x.parent.right = y;
        else x.parent.left = y;
        y.right = x;
        x.parent = y;
    }

    public void insert(int val) {
        Node z = new Node(val, RED);
        z.left = z.right = z.parent = NIL;
        Node y = NIL, x = root;
        while (x != NIL) {
            y = x;
            if (val < x.val) x = x.left;
            else if (val > x.val) x = x.right;
            else return;
        }
        z.parent = y;
        if (y == NIL) root = z;
        else if (val < y.val) y.left = z;
        else y.right = z;
        fixInsert(z);
    }

    private void fixInsert(Node z) {
        while (z.parent.color == RED) {
            Node g = z.parent.parent;
            if (z.parent == g.left) {
                Node u = g.right;
                if (u.color == RED) { z.parent.color = BLACK; u.color = BLACK; g.color = RED; z = g; }
                else {
                    if (z == z.parent.right) { z = z.parent; leftRotate(z); }
                    z.parent.color = BLACK; g.color = RED; rightRotate(g);
                }
            } else {
                Node u = g.left;
                if (u.color == RED) { z.parent.color = BLACK; u.color = BLACK; g.color = RED; z = g; }
                else {
                    if (z == z.parent.left) { z = z.parent; rightRotate(z); }
                    z.parent.color = BLACK; g.color = RED; leftRotate(g);
                }
            }
        }
        root.color = BLACK;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
struct RBNode {
    int val;
    bool red;
    RBNode *left, *right, *parent;
    RBNode(int v, bool r, RBNode* nil = nullptr) : val(v), red(r), left(nil), right(nil), parent(nil) {}
};

class RedBlackTree {
    RBNode* NIL;
    RBNode* root;

    void leftRotate(RBNode* x) {
        RBNode* y = x->right;
        x->right = y->left;
        if (y->left != NIL) y->left->parent = x;
        y->parent = x->parent;
        if (x->parent == NIL) root = y;
        else if (x == x->parent->left) x->parent->left = y;
        else x->parent->right = y;
        y->left = x; x->parent = y;
    }

    void rightRotate(RBNode* x) {
        RBNode* y = x->left;
        x->left = y->right;
        if (y->right != NIL) y->right->parent = x;
        y->parent = x->parent;
        if (x->parent == NIL) root = y;
        else if (x == x->parent->right) x->parent->right = y;
        else x->parent->left = y;
        y->right = x; x->parent = y;
    }

    void fixInsert(RBNode* z) {
        while (z->parent->red) {
            RBNode* g = z->parent->parent;
            if (z->parent == g->left) {
                RBNode* u = g->right;
                if (u->red) { z->parent->red = false; u->red = false; g->red = true; z = g; }
                else {
                    if (z == z->parent->right) { z = z->parent; leftRotate(z); }
                    z->parent->red = false; g->red = true; rightRotate(g);
                }
            } else {
                RBNode* u = g->left;
                if (u->red) { z->parent->red = false; u->red = false; g->red = true; z = g; }
                else {
                    if (z == z->parent->left) { z = z->parent; rightRotate(z); }
                    z->parent->red = false; g->red = true; leftRotate(g);
                }
            }
        }
        root->red = false;
    }

public:
    RedBlackTree() {
        NIL = new RBNode(0, false);
        NIL->left = NIL->right = NIL->parent = NIL;
        root = NIL;
    }

    void insert(int val) {
        RBNode* z = new RBNode(val, true, NIL);
        RBNode *y = NIL, *x = root;
        while (x != NIL) {
            y = x;
            if (val < x->val) x = x->left;
            else if (val > x->val) x = x->right;
            else { delete z; return; }
        }
        z->parent = y;
        if (y == NIL) root = z;
        else if (val < y->val) y->left = z;
        else y->right = z;
        fixInsert(z);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type RBNode struct {
	Val                 int
	Red                 bool
	Left, Right, Parent *RBNode
}

type RedBlackTree struct {
	NIL  *RBNode
	Root *RBNode
}

func NewRBTree() *RedBlackTree {
	nilNode := &RBNode{Red: false}
	nilNode.Left, nilNode.Right, nilNode.Parent = nilNode, nilNode, nilNode
	return &RedBlackTree{NIL: nilNode, Root: nilNode}
}

func (t *RedBlackTree) leftRotate(x *RBNode) {
	y := x.Right
	x.Right = y.Left
	if y.Left != t.NIL {
		y.Left.Parent = x
	}
	y.Parent = x.Parent
	if x.Parent == t.NIL {
		t.Root = y
	} else if x == x.Parent.Left {
		x.Parent.Left = y
	} else {
		x.Parent.Right = y
	}
	y.Left = x
	x.Parent = y
}

func (t *RedBlackTree) rightRotate(x *RBNode) {
	y := x.Left
	x.Left = y.Right
	if y.Right != t.NIL {
		y.Right.Parent = x
	}
	y.Parent = x.Parent
	if x.Parent == t.NIL {
		t.Root = y
	} else if x == x.Parent.Right {
		x.Parent.Right = y
	} else {
		x.Parent.Left = y
	}
	y.Right = x
	x.Parent = y
}

func (t *RedBlackTree) Insert(val int) {
	z := &RBNode{Val: val, Red: true, Left: t.NIL, Right: t.NIL, Parent: t.NIL}
	y, x := t.NIL, t.Root
	for x != t.NIL {
		y = x
		if val < x.Val {
			x = x.Left
		} else if val > x.Val {
			x = x.Right
		} else {
			return
		}
	}
	z.Parent = y
	if y == t.NIL {
		t.Root = z
	} else if val < y.Val {
		y.Left = z
	} else {
		y.Right = z
	}
	for z.Parent.Red {
		g := z.Parent.Parent
		if z.Parent == g.Left {
			u := g.Right
			if u.Red {
				z.Parent.Red, u.Red, g.Red = false, false, true
				z = g
			} else {
				if z == z.Parent.Right {
					z = z.Parent
					t.leftRotate(z)
				}
				z.Parent.Red, g.Red = false, true
				t.rightRotate(g)
			}
		} else {
			u := g.Left
			if u.Red {
				z.Parent.Red, u.Red, g.Red = false, false, true
				z = g
			} else {
				if z == z.Parent.Left {
					z = z.Parent
					t.rightRotate(z)
				}
				z.Parent.Red, g.Red = false, true
				t.leftRotate(g)
			}
		}
	}
	t.Root.Red = false
}
```

</details>


### 2、实现 TreeMap 同款 ceiling、floor 与范围扫描

亲手跑一遍有序容器在业务里最常调用的三大能力，包含查大于等于目标的最小值 `ceiling`、查小于等于目标的最大值 `floor`，以及剪枝范围扫描 `rangeQuery`。

#### 💻 TreeMap 同款有序查询：ceiling、floor 与范围扫描

<details open>
<summary><b>Python</b></summary>

```python
from typing import List, Optional

class RBEntry:
    def __init__(self, key: int):
        self.key = key
        self.left: Optional["RBEntry"] = None
        self.right: Optional["RBEntry"] = None

def ceiling_key(root: Optional[RBEntry], target: int) -> Optional[int]:
    curr, ans = root, None
    while curr:
        if curr.key >= target:
            ans = curr.key
            curr = curr.left
        else:
            curr = curr.right
    return ans

def floor_key(root: Optional[RBEntry], target: int) -> Optional[int]:
    curr, ans = root, None
    while curr:
        if curr.key <= target:
            ans = curr.key
            curr = curr.right
        else:
            curr = curr.left
    return ans

def range_keys(root: Optional[RBEntry], low: int, high: int) -> List[int]:
    res: List[int] = []
    def walk(node: Optional[RBEntry]) -> None:
        if not node:
            return
        if node.key > low:
            walk(node.left)
        if low <= node.key <= high:
            res.append(node.key)
        if node.key < high:
            walk(node.right)
    walk(root)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const RED = true, BLACK = false;

class OrderedRBMap {
  constructor() {
    this.NIL = { key: null, val: null, color: BLACK, left: null, right: null, parent: null };
    this.root = this.NIL;
  }

  _leftRotate(x) {
    const y = x.right;
    x.right = y.left;
    if (y.left !== this.NIL) y.left.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent.left) x.parent.left = y;
    else x.parent.right = y;
    y.left = x; x.parent = y;
  }

  _rightRotate(x) {
    const y = x.left;
    x.left = y.right;
    if (y.right !== this.NIL) y.right.parent = x;
    y.parent = x.parent;
    if (x.parent === this.NIL) this.root = y;
    else if (x === x.parent.right) x.parent.right = y;
    else x.parent.left = y;
    y.right = x; x.parent = y;
  }

  put(key, val) {
    const z = { key, val, color: RED, left: this.NIL, right: this.NIL, parent: this.NIL };
    let y = this.NIL, x = this.root;
    while (x !== this.NIL) {
      y = x;
      if (key < x.key) x = x.left;
      else if (key > x.key) x = x.right;
      else { x.val = val; return; }
    }
    z.parent = y;
    if (y === this.NIL) this.root = z;
    else if (key < y.key) y.left = z;
    else y.right = z;
    let cur = z;
    while (cur.parent.color === RED) {
      const g = cur.parent.parent;
      if (cur.parent === g.left) {
        const u = g.right;
        if (u.color === RED) { cur.parent.color = BLACK; u.color = BLACK; g.color = RED; cur = g; }
        else {
          if (cur === cur.parent.right) { cur = cur.parent; this._leftRotate(cur); }
          cur.parent.color = BLACK; g.color = RED; this._rightRotate(g);
        }
      } else {
        const u = g.left;
        if (u.color === RED) { cur.parent.color = BLACK; u.color = BLACK; g.color = RED; cur = g; }
        else {
          if (cur === cur.parent.left) { cur = cur.parent; this._rightRotate(cur); }
          cur.parent.color = BLACK; g.color = RED; this._leftRotate(g);
        }
      }
    }
    this.root.color = BLACK;
  }

  // O(log n) 找大于等于 target 的最小键（Java TreeMap.ceilingKey）
  ceilingKey(target) {
    let curr = this.root, ans = null;
    while (curr !== this.NIL) {
      if (curr.key >= target) { ans = curr.key; curr = curr.left; }
      else curr = curr.right;
    }
    return ans;
  }

  // O(log n) 找小于等于 target 的最大键（Java TreeMap.floorKey）
  floorKey(target) {
    let curr = this.root, ans = null;
    while (curr !== this.NIL) {
      if (curr.key <= target) { ans = curr.key; curr = curr.right; }
      else curr = curr.left;
    }
    return ans;
  }

  // O(log n + k) 有序区间扫描（Java TreeMap.subMap）
  rangeKeys(low, high) {
    const res = [];
    const walk = (n) => {
      if (n === this.NIL) return;
      if (n.key > low) walk(n.left);
      if (n.key >= low && n.key <= high) res.push(n.key);
      if (n.key < high) walk(n.right);
    };
    walk(this.root);
    return res;
  }
}

// 模拟价格挂单簿有序索引
const book = new OrderedRBMap();
[105, 98, 120, 100, 112, 95, 130].forEach((price) => book.put(price, "order-" + price));
const ceil = book.ceilingKey(103);
const floor = book.floorKey(103);
const sub = book.rangeKeys(100, 120);
console.log("ceiling(103):", ceil, "floor(103):", floor, "区间[100,120]:", sub);
console.log(
  ceil === 105 && floor === 100 && JSON.stringify(sub) === "[100,105,112,120]"
    ? "✅ 红黑树 ceiling / floor / 区间扫描全部通过"
    : "❌ 查询结果异常"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface RBEntry {
  key: number;
  left: RBEntry | null;
  right: RBEntry | null;
}

function ceilingKey(root: RBEntry | null, target: number): number | null {
  let curr = root;
  let ans: number | null = null;
  while (curr) {
    if (curr.key >= target) { ans = curr.key; curr = curr.left; }
    else curr = curr.right;
  }
  return ans;
}

function floorKey(root: RBEntry | null, target: number): number | null {
  let curr = root;
  let ans: number | null = null;
  while (curr) {
    if (curr.key <= target) { ans = curr.key; curr = curr.right; }
    else curr = curr.left;
  }
  return ans;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class TreeMapDemo {
    public static void main(String[] args) {
        // Java 标准库 TreeMap 底层即红黑树，自带 O(log n) ceiling/floor/subMap
        TreeMap<Integer, String> book = new TreeMap<>();
        int[] prices = {105, 98, 120, 100, 112, 95, 130};
        for (int p : prices) book.put(p, "order-" + p);

        Integer ceil = book.ceilingKey(103);      // 105
        Integer floor = book.floorKey(103);       // 100
        NavigableMap<Integer, String> sub = book.subMap(100, true, 120, true);
        System.out.println(ceil + " / " + floor + " / " + sub.keySet());
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <map>
#include <vector>

// C++ std::map 底层即红黑树，lower_bound 等价于 ceiling
std::vector<int> rangeQuery(const std::map<int, int>& book, int low, int high) {
    std::vector<int> res;
    for (auto it = book.lower_bound(low); it != book.end() && it->first <= high; ++it) {
        res.push_back(it->first);
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

func ceilingKey(root *RBNode, nilNode *RBNode, target int) (int, bool) {
	curr := root
	ans, ok := 0, false
	for curr != nilNode {
		if curr.Val >= target {
			ans, ok = curr.Val, true
			curr = curr.Left
		} else {
			curr = curr.Right
		}
	}
	return ans, ok
}

func floorKey(root *RBNode, nilNode *RBNode, target int) (int, bool) {
	curr := root
	ans, ok := 0, false
	for curr != nilNode {
		if curr.Val <= target {
			ans, ok = curr.Val, true
			curr = curr.Right
		} else {
			curr = curr.Left
		}
	}
	return ans, ok
}
```

</details>


## 变种延伸与下一步学习路线

红黑树家族里还有一款极受好评的简化变种，是算法大师 Robert Sedgewick 提出的**左倾红黑树（LLRB，Left-Leaning Red-Black Tree）**，它额外规定红边只能朝左挂，把左右对称的大量分支砍掉了一半，代码量瞬间清爽很多，非常适合作为个人项目里的精简有序树实现。

打通这六篇二叉树与平衡搜索树专题之后，你在树形数据结构上的功底已经超越绝大多数求职者了。接下来推荐沿着两条高含金量路线继续探索：

第一步转向磁盘与数据库世界的终极形态，依次学习 [B 树](https://algo.codefather.cn/data/tree/b-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [B+ 树（MySQL 索引）](https://algo.codefather.cn/data/tree/b-plus-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把内存平衡树和数据库磁盘索引的底层脉络彻底打通。

第二步顺路看看另一位内存有序大热门 [跳表](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及支撑高并发点查的 [哈希表（链地址法）](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把内存容器选型版图拼得严丝合缝。

## 配套 LeetCode 真题

- [#220 存在重复元素 III](https://leetcode.cn/problems/contains-duplicate-iii/) (Hard)
- [#729 我的日程安排表 I](https://leetcode.cn/problems/my-calendar-i/) (Medium)
- [#731 我的日程安排表 II](https://leetcode.cn/problems/my-calendar-ii/) (Medium)
- [#98 验证二叉搜索树](https://leetcode.cn/problems/validate-binary-search-tree/) (Medium)

## 常见问题 (FAQ)

**Q: 红黑树的 5 条规则到底是怎么保证最长路径不超过最短路径 2 倍的？**

由规则 5 可知，从根到任意空叶子的路径都包含相同数量的黑节点（记为 bh），所以全黑的最短路径长度至少是 bh；由规则 4 可知，任意两个红节点不能相邻，因此红节点最多只能在黑节点之间插空出现，一条路径上的红节点数不可能超过黑节点数 bh，整条最长路径总节点数就不可能超过 2 * bh。

**Q: Java 8 的 HashMap 为什么在链表长度达到 8 时转成红黑树，为什么不直接用 AVL 树？**

按泊松分布测算，正常哈希函数下单个桶挂到 8 个节点的概率不到千万分之一；一旦真撞到 8 个节点，通常是遭遇了劣质哈希或碰撞攻击。此时需要快速把最坏 O(n) 查插降回 O(log n)，而 HashMap 的桶经常经历并发增删和扩容拆树，红黑树插入最多 2 次旋转、删除最多 3 次旋转，且每个节点只多存 1 个布尔颜色位，比频繁旋转的 AVL 树综合代价低得多。

**Q: 红黑树和 2-3-4 树有什么关系，为什么很多人说看懂 2-3-4 树就秒懂红黑树？**

把红黑树里所有红色子节点向上拉平、和它的黑色父节点合并进同一个大节点里，你会惊奇地发现：黑节点带 0 个红子就是 2-节点，带 1 个红子就是 3-节点，带 2 个红子就是 4-节点，而且整棵 2-3-4 树的所有叶子天然严丝合缝在同一层！红黑树插入里的「红叔变色」本质上就是 2-3-4 树的 4-节点满员向上分裂。

**Q: Redis 的有序集合 ZSet 为什么选择跳表，没有选择红黑树？**

Redis 作者曾明确总结过三点原因，一是跳表实现和调试比红黑树简单太多、几乎没有复杂旋转边界；二是 ZSet 高频执行 ZRANGE 范围查询，跳表定位起点后顺着底层有序链表一路向后扫，逻辑直观且缓存更友好；三是跳表调整多层概率就能灵活在内存和速度之间做精细权衡。

**Q: 准备大厂面试时，红黑树要学到什么程度才算过关？**

几乎不会有面试官让你在 30 分钟内白板默写带删除的红黑树。面试真正稳拿高分的四大要点是：能流畅背出 5 条性质并口头推导出 2 倍路径上界；能讲清新节点为何涂红、红叔变色与黑叔旋转的区别；能清晰对比红黑树与 AVL 树、跳表、B+ 树的场景取舍；能说出 Java TreeMap / HashMap 树化、C++ std::map 和 Linux CFS / epoll 等真实工程应用。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
