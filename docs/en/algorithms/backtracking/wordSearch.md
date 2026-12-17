# Word Search (Grid Backtracking) (网格单词搜索)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Word Search (Grid Backtracking) — Run 4-directional DFS across a 2D character board with in-place visited marking and clean backtracking. It runs in O(mn · 3^L) time and O(L) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(mn · 3^L)` | `O(L)` | `O(mn · 3^L)` |

## Intuition First

**Word Search (Grid Backtracking)** is a foundational pillar of **Backtracking**. In plain English: Run 4-directional DFS across a 2D character board with in-place visited marking and clean backtracking.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(mn · 3^L)` | Core asymptotic runtime |
| Space | `O(L)` | Auxiliary buffers or recursion call stack |


## When to Reach for Word Search (Grid Backtracking)

Whenever a problem mentions cues like 网格单词搜索, Word Search (Grid Backtracking), wordSearch, 二维矩阵搜索, or your brute-force draft risks Time Limit Exceeded, check whether **Word Search (Grid Backtracking)** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def exist(board: list[list[str]], word: str) -> bool:
    m, n = len(board), len(board[0])
    def dfs(r: int, c: int, k: int) -> bool:
        if k == len(word): return True
        if not (0 <= r < m and 0 <= c < n) or board[r][c] != word[k]: return False
        ch, board[r][c] = board[r][c], "#"
        ok = any(dfs(r + dr, c + dc, k + 1) for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)))
        board[r][c] = ch
        return ok
    return any(dfs(r, c, 0) for r in range(m) for c in range(n))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function exist(board, word) {
  const m = board.length, n = board[0].length;
  function dfs(r, c, k) {
    if (k === word.length) return true;
    if (r < 0 || c < 0 || r >= m || c >= n || board[r][c] !== word[k]) return false;
    const ch = board[r][c];
    board[r][c] = "#"; // 原地标记已访问
    const found = dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1)
               || dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);
    board[r][c] = ch;  // 撤销选择
    return found;
  }
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Word Search (Grid Backtracking)
function exist(board, word) {
  const m = board.length, n = board[0].length;
  function dfs(r, c, k) {
    if (k === word.length) return true;
    if (r < 0 || c < 0 || r >= m || c >= n || board[r][c] !== word[k]) return false;
    const ch = board[r][c];
    board[r][c] = "#"; // 原地标记已访问
    const found = dfs(r + 1, c, k + 1) || dfs(r - 1, c, k + 1)
               || dfs(r, c + 1, k + 1) || dfs(r, c - 1, k + 1);
    board[r][c] = ch;  // 撤销选择
    return found;
  }
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}
```

</details>

## Curated LeetCode Practice

- [#79 Word Search](https://leetcode.com/problems/word-search/) (Medium)
- [#212 Word Search II](https://leetcode.com/problems/word-search-ii/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Word Search (Grid Backtracking)?**

Word Search (Grid Backtracking) operates in O(mn · 3^L) time and O(L) space.

**Q: What is the fastest way for beginners to master Word Search (Grid Backtracking)?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Word Search (Grid Backtracking) over alternatives?**

Run 4-directional DFS across a 2D character board with in-place visited marking and clean backtracking. Inside Backtracking workflows, reach for Word Search (Grid Backtracking) whenever you see 网格单词搜索, Word Search (Grid Backtracking), wordSearch requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Word Search (Grid Backtracking)?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Word Search (Grid Backtracking) actually used in real-world software engineering?**

As a core building block of Backtracking, Word Search (Grid Backtracking) powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Word Search (Grid Backtracking)?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Backtracking, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
