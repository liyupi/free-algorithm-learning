# Bidirectional BFS (双向 BFS)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/graph/bidirectionalBfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Bidirectional BFS searches an unweighted graph simultaneously from both the known start state and the known target state until the two frontiers meet in the middle. That simple symmetry collapses the exponential state count from O(b^d) down to O(b^(d/2))—yielding hundred-fold or thousand-fold speedups on high-branching graphs.

Its edge is massive pruning with minimal extra code, provided two conditions hold: the exact target state must be known upfront, and edges must be traversable backward (undirected or backed by a reverse adjacency list).

Six-degree social-graph paths, financial fraud entity-link tracers, Rubik's-cube state solvers, and bidirectional map routers all build on this principle. The #1 implementation trick for beginners is always expanding the smaller of the two frontiers each step so neither side fans out asymmetrically.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Graph Algorithms | `O(b^(d/2))` | `O(b^(d/2))` | `O(b^(d/2))` |

![Bidirectional BFS Whiteboard Diagram](../../../../assets/whiteboard/bidirectionalBfs-en.jpg)

## Understanding Exponential Savings Through Meeting in the Middle

Imagine meeting a friend inside a massive expo hall—you enter through the South Gate while they wait at the North Gate. Sending volunteers outward from your gate alone forces them to sweep nearly the entire hall before hitting the North Gate.

Now imagine both of you fanning out simultaneously in expanding rings. The instant your two rings touch halfway down the hall, you have found the shortest route while covering only a tiny fraction of the total floor area. That meet-in-the-middle strategy is **Bidirectional BFS**.

## Why Search Space Collapses From $b^d$ to $2 b^{d/2}$

Suppose every state branches into $b$ neighbors and the shortest path has depth $d$. Plain one-way [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) explores roughly $b^d$ states before reaching the target. Bidirectional BFS expands $d / 2$ steps from the start and $d / 2$ steps backward from the target, meeting halfway after inspecting only about $2 \cdot b^{d/2}$ states.

![One giant radius-d search disk (b^d) vs. two tiny radius-d/2 meeting disks (2·b^(d/2)) illustrating exponential pruning](../../../../assets/whiteboard/bidirectionalBfs-area-compare-en.jpg)

Plug in branching factor $b = 10$ across real depths to see why the speedup is dramatic:

| Shortest Depth $d$ | One-Way BFS ($10^d$) | Bidirectional BFS ($2 \times 10^{d/2}$) | Reduction Factor |
| --- | --- | --- | --- |
| $d = 4$ | `10,000` | `200` | ~`50×` fewer states |
| $d = 6$ | `1,000,000` | `2,000` | ~`500×` fewer states |
| $d = 8$ | `100,000,000` (OOM / TLE) | `20,000` (milliseconds) | ~`5,000×` fewer states |
| $d = 10$ | `10,000,000,000` (infeasible) | `200,000` (instant) | ~`50,000×` fewer states |

Two strict preconditions apply: **the target state must be known explicitly upfront**, and **edges must be reversible** (automatic on undirected graphs; for [Directed Graphs](https://algo.codefather.cn/en/data/graph/directed?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), build a reverse adjacency list `revAdj` so the backward frontier follows incoming edges cleanly).

| Dimension | One-Way BFS | Bidirectional BFS (Smaller Frontier) |
| --- | --- | --- |
| Time Complexity | $O(b^d)$ | $O(b^{d/2})$ |
| Space Complexity | $O(b^d)$ | $O(b^{d/2})$ |
| Target Requirement | Only needs a goal test predicate | Requires an explicit known target state |
| Directed Graph Support | Forward adjacency list only | Needs both forward and reverse adjacency lists |
| Unweighted Optimality | Optimal on first target hit | Optimal on first frontier intersection |

## Step-by-Step Word Ladder Trace and Always-Expand-Smaller-Frontier

Let's trace Word Ladder (LC 127) from `"hit"` to `"cog"` using dictionary `["hot", "dot", "dog", "lot", "log", "cog"]`. Instead of a single queue, keep two frontier sets `front` and `back` plus a shared `visited` set.

![Always expanding the smaller frontier avoids exploding a mega-hub side and keeps search work minimal](../../../../assets/whiteboard/bidirectionalBfs-smaller-frontier-en.jpg)

Here is the secret weapon that turns good Bidirectional BFS into rock-solid production code: **before every round, compare `front.size` and `back.size`, and always swap so you expand whichever frontier is smaller!** If one side sits next to a high-degree hub with 500 neighbors while the other side sits in a quiet 2-neighbor alley, always expanding the smaller side avoids blowing up the hub completely.

| Round | Sizes Before Swap | Expanded Smaller `front` | Generated `nextFront` | Intersects `back`? | Length `steps` |
| --- | --- | --- | --- | --- | --- |
| Init | `{"hit"}` vs `{"cog"}` | — | — | No | `1` |
| 1 | `1` vs `1` | `{"hit"}` | `{"hot"}` | No | `2` |
| 2 | `1` vs `1` | `{"hot"}` | `{"dot", "lot"}` | No | `3` |
| 3 | `2` vs `1` (Swap!) | `{"cog"}` | `{"dog", "log"}` | No | `4` |
| 4 | `2` vs `2` | `{"dog", "log"}` | `"dog"` mutates to `"dot"` ∈ `back`! | Hit! | Return `5` |

## Four Real-World Engineering Applications of Bidirectional BFS

Professional social networks like LinkedIn compute degrees of separation via bidirectional search: with an average of `300` connections per person, a 4-hop one-way search touches $300^4 = 8.1$ billion edges, whereas two 2-hop frontiers touch roughly $2 \times 300^2 = 180{,}000$ edges in milliseconds.

Financial anti-money-laundering and fraud graph engines (such as Neo4j and NebulaGraph) trace shortest entity-relationship chains bidirectionally while always expanding the smaller frontier to sidestep mega-degree merchant hubs.

State-space puzzle solvers (Rubik's cubes, sliding puzzles, automated planners) meet halfway across high-branching move trees to find provably minimal move sequences inside modest RAM.

Map routing engines extend the same meet-in-the-middle idea to weighted road networks by running bidirectional [Dijkstra](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) coupled with Contraction Hierarchies, shrinking explored intersections from millions down to thousands.

## Choosing Between Bidirectional BFS, Plain BFS, and A* Search

Stick with plain [BFS](https://algo.codefather.cn/en/algorithms/graph/bfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) when targets are unknown or numerous, or when branching is tiny. Reach for **Bidirectional BFS** when an unweighted state space has a known target, reversible transitions, and steep branching—it slashes search time quadratically even when no heuristic exists. When edges have non-negative weights and you possess an admissible distance heuristic (like Euclidean or Manhattan distance), switch to [A* Search](https://algo.codefather.cn/en/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Build Word Ladder Bidirectional BFS, Then a Smaller-Frontier Graph Solver

Let's implement two clean versions across 6 languages: first the classic Word Ladder solver, then a general-purpose graph solver supporting both undirected and directed graphs while benchmarking visited states against one-way BFS.

### 1. Classic Bidirectional BFS for Word Ladder

Watch two essential guards: verify `endWord` is actually in `wordSet` upfront (otherwise return `0`), and check `back.has(nextWord)` before checking `visited.has(nextWord)` because `endWord` and prior `back` frontier nodes are already in `visited`!

#### 💻 Bidirectional BFS for Word Ladder (LC 127)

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


### 2. Upgrade to Always-Expand-Smaller-Frontier Bidirectional Graph Search

When supporting directed graphs, swapping `front` and `back` must also swap their paired forward and reverse adjacency lists (`fwdAdj` and `bwdAdj`). Hit **Run** in JavaScript to compare exact node expansions between Bidirectional BFS and plain one-way BFS on a 3-digit combination lock (1,000 states, branching factor 6)!

#### 💻 Smaller-Frontier Bidirectional Graph BFS With State-Count Benchmark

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


## Practical Edge Cases and What to Learn Next

Keep two subtle boundaries in mind before applying bidirectional search everywhere. First, **never copy unweighted "stop on first touch" straight into weighted graphs**: when forward and backward Dijkstra first touch at vertex `m`, a cheaper path may still exist around `m`; weighted bidirectional Dijkstra must keep updating `best` until `minTopF + minTopB >= best`. Second, always swap the forward and reverse adjacency references together on directed graphs.

Continue along this natural progression:

1. Master weighted shortest paths next in [Dijkstra's Algorithm](https://algo.codefather.cn/en/algorithms/graph/dijkstra?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Compare meet-in-the-middle pruning against heuristic steering in [A* Search](https://algo.codefather.cn/en/algorithms/graph/astar?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Reinforce BFS state modeling with [Perfect Squares](https://algo.codefather.cn/en/problems/279-perfect-squares?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Rotting Oranges](https://algo.codefather.cn/en/problems/994-rotting-oranges?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), then crush LC 127 (Word Ladder) and LC 752 (Open the Lock) using the smaller-frontier template above.

## Curated LeetCode Practice

- [#127 Word Ladder](https://leetcode.com/problems/word-ladder/) (Hard)
- [#752 Open the Lock](https://leetcode.com/problems/open-the-lock/) (Medium)
- [#433 Minimum Genetic Mutation](https://leetcode.com/problems/minimum-genetic-mutation/) (Medium)
- [#1197 Minimum Knight Moves](https://leetcode.com/problems/minimum-knight-moves/) (Medium)

## Frequently Asked Questions

**Q: Why does Bidirectional BFS reduce O(b^d) to O(b^(d/2)) instead of just making search 2× faster?**

Because frontier size grows exponentially with depth, halving the radius halves the exponent itself! With b = 10 and d = 6, 10^6 = 1,000,000 drops to 2 × 10^3 = 2,000—eliminating 99.8% of visited states.

**Q: Why do we always expand the smaller of the two frontiers in Bidirectional BFS?**

Vertex degrees are rarely symmetric around start and target. Expanding a 3-node frontier instead of a 300-node frontier advances the combined distance by 1 at 100× lower branching cost.

**Q: Can Bidirectional BFS work on directed graphs, and what changes in code?**

Yes—simply build a reverse adjacency list revAdj alongside adj. The forward frontier follows adj while the backward frontier follows revAdj, and whenever you swap front and back you must swap their paired adjacency references too.

**Q: Does the very first intersection of the two frontiers guarantee an unweighted shortest path?**

Yes, as long as each step expands one complete level. If frontiers at depths d1 and d2 had zero overlap previously, the very first node generated at d1 + 1 that lies in the d2 frontier proves a shortest path of exact length d1 + d2 + 1.

**Q: Why can't weighted Bidirectional Dijkstra stop immediately on first frontier intersection?**

With varying edge weights, the first meeting node m might lie on a suboptimal path (say cost 10) while a slightly deeper detour sums to 8. Weighted Bidirectional Dijkstra tracks best = min(best, distF[v] + distB[v]) and terminates only once topF + topB >= best.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
