# Word Search (Grid Backtracking) (网格单词搜索)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Word Search (Grid Backtracking) — Run 4-directional DFS across a 2D character board with in-place visited marking and clean backtracking. It runs in O(mn · 3^L) time and O(L) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Backtracking | `O(mn · 3^L)` | `O(L)` | `O(mn · 3^L)` |

## Start with a Letter-Grid Puzzle

Picture a classic newspaper word-hunt board filled with letters, where your goal is to trace out `"CAT"`. You may start from any cell and step up, down, left, or right to an adjacent cell, but you cannot reuse the same cell twice within one path.

## Why 2D Grids Trip Up Beginners

Unlike 1D arrays where you only walk forward, a 2D grid lets you move in four directions. Without marking visited cells, your search can bounce endlessly between two neighbors like `(0, 1)` and `(0, 0)`. Also, the first letter of the word may appear in several places across the grid, so any matching cell could be the true starting point.

## In-Place Marking Plus 4-Way Backtracking

Split the work into two clean layers. An outer double loop scans every coordinate `(r, c)`; whenever `board[r][c] === word[0]`, it launches a DFS backtracking search.

The recursive helper `dfs(r, c, k)` tries to match `word[k]` at `(r, c)`:

1. If `(r, c)` is out of bounds or `board[r][c] !== word[k]`, return `false`.
2. If `k === word.length - 1`, every letter has matched, so return `true`.
3. Save the original character, overwrite `board[r][c] = '#'` to mark it occupied, and try all four neighbors for `k + 1`.
4. **Restore `board[r][c]` back to its original letter** before returning the result, so other branches or starting points see an intact grid.

## Hand Trace on a `2 x 3` Grid

Search for `"CAT"` in:

```text
A  C  E
B  A  T
```

1. Outer scan skips `(0, 0)` and triggers DFS at `(0, 1)` (`'C'`), marking it `'#'`.
2. Stepping left hits `(0, 0)` (`'A'`, matching `k = 1`), marked `'#'`. None of its neighbors is `'T'`, so it restores `(0, 0)` to `'A'` and backtracks.
3. Back at `(0, 1)`, stepping down hits `(1, 1)` (`'A'`), then stepping right hits `(1, 2)` (`'T'`, `k = 2`). Match complete! Every frame restores its cell and returns `true`.

After the first step, each move has at most 3 unvisited directions, giving `O(m * n * 3^L)` worst-case time and `O(L)` stack space for word length `L`.

## When to Reach for It

This exact template solves LeetCode 79 (Word Search) and generalizes to path finding and maze search. When searching for hundreds of words simultaneously (LeetCode 212), pair this same grid DFS with a Trie to prune dead prefixes instantly.

## Common Coding Pitfalls

Never return early before restoring `board[r][c]`; store the boolean OR of the four recursive calls in a variable `found`, restore the cell first, then return `found`. Always check bounds before indexing `board[r][c]`.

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
