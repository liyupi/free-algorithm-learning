# 双向 BFS (Bidirectional BFS)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

双向 BFS（Bidirectional BFS）是在起点和终点都提前已知的无权图里，同时从两头按层向外扩展并在中间相遇汇合的高效最短路搜索技术。它把单向搜索按深度指数膨胀的状态数量从 O(b^d) 直接压缩到 O(b^(d/2))，分支越多、路径越深，提速倍数越夸张。

它的最大优势是只靠短短几十行集合交换代码，就能在单词接龙、转盘锁和社交六度人脉等高分支图里把耗时压低几百甚至几千倍；前提则是终点必须明确唯一已知，并且图支持从终点反向找到前驱邻居。

领英的六度人脉距离查询、风控反欺诈的资金关系链排查、魔方与状态空间谜题求解器，以及导航引擎的双端路网预检索都在重度使用双向搜索思路。新手最先要掌握的实战秘诀，是每轮扩展前先比较两端集合大小，始终优先展开节点数更少的那一侧前沿，防止搜索在某一侧失衡爆炸。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 图论算法 | `O(b^(d/2))` | `O(b^(d/2))` | `O(b^(d/2))` |

![双向 BFS Whiteboard Diagram](../../../../assets/whiteboard/bidirectionalBfs-zh.jpg)

## 从展馆双向接头看懂面积骤降

鱼皮和老同学约在一座超级大的科技展馆碰面，鱼皮站在南门入口，老同学站在北门出口，两人手机信号都不太稳，只能派志愿者帮着传话找人。

如果只让老同学原地干等，鱼皮从南门出发一圈圈地毯式扫完整个展馆，哪怕距离只隔 6 条通道，每一圈展位数量都在成倍暴涨，等志愿者扫到北门时，几乎把整座场馆全翻了一遍。

稍微换个脑筋，鱼皮从南门往北一圈圈扩散，老同学同步从北门往南一圈圈扩散。两圈水波只要在展馆正中间一撞面，双方立刻通过中间那位志愿者无缝接头，两圈合起来扫过的面积连单向搜索的零头都不到！

这套从起点和终点两头往中间夹击的搜索策略，就是**双向广度优先搜索（Bidirectional BFS）**。

## 为什么能把 $b^d$ 砍成 $2 b^{d/2}$

很多同学听完画圆比喻觉得有道理，但直到亲手算一笔指数账，才真正被双向 BFS 的加速幅度震撼到。

![半径为 d 的单向巨大搜索圆（b^d）对比两个半径 d/2 的双向小圆（2·b^(d/2)），面积差距呈指数级](../../../../assets/whiteboard/bidirectionalBfs-area-compare-zh.jpg)

假设搜索图里每个节点平均连着 $b$ 个邻居（叫做分支因子），起点到终点的最短距离是 $d$ 步。

普通单向 [BFS](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 从起点出发一路扩到第 $d$ 层，扫过的状态总数大致是 $b^d$。而双向 BFS 从起点扩 $d / 2$ 层，同时从终点倒着扩 $d / 2$ 层，两圈正好在半路撞上，总搜索状态量骤降到 $2 \cdot b^{d/2}$。

我们拿分支因子 $b = 10$（比如转盘密码锁、单词接龙或社交好友网络）带入几个真实深度，直接看数字对比有多离谱。

| 最短路径深度 $d$ | 单向 BFS 近似状态数 $10^d$ | 双向 BFS 近似状态数 $2 \times 10^{d/2}$ | 搜索量缩减倍数 |
| --- | --- | --- | --- |
| $d = 4$ | `10,000` | `200` | 约 `50` 倍 |
| $d = 6$ | `1,000,000` | `2,000` | 约 `500` 倍 |
| $d = 8$ | `100,000,000`（爆内存超时） | `20,000`（毫秒级跑完） | 约 `5,000` 倍 |
| $d = 10$ | `10,000,000,000`（根本跑不动） | `200,000`（轻松秒杀） | 约 `50,000` 倍 |

**同样是精确最优解，双向 BFS 靠着把指数腰斩一半，直接把原本跑不动的超时题压进毫秒级。**

当然，这份红利也不是白拿的，启动双向 BFS 必须先确认两道前提条件。

第一道前提是**终点必须提前明确且唯一可知**。像「单词接龙」明确知道终点是 `"cog"`、「打开转盘锁」明确知道目标密码是 `"0202"`，两头都能立刻落脚；可如果题目只问「离起点最近的任意一家便利店在哪」，你压根不知道终点具体是哪一个，或者候选终点有成千上万个，这时候还是老实写单向多源 BFS 更合适。

第二道前提是**必须能从终点往回找前驱邻居**。在无向图和对称状态图（改一个字母、拨一格密码）里，正向边和反向边一模一样，天然支持双向扩展；如果碰到 [有向图](https://algo.codefather.cn/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，记得提前建好一份反向邻接表 `revAdj`，让反向前沿专门顺着入边往回爬。

| 评估维度 | 单向 BFS | 双向 BFS（小前沿优先） |
| --- | --- | --- |
| 时间复杂度 | $O(b^d)$ | $O(b^{d/2})$ |
| 空间复杂度 | $O(b^d)$ | $O(b^{d/2})$ |
| 对终点的要求 | 只需命中判定条件即可 | 终点状态必须提前已知 |
| 有向图支持 | 仅需正向邻接表 | 需同步准备反向邻接表 |
| 最优性保障（无权图） | 首次命中终点即最优 | 两前沿首次相交即最优 |

## 手算单词接龙与优先扩展小前沿的秘密

我们拿大厂面试高频 Hard 题「单词接龙（LeetCode 127）」手算一遍完整流程。起点是 `"hit"`，终点是 `"cog"`，词典是 `["hot", "dot", "dog", "lot", "log", "cog"]`，每次只允许改动 `1` 个字母且中间词必须在词典里。

![优先扩展节点更少的小前沿可以绕开超级枢纽侧的度数爆炸，始终保持最均衡扩展](../../../../assets/whiteboard/bidirectionalBfs-smaller-frontier-zh.jpg)

我们不再用普通队列，而是准备两个哈希集合 `frontSet` 和 `backSet` 分别装两头当前这一层的前沿节点，再加上一个 `visited` 集合记录已经确认过的节点。

写双向 BFS 时有一个决定生死的黄金技巧，**每一轮开始前先比较 `frontSet.size` 和 `backSet.size`，只要发现 `frontSet` 更大，立刻把两个集合互换，永远只挑节点更少的那一端往外扩一步！**

为什么要这么干？设想一下，假如起点周围是个超级大枢纽连着 `500` 个邻居，而终点藏在一个只有 `2` 个出口的小胡同里。如果你机械地轮流两边各扩一层，起点那一侧马上就炸出上万个状态；只要坚持「谁小先扩谁」，程序会一直挑小胡同那边轻松推进，瞬间把两边规模压到最均衡的状态。

| 扩展轮次 | 交换前两集合规模 | 实际展开的较小前沿 `frontSet` | 新生成的合法邻居 `nextFront` | 是否与 `backSet` 相交 | 当前序列长度 `steps` |
| --- | --- | --- | --- | --- | --- |
| 初始状态 | `{"hit"}` vs `{"cog"}` | — | — | 否 | `1` |
| 第 1 轮 | `1` vs `1` | `{"hit"}` | `{"hot"}` | 否 | `2` |
| 第 2 轮 | `1` vs `1` | `{"hot"}` | `{"dot", "lot"}` | 否 | `3` |
| 第 3 轮 | `2` vs `1`（互换！） | 改为展开 `{"cog"}` | `{"dog", "log"}` | 否 | `4` |
| 第 4 轮 | `2` vs `2` | `{"dog", "log"}` | `"dog"` 变出 `"dot"` 命中 `backSet`！ | 命中！ | 立刻返回 `5` |

看第 3 轮那个丝滑的互换动作。当正向已经扩出 `{"dot", "lot"}`（`2` 个词），反向还只有 `{"cog"}`（`1` 个词）时，代码果断切到反向去展开 `"cog"`，省掉了多算一整批分支；第 4 轮 `"dog"` 改一个字母变成 `"dot"`，一查 `backSet.has("dot")` 直接命中，返回最短接龙长度 `5`（`hit -> hot -> dot -> dog -> cog`），全程几乎没有半点多余探索！

## 真实工程里的四个双向搜索战场

别以为双向 BFS 只出现在刷题网站里，只要遇到分支因子动辄几百上千的巨型图，工业界几乎全在用这套思路续命。

职场社交网络（如领英）的「人脉关系链查询」就是最经典的案例。假设每个人平均有 `300` 个好友，想查你和某位知名架构师之间隔了几度关系，单向 BFS 搜 4 层就要面对 $300^4 = 81$ 亿次节点触碰，服务器直接躺平；改用双向 BFS 两头各走 2 层，每人最多扫 $300^2 = 9$ 万个关系，内存里几十毫秒就能拼出中间共同人脉！

金融风控和反洗钱图数据库（如 Neo4j、NebulaGraph）里的「最短关联路径查询」同样重度依赖双向 BFS。当风控系统需要核实一个可疑账户和黑名单团伙之间是否存在资金或设备跳转链路时，引擎会同时从可疑账号和黑名单节点发起双向扩展，并实时动态选择度数更小的一端推进，避开像「大型商户聚合账号」这种动辄连着百万用户的超级热点节点。

魔方还原器、华容道和自动化规划求解器（State-Space Planner）也把双向 BFS 玩到了极致。三阶魔方每一步都有十几种合法转动，从打乱态单向搜 14 步根本存不下，而从初始态和已还原态两头各展开 7 步就能在普通电脑内存里秒算最短还原公式。

地图导航引擎的底层路由加速更是把双向思想推向了带权场景。像 OSRM 和高德、谷歌地图的路线引擎，会在普通双向搜索的基础上结合 [Dijkstra](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和分层路网（Contraction Hierarchies），从出发地沿正向公路网、从目的地沿反向公路网同步推进，把跨城导航需要展开的路口数从几百万砍到几千个。

## 双向 BFS、普通 BFS 与 A* 搜索怎么选

面试官考完图搜索，最喜欢追问这几种最短路加速手段的区别，掌握三条选型准绳就能对答如流。

如果终点不明确、有多个分散目标，或者图的分支很小（比如普通二维 4 方向网格），直接写简单清爽的 [普通 BFS](https://algo.codefather.cn/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 就够了，维护代码成本最低。

如果终点唯一明确、边权全相等（无权图）、且每个状态分支极多（单词变换、密码锁、高维度社交图），**双向 BFS** 几乎是零额外建模成本的最强提速外挂，哪怕找不到任何坐标估价函数也能稳定把复杂度开平方。

如果图带上了各不相同的正权重，而且你能写出靠谱的「到终点剩余距离估价函数 $h(n)$」（比如地图经纬度直线距离或网格曼哈顿距离），那就该请出 [A* 启发式寻路](https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 来定向奔向终点；如果带正权重但没有坐标估价函数，就用 [Dijkstra](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或双向 Dijkstra。

## 动手实现单词接龙双端版与通用小前沿加速版

下面我们分两步敲出最实用的双向 BFS 代码。第一份直击高频经典题「单词接龙」，把集合交换与逐字符变换写得干干净净；第二份抽象成同时兼容无向图和有向图的通用双向 BFS，还自带单向与双向访问节点数现场对比，让你亲眼看到性能差距！

### 1、单词接龙经典双向 BFS 实现

写这份代码时请留意两个易错边界。开局一定要先检查 `endWord` 在不在词典 `wordSet` 里，不在的话直接返回 `0`，否则反向集合从不存在的词出发会闹出假路径；另外 `steps` 记录的是接龙序列包含的**单词个数**（起点算第 `1` 个），所以初始值设为 `1`，每次命中 `back.has(candidate)` 直接返回 `steps + 1`。

#### 💻 单词接龙双向 BFS 基础实现（LC 127）

<details open>
<summary><b>Python</b></summary>

```python
def ladder_length(begin_word: str, end_word: str, word_list: list[str]) -> int:
    word_set = set(word_list)
    if end_word not in word_set:
        return 0

    front = {begin_word}
    back = {end_word}
    visited = {begin_word, end_word}
    steps = 1

    while front and back:
        if len(front) > len(back):
            front, back = back, front
        next_front: set[str] = set()
        for word in front:
            for i in range(len(word)):
                for code in range(ord("a"), ord("z") + 1):
                    ch = chr(code)
                    if ch == word[i]:
                        continue
                    candidate = word[:i] + ch + word[i + 1 :]
                    if candidate in back:
                        return steps + 1
                    if candidate in word_set and candidate not in visited:
                        visited.add(candidate)
                        next_front.add(candidate)
        front = next_front
        steps += 1
    return 0
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function ladderLength(beginWord, endWord, wordList) {
  const wordSet = new Set(wordList);
  if (!wordSet.has(endWord)) return 0;

  let front = new Set([beginWord]);
  let back = new Set([endWord]);
  const visited = new Set([beginWord, endWord]);
  let steps = 1;

  while (front.size > 0 && back.size > 0) {
    // 始终优先扩展节点数更少的一侧前沿
    if (front.size > back.size) {
      const tmp = front;
      front = back;
      back = tmp;
    }

    const nextFront = new Set();
    for (const word of front) {
      const chars = word.split("");
      for (let i = 0; i < chars.length; i++) {
        const origin = chars[i];
        for (let code = 97; code <= 122; code++) {
          const ch = String.fromCharCode(code);
          if (ch === origin) continue;
          chars[i] = ch;
          const candidate = chars.join("");
          // 先检查是否命中对面前沿，再查 visited
          if (back.has(candidate)) return steps + 1;
          if (wordSet.has(candidate) && !visited.has(candidate)) {
            visited.add(candidate);
            nextFront.add(candidate);
          }
        }
        chars[i] = origin;
      }
    }
    front = nextFront;
    steps++;
  }
  return 0;
}

// 运行演示与自测
const dict = ["hot", "dot", "dog", "lot", "log", "cog"];
const ans1 = ladderLength("hit", "cog", dict);
const ans2 = ladderLength("hit", "cog", ["hot", "dot", "dog", "lot", "log"]);
console.log("hit -> cog 最短接龙长度:", ans1, "| 词典无终点:", ans2);
console.log(ans1 === 5 && ans2 === 0 ? "✅ 单词接龙双向 BFS 自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function ladderLength(
  beginWord: string,
  endWord: string,
  wordList: string[]
): number {
  const wordSet = new Set<string>(wordList);
  if (!wordSet.has(endWord)) return 0;

  let front = new Set<string>([beginWord]);
  let back = new Set<string>([endWord]);
  const visited = new Set<string>([beginWord, endWord]);
  let steps = 1;

  while (front.size > 0 && back.size > 0) {
    if (front.size > back.size) [front, back] = [back, front];
    const nextFront = new Set<string>();

    for (const word of front) {
      const chars = word.split("");
      for (let i = 0; i < chars.length; i++) {
        const origin = chars[i];
        for (let c = 97; c <= 122; c++) {
          const ch = String.fromCharCode(c);
          if (ch === origin) continue;
          chars[i] = ch;
          const candidate = chars.join("");
          if (back.has(candidate)) return steps + 1;
          if (wordSet.has(candidate) && !visited.has(candidate)) {
            visited.add(candidate);
            nextFront.add(candidate);
          }
        }
        chars[i] = origin;
      }
    }
    front = nextFront;
    steps++;
  }
  return 0;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class WordLadderBiBfs {
    public static int ladderLength(String beginWord, String endWord, List<String> wordList) {
        Set<String> wordSet = new HashSet<>(wordList);
        if (!wordSet.contains(endWord)) return 0;

        Set<String> front = new HashSet<>(List.of(beginWord));
        Set<String> back = new HashSet<>(List.of(endWord));
        Set<String> visited = new HashSet<>(List.of(beginWord, endWord));
        int steps = 1;

        while (!front.isEmpty() && !back.isEmpty()) {
            if (front.size() > back.size()) {
                Set<String> tmp = front; front = back; back = tmp;
            }
            Set<String> nextFront = new HashSet<>();
            for (String word : front) {
                char[] chars = word.toCharArray();
                for (int i = 0; i < chars.length; i++) {
                    char origin = chars[i];
                    for (char c = 'a'; c <= 'z'; c++) {
                        if (c == origin) continue;
                        chars[i] = c;
                        String candidate = new String(chars);
                        if (back.contains(candidate)) return steps + 1;
                        if (wordSet.contains(candidate) && visited.add(candidate)) {
                            nextFront.add(candidate);
                        }
                    }
                    chars[i] = origin;
                }
            }
            front = nextFront;
            steps++;
        }
        return 0;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <unordered_set>
#include <utility>
#include <vector>

int ladderLength(const std::string& beginWord, const std::string& endWord,
                 const std::vector<std::string>& wordList) {
    std::unordered_set<std::string> wordSet(wordList.begin(), wordList.end());
    if (!wordSet.count(endWord)) return 0;

    std::unordered_set<std::string> front = {beginWord};
    std::unordered_set<std::string> back = {endWord};
    std::unordered_set<std::string> visited = {beginWord, endWord};
    int steps = 1;

    while (!front.empty() && !back.empty()) {
        if (front.size() > back.size()) std::swap(front, back);
        std::unordered_set<std::string> nextFront;
        for (const auto& word : front) {
            std::string cur = word;
            for (size_t i = 0; i < cur.size(); ++i) {
                char origin = cur[i];
                for (char c = 'a'; c <= 'z'; ++c) {
                    if (c == origin) continue;
                    cur[i] = c;
                    if (back.count(cur)) return steps + 1;
                    if (wordSet.count(cur) && visited.insert(cur).second) {
                        nextFront.insert(cur);
                    }
                }
                cur[i] = origin;
            }
        }
        front = std::move(nextFront);
        ++steps;
    }
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func LadderLength(beginWord, endWord string, wordList []string) int {
	wordSet := make(map[string]bool, len(wordList))
	for _, w := range wordList {
		wordSet[w] = true
	}
	if !wordSet[endWord] {
		return 0
	}
	front := map[string]bool{beginWord: true}
	back := map[string]bool{endWord: true}
	visited := map[string]bool{beginWord: true, endWord: true}
	steps := 1

	for len(front) > 0 && len(back) > 0 {
		if len(front) > len(back) {
			front, back = back, front
		}
		nextFront := make(map[string]bool)
		for word := range front {
			buf := []byte(word)
			for i := range buf {
				origin := buf[i]
				for c := byte('a'); c <= 'z'; c++ {
					if c == origin {
						continue
					}
					buf[i] = c
					candidate := string(buf)
					if back[candidate] {
						return steps + 1
					}
					if wordSet[candidate] && !visited[candidate] {
						visited[candidate] = true
						nextFront[candidate] = true
					}
				}
				buf[i] = origin
			}
		}
		front = nextFront
		steps++
	}
	return 0
}
```

</details>


把单词接龙跑通后，我们把这套双端夹击封装成通用图搜索函数，并且特别处理一个真实开发里常被忽略的场景，就是**有向图里的反向前沿必须沿着反向边走**。

### 2、升级成始终扩展更小前沿的通用图双向搜

下面这份通用版 `bidirectionalBfsGraph` 同时接收正向邻接表 `adj` 和反向邻接表 `revAdj`（无向图直接传同一张表即可）。每次互换较小的 `front` 与 `back` 时，同步交换它们各自对应的邻接表 `fwdAdj` 与 `bwdAdj`，既保证了有向图方向严格正确，又保留了小前沿优先的全部提速威力。底部自测会在 `3` 位密码锁（共 `1000` 个状态、每个状态 `6` 个分支）上直接打印单向 BFS 与双向 BFS 的探索节点数对比，点击「运行代码」感受一下！

#### 💻 始终扩展更小前沿的通用图双向 BFS（含访问量对比）

<details open>
<summary><b>Python</b></summary>

```python
def bidirectional_bfs_graph(
    adj: list[list[int]],
    start: int,
    target: int,
    rev_adj: list[list[int]] | None = None,
) -> tuple[int, int]:
    if start == target:
        return 0, 1
    if rev_adj is None:
        rev_adj = adj

    front, back = {start}, {target}
    fwd_adj, bwd_adj = adj, rev_adj
    vis_front, vis_back = {start}, {target}
    steps, expanded = 0, 2

    while front and back:
        if len(front) > len(back):
            front, back = back, front
            fwd_adj, bwd_adj = bwd_adj, fwd_adj
            vis_front, vis_back = vis_back, vis_front
        next_front: set[int] = set()
        steps += 1
        for u in front:
            for v in fwd_adj[u]:
                if v in back:
                    return steps, expanded
                if v not in vis_front:
                    vis_front.add(v)
                    next_front.add(v)
                    expanded += 1
        front = next_front
    return -1, expanded
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 通用图双向 BFS：支持无向图（revAdj 默认等于 adj）与有向图（传入反向邻接表）
function bidirectionalBfsGraph(adj, start, target, revAdj = adj) {
  if (start === target) return { distance: 0, expanded: 1 };

  let front = new Set([start]);
  let back = new Set([target]);
  let fwdAdj = adj;
  let bwdAdj = revAdj;
  let visitedFront = new Set([start]);
  let visitedBack = new Set([target]);
  let steps = 0;
  let expanded = 2;

  while (front.size > 0 && back.size > 0) {
    // 互换较小前沿时，同步互换配对的邻接表与已访问集合
    if (front.size > back.size) {
      [front, back] = [back, front];
      [fwdAdj, bwdAdj] = [bwdAdj, fwdAdj];
      [visitedFront, visitedBack] = [visitedBack, visitedFront];
    }

    const nextFront = new Set();
    steps++;
    for (const u of front) {
      for (const v of fwdAdj[u] || []) {
        if (back.has(v)) return { distance: steps, expanded };
        if (!visitedFront.has(v)) {
          visitedFront.add(v);
          nextFront.add(v);
          expanded++;
        }
      }
    }
    front = nextFront;
  }
  return { distance: -1, expanded };
}

// 对照组：普通单向 BFS（统计访问节点数）
function oneWayBfsCount(adj, start, target) {
  const q = [start];
  const vis = new Set([start]);
  let head = 0, steps = 0;
  while (head < q.length) {
    const sz = q.length - head;
    for (let i = 0; i < sz; i++) {
      const u = q[head++];
      if (u === target) return { distance: steps, expanded: vis.size };
      for (const v of adj[u] || []) {
        if (!vis.has(v)) { vis.add(v); q.push(v); }
      }
    }
    steps++;
  }
  return { distance: -1, expanded: vis.size };
}

// 构造 3 位密码锁状态图（000..999 共 1000 个状态，每次拨动某一位 ±1，共 6 个分支）
const lockAdj = Array.from({ length: 1000 }, () => []);
for (let s = 0; s < 1000; s++) {
  const d0 = Math.floor(s / 100);
  const d1 = Math.floor(s / 10) % 10;
  const d2 = s % 10;
  const digits = [d0, d1, d2];
  const weights = [100, 10, 1];
  for (let i = 0; i < 3; i++) {
    const up = (digits[i] + 1) % 10;
    const down = (digits[i] + 9) % 10;
    lockAdj[s].push(s + (up - digits[i]) * weights[i]);
    lockAdj[s].push(s + (down - digits[i]) * weights[i]);
  }
}

const oneWay = oneWayBfsCount(lockAdj, 0, 444);
const biWay = bidirectionalBfsGraph(lockAdj, 0, 444);

// 再验证有向链 0 -> 1 -> 2 -> 3（需要反向邻接表）
const dirAdj = [[1], [2], [3], []];
const dirRev = [[], [0], [1], [2]];
const dirRes = bidirectionalBfsGraph(dirAdj, 0, 3, dirRev);

console.log("3位密码锁 000->444 单向 BFS:", oneWay, "| 双向 BFS:", biWay);
console.log("有向链 0 -> 3:", dirRes);
const ok =
  oneWay.distance === 12 &&
  biWay.distance === 12 &&
  biWay.expanded < oneWay.expanded &&
  dirRes.distance === 3;
console.log(ok ? "✅ 小前沿双向 BFS 与有向反向表自测通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface BiBfsStats {
  distance: number;
  expanded: number;
}

export function bidirectionalBfsGraph(
  adj: number[][],
  start: number,
  target: number,
  revAdj: number[][] = adj
): BiBfsStats {
  if (start === target) return { distance: 0, expanded: 1 };

  let front = new Set<number>([start]);
  let back = new Set<number>([target]);
  let fwdAdj = adj;
  let bwdAdj = revAdj;
  let visFront = new Set<number>([start]);
  let visBack = new Set<number>([target]);
  let steps = 0;
  let expanded = 2;

  while (front.size > 0 && back.size > 0) {
    if (front.size > back.size) {
      [front, back] = [back, front];
      [fwdAdj, bwdAdj] = [bwdAdj, fwdAdj];
      [visFront, visBack] = [visBack, visFront];
    }
    const nextFront = new Set<number>();
    steps++;
    for (const u of front) {
      for (const v of fwdAdj[u]) {
        if (back.has(v)) return { distance: steps, expanded };
        if (!visFront.has(v)) {
          visFront.add(v);
          nextFront.add(v);
          expanded++;
        }
      }
    }
    front = nextFront;
  }
  return { distance: -1, expanded };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BidirectionalGraphBfs {
    public static int shortestDistance(
            List<List<Integer>> adj, List<List<Integer>> revAdj, int start, int target) {
        if (start == target) return 0;
        Set<Integer> front = new HashSet<>(List.of(start));
        Set<Integer> back = new HashSet<>(List.of(target));
        Set<Integer> visFront = new HashSet<>(List.of(start));
        Set<Integer> visBack = new HashSet<>(List.of(target));
        List<List<Integer>> fwd = adj, bwd = revAdj;
        int steps = 0;

        while (!front.isEmpty() && !back.isEmpty()) {
            if (front.size() > back.size()) {
                Set<Integer> ts = front; front = back; back = ts;
                Set<Integer> tv = visFront; visFront = visBack; visBack = tv;
                List<List<Integer>> ta = fwd; fwd = bwd; bwd = ta;
            }
            Set<Integer> nextFront = new HashSet<>();
            steps++;
            for (int u : front) {
                for (int v : fwd.get(u)) {
                    if (back.contains(v)) return steps;
                    if (visFront.add(v)) nextFront.add(v);
                }
            }
            front = nextFront;
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_set>
#include <utility>
#include <vector>

int bidirectionalBfsGraph(
    const std::vector<std::vector<int>>& adj,
    const std::vector<std::vector<int>>& revAdj,
    int start, int target) {
    if (start == target) return 0;
    std::unordered_set<int> front = {start}, back = {target};
    std::unordered_set<int> visFront = {start}, visBack = {target};
    const auto* fwd = &adj;
    const auto* bwd = &revAdj;
    int steps = 0;

    while (!front.empty() && !back.empty()) {
        if (front.size() > back.size()) {
            std::swap(front, back);
            std::swap(visFront, visBack);
            std::swap(fwd, bwd);
        }
        std::unordered_set<int> nextFront;
        ++steps;
        for (int u : front) {
            for (int v : (*fwd)[u]) {
                if (back.count(v)) return steps;
                if (visFront.insert(v).second) nextFront.insert(v);
            }
        }
        front = std::move(nextFront);
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package graphalgo

func BidirectionalBFSGraph(adj, revAdj [][]int, start, target int) int {
	if start == target {
		return 0
	}
	if revAdj == nil {
		revAdj = adj
	}
	front := map[int]bool{start: true}
	back := map[int]bool{target: true}
	visFront := map[int]bool{start: true}
	visBack := map[int]bool{target: true}
	fwd, bwd := adj, revAdj
	steps := 0

	for len(front) > 0 && len(back) > 0 {
		if len(front) > len(back) {
			front, back = back, front
			visFront, visBack = visBack, visFront
			fwd, bwd = bwd, fwd
		}
		nextFront := make(map[int]bool)
		steps++
		for u := range front {
			for _, v := range fwd[u] {
				if back[v] {
					return steps
				}
				if !visFront[v] {
					visFront[v] = true
					nextFront[v] = true
				}
			}
		}
		front = nextFront
	}
	return -1
}
```

</details>


## 实战边界与下一步学习路线

真正把双向搜索带进复杂工程前，还有两条隐藏边界值得你提前心里有数。

第一条是**千万别直接把无权双向 BFS 的「首次相遇即停止」照搬到带权图上**！在带权图里，正向 Dijkstra 和反向 Dijkstra 第一次在节点 `m` 撞面时，这条经过 `m` 的路线未必是全局最短的，因为另一条绕过 `m` 的路线可能总权更小。带权双向 Dijkstra 必须维护当前已知最优值 `best`，直到两端堆顶距离之和大于等于 `best` 才能安全终止。

第二条是**有向图双端交换别忘同步交换邻接表**。如果 `front` 从起点走正向边，`back` 从终点走反向边，互换集合时一定要把对应的邻接表引用一起交换，否则就会把反向边错当正向边走，导致答案出错。

学完双向 BFS，推荐沿着这条路线顺势迈进加权最短路的世界。

1. 马上攻克带非负权重的最短路核心算法 [Dijkstra 最短路径](https://algo.codefather.cn/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，看清如何用小根堆替代普通队列。
2. 顺势了解加上方向估价函数的 [A* 启发式寻路](https://algo.codefather.cn/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，对比「两头夹击」和「启发定向」两种剪枝哲学。
3. 趁热去练两道状态空间与网格搜索题巩固手感，比如站内的 [完全平方数](https://algo.codefather.cn/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [腐烂的橘子](https://algo.codefather.cn/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再去 LeetCode 上拿 127 单词接龙和 752 打开转盘锁亲自验收双向 BFS 的秒杀快感。

## 配套 LeetCode 真题

- [#127 单词接龙（双向 BFS 经典）](https://leetcode.cn/problems/word-ladder/) (Hard)
- [#752 打开转盘锁](https://leetcode.cn/problems/open-the-lock/) (Medium)
- [#433 最小基因变化](https://leetcode.cn/problems/minimum-genetic-mutation/) (Medium)
- [#1197 进击的骑士](https://leetcode.cn/problems/minimum-knight-moves/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么双向 BFS 能把复杂度从 O(b^d) 降到 O(b^(d/2))，明明两头一起搜听起来只是快一倍？**

因为 BFS 每一层节点数是指数增长的，绝大多数计算量都集中在最外层。把半径 d 砍半成两圈半径 d/2，真正被砍掉一半的其实是决定增长速度的指数本身。举例来说，b = 10、d = 6 时，10^6 是 100 万，而两圈 10^3 合起来只有 2000，足足省掉了 99.8% 的搜索状态。

**Q: 写双向 BFS 时为什么要始终扩展 front 和 back 里元素更少的那个集合？**

图里起点和终点周围的分支密度经常悬殊很大。如果一边当前有 300 个待扩节点、另一边只有 3 个，盲目展开 300 个节点可能一下炸出几千个新状态；而优先展开 3 个节点只需极少开销就能往前推进一整层，始终把总前沿规模压到最低。

**Q: 有向图能用双向 BFS 吗？实现上和无向图有什么区别？**

完全可以。唯一区别是必须提前构建一份反向邻接表 revAdj（原图有边 u -> v，则 revAdj 里存 v -> u）。正向前沿顺着 adj 往外找，反向前沿顺着 revAdj 往回找；当触发小前沿互换 front 与 back 时，记得把它们各自配对的邻接表指针 fwdAdj 和 bwdAdj 也一并互换。

**Q: 双向 BFS 中两前沿第一次相交时，就能确定找到了无权图的最短路径吗？**

是的，前提是每次按整层同步推进一个前沿。假设 front 当前覆盖了离起点恰好 d1 步的所有点，back 覆盖了离终点恰好 d2 步的所有点，且此前各层都未曾相交。那么当本轮扩展 front 到 d1 + 1 层首次命中 back 里的某个节点时，任何路径总长都不可能短于 d1 + d2 + 1，因此首次相交必然全局最优。

**Q: 为什么带权图的双向 Dijkstra 不能像无权双向 BFS 那样首次相交就立刻返回？**

因为带权图里边长不相等，两头虽然先在某个节点 m 碰头拼出了一条总长 10 的路径，但另一条经过较晚弹出节点的路径可能只花 8。带权双向 Dijkstra 必须在发现相遇时记录候选最小值 best = min(best, distF[v] + distB[v])，继续推进直到两端堆顶最小值之和 >= best 才能确认找不到更短路径。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
