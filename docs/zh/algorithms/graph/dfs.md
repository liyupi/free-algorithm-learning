# 深度优先搜索（DFS） (Depth-First Search (DFS))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

深度优先搜索（Depth-First Search，简称 DFS）是一种沿着当前分支一路探到底、撞墙后再原路退回探索其余岔路的图与树遍历算法，时间复杂度为 O(V + E)，空间复杂度为 O(V)。它天然对应「后进先出」的栈结构，既可以用简洁的递归调用栈实现，也可以在超深图里改成手动维护的显式栈以防栈溢出。

DFS 并不保证第一次找到终点就是最短路径，但它非常擅长判断连通性、统计岛屿和连通分量、检测有向环与无向环，并且是拓扑排序、强连通分量与回溯算法的共同底座。

文件目录遍历、前端构建工具循环依赖检测、JVM 与 V8 垃圾回收标记存活对象，以及图像软件的魔棒泛洪填充，背后全都在跑 DFS。零基础同学最先要吃透的核心机制，是区分无向图判环（跳过父节点）和有向图判环（用未访问、当前栈中、已完成三色标记区分真环与汇合）。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(V + E)` | `O(V)` | `O(V + E)` |

![深度优先搜索（DFS） Whiteboard Diagram](../../../../assets/whiteboard/dfs-zh.jpg)

## 从密室毛线团认清一路探底与回退

鱼皮和朋友玩过一场分岔巨多的地下密室逃脱。如果手里攥着一卷毛线团和一支粉笔，每次碰到三岔口，最符合人类直觉的做法是什么？

当然是随便挑一条通道一头扎进去，顺手在脚下画个记号。要是前面还有岔路，就继续挑一条往里钻，直到撞上死胡同或者看到自己之前画过的粉笔记号，再顺着毛线团一步步退回最近那个还没走完的岔路口，拐进下一条通道。

这套「不撞南墙不回头，撞了墙退一步换条路」的探索方式，就是**深度优先搜索（Depth-First Search，简称 DFS）**。

对比 [广度优先搜索（BFS）](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 像水波一样稳稳地齐头并进，DFS 像是一位执着的探险家，只要前方还有没探过的新路，就绝不急着回来看旁边那一层的兄弟节点。

## 递归调用栈、显式栈与复杂度账本

为什么写 DFS 往往短短七八行递归就能搞定？因为编程语言的**函数调用栈**本身就是一座天然的「毛线团回收器」。

每次你在 `dfs(u)` 里调用 `dfs(v)`，系统就会把 `u` 的现场压进调用栈里；等 `v` 这整条分支彻底探完返回时，系统自动弹出栈顶，精准把你送回 `u` 的循环现场继续看 `u` 的下一个邻居。这和 [栈（Stack）](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的后进先出（LIFO）规矩完全严丝合缝。

不过线上工程里有一条很容易把服务直接干崩的暗坑。像 Python 默认递归深度上限大约只有 `1000`，Java 和 Go 的默认调用栈也吃不下几十万层的极端链式图。一旦线上遇到一条十万个节点首尾相连的长链，递归版 DFS 会瞬间抛出 `StackOverflowError` 或 `RecursionError`！

遇到可能极深的工业大图，把函数调用栈换成堆内存里自己维护的**显式数组栈（Iterative DFS）**，就能彻底解除栈深度限制。

| 评估维度 | 表现结果 | 核心说明 |
| --- | --- | --- |
| 时间复杂度 | $O(V + E)$ | 每个顶点进入一次，每条邻接边检查常数次 |
| 空间复杂度 | $O(V)$ | 访问状态数组占 $O(V)$，递归栈最坏退化到长链 $O(V)$ |
| 递归版优势 | 代码极简 | 轻松写前序进入逻辑与后序回溯汇总逻辑 |
| 显式栈优势 | 免疫爆栈 | 面对十万级深链图依然稳定运行在堆内存中 |
| 最短路保障 | 不保证最优 | 首次抵达终点可能绕远路，求无权最短路应换 BFS |

## 手算图遍历与三色标记判有向环

写无向图遍历和统计连通分量时，一个布尔数组 `visited` 就绰绰有余。但只要换到 [有向图](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里判断「是否存在循环依赖（有向环）」，只靠一个布尔 `visited` 会立刻闹出大笑话。

![有向图三色 DFS 判环对比：撞上已完成状态 2 只是安全汇合，撞上当前栈内状态 1 实锤成环](../../../../assets/whiteboard/dfs-3color-cycle-zh.jpg)

拿一个最经典的 4 节点菱形图来验证，它的四条边依次是 `0 -> 1`、`0 -> 2`、`1 -> 3` 和 `2 -> 3`。从 `0` 出发先走 `0 -> 1 -> 3`，`3` 被标成 `visited = true` 后安全返回；接着回头走 `0 -> 2 -> 3`，`2` 撞见已经标为 `true` 的 `3`。如果单凭 `visited[3] === true` 就报警说「发现环」，那就彻底冤枉好人了，因为这两条路只是在 `3` 汇合，整张图压根没有任何循环！

破解办法特别优雅，把每个节点的状态拆成**三种颜色（3-Color DFS）**。

- 状态 `0`（白色）代表这个节点压根还没访问过。
- 状态 `1`（黄色）代表这个节点**此刻正压在当前递归调用栈上**，它的后代还没探完。
- 状态 `2`（绿色）代表这个节点连带它所有子孙已经彻底检查完毕，确认安全无环。

**只有在遍历邻居时撞上状态 `1`（正躺在当前调用栈里的祖先），才说明顺着箭头绕回了还在进行的路径，铁证如山存在有向环！**撞上状态 `2` 只是普通汇合，直接放心跳过。

我们拿一张同时包含「安全汇合」和「真实有向环」的 4 节点图手算一遍：边是 `0 -> [1, 2]`、`1 -> [3]`、`2 -> [3]`、`3 -> [1]`。

| 执行步骤 | 当前访问与动作 | 调用栈状态（状态 `1`） | 颜色数组 `color[0..3]` | 判定结论 |
| --- | --- | --- | --- | --- |
| 第 1 步 | 进入 `0`，涂为状态 `1` | `[0]` | `[1, 0, 0, 0]` | 检查邻居 `1`（状态 `0`） |
| 第 2 步 | 深入 `1`，涂为状态 `1` | `[0, 1]` | `[1, 1, 0, 0]` | 检查邻居 `3`（状态 `0`） |
| 第 3 步 | 深入 `3`，涂为状态 `1` | `[0, 1, 3]` | `[1, 1, 0, 1]` | 检查邻居 `1`，发现 `color[1] == 1`！ |
| 命中报警 | 撞见栈内祖先 `1` | `[0, 1, 3]` | 发现返祖边 `3 -> 1` | 立刻返回 `true`（存在环 `1 -> 3 -> 1`） |

如果把 `3 -> 1` 这条边删掉，第 3 步 `3` 无出边后会把 `color[3]` 刷成 `2` 并退回 `1`（`color[1] = 2`）；之后从 `0` 走进 `2` 再看到 `3` 时，发现 `color[3] == 2`，立刻识破它只是安全汇合，全程不会误报。

## 真实工程里的四个 DFS 落地战场

从操作系统命令行到浏览器引擎，DFS 在现代软件工程里几乎每天都在帮你干脏活累活。

最熟悉的是文件系统遍历与前端构建工具依赖分析。终端里执行 `find` 或 `du -sh` 统计目录体积时，程序顺着文件夹树做后序 DFS，先把所有子目录大小汇总上来再算父目录总体积；而 Webpack、Vite 打包模块、npm 解析依赖以及编程导航后台校验课程前置关系时，都在用三色 DFS 揪出「A 依赖 B、B 又依赖 A」的循环依赖死结。

在 JVM、V8 和 Go 运行时的垃圾回收（GC Mark-Sweep）里，追踪存活对象的「标记阶段」本质就是一场大规模图 DFS。运行时从全局变量和调用栈等 GC Roots 出发，沿着对象引用指针一路深搜给所有可达对象打上存活标记；为了避免深层链表触发引擎自身栈溢出，工业级 GC 专门使用显式标记栈（Mark Stack）做迭代 DFS。

图像编辑软件里的「魔棒选区」和「油漆桶填充（Flood Fill）」也把二维像素网格当成隐式无向图来跑 DFS，从鼠标点击的像素出发向四个方向把颜色相近的连通像素块一口气染完，这和面试高频题「岛屿数量」用的完全是同一套核心代码。

在编译器优化和网络高可用架构里，DFS 更是底层基石。编译器在控制流图（CFG）上跑 DFS 可以直接剪掉永远执行不到的死代码；而给 DFS 加上发现时间戳 `dfn` 和回溯最早可达点 `low`，就能升级成 [Tarjan 算法](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，一趟扫描找出全网一旦断开就会瘫痪的单点故障「桥」和「割点」。

## DFS、BFS、回溯与并查集怎么区分

很多同学刚学完搜索容易把四个概念搅成一锅粥，其实只要盯住它们的目标就能一秒划清边界。

拿 DFS 和 [BFS](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 比，求无权图最短步数选 BFS，做连通块统计、判环、遍历所有路径或收集后序结果选 DFS，细节可以直接看 [BFS vs DFS 深度对比](https://algo.codefather.cn/compare/bfs-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

拿 DFS 和回溯算法比，普通图 DFS 每个节点走完一次就永久留在 `visited` 里不再重访，总时间稳在 $O(V + E)$；而回溯（比如全排列、N 皇后、单词搜索）是在**决策状态树**上跑 DFS，退回上一层时必须主动撤销选择并恢复 `visited`，允许不同路径复用同一个元素，更多区别可以参考 [DFS vs 回溯深度对比](https://algo.codefather.cn/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

至于静动态连通性判断，如果图结构固定且需要顺带输出路径或统计连通块内部信息，写 DFS 最直白；如果边是动态一条条加进来的、且只关心「两点是否同属一组」，直接上 [并查集（Union-Find）](https://algo.codefather.cn/data/advance/unionFind?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 更轻量，详细选型见 [并查集 vs DFS](https://algo.codefather.cn/compare/union-find-vs-dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现递归连通分量与迭代三色判环

我们分两步把 DFS 的核心工程模板亲手敲下来。第一步用清晰的递归 DFS 统计无向图的全部连通分量；第二步升级成「防爆栈的显式栈迭代 DFS」搭配「有向图三色判环」，一次打通面试和生产两大痛点。

### 1、递归版图遍历与连通分量统计

外层循环从 `0` 到 `n - 1` 挨个巡检，每撞见一个还没访问过的顶点，就说明发现了一块全新的孤立连通块，立刻发起一次递归 DFS 把整块成员全收进列表。注意千万别偷懒只从 `0` 号点启动一次 DFS，那样会直接漏掉和 `0` 不相连的其他岛屿！

#### 💻 递归版深度优先遍历与无向图连通分量统计

<details open>
<summary><b>Python</b></summary>

```python
def find_connected_components(n: int, edges: list[tuple[int, int]]) -> list[list[int]]:
    adj: list[list[int]] = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)

    visited = [False] * n
    components: list[list[int]] = []

    def dfs(u: int, group: list[int]) -> None:
        visited[u] = True
        group.append(u)
        for v in adj[u]:
            if not visited[v]:
                dfs(v, group)

    for i in range(n):
        if not visited[i]:
            group: list[int] = []
            dfs(i, group)
            components.append(group)
    return components
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findConnectedComponents(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const visited = new Array(n).fill(false);
  const components = [];

  function dfs(u, group) {
    visited[u] = true;
    group.push(u);
    for (const v of adj[u]) {
      if (!visited[v]) {
        dfs(v, group);
      }
    }
  }

  // 外层遍历全部顶点，确保孤立点和未连通子图全部被发现
  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      const group = [];
      dfs(i, group);
      components.push(group);
    }
  }
  return components;
}

// 运行演示与自测：6 个节点构成 3 个连通块 {0,1,2}、{3,4}、{5}
const comps = findConnectedComponents(6, [
  [0, 1],
  [1, 2],
  [3, 4],
]);
console.log("连通分量列表:", JSON.stringify(comps));
const ok =
  comps.length === 3 &&
  comps[0].join(",") === "0,1,2" &&
  comps[1].join(",") === "3,4" &&
  comps[2].join(",") === "5";
console.log(ok ? "✅ 递归 DFS 连通分量统计自测通过" : "❌ 检查 DFS 实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function findConnectedComponents(
  n: number,
  edges: [number, number][]
): number[][] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }

  const visited = new Array<boolean>(n).fill(false);
  const components: number[][] = [];

  const dfs = (u: number, group: number[]): void => {
    visited[u] = true;
    group.push(u);
    for (const v of adj[u]) {
      if (!visited[v]) dfs(v, group);
    }
  };

  for (let i = 0; i < n; i++) {
    if (!visited[i]) {
      const group: number[] = [];
      dfs(i, group);
      components.push(group);
    }
  }
  return components;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DfsComponents {
    public static List<List<Integer>> findComponents(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }

        boolean[] visited = new boolean[n];
        List<List<Integer>> components = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                List<Integer> group = new ArrayList<>();
                dfs(i, adj, visited, group);
                components.add(group);
            }
        }
        return components;
    }

    private static void dfs(int u, List<List<Integer>> adj, boolean[] visited, List<Integer> group) {
        visited[u] = true;
        group.add(u);
        for (int v : adj.get(u)) {
            if (!visited[v]) dfs(v, adj, visited, group);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

void dfsVisit(int u, const std::vector<std::vector<int>>& adj,
              std::vector<bool>& visited, std::vector<int>& group) {
    visited[u] = true;
    group.push_back(u);
    for (int v : adj[u]) {
        if (!visited[v]) dfsVisit(v, adj, visited, group);
    }
}

std::vector<std::vector<int>> findConnectedComponents(
    int n, const std::vector<std::pair<int, int>>& edges) {
    std::vector<std::vector<int>> adj(n);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    std::vector<bool> visited(n, false);
    std::vector<std::vector<int>> components;
    for (int i = 0; i < n; ++i) {
        if (!visited[i]) {
            std::vector<int> group;
            dfsVisit(i, adj, visited, group);
            components.push_back(std::move(group));
        }
    }
    return components;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func FindConnectedComponents(n int, edges [][2]int) [][]int {
	adj := make([][]int, n)
	for _, e := range edges {
		adj[e[0]] = append(adj[e[0]], e[1])
		adj[e[1]] = append(adj[e[1]], e[0])
	}
	visited := make([]bool, n)
	var components [][]int

	var dfs func(u int, group *[]int)
	dfs = func(u int, group *[]int) {
		visited[u] = true
		*group = append(*group, u)
		for _, v := range adj[u] {
			if !visited[v] {
				dfs(v, group)
			}
		}
	}

	for i := 0; i < n; i++ {
		if !visited[i] {
			var group []int
			dfs(i, &group)
			components = append(components, group)
		}
	}
	return components
}
```

</details>


递归写法干净利落，但只要题目换成「10 万个节点的长链图」或者「有向图课程表循环依赖检测」，单靠递归和布尔 `visited` 就不够用了。

### 2、显式栈迭代 DFS 与三色有向环检测

下面这份代码演示了两项工程级能力。前半段 `iterativeDfs` 把调用栈搬进普通数组栈里，压入邻居时故意**倒序入栈**，这样弹出顺序就和递归版保持完全一致，还彻底免疫爆栈；后半段 `hasDirectedCycle` 用 `0 / 1 / 2` 三色状态精准分辨菱形汇合（无环）与返祖边（真环）。

![超深链式图中递归调用栈极易爆栈，改用堆内存显式数组栈并倒序压邻接点即可安全遍历](../../../../assets/whiteboard/dfs-recursion-vs-stack-zh.jpg)

#### 💻 显式栈迭代 DFS 与三色标记有向图判环

<details open>
<summary><b>Python</b></summary>

```python
def iterative_dfs(n: int, adj: list[list[int]], start: int) -> list[int]:
    visited = [False] * n
    stack = [start]
    order: list[int] = []

    while stack:
        u = stack.pop()
        if visited[u]:
            continue
        visited[u] = True
        order.append(u)
        for v in reversed(adj[u]):
            if not visited[v]:
                stack.append(v)
    return order

def has_directed_cycle(n: int, adj: list[list[int]]) -> bool:
    color = [0] * n  # 0: unvisited, 1: visiting, 2: done

    for start in range(n):
        if color[start] != 0:
            continue
        stack = [[start, 0]]
        color[start] = 1
        while stack:
            u, idx = stack[-1]
            if idx < len(adj[u]):
                stack[-1][1] = idx + 1
                v = adj[u][idx]
                if color[v] == 1:
                    return True
                if color[v] == 0:
                    color[v] = 1
                    stack.append([v, 0])
            else:
                color[u] = 2
                stack.pop()
    return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1) 显式栈迭代 DFS：深图绝不爆栈，倒序压栈保持与递归一致的访问次序
function iterativeDfs(n, adj, start) {
  const visited = new Array(n).fill(false);
  const stack = [start];
  const order = [];

  while (stack.length > 0) {
    const u = stack.pop();
    if (visited[u]) continue;
    visited[u] = true;
    order.push(u);
    const neighbors = adj[u];
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited[neighbors[i]]) stack.push(neighbors[i]);
    }
  }
  return order;
}

// 2) 三色标记有向图判环（迭代版）：0 未访问，1 在当前栈中，2 已安全完成
function hasDirectedCycle(n, adj) {
  const color = new Array(n).fill(0);

  for (let start = 0; start < n; start++) {
    if (color[start] !== 0) continue;
    // 栈内保存 [节点, 下一个要检查的邻接边下标]
    const stack = [[start, 0]];
    color[start] = 1;

    while (stack.length > 0) {
      const top = stack[stack.length - 1];
      const u = top[0];
      const edgeIdx = top[1];

      if (edgeIdx < adj[u].length) {
        top[1] = edgeIdx + 1;
        const v = adj[u][edgeIdx];
        if (color[v] === 1) return true; // 撞见当前栈中祖先，确认有向环！
        if (color[v] === 0) {
          color[v] = 1;
          stack.push([v, 0]);
        }
      } else {
        color[u] = 2; // 所有出边均安全完成
        stack.pop();
      }
    }
  }
  return false;
}

// 运行演示与自测
const diamondDag = [[1, 2], [3], [3], []]; // 菱形汇合，无环
const cyclicGraph = [[1, 2], [3], [3], [1]]; // 1 -> 3 -> 1 成环

const visitOrder = iterativeDfs(4, diamondDag, 0);
const dagHasCycle = hasDirectedCycle(4, diamondDag);
const cyclicHasCycle = hasDirectedCycle(4, cyclicGraph);

console.log("迭代 DFS 顺序:", visitOrder);
console.log("菱形 DAG 有环?", dagHasCycle, "| 带返祖边图有环?", cyclicHasCycle);
const ok =
  visitOrder.join(",") === "0,1,3,2" &&
  dagHasCycle === false &&
  cyclicHasCycle === true;
console.log(ok ? "✅ 显式栈迭代 DFS 与三色有向判环自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function iterativeDfs(n: number, adj: number[][], start: number): number[] {
  const visited = new Array<boolean>(n).fill(false);
  const stack: number[] = [start];
  const order: number[] = [];

  while (stack.length > 0) {
    const u = stack.pop()!;
    if (visited[u]) continue;
    visited[u] = true;
    order.push(u);
    const neighbors = adj[u];
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited[neighbors[i]]) stack.push(neighbors[i]);
    }
  }
  return order;
}

export function hasDirectedCycle(n: number, adj: number[][]): boolean {
  const color = new Uint8Array(n); // 0: unvisited, 1: visiting, 2: done

  for (let start = 0; start < n; start++) {
    if (color[start] !== 0) continue;
    const stack: [number, number][] = [[start, 0]];
    color[start] = 1;

    while (stack.length > 0) {
      const top = stack[stack.length - 1];
      const u = top[0];
      if (top[1] < adj[u].length) {
        const v = adj[u][top[1]++];
        if (color[v] === 1) return true;
        if (color[v] === 0) {
          color[v] = 1;
          stack.push([v, 0]);
        }
      } else {
        color[u] = 2;
        stack.pop();
      }
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class IterativeDfsAndCycle {
    public static List<Integer> iterativeDfs(int n, List<List<Integer>> adj, int start) {
        boolean[] visited = new boolean[n];
        Deque<Integer> stack = new ArrayDeque<>();
        List<Integer> order = new ArrayList<>();
        stack.push(start);

        while (!stack.isEmpty()) {
            int u = stack.pop();
            if (visited[u]) continue;
            visited[u] = true;
            order.add(u);
            List<Integer> nbrs = adj.get(u);
            for (int i = nbrs.size() - 1; i >= 0; i--) {
                int v = nbrs.get(i);
                if (!visited[v]) stack.push(v);
            }
        }
        return order;
    }

    public static boolean hasDirectedCycle(int n, List<List<Integer>> adj) {
        int[] color = new int[n]; // 0 unvisited, 1 visiting, 2 done
        for (int start = 0; start < n; start++) {
            if (color[start] != 0) continue;
            Deque<int[]> stack = new ArrayDeque<>();
            stack.push(new int[]{start, 0});
            color[start] = 1;
            while (!stack.isEmpty()) {
                int[] top = stack.peek();
                int u = top[0];
                if (top[1] < adj.get(u).size()) {
                    int v = adj.get(u).get(top[1]++);
                    if (color[v] == 1) return true;
                    if (color[v] == 0) {
                        color[v] = 1;
                        stack.push(new int[]{v, 0});
                    }
                } else {
                    color[u] = 2;
                    stack.pop();
                }
            }
        }
        return false;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <utility>
#include <vector>

std::vector<int> iterativeDfs(int n, const std::vector<std::vector<int>>& adj, int start) {
    std::vector<bool> visited(n, false);
    std::vector<int> st = {start}, order;
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        if (visited[u]) continue;
        visited[u] = true;
        order.push_back(u);
        for (int i = static_cast<int>(adj[u].size()) - 1; i >= 0; --i) {
            int v = adj[u][i];
            if (!visited[v]) st.push_back(v);
        }
    }
    return order;
}

bool hasDirectedCycle(int n, const std::vector<std::vector<int>>& adj) {
    std::vector<int> color(n, 0); // 0 unvisited, 1 visiting, 2 done
    for (int start = 0; start < n; ++start) {
        if (color[start] != 0) continue;
        std::vector<std::pair<int, int>> st = {{start, 0}};
        color[start] = 1;
        while (!st.empty()) {
            auto& [u, idx] = st.back();
            if (idx < static_cast<int>(adj[u].size())) {
                int v = adj[u][idx++];
                if (color[v] == 1) return true;
                if (color[v] == 0) {
                    color[v] = 1;
                    st.push_back({v, 0});
                }
            } else {
                color[u] = 2;
                st.pop_back();
            }
        }
    }
    return false;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func IterativeDFS(n int, adj [][]int, start int) []int {
	visited := make([]bool, n)
	stack := []int{start}
	var order []int

	for len(stack) > 0 {
		u := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		if visited[u] {
			continue
		}
		visited[u] = true
		order = append(order, u)
		for i := len(adj[u]) - 1; i >= 0; i-- {
			if !visited[adj[u][i]] {
				stack = append(stack, adj[u][i])
			}
		}
	}
	return order
}

func HasDirectedCycle(n int, adj [][]int) bool {
	color := make([]int, n) // 0 unvisited, 1 visiting, 2 done
	type frame struct{ u, idx int }

	for start := 0; start < n; start++ {
		if color[start] != 0 {
			continue
		}
		stack := []frame{{start, 0}}
		color[start] = 1
		for len(stack) > 0 {
			top := &stack[len(stack)-1]
			if top.idx < len(adj[top.u]) {
				v := adj[top.u][top.idx]
				top.idx++
				if color[v] == 1 {
					return true
				}
				if color[v] == 0 {
					color[v] = 1
					stack = append(stack, frame{v, 0})
				}
			} else {
				color[top.u] = 2
				stack = stack[:len(stack)-1]
			}
		}
	}
	return false
}
```

</details>


跑完测试就能亲眼看到，面对菱形有向图 `0 -> 1 -> 3` 与 `0 -> 2 -> 3`，三色判环稳稳返回 `false`；一旦补上返祖边 `3 -> 1`，立刻精准抓出环路返回 `true`。

## 衍生高阶算法与下一步学习路线

一旦吃透 DFS 的进入时机（前序）和退出时机（后序），整个图论中后段的高阶算法就会像多米诺骨牌一样豁然开朗。

退出节点时把节点压进结果列表再整体反转，就诞生了基于 DFS 的 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；在原图和转置图上连续跑两次 DFS，就能在线性时间里揪出所有互相可达的 [强连通分量（Kosaraju）](https://algo.codefather.cn/algorithms/graph/stronglyConnectedComponents?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；给递归加上时间戳 `dfn` 与追溯值 `low` 就是 [Tarjan 割点与桥](https://algo.codefather.cn/algorithms/graph/tarjan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)；在访问边时实时删边并在后序收集顶点，则是解决一笔画问题的 [欧拉路径（Hierholzer）](https://algo.codefather.cn/algorithms/graph/eulerianPath?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

推荐沿着下面三条路继续巩固手感。

1. 趁热学习 [拓扑排序](https://algo.codefather.cn/algorithms/graph/topologicalSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看看三色 DFS 判环和入度队列 Kahn 算法怎么从两个角度解决同一道依赖排序题。
2. 顺势切入 [全排列](https://algo.codefather.cn/algorithms/backtracking/generatePermutations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 [网格单词搜索](https://algo.codefather.cn/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会加上「撤销选择」后 DFS 如何摇身一变成回溯搜索。
3. 马上刷三道站内高频真题验收代码能力，分别是 [岛屿数量](https://algo.codefather.cn/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[课程表](https://algo.codefather.cn/problems/207-course-schedule?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [单词搜索](https://algo.codefather.cn/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 配套 LeetCode 真题

- [#200 岛屿数量](https://leetcode.cn/problems/number-of-islands/) (Medium)
- [#695 岛屿的最大面积](https://leetcode.cn/problems/max-area-of-island/) (Medium)
- [#207 课程表（三色 DFS 判环）](https://leetcode.cn/problems/course-schedule/) (Medium)
- [#133 克隆图](https://leetcode.cn/problems/clone-graph/) (Medium)
- [#79 单词搜索](https://leetcode.cn/problems/word-search/) (Medium)

## 常见问题 (FAQ)

**Q: DFS 和 BFS 的时间复杂度都是 O(V + E)，实际做题和工程里怎么快速决定用哪个？**

只要题目要求「无权图最少步数 / 最短路径 / 最少操作次数」或者需要按层输出，立刻选 BFS。如果题目是统计连通分量、网格泛洪填充、检测环路、拓扑排序，或者需要收集子树后序汇总结果，DFS 代码更精炼且内存通常更省。碰到极深链式大图时，把 DFS 写成显式栈迭代版即可避开爆栈风险。

**Q: 为什么有向图判环需要三色标记，而无向图判环只要一个 visited 和 parent 就够了？**

在无向图里，任意两个已访问的连通节点之间只要多出一条非父子边，就一定能沿着双向边绕回形成环。但有向图的边是单向的，两条路径从不同方向汇合到同一个已完成节点（例如 0 -> 1 -> 3 和 0 -> 2 -> 3）根本无法逆箭头走回去。三色标记把「仍在当前调用栈中的祖先（状态 1）」和「已安全退出的旧节点（状态 2）」分开，才能杜绝误判。

**Q: 图论里的 DFS 和回溯算法（Backtracking）到底是不是一回事？**

两者的搜索骨架都是深度优先探索，核心区别在于「是否撤销访问状态」。普通图遍历 DFS 目的是不重复地访问每个节点和边，一旦标为已访问就永久不再进入，总复杂度严格为 O(V + E)；而回溯是在组合决策树上寻找所有合法方案，退回上一层时必须把刚才做的选择和占位标记撤回，让兄弟分支还能继续选用这个元素，复杂度常呈指数级或阶乘级。

**Q: 为什么在 Python 或 Java 里写递归 DFS 遇到几万个节点的图容易报错？怎么改？**

每次递归调用都会在线程调用栈上压入一层栈帧，Python 默认递归深度上限仅约 1000，Java 默认线程栈也只够几千到一两万层。一旦测试数据构造出一条 50,000 个节点串成的长链，递归立刻触发 RecursionError 或 StackOverflowError。解决办法是用普通数组或 deque 在堆内存里模拟显式栈，把递归改写成 while 循环迭代版。

**Q: 在网格题（比如岛屿数量 LC 200）里，可以直接把网格里的 '1' 原地改成 '0' 来代替 visited 数组吗？**

算法竞赛和刷题时把走过的陆地 '1' 原地淹成 '0' 既省内存又少写代码，非常流行。但在真实企业级项目或面试追问「不能修改调用方入参」的场景下，直接破坏输入矩阵会引起隐蔽副作用；这时应该主动说明可以另建一个 O(R × C) 的布尔 visited 数组（或遍历完再还原），体现工程规范意识。

**Q: DFS 能用来做拓扑排序吗？和 Kahn 入度队列法相比有什么特点？**

完全可以。对有向无环图跑三色 DFS，每当一个节点的全部出边邻居都探索完毕、准备涂成状态 2 退出时，把这个节点放进结果列表；全图跑完后把列表整体反转，就是合法的拓扑序列（也叫后序逆序法）。相比 Kahn 队列法，DFS 版不用提前统计入度数组，但如果希望按字典序最小输出或需要防深图爆栈，Kahn 队列法更直观顺手。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
