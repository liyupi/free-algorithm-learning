# Word Search (Grid Backtracking) (网格单词搜索)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Word Search is the quintessential 2D grid backtracking algorithm: starting from any cell in a character matrix, it steps across 4-directional neighbors without reusing a cell on the same path to match a target word. Temporarily overwriting the visited cell in place with a sentinel like '#' and restoring the original letter on exit tracks path state with zero auxiliary visited matrix.

Its strengths are O(L) stack-only space, clean 4-way DFS structure, and powerful engineering speedups—character-frequency prechecks, rare-end word reversal, and Trie-guided multi-word pruning (Word Search II). Worst-case complexity is O(mn · 3^L) for word length L.

Real-world applications span Boggle/word-puzzle engines, local PCB trace routing, OCR skeleton stroke matching, and tactical grid skill-path previews. Anchor one rule first: unlike Island Counting DFS where visited land stays sunk forever, grid path backtracking must restore every cell upon leaving a dead end so alternate paths can legally pass through it.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(mn · 3^L)` | `O(L)` | `O(mn · 3^L)` |

![Word Search (Grid Backtracking) Whiteboard Diagram](../../../../assets/whiteboard/wordSearch-en.jpg)

## Letter Grids and Four-Way Path Backtracking

Think of a classic newspaper word-hunt grid: starting from any tile on an $m \times n$ character matrix `board`, you step up, down, left, or right to adjacent tiles without stepping on the same tile twice, trying to spell a target string such as `"ABCCED"`.

If the current tile matches `word[idx]`, you branch across its four neighbors to match `idx + 1`. If every neighbor hits a wall, you step back and try another direction. That 2D grid decision tree is **Word Search**.

## Why You Must Restore Visited Marks

Beginners coming straight from [Number of Islands](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) frequently forget to unmark visited tiles on backtrack. The distinction is fundamental: Island Counting asks which connected regions exist, so once [DFS](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) sinks a land cell, no future traversal ever needs it again.

![Permanent visited marking in Island Counting DFS vs. mandatory cell restoration in Word Search backtracking](../../../../assets/whiteboard/wordSearch-restore-vs-island-en.jpg)

Word Search tests whether a valid **simple path** exists. If an early failed branch steps onto cell `(1, 2)` and hits a dead end, leaving `(1, 2)` permanently blocked prevents a completely different, valid path from passing through `(1, 2)` later.

Instead of allocating an extra $m \times n$ `visited` matrix, overwrite `board[r][c]` in place with a sentinel like `'#'` after caching `saved = board[r][c]`, and write `board[r][c] = saved` right before returning. The board emerges untouched and auxiliary memory drops strictly to $O(L)$ recursion stack depth.

## Step-by-Step Trace and $O(mn \cdot 3^L)$ Analysis

Trace `"ABCCED"` on `[['A','B','C','E'], ['S','F','C','S'], ['A','D','E','E']]`:

| Step | Cell `(r, c)` | `idx` | Match & Mark | Direction Taken |
| --- | --- | --- | --- | --- |
| 1 | `(0, 0)` | `0` (`'A'`) | Match `'A'`, set `'#'` | Move right to `(0, 1)` |
| 2 | `(0, 1)` | `1` (`'B'`) | Match `'B'`, set `'#'` | Move right to `(0, 2)` |
| 3 | `(0, 2)` | `2` (`'C'`) | Match `'C'`, set `'#'` | Right `'E'` fails; move down to `(1, 2)` |
| 4 | `(1, 2)` | `3` (`'C'`) | Match `'C'`, set `'#'` | Left `'F'` & right `'S'` fail; move down to `(2, 2)` |
| 5 | `(2, 2)` | `4` (`'E'`) | Match `'E'`, set `'#'` | Right `'E'` fails; move left to `(2, 1)` |
| 6 | `(2, 1)` | `5` (`'D'`) | Final char matched | Unwind `true` while restoring every `'#'` |

Why is the worst-case branching factor $3^L$ rather than $4^L$? Because after stepping from a parent cell into a neighbor, the parent cell holds `'#'` and cannot be re-entered—leaving at most **3** unexplored neighbors per step.

| Metric | Value | Reason |
| --- | --- | --- |
| Worst-Case Time | $O(m \cdot n \cdot 3^L)$ | $m \cdot n$ start cells, at most 3 branches per step up to depth $L$ |
| Auxiliary Space | $O(L)$ | In-place `'#'` marking needs only the depth-$L$ call stack |
| Single-Word Pruning | Freq check + rare-end flip | Instant $O(mn)$ reject on missing chars; reverse if start char is common |
| Multi-Word Scaling | Trie + Grid Backtracking | One grid sweep matches thousands of words via shared prefixes |

## Two High-Impact Single-Word Pruning Tricks

Adversarial boards filled with `'A'` and one distant `'B'` punish naive searches for `"AAAAAAB"`. Two lightweight $O(mn)$ prechecks destroy such worst cases: first, verify that board character counts cover every letter needed by `word`; second, compare the board frequencies of `word[0]` and `word[L - 1]`. Whenever `word[0]` appears more often than `word[L - 1]`, reverse `word` before searching—matching `"BAAAAAA"` is mathematically identical yet slashes root starting cells from hundreds down to one.

## Scaling to Thousands of Words With a Trie

When asked to find all dictionary words on a board (Word Search II, LC 212), running single-word search per word re-explores shared prefixes endlessly. Insert the dictionary into a [Trie](https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) once, run one grid backtracking pass advancing both grid coordinates and the Trie pointer together, prune immediately whenever `node.children[ch]` is absent, clear `node.word` upon recording a hit to avoid duplicates, and detach empty Trie leaves on the way back up.

![Lockstep traversal of a 2D letter board and a Trie pruning dead prefixes immediately](../../../../assets/whiteboard/wordSearch-trie-prune-en.jpg)

## Where Grid Backtracking Powers Real Engineering

Word-puzzle engines (Boggle, Wordscapes) combine a Trie with 4-way grid backtracking to validate player swipes and enumerate every legal board word in milliseconds. Local **PCB trace routers** run bounded grid backtracking in congested areas when global routing deadlocks. **OCR stroke trackers** match localized pixel-skeleton chains on binary image grids, and tactical RPG engines preview depth-limited multi-tile combo routes interactively.

## Build Single-Word Pruned Search, Then Trie Multi-Word Search

### 1. In-Place Marking With Frequency & Reversal Pruning (LC 79)

Run the JavaScript tab below to test matches, rejected cell reuse (`"ABCB"`), and confirm the input board is restored intact after backtracking.

#### 💻 In-Place Grid Backtracking With Pruning (LC 79)

<details open>
<summary><b>Python</b></summary>

```python
from collections import Counter

def exist(board: list[list[str]], word: str) -> bool:
    m, n = len(board), len(board[0])
    board_cnt = Counter(ch for row in board for ch in row)
    if any(board_cnt[ch] < cnt for ch, cnt in Counter(word).items()):
        return False
    if board_cnt[word[0]] > board_cnt[word[-1]]:
        word = word[::-1]

    def dfs(r: int, c: int, idx: int) -> bool:
        if board[r][c] != word[idx]:
            return False
        if idx == len(word) - 1:
            return True
        saved = board[r][c]
        board[r][c] = "#"
        found = False
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and board[nr][nc] != "#":
                if dfs(nr, nc, idx + 1):
                    found = True
                    break
        board[r][c] = saved
        return found

    return any(dfs(r, c, 0) for r in range(m) for c in range(n))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function exist(board, word) {
  const m = board.length;
  const n = board[0].length;
  if (word.length > m * n) return false;

  // 1. 字符频次预检：网格字母存量不够直接秒拒
  const boardFreq = new Map();
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      boardFreq.set(board[r][c], (boardFreq.get(board[r][c]) || 0) + 1);
    }
  }
  const wordFreq = new Map();
  for (const ch of word) {
    const need = (wordFreq.get(ch) || 0) + 1;
    if (need > (boardFreq.get(ch) || 0)) return false;
    wordFreq.set(ch, need);
  }

  // 2. 稀有端反转：若首字母在网格里更泛滥，翻转单词从更稀有的尾字母搜起
  let target = word;
  if ((boardFreq.get(word[0]) || 0) > (boardFreq.get(word[word.length - 1]) || 0)) {
    target = word.split("").reverse().join("");
  }

  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function dfs(r, c, idx) {
    if (board[r][c] !== target[idx]) return false;
    if (idx === target.length - 1) return true;

    // 原地标记 '#' 防止当前路径回头重复踩格
    const saved = board[r][c];
    board[r][c] = "#";
    let found = false;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] !== "#") {
        if (dfs(nr, nc, idx + 1)) {
          found = true;
          break;
        }
      }
    }
    // 无论成败一律恢复原字符，绝不污染原网格
    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}

const board = [
  ["A", "B", "C", "E"],
  ["S", "F", "C", "S"],
  ["A", "D", "E", "E"],
];
const snapshotBefore = JSON.stringify(board);

const t1 = exist(board, "ABCCED");
const t2 = exist(board, "SEE");
const t3 = exist(board, "ABCB"); // 同一格子不能踩两次，必须 false
const restoredClean = JSON.stringify(board) === snapshotBefore;

console.log('搜索 "ABCCED":', t1, '| "SEE":', t2, '| "ABCB":', t3);
console.log("回溯后原网格完好无损:", restoredClean);

const ok = t1 === true && t2 === true && t3 === false && restoredClean;
console.log(ok ? "✅ 网格单词搜索原地回溯自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function exist(board: string[][], word: string): boolean {
  const m = board.length;
  const n = board[0].length;
  const dirs: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function dfs(r: number, c: number, idx: number): boolean {
    if (board[r][c] !== word[idx]) return false;
    if (idx === word.length - 1) return true;
    const saved = board[r][c];
    board[r][c] = "#";
    let found = false;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] !== "#") {
        if (dfs(nr, nc, idx + 1)) {
          found = true;
          break;
        }
      }
    }
    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class WordSearchBasic {
    private static final int[][] DIRS = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    public static boolean exist(char[][] board, String word) {
        int m = board.length, n = board[0].length;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (dfs(board, word, r, c, 0)) return true;
            }
        }
        return false;
    }

    private static boolean dfs(char[][] board, String word, int r, int c, int idx) {
        if (board[r][c] != word.charAt(idx)) return false;
        if (idx == word.length() - 1) return true;
        char saved = board[r][c];
        board[r][c] = '#';
        boolean found = false;
        for (int[] d : DIRS) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < board.length && nc >= 0 && nc < board[0].length && board[nr][nc] != '#') {
                if (dfs(board, word, nr, nc, idx + 1)) {
                    found = true;
                    break;
                }
            }
        }
        board[r][c] = saved;
        return found;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

class WordSearchBasic {
public:
    bool exist(std::vector<std::vector<char>>& board, const std::string& word) {
        int m = static_cast<int>(board.size());
        int n = static_cast<int>(board[0].size());
        for (int r = 0; r < m; ++r) {
            for (int c = 0; c < n; ++c) {
                if (dfs(board, word, r, c, 0)) return true;
            }
        }
        return false;
    }

private:
    bool dfs(std::vector<std::vector<char>>& board, const std::string& word,
             int r, int c, size_t idx) {
        if (board[r][c] != word[idx]) return false;
        if (idx + 1 == word.size()) return true;
        char saved = board[r][c];
        board[r][c] = '#';
        static constexpr int dr[4] = {-1, 1, 0, 0};
        static constexpr int dc[4] = {0, 0, -1, 1};
        bool found = false;
        for (int k = 0; k < 4; ++k) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nr < static_cast<int>(board.size()) &&
                nc >= 0 && nc < static_cast<int>(board[0].size()) &&
                board[nr][nc] != '#') {
                if (dfs(board, word, nr, nc, idx + 1)) {
                    found = true;
                    break;
                }
            }
        }
        board[r][c] = saved;
        return found;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func ExistWord(board [][]byte, word string) bool {
	m, n := len(board), len(board[0])
	dirs := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	var dfs func(r, c, idx int) bool
	dfs = func(r, c, idx int) bool {
		if board[r][c] != word[idx] {
			return false
		}
		if idx == len(word)-1 {
			return true
		}
		saved := board[r][c]
		board[r][c] = '#'
		found := false
		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] != '#' {
				if dfs(nr, nc, idx+1) {
					found = true
					break
				}
			}
		}
		board[r][c] = saved
		return found
	}

	for r := 0; r < m; r++ {
		for c := 0; c < n; c++ {
			if dfs(r, c, 0) {
				return true
			}
		}
	}
	return false
}
```

</details>


### 2. Trie-Guided Multi-Word Search With Leaf Pruning (LC 212)

Notice how walking the Trie in lockstep with the grid eliminates dead prefixes instantly and prunes exhausted Trie branches dynamically.

#### 💻 Trie-Guided Word Search II With Leaf Pruning (LC 212)

<details open>
<summary><b>Python</b></summary>

```python
def find_words(board: list[list[str]], words: list[str]) -> list[str]:
    WORD_KEY = "$"
    trie: dict = {}
    for w in words:
        node = trie
        for ch in w:
            node = node.setdefault(ch, {})
        node[WORD_KEY] = w

    m, n = len(board), len(board[0])
    res: list[str] = []

    def dfs(r: int, c: int, parent: dict) -> None:
        ch = board[r][c]
        curr = parent.get(ch)
        if curr is None:
            return
        match = curr.pop(WORD_KEY, None)
        if match is not None:
            res.append(match)
        board[r][c] = "#"
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and board[nr][nc] != "#":
                dfs(nr, nc, curr)
        board[r][c] = ch
        # 动态剪掉已经搜空的 Trie 叶子分支
        if not curr:
            parent.pop(ch)

    for r in range(m):
        for c in range(n):
            dfs(r, c, trie)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function findWords(board, words) {
  const root = { children: Object.create(null), word: null, count: 0 };
  for (const w of words) {
    let node = root;
    for (const ch of w) {
      if (!node.children[ch]) {
        node.children[ch] = { children: Object.create(null), word: null, count: 0 };
        node.count++;
      }
      node = node.children[ch];
    }
    node.word = w;
  }

  const m = board.length;
  const n = board[0].length;
  const res = [];
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function dfs(r, c, parent) {
    const ch = board[r][c];
    const curr = parent.children[ch];
    if (!curr) return;

    if (curr.word !== null) {
      res.push(curr.word);
      // 清空已收录词防重复，但不提前 return，继续寻找更长前缀词
      curr.word = null;
    }

    board[r][c] = "#";
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] !== "#") {
        dfs(nr, nc, curr);
      }
    }
    board[r][c] = ch;

    // 关键优化：该 Trie 分支已经没有任何剩余词，立刻从父节点摘除剪枝
    if (curr.count === 0 && curr.word === null) {
      delete parent.children[ch];
      parent.count--;
    }
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      dfs(r, c, root);
    }
  }
  return res;
}

const grid = [
  ["o", "a", "a", "n"],
  ["e", "t", "a", "e"],
  ["i", "h", "k", "r"],
  ["i", "f", "l", "v"],
];
const found = findWords(grid, ["oath", "pea", "eat", "rain", "oaths", "oat"]).sort();
console.log("一趟 Trie 联搜命中单词:", JSON.stringify(found));

const ok = JSON.stringify(found) === '["eat","oat","oath"]';
console.log(ok ? "✅ Trie 联合多词搜索自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface TrieNode {
  children: Record<string, TrieNode>;
  word: string | null;
  count: number;
}

export function findWords(board: string[][], words: string[]): string[] {
  const root: TrieNode = { children: Object.create(null), word: null, count: 0 };
  for (const w of words) {
    let node = root;
    for (const ch of w) {
      if (!node.children[ch]) {
        node.children[ch] = { children: Object.create(null), word: null, count: 0 };
        node.count++;
      }
      node = node.children[ch];
    }
    node.word = w;
  }

  const m = board.length;
  const n = board[0].length;
  const res: string[] = [];
  const dirs: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function dfs(r: number, c: number, parent: TrieNode): void {
    const ch = board[r][c];
    const curr = parent.children[ch];
    if (!curr) return;
    if (curr.word !== null) {
      res.push(curr.word);
      curr.word = null;
    }
    board[r][c] = "#";
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] !== "#") {
        dfs(nr, nc, curr);
      }
    }
    board[r][c] = ch;
    if (curr.count === 0 && curr.word === null) {
      delete parent.children[ch];
      parent.count--;
    }
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      dfs(r, c, root);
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

public class WordSearchTrie {
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        String word;
        int childCount;
    }

    private static final int[][] DIRS = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};

    public static List<String> findWords(char[][] board, String[] words) {
        TrieNode root = new TrieNode();
        for (String w : words) {
            TrieNode node = root;
            for (char ch : w.toCharArray()) {
                int idx = ch - 'a';
                if (node.children[idx] == null) {
                    node.children[idx] = new TrieNode();
                    node.childCount++;
                }
                node = node.children[idx];
            }
            node.word = w;
        }
        List<String> res = new ArrayList<>();
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                dfs(board, r, c, root, res);
            }
        }
        return res;
    }

    private static void dfs(char[][] board, int r, int c, TrieNode parent, List<String> res) {
        char ch = board[r][c];
        int idx = ch - 'a';
        TrieNode curr = parent.children[idx];
        if (curr == null) return;
        if (curr.word != null) {
            res.add(curr.word);
            curr.word = null;
        }
        board[r][c] = '#';
        for (int[] d : DIRS) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < board.length && nc >= 0 && nc < board[0].length && board[nr][nc] != '#') {
                dfs(board, nr, nc, curr, res);
            }
        }
        board[r][c] = ch;
        if (curr.childCount == 0 && curr.word == null) {
            parent.children[idx] = null;
            parent.childCount--;
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>
#include <string>
#include <vector>

class WordSearchTrie {
    struct Node {
        std::array<int, 26> next{};
        std::string word;
        int childCount = 0;
        Node() { next.fill(-1); }
    };

public:
    std::vector<std::string> findWords(std::vector<std::vector<char>>& board,
                                       const std::vector<std::string>& words) {
        std::vector<Node> pool(1);
        for (const auto& w : words) {
            int u = 0;
            for (char ch : w) {
                int idx = ch - 'a';
                if (pool[u].next[idx] == -1) {
                    pool[u].next[idx] = static_cast<int>(pool.size());
                    pool[u].childCount++;
                    pool.emplace_back();
                }
                u = pool[u].next[idx];
            }
            pool[u].word = w;
        }

        std::vector<std::string> res;
        int m = static_cast<int>(board.size());
        int n = static_cast<int>(board[0].size());
        for (int r = 0; r < m; ++r) {
            for (int c = 0; c < n; ++c) {
                dfs(board, r, c, 0, pool, res);
            }
        }
        return res;
    }

private:
    void dfs(std::vector<std::vector<char>>& board, int r, int c, int parent,
             std::vector<Node>& pool, std::vector<std::string>& res) {
        char ch = board[r][c];
        int idx = ch - 'a';
        int curr = pool[parent].next[idx];
        if (curr == -1) return;
        if (!pool[curr].word.empty()) {
            res.push_back(pool[curr].word);
            pool[curr].word.clear();
        }
        board[r][c] = '#';
        static constexpr int dr[4] = {-1, 1, 0, 0};
        static constexpr int dc[4] = {0, 0, -1, 1};
        for (int k = 0; k < 4; ++k) {
            int nr = r + dr[k], nc = c + dc[k];
            if (nr >= 0 && nr < static_cast<int>(board.size()) &&
                nc >= 0 && nc < static_cast<int>(board[0].size()) &&
                board[nr][nc] != '#') {
                dfs(board, nr, nc, curr, pool, res);
            }
        }
        board[r][c] = ch;
        if (pool[curr].childCount == 0 && pool[curr].word.empty()) {
            pool[parent].next[idx] = -1;
            pool[parent].childCount--;
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

type trieNode struct {
	children   [26]*trieNode
	word       string
	childCount int
}

func FindWords(board [][]byte, words []string) []string {
	root := &trieNode{}
	for _, w := range words {
		node := root
		for i := 0; i < len(w); i++ {
			idx := w[i] - 'a'
			if node.children[idx] == nil {
				node.children[idx] = &trieNode{}
				node.childCount++
			}
			node = node.children[idx]
		}
		node.word = w
	}

	m, n := len(board), len(board[0])
	dirs := [4][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	var res []string

	var dfs func(r, c int, parent *trieNode)
	dfs = func(r, c int, parent *trieNode) {
		ch := board[r][c]
		idx := ch - 'a'
		curr := parent.children[idx]
		if curr == nil {
			return
		}
		if curr.word != "" {
			res = append(res, curr.word)
			curr.word = ""
		}
		board[r][c] = '#'
		for _, d := range dirs {
			nr, nc := r+d[0], c+d[1]
			if nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] != '#' {
				dfs(nr, nc, curr)
			}
		}
		board[r][c] = ch
		if curr.childCount == 0 && curr.word == "" {
			parent.children[idx] = nil
			parent.childCount--
		}
	}

	for r := 0; r < m; r++ {
		for c := 0; c < n; c++ {
			dfs(r, c, root)
		}
	}
	return res
}
```

</details>


## Classic Variants and Next Steps

Related grid-backtracking classics include Path with Maximum Gold (LC 1219) and Unique Paths III (LC 980). See [DFS vs. Backtracking](https://algo.codefather.cn/en/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for a deeper breakdown of state restoration.

1. Advance to board constraint satisfaction in [N-Queens](https://algo.codefather.cn/en/algorithms/backtracking/solveNQueens?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Review [Trie (Prefix Tree)](https://algo.codefather.cn/en/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and practice [Implement Trie](https://algo.codefather.cn/en/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Solve [Word Search](https://algo.codefather.cn/en/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) alongside [Number of Islands](https://algo.codefather.cn/en/problems/200-number-of-islands?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to cement the unmark vs. permanent-mark contrast.

## Curated LeetCode Practice

- [#79 Word Search](https://leetcode.com/problems/word-search/) (Medium)
- [#212 Word Search II](https://leetcode.com/problems/word-search-ii/) (Hard)
- [#200 Number of Islands](https://leetcode.com/problems/number-of-islands/) (Medium)
- [#1219 Path with Maximum Gold](https://leetcode.com/problems/path-with-maximum-gold/) (Medium)

## Frequently Asked Questions

**Q: Why does reversing the word when its starting letter is more common on the board speed up Word Search so dramatically?**

Every occurrence of word[0] spawns a backtracking root. If the board has 100 'A's and one 'B', searching "AAAAAAB" explores 100 deep trees, whereas reversing to "BAAAAAA" finds the exact same path from just 1 root.

**Q: Does overwriting board[r][c] with '#' in place corrupt the caller's matrix?**

As long as you restore board[r][c] = saved before returning on both true and false branches, the matrix is restored 100%. Only avoid in-place mutation if multiple threads read the same shared board concurrently.

**Q: Can you solve Word Search using Breadth-First Search (BFS) instead of backtracking?**

Strongly discouraged. Unlike shortest-path BFS, each candidate path needs its own private visited set, forcing every queue entry to carry a full copy of its path history—far slower and heavier than O(L)-space backtracking.

**Q: How does the code change if diagonal (8-directional) moves are allowed?**

Keep the entire backtracking structure identical and expand the 4-way direction offsets to all 8 offsets including diagonals; worst-case branching rises from 3^L to 7^L.

**Q: Why do optimized Word Search II solutions prune empty Trie leaves dynamically during backtracking?**

Once every word under a Trie branch has been found, leaving empty nodes intact lures future grid cells down fruitless subtrees. Pruning exhausted leaves shrinks the active Trie continuously and yields multi-x speedups on dense boards.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
