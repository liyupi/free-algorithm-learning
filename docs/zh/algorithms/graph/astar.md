# A* 启发式寻路 (A* Search Algorithm)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

A* 启发式寻路（A* Search Algorithm），在 Dijkstra 基础上加上到终点的启发式估价 f(n)=g(n)+h(n)，游戏 NPC 寻路与机器人导航首选。它的典型时间复杂度为 O(E log V)，空间复杂度为 O(V)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(E log V)` | `O(V)` | `O(E log V)` |

## 给游戏主角配个指南针

鱼皮在做一款 2D 像素冒险小游戏，主角站在房间中间，宝箱在右边不远处，中间刚好挡着一堵墙。怎么让角色自动绕开墙，走出最短路线拿到宝箱？

如果直接套用 Dijkstra 算法，主角就像往水里扔了一颗石子，水波往上下左右四面八方均匀扩散。明明宝箱就在右边，它却非要把左边一大片背离目标的空房间也翻个底朝天，白白浪费大量算力。

A* 算法在 Dijkstra 的基础上，只多加了一件法宝，就是给主角配一个「估算离终点还有多远」的指南针。

## 两个分数合成总估价

对于地图上的每一个候选格子 `n`，A* 会算出一个综合打分 `f(n) = g(n) + h(n)`，每次永远优先从最小堆里挑 `f(n)` 最小的格子往外走。

- `g(n)` 是从起点走到 `n` **已经实打实花掉的步数**。
- `h(n)` 是从 `n` 到终点**估算还要走几步**（启发函数）。在只能上下左右走的方格地图里，最常用的就是曼哈顿距离 `|r1 - r2| + |c1 - c2|`。

仔细琢磨这个公式特别有意思。如果把 `h(n)` 设成 0，指南针失效，A* 立马退化成老实本分的 Dijkstra；如果把 `g(n)` 设成 0，只闷头朝终点冲，它就变成了贪心最佳优先搜索，虽然跑得快，碰到复杂障碍却容易绕远路。A* 把「已经走过的真实成本」和「未来距离的合理预估」绑在一起，既稳又快。

## 绕墙寻路手算一遍

拿一张 `3 × 4` 的小地图（行 0 到 2，列 0 到 3）来演练。主角起点在 `(1, 1)`，宝箱在 `(1, 3)`，中间 `(1, 2)` 是一堵墙。

1. 起点 `(1, 1)` 的 `g = 0`，曼哈顿距离 `h = |1 - 1| + |1 - 3| = 2`，总分 `f = 2`，弹出起点。
2. 检查周围可走的 3 个邻居（跳过墙 `(1, 2)`），分别是上方 `(0, 1)`、下方 `(2, 1)` 和左方 `(1, 0)`，它们的 `g = 1, h = 3, f = 4`，全部入堆。
3. 弹出上方 `(0, 1)`（`g = 1, f = 4`），看看它的两个新邻居。往右走 `(0, 2)` 靠近宝箱，`g = 2, h = 2`，总分依然是 **`f = 4`**；往左走 `(0, 0)` 背离宝箱，`g = 2, h = 4`，总分直接飙到 **`f = 6`**！
4. 最小堆自然先把 `f = 4` 的 `(0, 2)` 弹出来，接着顺着 `(0, 3)`（`g = 3, h = 1, f = 4`）一路拐进宝箱 `(1, 3)`（`g = 4, h = 0, f = 4`），弹出宝箱，寻路结束！

最短路线是 `(1, 1) -> (0, 1) -> (0, 2) -> (0, 3) -> (1, 3)`，共 4 步。那个往反方向跑的 `(0, 0)`（`f = 6`）自始至终连堆都没出过，省下了大把无效探索！

## 保证找到最短路的铁律

A* 之所以能既快又准，全靠一条黄金准则，**估价函数 `h(n)` 绝对不能高估真实剩余距离**（专业叫「可采纳性」）。

可以乐观少估一点，绝对不能悲观多估。一旦你把真实还剩 3 步的路胡乱估成了 10 步，A* 就会被吓跑，错过真正最短的路径，交给你一条绕远路的结果。

## 动手写时防踩坑

第一个坑是选错距离公式。只能走上下左右 4 个方向时，用曼哈顿距离完全安全；可如果地图允许走斜对角（8 个方向，斜走一步算 1 或 $\sqrt{2}$），曼哈顿距离就会高估剩余步数，破坏最优性，这时必须换成切比雪夫距离或欧几里得距离。

第二个坑是提前停下。很多人一看到邻居是终点，还没入堆就直接 `return` 了，这在带权图或非一致启发函数下很可能拿到次优路径。最稳妥的写法和 Dijkstra 一样，**等到终点真正从最小堆顶弹出来那一刻，再宣告成功**。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
import heapq

class Node:
    def __init__(self, x, y):
        self.x = x
        self.y = y
        self.g = 0  # 从起点到当前顶点的实际距离
        self.h = 0  # 从当前顶点到终点的估计距离
        self.f = 0  # f = g + h
        self.parent = None
    
    def __eq__(self, other):
        return self.x == other.x and self.y == other.y
    
    def __hash__(self):
        return hash((self.x, self.y))
    
    def __lt__(self, other):
        return self.f < other.f

class AStarAlgorithm:
    # 四个方向：上、右、下、左
    DIRECTIONS = [(0, -1), (1, 0), (0, 1), (-1, 0)]
    
    def __init__(self, grid):
        self.grid = grid
        self.rows = len(grid)
        self.cols = len(grid[0])
    
    # 使用曼哈顿距离作为启发式函数
    def heuristic(self, node, goal):
        return abs(node.x - goal.x) + abs(node.y - goal.y)
    
    # 检查坐标是否在网格范围内且不是障碍物
    def is_valid_position(self, x, y):
        return 0 <= x < self.cols and 0 <= y < self.rows and self.grid[y][x] == 0
    
    # A*算法实现
    def find_path(self, start_x, start_y, goal_x, goal_y):
        # 创建起点和终点
        start = Node(start_x, start_y)
        goal = Node(goal_x, goal_y)
        
        # 检查起点和终点是否有效
        if not self.is_valid_position(start_x, start_y) or not self.is_valid_position(goal_x, goal_y):
            return []  # 无效起点或终点，返回空路径
        
        # 开放集合，存储待探索的顶点
        open_set = []
        # 已探索集合
        closed_set = set()
        # 用于快速查找open_set中的顶点
        open_set_map = {}
        
        # 初始化起点
        start.h = self.heuristic(start, goal)
        start.f = start.h  # g = 0
        heapq.heappush(open_set, start)
        open_set_map[f"{start_x},{start_y}"] = start
        
        while open_set:
            # 获取f值最小的顶点
            current = heapq.heappop(open_set)
            open_set_map.pop(f"{current.x},{current.y}")
            
            # 检查是否到达终点
            if current.x == goal_x and current.y == goal_y:
                return self.reconstruct_path(current)  # 重建路径并返回
            
            # 将当前顶点加入已探索集合
            closed_set.add(current)
            
            # 探索所有邻居
            for dx, dy in self.DIRECTIONS:
                new_x = current.x + dx
                new_y = current.y + dy
                
                # 检查邻居是否有效
                if not self.is_valid_position(new_x, new_y):
                    continue
                
                # 创建邻居顶点
                neighbor = Node(new_x, new_y)
                
                # 如果邻居已经探索过，则跳过
                if neighbor in closed_set:
                    continue
                
                # 计算通过当前顶点到达邻居的新路径长度
                tentative_g = current.g + 1  # 假设每步距离为1
                
                # 获取open_set中的邻居（如果存在）
                neighbor_key = f"{new_x},{new_y}"
                open_neighbor = open_set_map.get(neighbor_key)
                
                # 如果邻居不在open_set中或新路径更短
                if open_neighbor is None or tentative_g < open_neighbor.g:
                    # 更新邻居信息
                    neighbor.parent = current
                    neighbor.g = tentative_g
                    neighbor.h = self.heuristic(neighbor, goal)
                    neighbor.f = neighbor.g + neighbor.h
                    
                    # 将邻居加入open_set
                    if open_neighbor is not None:
                        # 如果邻居已在open_set中，我们需要移除旧的并添加新的
                        # Python的heapq不支持直接更新，所以我们在map中标记它为None，并添加新的
                        open_set_map[neighbor_key] = None
                    
                    heapq.heappush(open_set, neighbor)
                    open_set_map[neighbor_key] = neighbor
        
        # 如果算法结束但未找到路径，返回空列表
        return []
    
    # 重建从起点到终点的路径
    def reconstruct_path(self, goal_node):
        path = []
        current = goal_node
        
        while current:
            path.append(current)
            current = current.parent
        
        path.reverse()  # 反转路径，从起点到终点
        return path

# 使用示例
if __name__ == "__main__":
    # 创建示例网格，0表示可通行，1表示障碍物
    grid = [
        [0, 0, 0, 0, 0],
        [0, 1, 1, 0, 0],
        [0, 0, 1, 0, 0],
        [0, 1, 0, 0, 0],
        [0, 0, 0, 0, 0]
    ]
    
    a_star = AStarAlgorithm(grid)
    
    # 寻找从(0,0)到(4,4)的路径
    path = a_star.find_path(0, 0, 4, 4)
    
    if not path:
        print("没有找到路径！")
    else:
        print("找到路径：")
        for node in path:
            print(f"({node.x}, {node.y})")
        print(f"路径长度：{len(path) - 1}")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function astar(graph, startNode, endNode, heuristicFn) {
  // 优先队列实现
  class PriorityQueue {
    constructor() {
      this.items = [];
    }
    
    enqueue(item, priority) {
      this.items.push({ item, priority });
      this.items.sort((a, b) => a.priority - b.priority);
    }
    
    dequeue() {
      return this.items.shift().item;
    }
    
    isEmpty() {
      return this.items.length === 0;
    }
    
    contains(item) {
      return this.items.some(entry => entry.item === item);
    }
  }
  
  // 如果没有提供启发式函数，使用曼哈顿距离
  if (!heuristicFn) {
    heuristicFn = (a, b) => Math.abs(a - b);
  }
  
  // 开放列表和关闭列表
  const openSet = new PriorityQueue();
  const closedSet = new Set();
  
  // 各节点的实际距离和估计总距离
  const gScore = {};
  const fScore = {};
  const previous = {};
  
  // 初始化
  for (const node in graph) {
    gScore[node] = Infinity;
    fScore[node] = Infinity;
    previous[node] = null;
  }
  
  // 设置起点
  gScore[startNode] = 0;
  fScore[startNode] = heuristicFn(startNode, endNode);
  openSet.enqueue(startNode, fScore[startNode]);
  
  // 主循环
  while (!openSet.isEmpty()) {
    // 取出f值最小的节点
    const current = openSet.dequeue();
    
    // 如果到达目标节点
    if (current === endNode) {
      return reconstructPath(previous, endNode);
    }
    
    // 标记为已访问
    closedSet.add(current);
    
    // 处理所有邻居
    for (const neighbor in graph[current]) {
      // 如果已访问过，跳过
      if (closedSet.has(neighbor)) continue;
      
      // 计算新的g值
      const weight = graph[current][neighbor];
      const tentativeGScore = gScore[current] + weight;
      
      // 如果找到更好的路径
      if (tentativeGScore < gScore[neighbor]) {
        // 更新路径信息
        previous[neighbor] = current;
        gScore[neighbor] = tentativeGScore;
        fScore[neighbor] = gScore[neighbor] + heuristicFn(neighbor, endNode);
        
        // 将邻居加入开放列表
        if (!openSet.contains(neighbor)) {
          openSet.enqueue(neighbor, fScore[neighbor]);
        }
      }
    }
  }
  
  // 如果无法到达目标节点
  return null;
}

// 重建路径
function reconstructPath(previous, target) {
  const path = [];
  let current = target;
  
  while (current !== null) {
    path.unshift(current);
    current = previous[current];
  }
  
  return path;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of A* Search Algorithm
function astar(graph, startNode, endNode, heuristicFn) {
  // 优先队列实现
  class PriorityQueue {
    constructor() {
      this.items = [];
    }
    
    enqueue(item, priority) {
      this.items.push({ item, priority });
      this.items.sort((a, b) => a.priority - b.priority);
    }
    
    dequeue() {
      return this.items.shift().item;
    }
    
    isEmpty() {
      return this.items.length === 0;
    }
    
    contains(item) {
      return this.items.some(entry => entry.item === item);
    }
  }
  
  // 如果没有提供启发式函数，使用曼哈顿距离
  if (!heuristicFn) {
    heuristicFn = (a, b) => Math.abs(a - b);
  }
  
  // 开放列表和关闭列表
  const openSet = new PriorityQueue();
  const closedSet = new Set();
  
  // 各节点的实际距离和估计总距离
  const gScore = {};
  const fScore = {};
  const previous = {};
  
  // 初始化
  for (const node in graph) {
    gScore[node] = Infinity;
    fScore[node] = Infinity;
    previous[node] = null;
  }
  
  // 设置起点
  gScore[startNode] = 0;
  fScore[startNode] = heuristicFn(startNode, endNode);
  openSet.enqueue(startNode, fScore[startNode]);
  
  // 主循环
  while (!openSet.isEmpty()) {
    // 取出f值最小的节点
    const current = openSet.dequeue();
    
    // 如果到达目标节点
    if (current === endNode) {
      return reconstructPath(previous, endNode);
    }
    
    // 标记为已访问
    closedSet.add(current);
    
    // 处理所有邻居
    for (const neighbor in graph[current]) {
      // 如果已访问过，跳过
      if (closedSet.has(neighbor)) continue;
      
      // 计算新的g值
      const weight = graph[current][neighbor];
      const tentativeGScore = gScore[current] + weight;
      
      // 如果找到更好的路径
      if (tentativeGScore < gScore[neighbor]) {
        // 更新路径信息
        previous[neighbor] = current;
        gScore[neighbor] = tentativeGScore;
        fScore[neighbor] = gScore[neighbor] + heuristicFn(neighbor, endNode);
        
        // 将邻居加入开放列表
        if (!openSet.contains(neighbor)) {
          openSet.enqueue(neighbor, fScore[neighbor]);
        }
      }
    }
  }
  
  // 如果无法到达目标节点
  return null;
}

// 重建路径
function reconstructPath(previous, target) {
  const path = [];
  let current = target;
  
  while (current !== null) {
    path.unshift(current);
    current = previous[current];
  }
  
  return path;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AStarAlgorithm {
    // 表示图中的一个顶点
    static class Node implements Comparable<Node> {
        int x, y;        // 顶点坐标
        int g;           // 从起点到当前顶点的实际距离
        int h;           // 从当前顶点到终点的估计距离
        int f;           // f = g + h
        Node parent;     // 父顶点，用于路径重建
        
        public Node(int x, int y) {
            this.x = x;
            this.y = y;
            this.g = 0;
            this.h = 0;
            this.f = 0;
            this.parent = null;
        }
        
        // 顶点相等判断
        @Override
        public boolean equals(Object obj) {
            if (this == obj) return true;
            if (obj == null || getClass() != obj.getClass()) return false;
            Node node = (Node) obj;
            return x == node.x && y == node.y;
        }
        
        // 顶点哈希函数
        @Override
        public int hashCode() {
            return Objects.hash(x, y);
        }
        
        // 按f值比较顶点，用于优先队列
        @Override
        public int compareTo(Node other) {
            return Integer.compare(this.f, other.f);
        }
    }
    
    // 四个方向：上、右、下、左
    private static final int[][] DIRECTIONS = {{0, -1}, {1, 0}, {0, 1}, {-1, 0}};
    
    // 网格地图
    private int[][] grid;
    // 网格尺寸
    private int rows, cols;
    
    public AStarAlgorithm(int[][] grid) {
        this.grid = grid;
        this.rows = grid.length;
        this.cols = grid[0].length;
    }
    
    // 使用曼哈顿距离作为启发式函数
    private int heuristic(Node node, Node goal) {
        return Math.abs(node.x - goal.x) + Math.abs(node.y - goal.y);
    }
    
    // 检查坐标是否在网格范围内且不是障碍物
    private boolean isValidPosition(int x, int y) {
        return x >= 0 && x < cols && y >= 0 && y < rows && grid[y][x] == 0;
    }
    
    // A*算法实现
    public List<Node> findPath(int startX, int startY, int goalX, int goalY) {
        // 创建起点和终点
        Node start = new Node(startX, startY);
        Node goal = new Node(goalX, goalY);
        
        // 检查起点和终点是否有效
        if (!isValidPosition(startX, startY) || !isValidPosition(goalX, goalY)) {
            return new ArrayList<>();  // 无效起点或终点，返回空路径
        }
        
        // 开放集合，存储待探索的顶点
        PriorityQueue<Node> openSet = new PriorityQueue<>();
        // 已探索集合
        Set<Node> closedSet = new HashSet<>();
        // 用于快速查找openSet中的顶点
        Map<String, Node> openSetMap = new HashMap<>();
        
        // 初始化起点
        start.h = heuristic(start, goal);
        start.f = start.h;  // g = 0
        openSet.add(start);
        openSetMap.put(startX + "," + startY, start);
        
        while (!openSet.isEmpty()) {
            // 获取f值最小的顶点
            Node current = openSet.poll();
            openSetMap.remove(current.x + "," + current.y);
            
            // 检查是否到达终点
            if (current.x == goalX && current.y == goalY) {
                return reconstructPath(current);  // 重建路径并返回
            }
            
            // 将当前顶点加入已探索集合
            closedSet.add(current);
            
            // 探索所有邻居
            for (int[] dir : DIRECTIONS) {
                int newX = current.x + dir[0];
                int newY = current.y + dir[1];
                
                // 检查邻居是否有效
                if (!isValidPosition(newX, newY)) {
                    continue;
                }
                
                // 创建邻居顶点
                Node neighbor = new Node(newX, newY);
                
                // 如果邻居已经探索过，则跳过
                if (closedSet.contains(neighbor)) {
                    continue;
                }
                
                // 计算通过当前顶点到达邻居的新路径长度
                int tentativeG = current.g + 1;  // 假设每步距离为1
                
                // 获取openSet中的邻居（如果存在）
                Node openNeighbor = openSetMap.get(newX + "," + newY);
                
                // 如果邻居不在openSet中或新路径更短
                if (openNeighbor == null || tentativeG < openNeighbor.g) {
                    // 如果邻居已在openSet中，先移除
                    if (openNeighbor != null) {
                        openSet.remove(openNeighbor);
                        openSetMap.remove(newX + "," + newY);
                    }
                    
                    // 更新邻居信息
                    neighbor.parent = current;
                    neighbor.g = tentativeG;
                    neighbor.h = heuristic(neighbor, goal);
                    neighbor.f = neighbor.g + neighbor.h;
                    
                    // 将邻居加入openSet
                    openSet.add(neighbor);
                    openSetMap.put(newX + "," + newY, neighbor);
                }
            }
        }
        
        // 如果算法结束但未找到路径，返回空列表
        return new ArrayList<>();
    }
    
    // 重建从起点到终点的路径
    private List<Node> reconstructPath(Node goalNode) {
        List<Node> path = new ArrayList<>();
        Node current = goalNode;
        
        while (current != null) {
            path.add(current);
            current = current.parent;
        }
        
        Collections.reverse(path);  // 反转路径，从起点到终点
        return path;
    }
    
    public static void main(String[] args) {
        // 创建示例网格，0表示可通行，1表示障碍物
        int[][] grid = {
            {0, 0, 0, 0, 0},
            {0, 1, 1, 0, 0},
            {0, 0, 1, 0, 0},
            {0, 1, 0, 0, 0},
            {0, 0, 0, 0, 0}
        };
        
        AStarAlgorithm aStar = new AStarAlgorithm(grid);
        
        // 寻找从(0,0)到(4,4)的路径
        List<Node> path = aStar.findPath(0, 0, 4, 4);
        
        if (path.isEmpty()) {
            System.out.println("没有找到路径！");
        } else {
            System.out.println("找到路径：");
            for (Node node : path) {
                System.out.println("(" + node.x + ", " + node.y + ")");
            }
            System.out.println("路径长度：" + (path.size() - 1));
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <queue>
#include <unordered_map>
#include <unordered_set>
#include <string>
#include <algorithm>
#include <cmath>

// 表示图中的一个顶点
class Node {
public:
    int x, y;           // 顶点坐标
    int g;              // 从起点到当前顶点的实际距离
    int h;              // 从当前顶点到终点的估计距离
    int f;              // f = g + h
    Node* parent;       // 父顶点，用于路径重建
    
    Node(int x, int y) : x(x), y(y), g(0), h(0), f(0), parent(nullptr) {}
    
    // 顶点相等判断
    bool operator==(const Node& other) const {
        return x == other.x && y == other.y;
    }
    
    // 顶点比较，用于优先队列
    bool operator<(const Node& other) const {
        return f > other.f;  // 注意：优先队列默认是大顶堆，我们需要小顶堆，所以用>
    }
    
    // 生成顶点的唯一键
    std::string getKey() const {
        return std::to_string(x) + "," + std::to_string(y);
    }
};

// 为Node类定义哈希函数，用于unordered_set
namespace std {
    template <>
    struct hash<Node> {
        size_t operator()(const Node& node) const {
            return hash<int>()(node.x) ^ hash<int>()(node.y);
        }
    };
}

class AStarAlgorithm {
private:
    std::vector<std::vector<int>> grid;  // 网格地图
    int rows, cols;                       // 网格尺寸
    std::vector<std::pair<int, int>> directions;  // 移动方向
    
    // 使用曼哈顿距离作为启发式函数
    int heuristic(const Node& node, const Node& goal) {
        return std::abs(node.x - goal.x) + std::abs(node.y - goal.y);
    }
    
    // 检查坐标是否在网格范围内且不是障碍物
    bool isValidPosition(int x, int y) {
        return x >= 0 && x < cols && y >= 0 && y < rows && grid[y][x] == 0;
    }
    
    // 重建从起点到终点的路径
    std::vector<Node> reconstructPath(Node* goalNode) {
        std::vector<Node> path;
        Node* current = goalNode;
        
        while (current != nullptr) {
            path.push_back(*current);
            current = current->parent;
        }
        
        std::reverse(path.begin(), path.end());  // 反转路径，从起点到终点
        return path;
    }
    
public:
    AStarAlgorithm(const std::vector<std::vector<int>>& grid) 
        : grid(grid), rows(grid.size()), cols(grid[0].size()) {
        // 四个方向：上、右、下、左
        directions = {{0, -1}, {1, 0}, {0, 1}, {-1, 0}};
    }
    
    // A*算法实现
    std::vector<Node> findPath(int startX, int startY, int goalX, int goalY) {
        // 创建起点和终点
        Node start(startX, startY);
        Node goal(goalX, goalY);
        
        // 检查起点和终点是否有效
        if (!isValidPosition(startX, startY) || !isValidPosition(goalX, goalY)) {
            return std::vector<Node>();  // 无效起点或终点，返回空路径
        }
        
        // 开放集合，存储待探索的顶点
        std::priority_queue<Node> openSet;
        // 已探索集合
        std::unordered_set<std::string> closedSet;
        // 用于存储所有创建的节点
        std::unordered_map<std::string, Node*> allNodes;
        
        // 初始化起点
        Node* startNode = new Node(startX, startY);
        startNode->h = heuristic(*startNode, goal);
        startNode->f = startNode->h;  // g = 0
        openSet.push(*startNode);
        allNodes[startNode->getKey()] = startNode;
        
        while (!openSet.empty()) {
            // 获取f值最小的顶点
            Node current = openSet.top();
            openSet.pop();
            
            std::string currentKey = current.getKey();
            
            // 如果当前顶点已经在闭集中，则跳过
            if (closedSet.find(currentKey) != closedSet.end()) {
                continue;
            }
            
            // 检查是否到达终点
            if (current.x == goalX && current.y == goalY) {
                return reconstructPath(allNodes[currentKey]);  // 重建路径并返回
            }
            
            // 将当前顶点加入已探索集合
            closedSet.insert(currentKey);
            
            // 探索所有邻居
            for (const auto& dir : directions) {
                int newX = current.x + dir.first;
                int newY = current.y + dir.second;
                
                // 检查邻居是否有效
                if (!isValidPosition(newX, newY)) {
                    continue;
                }
                
                std::string neighborKey = std::to_string(newX) + "," + std::to_string(newY);
                
                // 如果邻居已经探索过，则跳过
                if (closedSet.find(neighborKey) != closedSet.end()) {
                    continue;
                }
                
                // 计算通过当前顶点到达邻居的新路径长度
                int tentativeG = allNodes[currentKey]->g + 1;  // 假设每步距离为1
                
                // 获取或创建邻居顶点
                Node* neighbor;
                bool isNewNode = false;
                
                auto nodeIt = allNodes.find(neighborKey);
                if (nodeIt == allNodes.end()) {
                    neighbor = new Node(newX, newY);
                    allNodes[neighborKey] = neighbor;
                    isNewNode = true;
                } else {
                    neighbor = nodeIt->second;
                }
                
                // 如果邻居是新的或新路径更短
                if (isNewNode || tentativeG < neighbor->g) {
                    // 更新邻居信息
                    neighbor->parent = allNodes[currentKey];
                    neighbor->g = tentativeG;
                    neighbor->h = heuristic(*neighbor, goal);
                    neighbor->f = neighbor->g + neighbor->h;
                    
                    // 将更新后的邻居加入 openSet（延迟删除旧条目）
                    openSet.push(*neighbor);
                }
            }
        }
        
        // 清理内存
        for (auto& pair : allNodes) {
            delete pair.second;
        }
        
        // 如果算法结束但未找到路径，返回空向量
        return std::vector<Node>();
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "container/heap"
    "fmt"
)

// Node 表示图中的一个顶点
type Node struct {
    X, Y    int   // 顶点坐标
    G       int   // 从起点到当前顶点的实际距离
    H       int   // 从当前顶点到终点的估计距离
    F       int   // f = g + h
    Parent  *Node // 父顶点，用于路径重建
    heapIdx int   // 用于优先队列
}

// NodeKey 生成顶点的唯一键
func (n *Node) NodeKey() string {
    return fmt.Sprintf("%d,%d", n.X, n.Y)
}

// PriorityQueue 优先队列实现
type PriorityQueue []*Node

func (pq PriorityQueue) Len() int { return len(pq) }

func (pq PriorityQueue) Less(i, j int) bool {
    return pq[i].F < pq[j].F
}

func (pq PriorityQueue) Swap(i, j int) {
    pq[i], pq[j] = pq[j], pq[i]
    pq[i].heapIdx = i
    pq[j].heapIdx = j
}

func (pq *PriorityQueue) Push(x interface{}) {
    n := len(*pq)
    node := x.(*Node)
    node.heapIdx = n
    *pq = append(*pq, node)
}

func (pq *PriorityQueue) Pop() interface{} {
    old := *pq
    n := len(old)
    node := old[n-1]
    node.heapIdx = -1
    *pq = old[0 : n-1]
    return node
}

// AStarAlgorithm A*算法实现
type AStarAlgorithm struct {
    Grid      [][]int // 网格地图
    Rows      int     // 行数
    Cols      int     // 列数
    Directions [][]int // 移动方向
}

// NewAStarAlgorithm 创建新的A*算法实例
func NewAStarAlgorithm(grid [][]int) *AStarAlgorithm {
    return &AStarAlgorithm{
        Grid:      grid,
        Rows:      len(grid),
        Cols:      len(grid[0]),
        Directions: [][]int{{0, -1}, {1, 0}, {0, 1}, {-1, 0}}, // 上、右、下、左
    }
}

// Heuristic 使用曼哈顿距离作为启发式函数
func (a *AStarAlgorithm) Heuristic(node, goal *Node) int {
    return abs(node.X-goal.X) + abs(node.Y-goal.Y)
}

// IsValidPosition 检查坐标是否在网格范围内且不是障碍物
func (a *AStarAlgorithm) IsValidPosition(x, y int) bool {
    return x >= 0 && x < a.Cols && y >= 0 && y < a.Rows && a.Grid[y][x] == 0
}

// FindPath A*算法实现
func (a *AStarAlgorithm) FindPath(startX, startY, goalX, goalY int) []*Node {
    // 创建起点和终点
    start := &Node{X: startX, Y: startY}
    goal := &Node{X: goalX, Y: goalY}
    
    // 检查起点和终点是否有效
    if !a.IsValidPosition(startX, startY) || !a.IsValidPosition(goalX, goalY) {
        return []*Node{} // 无效起点或终点，返回空路径
    }
    
    // 开放集合，存储待探索的顶点
    openSet := &PriorityQueue{}
    heap.Init(openSet)
    // 已探索集合
    closedSet := make(map[string]bool)
    // 用于快速查找openSet中的顶点
    openSetMap := make(map[string]*Node)
    
    // 初始化起点
    start.H = a.Heuristic(start, goal)
    start.F = start.H // g = 0
    heap.Push(openSet, start)
    openSetMap[start.NodeKey()] = start
    
    for openSet.Len() > 0 {
        // 获取f值最小的顶点
        current := heap.Pop(openSet).(*Node)
        delete(openSetMap, current.NodeKey())
        
        // 检查是否到达终点
        if current.X == goalX && current.Y == goalY {
            return a.ReconstructPath(current) // 重建路径并返回
        }
        
        // 将当前顶点加入已探索集合
        closedSet[current.NodeKey()] = true
        
        // 探索所有邻居
        for _, dir := range a.Directions {
            newX := current.X + dir[0]
            newY := current.Y + dir[1]
            
            // 检查邻居是否有效
            if !a.IsValidPosition(newX, newY) {
                continue
            }
            
            // 创建邻居顶点
            neighbor := &Node{X: newX, Y: newY}
            neighborKey := neighbor.NodeKey()
            
            // 如果邻居已经探索过，则跳过
            if closedSet[neighborKey] {
                continue
            }
            
            // 计算通过当前顶点到达邻居的新路径长度
            tentativeG := current.G + 1 // 假设每步距离为1
            
            // 获取openSet中的邻居（如果存在）
            openNeighbor, exists := openSetMap[neighborKey]
            
            // 如果邻居不在openSet中或新路径更短
            if !exists || tentativeG < openNeighbor.G {
                // 更新邻居信息
                neighbor.Parent = current
                neighbor.G = tentativeG
                neighbor.H = a.Heuristic(neighbor, goal)
                neighbor.F = neighbor.G + neighbor.H
                
                // 将邻居加入openSet
                if exists {
                    // 这里我们需要从堆中移除旧的邻居，但Go的heap没有提供直接移除的方法
                    // 我们可以在更新后重新加入堆，或者在堆中标记为无效
                    delete(openSetMap, neighborKey)
                }
                
                heap.Push(openSet, neighbor)
                openSetMap[neighborKey] = neighbor
            }
        }
    }
    
    // 如果算法结束但未找到路径，返回空切片
    return []*Node{}
}

// ReconstructPath 重建从起点到终点的路径
func (a *AStarAlgorithm) ReconstructPath(goalNode *Node) []*Node {
    path := []*Node{}
    current := goalNode
    
    for current != nil {
        path = append([]*Node{current}, path...) // 在头部添加当前节点
        current = current.Parent
    }
    
    return path
}

// abs 求绝对值
func abs(x int) int {
    if x < 0 {
        return -x
    }
    return x
}

func main() {
    // 创建示例网格，0表示可通行，1表示障碍物
    grid := [][]int{
        {0, 0, 0, 0, 0},
        {0, 1, 1, 0, 0},
        {0, 0, 1, 0, 0},
        {0, 1, 0, 0, 0},
        {0, 0, 0, 0, 0}
    }
    
    aStar := NewAStarAlgorithm(grid)
    
    // 寻找从(0,0)到(4,4)的路径
    path := aStar.FindPath(0, 0, 4, 4)
    
    if len(path) == 0 {
        fmt.Println("没有找到路径！")
    } else {
        fmt.Println("找到路径：")
        for _, node := range path {
            fmt.Printf("(%d, %d)\n", node.X, node.Y)
        }
        fmt.Printf("路径长度：%d\n", len(path)-1)
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: A* 启发式寻路 的时间和空间复杂度分别是多少？**

A* 启发式寻路 的核心时间复杂度为 O(E log V)，空间复杂度为 O(V)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 A* 启发式寻路？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 A* 启发式寻路？**

在 Dijkstra 基础上加上到终点的启发式估价 f(n)=g(n)+h(n)，游戏 NPC 寻路与机器人导航首选。在图论算法相关的刷题或工程研发中，当你遇到与 A* 启发式寻路、A* Search Algorithm、astar 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，A* 启发式寻路 往往是兼顾代码可读性与执行效率的优选方案。

**Q: A* 启发式寻路 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: A* 启发式寻路 在真实后端或前端软件工程中有哪些应用？**

作为图论算法中的基础构建模块，A* 启发式寻路 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 A* 启发式寻路 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「图论算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
