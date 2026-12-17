# #79 Word Search (单词搜索)

> **Interactive Guide & Live JS Sandbox**: [https://algo.codefather.cn/en/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.com/problems/word-search/](https://leetcode.com/problems/word-search/)

Word Search runs grid DFS backtracking from each cell, temporarily marking visited cells in place and restoring them on unwind to prevent self-intersection while keeping branches independent, in O(m * n * 3^L) time and O(L) space.

| Difficulty | Pattern | Time | Space |
| --- | --- | --- | --- |
| Medium | backtracking | `O(m * n * 3^L)` | `O(L)` |

## Original Summary

Given a 2D grid of letters and a target `word`, determine whether `word` can be traced sequentially through orthogonally adjacent cells without reusing the same cell within a single path.

Comparing Word Search with Number of Islands highlights the exact boundary between plain graph DFS and backtracking. In Number of Islands, once a land cell is sunk it stays sunk forever. In Word Search, a cell used by a dead-end path must become available again for other candidate paths—only the **current active path** may not revisit it.

That calls for **grid DFS backtracking**. An outer loop tries every cell `(r, c)` as a starting point and invokes `dfs(r, c, 0)` to match `word` from index `0`.

Inside `dfs(r, c, index)`, check three conditions cleanly: if `index === word.length`, every letter matched and we return `true`; if `(r, c)` is out of bounds or `board[r][c] !== word[index]`, return `false`.

When the current cell matches, save `const saved = board[r][c]`, temporarily overwrite `board[r][c] = '#'` so this path cannot loop back onto itself, and probe all four orthogonal neighbors for `index + 1`. Crucially, right before returning, **restore `board[r][c] = saved`** so other search branches see the original board intact. This in-place mark-and-restore avoids allocating a separate `visited` matrix while keeping every path completely isolated.

## Fresh Dry-Run Example

Let us trace a 3×3 board—row 0: `C A T`, row 1: `O R E`, row 2: `P S D`—searching for `"CARE"`.

Starting at `(0, 0) = 'C'`, we mark `(0, 0) = '#'` and probe neighbors for `'A'`. Down `(1, 0) = 'O'` fails, while right `(0, 1) = 'A'` matches!

Marking `(0, 1) = '#'`, probing for `'R'` skips left `(0, 0) = '#'` and right `(0, 2) = 'T'`, then matches down `(1, 1) = 'R'`.

Marking `(1, 1) = '#'`, probing for `'E'` matches right `(1, 2) = 'E'`, which advances `index` to `4 === word.length` and returns `true`. As the stack unwinds, every `'#'` is restored back to its original letter. By contrast, searching `"CARAC"` fails because `(0, 1)` is masked as `'#'` when `'R'` tries stepping back onto it.

**Complexity**: `O(m * n * 3^L)` / `O(L)` — From each of the m * n starting cells, after the first step at most 3 unvisited directions remain (never stepping immediately back), giving O(m * n * 3^L) time where L is `word.length`. In-place marking avoids a visited table, leaving O(L) recursion stack space.

## Verified 6-Language Solutions

<details open>
<summary><b>Python</b></summary>

```python
def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])

    def dfs(r: int, c: int, index: int) -> bool:
        if index == len(word):
            return True
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[index]:
            return False

        saved = board[r][c]
        board[r][c] = "#"

        found = (
            dfs(r - 1, c, index + 1)
            or dfs(r + 1, c, index + 1)
            or dfs(r, c - 1, index + 1)
            or dfs(r, c + 1, index + 1)
        )

        board[r][c] = saved
        return found

    for r in range(rows):
        for c in range(cols):
            if board[r][c] == word[0] and dfs(r, c, 0):
                return True
    return False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function exist(board, word) {
  const rows = board.length;
  const cols = board[0].length;

  function dfs(r, c, index) {
    if (index === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[index]) {
      return false;
    }

    const saved = board[r][c];
    board[r][c] = "#";

    const found =
      dfs(r - 1, c, index + 1) ||
      dfs(r + 1, c, index + 1) ||
      dfs(r, c - 1, index + 1) ||
      dfs(r, c + 1, index + 1);

    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === word[0] && dfs(r, c, 0)) {
        return true;
      }
    }
  }
  return false;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function exist(board: string[][], word: string): boolean {
  const rows = board.length;
  const cols = board[0].length;

  function dfs(r: number, c: number, index: number): boolean {
    if (index === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[index]) {
      return false;
    }

    const saved = board[r][c];
    board[r][c] = "#";

    const found =
      dfs(r - 1, c, index + 1) ||
      dfs(r + 1, c, index + 1) ||
      dfs(r, c - 1, index + 1) ||
      dfs(r, c + 1, index + 1);

    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === word[0] && dfs(r, c, 0)) {
        return true;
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
class Solution {
    public boolean exist(char[][] board, String word) {
        int rows = board.length;
        int cols = board[0].length;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (board[r][c] == word.charAt(0) && dfs(board, word, r, c, 0)) {
                    return true;
                }
            }
        }
        return false;
    }

    private boolean dfs(char[][] board, String word, int r, int c, int index) {
        if (index == word.length()) return true;
        if (
            r < 0 || r >= board.length ||
            c < 0 || c >= board[0].length ||
            board[r][c] != word.charAt(index)
        ) {
            return false;
        }

        char saved = board[r][c];
        board[r][c] = '#';

        boolean found =
            dfs(board, word, r - 1, c, index + 1) ||
            dfs(board, word, r + 1, c, index + 1) ||
            dfs(board, word, r, c - 1, index + 1) ||
            dfs(board, word, r, c + 1, index + 1);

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
using namespace std;

class Solution {
public:
    bool exist(vector<vector<char>>& board, const string& word) {
        int rows = static_cast<int>(board.size());
        int cols = static_cast<int>(board[0].size());

        for (int r = 0; r < rows; ++r) {
            for (int c = 0; c < cols; ++c) {
                if (board[r][c] == word[0] && dfs(board, word, r, c, 0)) {
                    return true;
                }
            }
        }
        return false;
    }

private:
    bool dfs(vector<vector<char>>& board, const string& word, int r, int c, size_t index) {
        if (index == word.size()) return true;
        if (r < 0 || r >= static_cast<int>(board.size()) ||
            c < 0 || c >= static_cast<int>(board[0].size()) ||
            board[r][c] != word[index]) {
            return false;
        }

        char saved = board[r][c];
        board[r][c] = '#';

        bool found =
            dfs(board, word, r - 1, c, index + 1) ||
            dfs(board, word, r + 1, c, index + 1) ||
            dfs(board, word, r, c - 1, index + 1) ||
            dfs(board, word, r, c + 1, index + 1);

        board[r][c] = saved;
        return found;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

func exist(board [][]byte, word string) bool {
	rows, cols := len(board), len(board[0])

	var dfs func(r, c, index int) bool
	dfs = func(r, c, index int) bool {
		if index == len(word) {
			return true
		}
		if r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] != word[index] {
			return false
		}

		saved := board[r][c]
		board[r][c] = '#'

		found := dfs(r-1, c, index+1) ||
			dfs(r+1, c, index+1) ||
			dfs(r, c-1, index+1) ||
			dfs(r, c+1, index+1)

		board[r][c] = saved
		return found
	}

	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if board[r][c] == word[0] && dfs(r, c, 0) {
				return true
			}
		}
	}
	return false
}
```

</details>

## Interview Follow-Ups & FAQ

**Q: What practical pruning speeds up worst-case boards like all `'A'`s searching for `'AAAAAB'`?**

Two quick pre-checks work wonders: first, return `false` immediately if any letter in `word` appears more times than on the board; second, reverse `word` before searching whenever its last character is rarer on the board than its first character.

**Q: If asked to search thousands of words on the same board (Word Search II), should we run this function per word?**

Running this search separately per word is far too slow. Instead, insert all dictionary words into a Trie (Problem 208) and run a single unified DFS on the board that walks the Trie in parallel, pruning immediately whenever a prefix does not exist.

---
> Original Educational Guide independently authored by Algorithm Nav — not affiliated with LeetCode.
