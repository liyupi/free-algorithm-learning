# 线段树 (Segment Tree)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/segment-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

线段树（Segment Tree）是一棵把数组区间递归对半切分的完全二叉树，每个节点缓存它管辖区间 `[l, r]` 的聚合结果（如总和、最大值或最小值）。搭配懒惰标记（Lazy Propagation）之后，它能在动态变化的数组上以严格的 $O(\log n)$ 同时扛下「任意区间修改」与「任意区间查询」。

实时监控面板的时间窗聚合、酒店与机票库存区间扣减、游戏动态分段统计以及计算几何扫描线，都是线段树最拿手的舞台。

新手学线段树，第一时间要抓住「大区间拆成少量现成拼图」和「懒惰标记贴便签按需下传」这两层直觉。想通了这两点，建树、区间查询、下推标记和为什么数组要开 `4n` 空间就能彻底打通。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(log n)` | `O(4n)` | `O(log n)` |

![线段树 Whiteboard Diagram](../../../../assets/whiteboard/segment-tree-zh.jpg)

## 从公司层层汇总的营收报表看懂线段树

鱼皮运营着一个覆盖全国 10 万条记录的实时数据看板，财务同事随时会来问「第 1200 天到第 8500 天的总营收是多少」或者「这段时间里单日峰值是多少」。

如果数据写死之后再也不改，用 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就能 $O(1)$ 秒答区间和，用 [稀疏表（ST 表）](https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 也能 $O(1)$ 查区间最值。

可真实线上系统哪有不动的数据呢？运营同事每隔几秒就要修正某天的成交额，甚至一口气给「6 月 1 号到 6 月 18 号」整段大促区间每天统一补发 50 元补贴。这时候静态前缀和瞬间破功，改一个数就得把后面整条前缀数组重算一遍，耗时直接退化成 $O(n)$。

线段树（Segment Tree）给出的思路特别像公司按「全国 -> 大区 -> 省份 -> 城市」层层汇总的报表体系。它把原始数组区间 `[0, n - 1]` 从正中间劈成左右两半，左半边再劈成两半，右半边也继续劈，一直劈到叶子节点只管单个元素为止。

每个上级节点手里都提前攥着下属一整段的汇总值（比如总和或最大值）。以 4 个元素 `[2, 4, 5, 7]` 为例，叶子存单个值 `2, 4, 5, 7`，中间层存 `[0..1] = 6` 和 `[2..3] = 12`，最顶上的根节点存全局 `[0..3] = 18`。

## 为什么查询任意区间只要 O(log n)

把整棵汇总树建好之后，查询任意一段区间 `[L, R]` 时根本不用一格一格去数叶子。我们顺着树顶往下走，面对当前节点管辖的区间 `[l, r]`，只会出现三种极其清爽的情况。

![线段树查询 (1..4) 拆分为最少完整区间块示意](../../../../assets/whiteboard/segment-tree-query-split-zh.jpg)

第一种情况是**完全包住**（`L <= l && r <= R`）。当前节点管辖的整段全都落在老板想查的范围内，直接把节点里现成的汇总值抄走返回，下面的子树看都不用看一眼。

第二种情况是**完全没交集**（`r < L || l > R`），直接返回 `0`（求最值时返回负无穷或正无穷）跳过。

第三种情况是**只沾了一部分边**，那就把查询任务分给左半儿子 `[l, mid]` 和右半儿子 `[mid + 1, r]`，等两边把答案交上来再合并。

因为每一层最多只有左右两个边界节点会继续向下拆开，整棵树高不超过 $\lceil \log_2 n \rceil + 1$，算下来任何一次区间查询最多访问不到 $4 \log_2 n$ 个节点，时间稳稳锁死在 **$O(\log n)$**。

这里顺手解答一个几乎人人都会问的经典疑问，**为什么线段树的平铺数组长度通常要开 `4 * n`，开 `2 * n` 不行吗？**

当 $n$ 刚好是 2 的幂（比如 $n = 8$）时，整棵树是完美的满二叉树，节点总数确实只有 $2n - 1 = 15$。可一旦 $n$ 稍微超过 2 的幂（比如 $n = 9$），为了把多出来的那 1 个元素塞进最底层，整棵树会多长出整整一层稀疏叶子，按堆式下标 `2 * p` 和 `2 * p + 1` 编号时，最右侧叶子的下标会飙升到接近 `4n`。所以工程和竞赛里无脑开 `4 * n` 空间，永远稳稳不越界。

## 懒惰标记怎么把区间修改压到 O(log n)

如果只需要「单点修改 + 区间查询」，改完叶子顺着父路径一路向上重算汇总值（`pushUp`）就是 $O(\log n)$。可一旦碰上「给区间 `[0, 50000]` 里的每个元素统一加上 5」这种批量区间修改，要是老老实实把 50000 个叶子全改一遍，耗时立刻退回 $O(n)$。

![线段树懒惰标记暂存与按需 pushDown 下推过程](../../../../assets/whiteboard/segment-tree-lazy-tag-zh.jpg)

线段树用来破解区间修改的大招叫做 **懒惰标记（Lazy Propagation）**，思想极其接地气。

想象鱼皮决定给「华东大区」全部 10000 名员工每人发 500 元奖金。你根本没必要现在就跑去敲 10000 张办公桌逐一改工资条，而是直接把华东大区总账加上 `10000 × 500`，再在华东区总监门上贴一张黄色便签 `lazy = +500`，意思是「你底下每个人的奖金先记在这张便签上，回头谁真要查底下某个省份时，再顺手把这张便签拆开往下传一层」。

放到代码里，这张便签就是和 `tree` 同长度的数组 `lazy`。修改整段被完全包住的节点 `[l, r]` 时，只做两步操作。先立刻把当前节点汇总值加上 `(r - l + 1) * delta`，再把 `lazy[p] += delta` 贴在门上就直接返回，下面的子树一个都不碰。

等以后某次查询或修改真的需要拆开这个节点往下走时，先调用 `pushDown(p, l, r)`，把门上的便签 `lazy[p]` 按左右子区间各自长度分别兑现给左右儿子、把便签抄写到左右儿子门上，然后把当前门上的 `lazy[p]` 清零撕掉。

**靠着「能拖就拖、非拆不可时再下传一层」的智慧，线段树把区间批量修改和区间查询双双压进了严格的 $O(\log n)$！**

| 常见操作 | 底层执行动作 | 时间复杂度 |
| --- | --- | --- |
| 递归建树 `build` | 后序递归自底向上合并左右子树 | $O(n)$ |
| 单点修改 `pointUpdate` | 定位到单个叶子更新，沿路径回溯 `pushUp` | $O(\log n)$ |
| 区间批量修改 `rangeAdd` | 完全覆盖即打 `lazy` 标记返回，局部相交先 `pushDown` | $O(\log n)$ |
| 区间聚合查询 `rangeQuery` | 拆成至多 $O(\log n)$ 块完整区间，途中按需 `pushDown` | $O(\log n)$ |
| 空间占用 | 1 下标平铺 `tree` 与 `lazy` 数组（支持任意非 2 的幂 $n$） | $O(4n)$ |

## 企业级项目里的线段树实战

不要以为线段树只出现在算法竞赛里，很多对实时区间状态有苛刻要求的生产系统都在用它。

第一个经典落地是**酒店房态、机票库存与会议室日程预订系统**。假设酒店要判断「从入住日到离店日这 14 天里，每天剩余房量最小值是不是都大于等于 1」，下单成功后还要立刻给这 14 天的库存统一减 1。用维护区间最小值的懒标记线段树，校验余量和扣减整段库存全都是 $O(\log n)$ 搞定，高并发抢房也不卡顿。

第二个场景是**实时可观测性与时序监控告警**。运维面板需要随时切换任意起止时间窗口，查询过去几小时接口响应延迟的最大值（`max`）或总错误数（`sum`），同时新的监控打点还在源源不断涌入覆盖旧窗口，线段树可以边写入边做毫秒级任意区间聚合。

第三个舞台在**游戏服务器动态排行榜与战力区间统计**。全服几百万玩家的积分每秒都在变，运营活动要实时统计「战力在 5000 到 8000 分段之间当前有多少名活跃玩家」或者查询某分段最高战力，权值线段树一出手就能精准响应。

第四个领域是**图形渲染与计算几何扫描线**。比如 UI 排版引擎或地图瓦片系统需要计算成千上万个重叠矩形拼起来的真实总面积或城市天际线轮廓，经典做法就是把矩形拆成左右竖边，用线段树动态维护纵向被覆盖的总长度。

## 线段树和同类区间结构怎么选

面对区间查询问题，工程和面试里经常要在四位选手之间挑人，一分钟就能理清边界。

如果数组建好后**永远不修改**，求区间和直接用 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（$O(1)$），求区间最大最小值直接用 [稀疏表（ST 表）](https://algo.codefather.cn/data/advance/sparseTable?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)（$O(1)$），杀鸡不用牛刀。

如果数组需要**边修改边查询**，且操作仅限于「单点修改 + 区间求和（或异或）」，首选 [树状数组（Fenwick Tree）](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，代码只有 15 行、空间只占 $O(n)$、运行常数极小。

可一旦需求升级到「动态维护区间最大值/最小值」「区间统一赋值」「区间既加又乘」或者「复杂区间合并（如区间最大连续子段和）」，树状数组因为缺乏可减性直接歇菜，这时候唯有通用性拉满的线段树能扛起大旗。两者的完整选型对照强烈建议翻看 [线段树 vs 树状数组深度对比](https://algo.codefather.cn/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现带懒惰标记的线段树

下面这份实现采用最干净的 1 下标二叉树布局（节点 `p` 的左孩子是 `2 * p`、右孩子是 `2 * p + 1`），完整包含 `build`、`pushDown`、`rangeAdd` 和 `rangeQuery`。

写 `pushDown` 时务必盯紧两件事，第一是左右儿子各自增加的汇总值必须乘上**各自子区间的真实长度**（左长 `mid - l + 1`，右长 `r - mid`），第二是下推完成后千万别忘把当前节点的 `lazy[p]` 归零，否则下一次查询会把同一笔增量重复下发！

#### 💻 懒惰标记线段树（区间批量加 + 区间求和）

<details open>
<summary><b>Python</b></summary>

```python
class LazySegmentTree:
    def __init__(self, nums):
        self.n = len(nums)
        self.tree = [0] * (4 * self.n)
        self.lazy = [0] * (4 * self.n)
        if self.n > 0:
            self._build(1, 0, self.n - 1, nums)

    def _build(self, p: int, l: int, r: int, nums):
        if l == r:
            self.tree[p] = nums[l]
            return
        mid = (l + r) // 2
        self._build(p * 2, l, mid, nums)
        self._build(p * 2 + 1, mid + 1, r, nums)
        self.tree[p] = self.tree[p * 2] + self.tree[p * 2 + 1]

    def _push_down(self, p: int, l: int, r: int):
        tag = self.lazy[p]
        if tag == 0:
            return
        mid = (l + r) // 2
        self.tree[p * 2] += (mid - l + 1) * tag
        self.lazy[p * 2] += tag
        self.tree[p * 2 + 1] += (r - mid) * tag
        self.lazy[p * 2 + 1] += tag
        self.lazy[p] = 0

    def range_add(self, L: int, R: int, delta: int, p: int = 1, l: int = 0, r: int = None):
        if r is None:
            r = self.n - 1
        if L <= l and r <= R:
            self.tree[p] += (r - l + 1) * delta
            self.lazy[p] += delta
            return
        self._push_down(p, l, r)
        mid = (l + r) // 2
        if L <= mid:
            self.range_add(L, R, delta, p * 2, l, mid)
        if R > mid:
            self.range_add(L, R, delta, p * 2 + 1, mid + 1, r)
        self.tree[p] = self.tree[p * 2] + self.tree[p * 2 + 1]

    def range_query(self, L: int, R: int, p: int = 1, l: int = 0, r: int = None) -> int:
        if r is None:
            r = self.n - 1
        if L <= l and r <= R:
            return self.tree[p]
        self._push_down(p, l, r)
        mid = (l + r) // 2
        total = 0
        if L <= mid:
            total += self.range_query(L, R, p * 2, l, mid)
        if R > mid:
            total += self.range_query(L, R, p * 2 + 1, mid + 1, r)
        return total
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class LazySegmentTree {
  constructor(nums) {
    this.n = nums.length;
    this.tree = new Array(4 * this.n).fill(0);
    this.lazy = new Array(4 * this.n).fill(0);
    if (this.n > 0) this._build(1, 0, this.n - 1, nums);
  }

  _build(p, l, r, nums) {
    if (l === r) {
      this.tree[p] = nums[l];
      return;
    }
    const mid = l + ((r - l) >> 1);
    this._build(p << 1, l, mid, nums);
    this._build((p << 1) | 1, mid + 1, r, nums);
    this.tree[p] = this.tree[p << 1] + this.tree[(p << 1) | 1];
  }

  // 把当前门上的懒惰便签下传一层给左右儿子，并清零自身标记
  _pushDown(p, l, r) {
    const tag = this.lazy[p];
    if (tag === 0) return;
    const mid = l + ((r - l) >> 1);
    const left = p << 1;
    const right = left | 1;
    this.tree[left] += (mid - l + 1) * tag;
    this.lazy[left] += tag;
    this.tree[right] += (r - mid) * tag;
    this.lazy[right] += tag;
    this.lazy[p] = 0;
  }

  // O(log n) 给闭区间 [L, R] 每个元素加上 delta
  rangeAdd(L, R, delta, p = 1, l = 0, r = this.n - 1) {
    if (L <= l && r <= R) {
      this.tree[p] += (r - l + 1) * delta;
      this.lazy[p] += delta;
      return;
    }
    this._pushDown(p, l, r);
    const mid = l + ((r - l) >> 1);
    if (L <= mid) this.rangeAdd(L, R, delta, p << 1, l, mid);
    if (R > mid) this.rangeAdd(L, R, delta, (p << 1) | 1, mid + 1, r);
    this.tree[p] = this.tree[p << 1] + this.tree[(p << 1) | 1];
  }

  // O(log n) 查询闭区间 [L, R] 总和
  rangeQuery(L, R, p = 1, l = 0, r = this.n - 1) {
    if (L <= l && r <= R) return this.tree[p];
    this._pushDown(p, l, r);
    const mid = l + ((r - l) >> 1);
    let sum = 0;
    if (L <= mid) sum += this.rangeQuery(L, R, p << 1, l, mid);
    if (R > mid) sum += this.rangeQuery(L, R, (p << 1) | 1, mid + 1, r);
    return sum;
  }
}

// 运行演示与自测
const st = new LazySegmentTree([2, 4, 5, 7, 1, 3]);
console.log("初始区间 [1, 4] 和:", st.rangeQuery(1, 4)); // 4+5+7+1 = 17
st.rangeAdd(0, 3, 5); // 数组逻辑上变为 [7, 9, 10, 12, 1, 3]
const q1 = st.rangeQuery(1, 4); // 9+10+12+1 = 32
const q2 = st.rangeQuery(0, 5); // 42
console.log("对 [0, 3] 批量加 5 后，查询 [1, 4] =", q1, "全局 [0, 5] =", q2);
console.log(q1 === 32 && q2 === 42 ? "✅ 懒惰标记线段树区间修改与查询全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class LazySegmentTree {
  private n: number;
  private tree: number[];
  private lazy: number[];

  constructor(nums: number[]) {
    this.n = nums.length;
    this.tree = new Array<number>(4 * this.n).fill(0);
    this.lazy = new Array<number>(4 * this.n).fill(0);
    if (this.n > 0) this.build(1, 0, this.n - 1, nums);
  }

  private build(p: number, l: number, r: number, nums: number[]): void {
    if (l === r) {
      this.tree[p] = nums[l];
      return;
    }
    const mid = l + ((r - l) >> 1);
    this.build(p << 1, l, mid, nums);
    this.build((p << 1) | 1, mid + 1, r, nums);
    this.tree[p] = this.tree[p << 1] + this.tree[(p << 1) | 1];
  }

  private pushDown(p: number, l: number, r: number): void {
    const tag = this.lazy[p];
    if (tag === 0) return;
    const mid = l + ((r - l) >> 1);
    this.tree[p << 1] += (mid - l + 1) * tag;
    this.lazy[p << 1] += tag;
    this.tree[(p << 1) | 1] += (r - mid) * tag;
    this.lazy[(p << 1) | 1] += tag;
    this.lazy[p] = 0;
  }

  rangeAdd(L: number, R: number, delta: number, p = 1, l = 0, r = this.n - 1): void {
    if (L <= l && r <= R) {
      this.tree[p] += (r - l + 1) * delta;
      this.lazy[p] += delta;
      return;
    }
    this.pushDown(p, l, r);
    const mid = l + ((r - l) >> 1);
    if (L <= mid) this.rangeAdd(L, R, delta, p << 1, l, mid);
    if (R > mid) this.rangeAdd(L, R, delta, (p << 1) | 1, mid + 1, r);
    this.tree[p] = this.tree[p << 1] + this.tree[(p << 1) | 1];
  }

  rangeQuery(L: number, R: number, p = 1, l = 0, r = this.n - 1): number {
    if (L <= l && r <= R) return this.tree[p];
    this.pushDown(p, l, r);
    const mid = l + ((r - l) >> 1);
    let sum = 0;
    if (L <= mid) sum += this.rangeQuery(L, R, p << 1, l, mid);
    if (R > mid) sum += this.rangeQuery(L, R, (p << 1) | 1, mid + 1, r);
    return sum;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class LazySegmentTree {
    private final int n;
    private final long[] tree;
    private final long[] lazy;

    public LazySegmentTree(int[] nums) {
        this.n = nums.length;
        this.tree = new long[4 * n];
        this.lazy = new long[4 * n];
        if (n > 0) build(1, 0, n - 1, nums);
    }

    private void build(int p, int l, int r, int[] nums) {
        if (l == r) { tree[p] = nums[l]; return; }
        int mid = l + ((r - l) >> 1);
        build(p << 1, l, mid, nums);
        build((p << 1) | 1, mid + 1, r, nums);
        tree[p] = tree[p << 1] + tree[(p << 1) | 1];
    }

    private void pushDown(int p, int l, int r) {
        long tag = lazy[p];
        if (tag == 0) return;
        int mid = l + ((r - l) >> 1);
        tree[p << 1] += (mid - l + 1L) * tag;
        lazy[p << 1] += tag;
        tree[(p << 1) | 1] += (r - mid) * tag;
        lazy[(p << 1) | 1] += tag;
        lazy[p] = 0;
    }

    public void rangeAdd(int L, int R, long delta) {
        rangeAdd(L, R, delta, 1, 0, n - 1);
    }

    private void rangeAdd(int L, int R, long delta, int p, int l, int r) {
        if (L <= l && r <= R) {
            tree[p] += (r - l + 1L) * delta;
            lazy[p] += delta;
            return;
        }
        pushDown(p, l, r);
        int mid = l + ((r - l) >> 1);
        if (L <= mid) rangeAdd(L, R, delta, p << 1, l, mid);
        if (R > mid) rangeAdd(L, R, delta, (p << 1) | 1, mid + 1, r);
        tree[p] = tree[p << 1] + tree[(p << 1) | 1];
    }

    public long rangeQuery(int L, int R) {
        return rangeQuery(L, R, 1, 0, n - 1);
    }

    private long rangeQuery(int L, int R, int p, int l, int r) {
        if (L <= l && r <= R) return tree[p];
        pushDown(p, l, r);
        int mid = l + ((r - l) >> 1);
        long sum = 0;
        if (L <= mid) sum += rangeQuery(L, R, p << 1, l, mid);
        if (R > mid) sum += rangeQuery(L, R, (p << 1) | 1, mid + 1, r);
        return sum;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

class LazySegmentTree {
    int n;
    std::vector<long long> tree, lazy;

    void build(int p, int l, int r, const std::vector<int>& nums) {
        if (l == r) { tree[p] = nums[l]; return; }
        int mid = l + ((r - l) >> 1);
        build(p << 1, l, mid, nums);
        build((p << 1) | 1, mid + 1, r, nums);
        tree[p] = tree[p << 1] + tree[(p << 1) | 1];
    }

    void pushDown(int p, int l, int r) {
        long long tag = lazy[p];
        if (!tag) return;
        int mid = l + ((r - l) >> 1);
        tree[p << 1] += 1LL * (mid - l + 1) * tag;
        lazy[p << 1] += tag;
        tree[(p << 1) | 1] += 1LL * (r - mid) * tag;
        lazy[(p << 1) | 1] += tag;
        lazy[p] = 0;
    }

    void rangeAdd(int L, int R, long long delta, int p, int l, int r) {
        if (L <= l && r <= R) {
            tree[p] += 1LL * (r - l + 1) * delta;
            lazy[p] += delta;
            return;
        }
        pushDown(p, l, r);
        int mid = l + ((r - l) >> 1);
        if (L <= mid) rangeAdd(L, R, delta, p << 1, l, mid);
        if (R > mid) rangeAdd(L, R, delta, (p << 1) | 1, mid + 1, r);
        tree[p] = tree[p << 1] + tree[(p << 1) | 1];
    }

    long long rangeQuery(int L, int R, int p, int l, int r) {
        if (L <= l && r <= R) return tree[p];
        pushDown(p, l, r);
        int mid = l + ((r - l) >> 1);
        long long sum = 0;
        if (L <= mid) sum += rangeQuery(L, R, p << 1, l, mid);
        if (R > mid) sum += rangeQuery(L, R, (p << 1) | 1, mid + 1, r);
        return sum;
    }

public:
    explicit LazySegmentTree(const std::vector<int>& nums)
        : n((int)nums.size()), tree(4 * n, 0), lazy(4 * n, 0) {
        if (n > 0) build(1, 0, n - 1, nums);
    }

    void rangeAdd(int L, int R, long long delta) { rangeAdd(L, R, delta, 1, 0, n - 1); }
    long long rangeQuery(int L, int R) { return rangeQuery(L, R, 1, 0, n - 1); }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type LazySegmentTree struct {
	n    int
	tree []int64
	lazy []int64
}

func NewLazySegmentTree(nums []int) *LazySegmentTree {
	n := len(nums)
	st := &LazySegmentTree{
		n:    n,
		tree: make([]int64, 4*n),
		lazy: make([]int64, 4*n),
	}
	if n > 0 {
		st.build(1, 0, n-1, nums)
	}
	return st
}

func (st *LazySegmentTree) build(p, l, r int, nums []int) {
	if l == r {
		st.tree[p] = int64(nums[l])
		return
	}
	mid := l + (r-l)>>1
	st.build(p<<1, l, mid, nums)
	st.build(p<<1|1, mid+1, r, nums)
	st.tree[p] = st.tree[p<<1] + st.tree[p<<1|1]
}

func (st *LazySegmentTree) pushDown(p, l, r int) {
	tag := st.lazy[p]
	if tag == 0 {
		return
	}
	mid := l + (r-l)>>1
	st.tree[p<<1] += int64(mid-l+1) * tag
	st.lazy[p<<1] += tag
	st.tree[p<<1|1] += int64(r-mid) * tag
	st.lazy[p<<1|1] += tag
	st.lazy[p] = 0
}

func (st *LazySegmentTree) RangeAdd(L, R int, delta int64) {
	st.rangeAdd(L, R, delta, 1, 0, st.n-1)
}

func (st *LazySegmentTree) rangeAdd(L, R int, delta int64, p, l, r int) {
	if L <= l && r <= R {
		st.tree[p] += int64(r-l+1) * delta
		st.lazy[p] += delta
		return
	}
	st.pushDown(p, l, r)
	mid := l + (r-l)>>1
	if L <= mid {
		st.rangeAdd(L, R, delta, p<<1, l, mid)
	}
	if R > mid {
		st.rangeAdd(L, R, delta, p<<1|1, mid+1, r)
	}
	st.tree[p] = st.tree[p<<1] + st.tree[p<<1|1]
}

func (st *LazySegmentTree) RangeQuery(L, R int) int64 {
	return st.rangeQuery(L, R, 1, 0, st.n-1)
}

func (st *LazySegmentTree) rangeQuery(L, R, p, l, r int) int64 {
	if L <= l && r <= R {
		return st.tree[p]
	}
	st.pushDown(p, l, r)
	mid := l + (r-l)>>1
	var sum int64
	if L <= mid {
		sum += st.rangeQuery(L, R, p<<1, l, mid)
	}
	if R > mid {
		sum += st.rangeQuery(L, R, p<<1|1, mid+1, r)
	}
	return sum
}
```

</details>


## 常见变种与下一步路线

把标准懒标记线段树跑通之后，高阶工程与竞赛里还有三款非常惊艳的演化形态。第一款是**动态开点线段树**，当区间坐标高达 `0` 到 `10^9`（比如按时间戳毫秒建区间）没法提前开 `4n` 数组时，改用指针节点「真正访问到哪块区间才现场 `new` 节点」，空间只跟实际操作次数成正比。第二款是**权值线段树**，把数值本身当成区间下标统计出现次数，在线支持查全局第 K 小。第三款是**可持久化线段树（主席树）**，每次修改只新建沿着树高那 $O(\log n)$ 个新节点并复用其余旧子树，能随时穿越回历史任意版本查询静态区间第 K 小。

下一步强烈建议紧接着拿下线段树的黄金搭档 [树状数组（Fenwick Tree）](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，顺手读完 [线段树 vs 树状数组深度对比](https://algo.codefather.cn/compare/segment-tree-vs-fenwick-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再结合站内热题 [和为 K 的子数组](https://algo.codefather.cn/problems/560-subarray-sum-equals-k?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [滑动窗口最大值](https://algo.codefather.cn/problems/239-sliding-window-maximum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对照不同区间算法的适用边界。

## 配套 LeetCode 真题

- [#307 区域和检索 - 数组可修改](https://leetcode.cn/problems/range-sum-query-mutable/) (Medium)
- [#732 我的日程安排表 III](https://leetcode.cn/problems/my-calendar-iii/) (Hard)
- [#315 计算右侧小于当前元素的个数](https://leetcode.cn/problems/count-of-smaller-numbers-after-self/) (Hard)
- [#218 天际线问题](https://leetcode.cn/problems/the-skyline-problem/) (Hard)

## 常见问题 (FAQ)

**Q: 线段树和树状数组到底有什么区别，面试里该先写哪一个？**

如果题目只涉及「单点修改 + 区间和（或逆序对计数）」，树状数组只需要 15 行代码、空间省一半且基本不可能写错，面试里绝对优先写树状数组；一旦题目要求动态区间最大值/最小值、区间统一赋值或者同时支持区间加减和区间查询，直接上带懒标记的线段树最稳妥。

**Q: 线段树的懒惰标记在什么时候下推（pushDown），会不会漏掉没推完的数据？**

只要遵循一条铁律就绝不会漏：每当「区间修改」或「区间查询」在当前节点没有直接返回、准备递归进入左右子节点之前，必须先调用一次 pushDown(p, l, r)。这样就能保证只要访问到任何子区间，它身上累加过的全部祖先标记都已经提前兑现完毕。

**Q: 如果数组坐标范围高达 1 到 10^9，开 4n 数组直接内存爆掉怎么办？**

有两个成熟办法。如果所有查询和修改坐标可以提前离线拿到，先把用到的坐标去重排序做「离散化」映射到紧凑的 1..M 再建普通数组线段树；如果必须实时在线处理，则使用「动态开点线段树」，把数组换成带 left/right 指针的对象节点，每次操作最多新建 O(log 10^9) ≈ 30 个节点。

**Q: 线段树建树为什么是 O(n)，不是 O(n log n)？**

建树过程采用自底向上后序递归，整棵线段树总共只有不到 2n 个有效节点（每个节点只被访问并合并一次），并没有对每个元素从顶反复插入，所以总时间严格与节点总数成正比，也就是 O(n)。

**Q: 线段树能同时支持「区间乘法」和「区间加法」两种懒惰标记吗？**

可以，只需要给每个节点维护 mul（默认 1）和 add（默认 0）两个标记，并统一约定「先乘后加」的优先级。下推乘法标记 m 时，要把儿子的汇总值、mul 标记和 add 标记统统乘上 m，再叠加父节点的 add 标记，这样就能严格保持数学等价不出错。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
