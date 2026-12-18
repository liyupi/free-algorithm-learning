# 并查集（DSU） (Union-Find (Disjoint Set))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

并查集（Disjoint Set Union，简称 DSU）是专门用来维护元素分组归属与动态连通性的树形数据结构。它只提供「查老大（find）」和「合圈子（union）」两个核心动作，配合路径压缩与按秩合并后，单次操作的均摊耗时能压到接近 $O(1)$ 的反阿克曼函数级别 $O(\alpha(n))$。

日常开发里的跨端账号归并、Kruskal 最小生成树判环、社交好友圈统计以及游戏地图连通块检测，底层都在频繁使用并查集。

刚开始接触并查集的同学，先在脑海里记住「用一棵极其扁平的多叉树代表一个圈子，树根就是这个圈子的唯一代表」这条核心直觉。只要把这一点想透，你就能立刻明白为什么它能把动态连通查询压缩到近乎常数时间。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高级数据结构 | `O(α(n))` | `O(n)` | `O(α(n))` |

![并查集（DSU） Whiteboard Diagram](../../../../assets/whiteboard/unionFind-zh.jpg)

## 从社区拉群认清并查集

鱼皮在编程导航社区办了一场线下编程交流会，活动刚开场时，现场 `6` 位同学（编号 `0` 到 `5`）彼此互不相识，每人各自算一个独立的小圈子。

![朋友圈多叉树与底层 parent 数组一一对应关系](../../../../assets/whiteboard/unionFind-parent-array-zh.jpg)

暖场破冰之后，大家开始陆续互加好友，比如 `0` 号和 `1` 号聊起了后端架构，`1` 号和 `2` 号组队刷起了题，`3` 号和 `4` 号发现居然是同校校友。

如果主持人随时点名问你，`0` 号和 `2` 号现在是不是已经身处同一个社交圈，或者现场一共还剩几个互不连通的小团体，你会怎么回答呢？

要是每次有人提问，你都把整个好友关系图拿出来从头跑一遍 [深度优先搜索](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，人数一多、加好友的动作一频繁，响应速度立刻就会被拖垮。专门用来秒杀这种动态分组与连通查询的工具，就是**并查集（Union-Find）**。

并查集的组织规矩特别接地气。每个小圈子推选出一位「老大」（树根），每个成员只需要用数组 `parent[x]` 记住自己的直属上级是谁，而老大的上级指向自己，也就是 `parent[root] = root`。

基于这个设定，并查集只靠两个核心动作就能运转起来。想查两个人是不是同圈，就调用 `find(x)` 让两人各自顺着上级一路往上摸，看看摸到的终极老大是不是同一个人。想把两个圈子合二为一，就调用 `union(a, b)` 先找出双方的老大，再让其中一位老大直接认另一位老大当上级即可。

我们拿刚才这 `6` 位同学亲手演练四次合并。开局每个人自成一派，`parent = [0, 1, 2, 3, 4, 5]`，独立圈子数 `components = 6`。

| 合并动作 | 找到的双方老大 | 合并后的上级改动 | 当前 `parent` 数组 | 剩余圈子数 |
| --- | --- | --- | --- | --- |
| `union(0, 1)` | `0` 和 `1` | `parent[1] = 0` | `[0, 0, 2, 3, 4, 5]` | `5` |
| `union(1, 2)` | `0` 和 `2` | `parent[2] = 0` | `[0, 0, 0, 3, 4, 5]` | `4` |
| `union(3, 4)` | `3` 和 `4` | `parent[4] = 3` | `[0, 0, 0, 3, 3, 5]` | `3` |
| `union(2, 4)` | `0` 和 `3` | `parent[3] = 0` | `[0, 0, 0, 0, 3, 5]` | `2` |

走到第四步时，`0, 1, 2, 3, 4` 五位同学已经并入同一个大圈子，老大都是 `0`，只有 `5` 号同学还在独自刷题。此时哪怕你想查 `4` 号和 `1` 号通不通，`4 -> 3 -> 0` 和 `1 -> 0` 都能顺着数组找到同一个根节点 `0`，答案瞬间明了。

## 路径压缩与按秩合并

不过，细心的同学看一眼上面第四步的 `parent` 数组就能发现隐患。节点 `4` 的上级还是 `3`，`3` 的上级才是 `0`，树已经长出了两层高。

![执行一次路径压缩前后，长链瞬间拍平成两层扁平树](../../../../assets/whiteboard/unionFind-path-compression-zh.jpg)

要是合并顺序刚好特别刁钻，比如依次执行 `union(1, 0)`、`union(2, 1)`、`union(3, 2)` 一路串下去，整棵树就会退化成一条细长的单链，每次 `find` 都得从链尾顺藤摸瓜走 $n$ 步，时间复杂度直接跌回 $O(n)$。

为了把这棵树死死按扁，算法先驱们给并查集装上了两处各只需两三行代码的提速器。

第一招叫**路径压缩（Path Compression）**。既然你在执行 `find(4)` 时已经辛苦走完了 `4 -> 3 -> 0` 这条路，确认了终极老大是 `0`，那回程的时候干脆顺手把沿途遇到的 `4` 和 `3` 的直属上级全都直接改写成 `0`。下次再查 `4`，一步就能直达树根。

如果担心极端深度的链表递归触发调用栈溢出，工程里还常用一种非递归写法叫路径减半（Path Halving），也就是在循环往上爬的同时顺手写一句 `parent[x] = parent[parent[x]]`，每走一步就把当前节点直接挂到爷爷节点上，不用递归也能把树压得很扁。

第二招叫**按秩合并（Union by Rank）**或按大小合并（Union by Size）。合并两个圈子时，千万别闭着眼睛乱挂。我们额外用数组记录每棵树的估算高度（秩 `rank`）或者成员总数（大小 `size`），永远把矮树或小树挂到大树根节点下面。这样就算完全不做路径压缩，树高最多也只有 $\log_2 n$，绝不会歪成一条长链。

当路径压缩与按秩合并双剑合璧之后，奇迹发生了。数学家 Robert Tarjan 证明，连续执行 $m$ 次合并与查询操作的总耗时被严格锁在 $O(m \cdot \alpha(n))$ 以内。

这里的 $\alpha(n)$ 叫做反阿克曼函数，它增长得慢到超乎人类直觉。哪怕元素总数 $n$ 大到宇宙中所有原子的总和（约 $10^{80}$），$\alpha(n)$ 的数值依然不超过 `4`。

**在任何真实的业务系统和算法竞赛里，满配并查集的单次操作都可以直接当成 $O(1)$ 常数时间来用。**

我们可以把不同优化组合下的复杂度表现放在一起对照，方便你写代码时心里有底。

| 实现版本 | 单次 `find` / `union` 均摊耗时 | 最坏单次耗时 | 额外空间 | 推荐程度 |
| --- | --- | --- | --- | --- |
| 朴素实现（无优化） | $O(n)$ | $O(n)$ | $O(n)$ | 仅用于理解原理 |
| 仅做按秩或按大小合并 | $O(\log n)$ | $O(\log n)$ | $O(n)$ | 可撤销并查集必选 |
| 仅做路径压缩 | 均摊 $O(\log n)$ | $O(n)$ | $O(n)$ | 竞赛短码常见 |
| 路径压缩 + 按秩/按大小合并 | $O(\alpha(n)) \approx O(1)$ | $O(\log n)$ | $O(n)$ | 工程与面试标准满配 |

## 真实工程里的并查集

很多同学刷题时只把并查集当成「数岛屿、数省份」的专属模板，其实它在后端架构、图形处理和编译器底层都有非常硬核的落地场景。

最贴近业务开发的是**多端账号归并和风控团伙挖掘**。比如在编程导航和 [面试鸭](https://www.mianshiya.com) 这类多端产品里，同一位用户可能先后用手机号、微信、邮箱绑定过不同记录；电商反作弊系统里，多个黑产账号可能共用过同一台设备指纹、同一张收款卡或同一个收货地址。系统只要把共享同一凭证的账号做一次 `union`，就能在毫秒级把分散在各处的关联记录归并到同一个主账号或同一批异常团伙名下。

到了网络基建和图论工程里，并查集是 [Kruskal 最小生成树](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 不可替代的黄金搭档。给几十座机房铺设总造价最低的光纤骨干网时，Kruskal 算法会把所有备选光缆按造价从小到大排序并逐条尝试连通。每拿到一条新光缆 `(u, v)`，只需要调一次 `find(u) === find(v)` 就能瞬间判断两端机房是否早就有路相通，如果已经连通就直接跳过防成环，把判环开销从 $O(V)$ 压到了近乎 $O(1)$。

在计算机视觉与游戏引擎中，并查集常用来做**连通域标记（Connected-Component Labeling）**。扫描一张医学影像或者工业质检的二值像素图时，算法顺着像素行扫描一遍，把相邻的前景像素塞进并查集合并等价标签，一遍扫完就能给画面里所有独立物体分配唯一编号。很多策略游戏判定矿区是否与基地道路连通、围棋引擎判断一片棋子还剩几口气，也都是同一套思路。

甚至在每天陪你写代码的编译器内部也有它的身影。像 TypeScript、Rust、Haskell 做类型推断（Hindley-Milner 算法）时，编译器会推导出一连串类型等价约束（例如 `T1 = Array<T2>`、`T2 = number`），底层正是靠并查集把等价的类型变量合并到同一个集合，随时查根来确定最终类型或揪出类型冲突。

## 并查集和深搜怎么选

面试里只要出现「连通块」「朋友圈」「岛屿」这类关键词，大家最容易纠结的问题就是，到底该直接写几行 [深度优先搜索](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，还是专门封装一个并查集呢？

判断的标准其实很干脆，看你的图是「静态给定」还是「动态加边」，再看题目要不要你「找出具体路径」。

如果整张图在一开始就全部摆在面前，而且你只需要数一遍连通块、求最大岛屿面积，或者需要沿着边回溯打印出从起点到终点的具体路线，直接写 DFS 或 [广度优先搜索](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 最顺手，代码更短，而且天然支持记录路径。

反过来，如果边是一条一条动态到达的（比如实时新增好友关系、Kruskal 排序后逐条加边），或者题目需要一边加边一边立刻回答「加这条边会不会成环」「当前一共还剩几个连通分量」，并查集接近 $O(1)$ 的在线维护能力就会把每次重跑 DFS 甩开好几个量级。想看更细致的面试选型拆解，可以读一遍 [并查集 vs 深度优先搜索深度对比](https://algo.codefather.cn/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

这里顺手提醒一条非常关键的适用边界。**并查集只能用来处理无向图的等价连通关系，绝不能直接拿去判断有向图里有没有环。**

举个最直观的反例，三条有向边 `A -> B`、`A -> C`、`B -> C` 构成一个毫无环路的菱形依赖。可你要是硬套并查集，合完 `A-B` 和 `A-C` 后，再看 `B -> C` 时发现 `B` 和 `C` 老大相同，并查集就会误报「成环」。遇到有向图判环（比如课程先修依赖校验），老老实实换 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或三色 DFS 才稳妥。

## 动手实现基础与满配并查集

看懂原理之后，自己动手从零写两遍并查集，能让你对 `parent` 数组演化、按大小合并以及路径压缩的细节形成肌肉记忆。我们先写一个最直白的基础版感受树形结构，再升级成企业与面试通用的满配版。

### 1、先写一个基础版并查集

基础版 `BasicUnionFind` 只维护一个 `parent` 数组和圈子计数 `components`。`find(x)` 沿着上级一步步往上跳，`union(a, b)` 简单把右边的树根挂到左边树根下面。你可以切换到 JavaScript 标签页点击「运行代码」，顺便观察当按顺序串联节点时，树深度是如何一步步变高的。

#### 💻 基础并查集（BasicUnionFind）

<details open>
<summary><b>Python</b></summary>

```python
class BasicUnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.components = n

    def find(self, x: int) -> int:
        while self.parent[x] != x:
            x = self.parent[x]
        return x

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        self.parent[rb] = ra
        self.components -= 1
        return True

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)


if __name__ == "__main__":
    uf = BasicUnionFind(6)
    uf.union(0, 1)
    uf.union(1, 2)
    uf.union(3, 4)
    uf.union(2, 4)
    assert uf.connected(0, 4) and uf.components == 2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class BasicUnionFind {
  constructor(n) {
    // 初始每个人自成一派，parent[i] = i 表示自己是老大
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.components = n;
  }

  // 朴素查找：一路沿着 parent 向上爬到根节点
  find(x) {
    let steps = 0;
    while (this.parent[x] !== x) {
      x = this.parent[x];
      steps++;
    }
    return { root: x, steps };
  }

  // 朴素合并：直接把 b 的老大挂到 a 的老大下面
  union(a, b) {
    const ra = this.find(a).root;
    const rb = this.find(b).root;
    if (ra === rb) return false;
    this.parent[rb] = ra;
    this.components--;
    return true;
  }

  connected(a, b) {
    return this.find(a).root === this.find(b).root;
  }
}

// 运行演示：观察正常合并与链式退化
const uf = new BasicUnionFind(6);
uf.union(0, 1);
uf.union(1, 2);
uf.union(3, 4);
uf.union(2, 4);
console.log("0 和 4 同圈吗:", uf.connected(0, 4), "剩余圈子数:", uf.components);
console.log("查 4 的跳步次数:", uf.find(4).steps);

// 构造链式退化：每次把旧根挂到新节点下面
const chain = new BasicUnionFind(10);
for (let i = 1; i < 10; i++) chain.union(i, i - 1);
const probe = chain.find(0);
console.log("退化成链后查节点 0 需要爬", probe.steps, "步");
console.log(uf.connected(0, 4) && uf.components === 2 && probe.steps === 9
  ? "✅ 基础并查集运行与退化观察全部通过"
  : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class BasicUnionFind {
  private parent: number[];
  public components: number;

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.components = n;
  }

  find(x: number): number {
    while (this.parent[x] !== x) {
      x = this.parent[x];
    }
    return x;
  }

  union(a: number, b: number): boolean {
    const ra = this.find(a);
    const rb = this.find(b);
    if (ra === rb) return false;
    this.parent[rb] = ra;
    this.components--;
    return true;
  }

  connected(a: number, b: number): boolean {
    return this.find(a) === this.find(b);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BasicUnionFind {
    private final int[] parent;
    public int components;

    public BasicUnionFind(int n) {
        this.parent = new int[n];
        this.components = n;
        for (int i = 0; i < n; i++) parent[i] = i;
    }

    public int find(int x) {
        while (parent[x] != x) {
            x = parent[x];
        }
        return x;
    }

    public boolean union(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        parent[rb] = ra;
        components--;
        return true;
    }

    public boolean connected(int a, int b) {
        return find(a) == find(b);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <numeric>
#include <vector>

class BasicUnionFind {
    std::vector<int> parent;

public:
    int components;

    explicit BasicUnionFind(int n) : parent(n), components(n) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) const {
        while (parent[x] != x) {
            x = parent[x];
        }
        return x;
    }

    bool unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        parent[rb] = ra;
        --components;
        return true;
    }

    bool connected(int a, int b) const {
        return find(a) == find(b);
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type BasicUnionFind struct {
	parent     []int
	Components int
}

func NewBasicUnionFind(n int) *BasicUnionFind {
	p := make([]int, n)
	for i := 0; i < n; i++ {
		p[i] = i
	}
	return &BasicUnionFind{parent: p, Components: n}
}

func (u *BasicUnionFind) Find(x int) int {
	for u.parent[x] != x {
		x = u.parent[x]
	}
	return x
}

func (u *BasicUnionFind) Union(a, b int) bool {
	ra, rb := u.Find(a), u.Find(b)
	if ra == rb {
		return false
	}
	u.parent[rb] = ra
	u.Components--
	return true
}

func (u *BasicUnionFind) Connected(a, b int) bool {
	return u.Find(a) == u.Find(b)
}
```

</details>


跑完这段基础代码你就能亲眼看到，虽然逻辑已经完全正确，可一旦连续把新节点挂到同一侧，查询步数就会随着节点数量线性上涨。

### 2、升级成路径压缩加按大小合并

接下来我们在基础版里补上 `size` 数组记录每棵树的节点数，在 `union` 里始终把小树挂到大树根下，同时在 `find` 里把沿途节点全部拍平直指树根。为了照顾生产环境防止极端递归爆栈，很多后端工程师更偏爱迭代写法的路径减半，这里我们也把完整的连通判断 `connected` 和圈子人数查询 `getSize` 一并封装好。

#### 💻 满配并查集（路径压缩 + 按大小合并）

<details open>
<summary><b>Python</b></summary>

```python
class UnionFind:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.size = [1] * n
        self.components = n

    def find(self, x: int) -> int:
        # 迭代路径压缩，避免 Python 深层递归触发 RecursionError
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:
            nxt = self.parent[x]
            self.parent[x] = root
            x = nxt
        return root

    def union(self, a: int, b: int) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.components -= 1
        return True

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)

    def get_size(self, x: int) -> int:
        return self.size[self.find(x)]


if __name__ == "__main__":
    uf = UnionFind(6)
    for u, v in [(0, 1), (1, 2), (3, 4), (2, 4)]:
        uf.union(u, v)
    assert uf.connected(0, 4) and uf.get_size(0) == 5 and uf.components == 2
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
    this.components = n;
  }

  // 迭代路径压缩（先找根再拍平，无爆栈风险）
  find(x) {
    let root = x;
    while (this.parent[root] !== root) {
      root = this.parent[root];
    }
    while (this.parent[x] !== root) {
      const next = this.parent[x];
      this.parent[x] = root;
      x = next;
    }
    return root;
  }

  // 按大小合并：永远把小树挂到大树下面
  union(a, b) {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) {
      [ra, rb] = [rb, ra];
    }
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.components--;
    return true;
  }

  connected(a, b) {
    return this.find(a) === this.find(b);
  }

  getSize(x) {
    return this.size[this.find(x)];
  }
}

// 1. 社交朋友圈合并与人数统计
const social = new UnionFind(6);
social.union(0, 1);
social.union(1, 2);
social.union(3, 4);
social.union(2, 4);
console.log("0 所在圈子人数:", social.getSize(0), "总圈子数:", social.components);

// 2. 模拟 Kruskal 最小生成树判环（4 个机房，5 条备选光缆）
const edges = [
  [0, 1, 4],
  [0, 2, 1],
  [1, 2, 2],
  [1, 3, 5],
  [2, 3, 3],
].sort((a, b) => a[2] - b[2]);

const mstUf = new UnionFind(4);
let mstCost = 0;
let skipped = 0;
for (const [u, v, w] of edges) {
  if (mstUf.union(u, v)) mstCost += w;
  else skipped++;
}
console.log("最小生成树总造价:", mstCost, "跳过冗余成环边:", skipped);

// 3. 1000 个节点串联后验证完全拍平
const big = new UnionFind(1000);
for (let i = 1; i < 1000; i++) big.union(i, i - 1);
const root = big.find(0);
const ok = social.getSize(0) === 5
  && social.components === 2
  && mstCost === 6
  && skipped === 2
  && big.parent[0] === root
  && big.getSize(999) === 1000;
console.log(ok ? "✅ 满配并查集与 Kruskal 判环自测全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class UnionFind {
  private parent: number[];
  private size: number[];
  public components: number;

  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array<number>(n).fill(1);
    this.components = n;
  }

  find(x: number): number {
    let root = x;
    while (this.parent[root] !== root) {
      root = this.parent[root];
    }
    while (this.parent[x] !== root) {
      const next = this.parent[x];
      this.parent[x] = root;
      x = next;
    }
    return root;
  }

  union(a: number, b: number): boolean {
    let ra = this.find(a);
    let rb = this.find(b);
    if (ra === rb) return false;
    if (this.size[ra] < this.size[rb]) {
      [ra, rb] = [rb, ra];
    }
    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    this.components--;
    return true;
  }

  connected(a: number, b: number): boolean {
    return this.find(a) === this.find(b);
  }

  getSize(x: number): number {
    return this.size[this.find(x)];
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class UnionFind {
    private final int[] parent;
    private final int[] size;
    public int components;

    public UnionFind(int n) {
        this.parent = new int[n];
        this.size = new int[n];
        this.components = n;
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
    }

    public int find(int x) {
        int root = x;
        while (parent[root] != root) {
            root = parent[root];
        }
        while (parent[x] != root) {
            int next = parent[x];
            parent[x] = root;
            x = next;
        }
        return root;
    }

    public boolean union(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (size[ra] < size[rb]) {
            int tmp = ra;
            ra = rb;
            rb = tmp;
        }
        parent[rb] = ra;
        size[ra] += size[rb];
        components--;
        return true;
    }

    public boolean connected(int a, int b) {
        return find(a) == find(b);
    }

    public int getSize(int x) {
        return size[find(x)];
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <numeric>
#include <utility>
#include <vector>

class UnionFind {
    std::vector<int> parent;
    std::vector<int> sz;

public:
    int components;

    explicit UnionFind(int n) : parent(n), sz(n, 1), components(n) {
        std::iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        int root = x;
        while (parent[root] != root) {
            root = parent[root];
        }
        while (parent[x] != root) {
            int next = parent[x];
            parent[x] = root;
            x = next;
        }
        return root;
    }

    bool unite(int a, int b) {
        int ra = find(a), rb = find(b);
        if (ra == rb) return false;
        if (sz[ra] < sz[rb]) std::swap(ra, rb);
        parent[rb] = ra;
        sz[ra] += sz[rb];
        --components;
        return true;
    }

    bool connected(int a, int b) {
        return find(a) == find(b);
    }

    int getSize(int x) {
        return sz[find(x)];
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type UnionFind struct {
	parent     []int
	size       []int
	Components int
}

func NewUnionFind(n int) *UnionFind {
	p := make([]int, n)
	sz := make([]int, n)
	for i := 0; i < n; i++ {
		p[i] = i
		sz[i] = 1
	}
	return &UnionFind{parent: p, size: sz, Components: n}
}

func (u *UnionFind) Find(x int) int {
	root := x
	for u.parent[root] != root {
		root = u.parent[root]
	}
	for u.parent[x] != root {
		next := u.parent[x]
		u.parent[x] = root
		x = next
	}
	return root
}

func (u *UnionFind) Union(a, b int) bool {
	ra, rb := u.Find(a), u.Find(b)
	if ra == rb {
		return false
	}
	if u.size[ra] < u.size[rb] {
		ra, rb = rb, ra
	}
	u.parent[rb] = ra
	u.size[ra] += u.size[rb]
	u.Components--
	return true
}

func (u *UnionFind) Connected(a, b int) bool {
	return u.Find(a) == u.Find(b)
}

func (u *UnionFind) GetSize(x int) int {
	return u.size[u.Find(x)]
}
```

</details>


点一下「运行代码」，你会发现哪怕连续串起 1000 个节点，再反复合并并模拟 Kruskal 最小生成树判环，最终每个节点距离树根的深度几乎都压到了 `1` 步，效率提升肉眼可见。

## 刷题高频变种与进阶路线

吃透标准并查集后，大厂中高级面试和竞赛里常会冒出三款非常经典的演化变种。

第一种是**带权并查集（Weighted Union-Find）**。普通并查集只回答「通不通」，带权并查集会在每个节点指向父节点的边上额外挂一个权重数组 `weight[x]`，用来记录「当前节点相对父节点的差值或倍数」。最关键的技巧藏在路径压缩里，把 `x` 直接挂到树根之前，必须先递归拿到父节点到树根的累计权重，再把两段权重相乘或相加更新到 `weight[x]`。像 LeetCode 399「除法求值」这类给定 `a / b = 2.0`、`b / c = 3.0` 反推 `a / c` 的经典题，用带权并查集写出来格外优雅。

第二种是**哈希映射版并查集**。当节点不再是 `0` 到 `n - 1` 的连续整数，而是邮箱地址、用户名字符串或者超大范围的二维坐标时，直接把 `parent` 数组换成 [哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 按需懒初始化就行，逻辑完全不变，刷「账户合并（LC 721）」时特别好用。

第三种是**可撤销并查集（Rollback DSU）**。标准并查集为了求快做了路径压缩，代价是彻底抹掉了历史合并结构，导致没办法「撤销刚加的一条边」。如果业务或算法题需要按栈顺序撤销合并，做法刚好反着来，关掉路径压缩、只保留按大小合并保证树高不超过 $O(\log n)$，同时开一个操作栈把每次修改前的 `(子节点, 旧大小)` 压栈备份，需要回滚时弹栈还原即可。

趁着现在对动态连通的手感正好，推荐你沿着下面三条路继续进阶。

第一站立刻去看并查集最经典的搭档 [Kruskal 最小生成树](https://algo.codefather.cn/algorithms/graph/kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再搭配 [Prim vs Kruskal 深度对比](https://algo.codefather.cn/compare/prim-vs-kruskal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及 [无向图](https://algo.codefather.cn/data/graph/undirected?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [边列表](https://algo.codefather.cn/data/graph/edgeList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把图论连通与生成树知识彻底连成一张网。

第二站直接点开站内两道真题练手，先用并查集解法重刷一遍 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 对比 DFS 的手感差异，再挑战 [最长连续序列](https://algo.codefather.cn/problems/128-longest-consecutive-sequence?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体验哈希表配合并查集合并相邻数字的巧妙思路，接着拿下下方列表里的「省份数量」和「冗余连接」，并查集这一关就稳稳通关了。

## 配套 LeetCode 真题

- [#547 省份数量](https://leetcode.cn/problems/number-of-provinces/) (Medium)
- [#684 冗余连接](https://leetcode.cn/problems/redundant-connection/) (Medium)
- [#721 账户合并](https://leetcode.cn/problems/accounts-merge/) (Medium)
- [#200 岛屿数量](https://leetcode.cn/problems/number-of-islands/) (Medium)
- [#399 除法求值](https://leetcode.cn/problems/evaluate-division/) (Medium)

## 常见问题 (FAQ)

**Q: 路径压缩和按秩合并只写其中一个可以吗，性能差距有多大？**

单写其中一个都能把最坏退化挡住。只做按秩合并时每次操作严格 O(log n)；只做路径压缩时均摊也是 O(log n)，在绝大多数 LeetCode 面试题里已经够快。不过加上按大小或按秩合并也就多 3 行代码，既能把复杂度压到极致的 O(α(n))，还能顺便免费维护每个圈子的人数，强烈建议日常直接写满配版。

**Q: 反阿克曼函数 α(n) 听起来很吓人，它到底有多小？**

阿克曼函数是增长速度远超指数和阶乘的超级函数，它的反函数 α(n) 自然增长得慢到几乎纹丝不动。只要 n 不超过 2 的 65536 次方（远超可观测宇宙的原子总数），α(n) 的值永远小于等于 4，所以工程实践里直接把它当成极小的常数来看待就行。

**Q: 并查集为什么不支持直接删除一条已经合并好的边？**

并查集为了把查询速度做到近乎 O(1)，在合并和路径压缩过程中丢弃了具体的边拓扑结构，只保留「谁和谁归属同一个根节点」。一旦某条边拆掉，你无法仅凭 parent 数组判断原本圈子里的两点之间是不是还有别的备用路径连通。遇到需要删边的离线题目，常用技巧是「时光倒流」，把删边反过来当成从后往前加边来做，或者改用可撤销并查集。

**Q: 写 find 方法时，递归版路径压缩和迭代版路径减半该选哪一种？**

面试白板或普通刷题写递归版最简短，一行就能写完。但如果你在 Python、JavaScript 或 Java 后端处理几十万级大规模数据，担心极端未压缩链条触发递归爆栈，建议改用迭代版的路径减半（while 循环里写 parent[x] = parent[parent[x]]），它完全不消耗调用栈，且理论复杂度和完全路径压缩完全同级。

**Q: 按秩合并（rank）和按大小合并（size）有什么区别，平时更推荐哪一个？**

两者在时间复杂度上完全等价，都能配合路径压缩达到 O(α(n))。区别在于 rank 记录的是树高的近似上界（路径压缩后不再代表真实树高），而 size 始终精确记录当前连通分量里到底有多少个节点。很多业务和面试题（比如求最大朋友圈人数、最小连通块大小）本来就需要查集合大小，所以日常更推荐直接写按大小合并。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
