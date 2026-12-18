# Tower of Hanoi (汉诺塔问题)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Tower of Hanoi moves n disks of strictly decreasing size from a source peg to a destination peg using one auxiliary peg, moving only one top disk at a time and never placing a larger disk onto a smaller one.

Its signature surprise is a sharp time-space contrast: three tiny lines of recursion produce the provably optimal 2^n - 1 moves (O(2^n) time), yet peak call-stack depth never exceeds n frames (O(n) space).

Its structure shows up in multi-generation backup rotation schemes, constrained system migrations, and AI planning benchmarks. The key beginner intuition is to treat the top n - 1 disks as one single black-box mini-tower rather than tracing individual moves by hand.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(2ⁿ)` | `O(n)` | `O(2ⁿ)` |

![Tower of Hanoi Whiteboard Diagram](../../../../assets/whiteboard/towerOfHanoi-en.jpg)

## Three Pegs and a Stack of Disks

Picture three vertical pegs labeled `A`, `B`, and `C`. Peg `A` holds a stack of `n` disks sorted from largest at the bottom (disk `n`) to smallest on top (disk `1`). Your mission is to transfer the entire tower to peg `C` under two unbreakable rules: move only one top disk per step, and never rest a larger disk on top of a smaller disk.

With 2 disks, anyone can solve it in 3 moves. Push `n` up to 4 or 5 while trying to plan individual moves forward in your head, and the choices tangle almost instantly.

## Why Every Tower Size Needs Only Three Steps

Apply the **Recursive Leap of Faith** from [Recursion & Call Stack](https://algo.codefather.cn/en/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and the entire puzzle collapses to three lines.

Focus exclusively on the giant bottom disk (disk `n`), treating the `n - 1` smaller disks above it as one indivisible mini-tower:

1. Move the top `n - 1` mini-tower from `src` (`A`) to `aux` (`B`) using `dst` (`C`) as temporary storage—trust the recursive contract to handle how.
2. Move disk `n` directly from `src` (`A`) to `dst` (`C`) in one guaranteed-legal step.
3. Move the `n - 1` mini-tower from `aux` (`B`) onto `dst` (`C`) using `src` (`A`) as helper.

When `n === 1`, simply move disk `1` directly from `src` to `dst` and return.

**Whether you have 3 disks or 30, Tower of Hanoi reduces to the same three-line contract: clear the top n - 1, move the base disk, and restore the top n - 1.**

## Complete 7-Step Trace for Three Disks

Walk through `n = 3` from `A` to `C` (stacks printed bottom → top) to verify every rule stays intact:

| Move | Action | Peg `A` | Peg `B` | Peg `C` | Recursive Phase |
| --- | --- | --- | --- | --- | --- |
| Start | Initial state | `[3, 2, 1]` | `[]` | `[]` | Goal: 3 disks `A → C` |
| 1 | Disk `1`: `A → C` | `[3, 2]` | `[]` | `[1]` | Phase 1: 2 disks `A → B` |
| 2 | Disk `2`: `A → B` | `[3]` | `[2]` | `[1]` | Phase 1: 2 disks `A → B` |
| 3 | Disk `1`: `C → B` | `[3]` | `[2, 1]` | `[]` | Phase 1 complete |
| 4 | Disk `3`: `A → C` | `[]` | `[2, 1]` | `[3]` | Phase 2: Largest disk lands |
| 5 | Disk `1`: `B → A` | `[1]` | `[2]` | `[3]` | Phase 3: 2 disks `B → C` |
| 6 | Disk `2`: `B → C` | `[1]` | `[]` | `[3, 2]` | Phase 3: 2 disks `B → C` |
| 7 | Disk `1`: `A → C` | `[]` | `[]` | `[3, 2, 1]` | Phase 3 complete |

Notice the crystal symmetry around Move 4: 3 moves clear `[2, 1]` onto `B`, Move 4 locks disk `3` onto `C`, and 3 mirror moves stack `[2, 1]` back onto `C`.

## Exponential Time vs. Linear Stack Space

Let $T(n)$ denote the minimum number of moves for $n$ disks. From the three-step decomposition:

![3-disk Hanoi recursion tree showing 7 total moves yet peak live call-stack depth of only 3](../../../../assets/whiteboard/towerOfHanoi-3disk-tree-en.jpg)

$$T(n) = 2T(n - 1) + 1, \quad T(1) = 1$$

Adding 1 to both sides reveals a clean geometric doubling $T(n) + 1 = 2(T(n - 1) + 1)$, yielding the exact closed form:

$$T(n) = 2^n - 1$$

This is also a **provable lower bound**: before disk $n$ can move at all, every smaller disk must legally assemble on one helper peg (at least $T(n - 1)$ moves); disk $n$ needs at least 1 move; and restoring the smaller stack costs at least $T(n - 1)$ more moves. That gives a vivid feel for exponential growth: 3 disks need 7 moves, 20 disks pass 1 million, and 64 disks demand $2^{64} - 1 \approx 1.84 \times 10^{19}$ moves—over 580 billion years at one move per second.

Yet here lies a classic interview trick question: **if time is $O(2^n)$, is space also $O(2^n)$?**

**No—auxiliary space is strictly $O(n)$!** Even though the recursion tree contains $2^n - 1$ calls in total, the left subtree finishes and unwinds completely before the right subtree reuses the exact same stack memory. At any instant, at most $n$ stack frames exist simultaneously.

| Dimension | Bound | Reason |
| --- | --- | --- |
| Exact Moves | $2^n - 1$ | Doubling recurrence $T(n) = 2T(n-1) + 1$ |
| Time Complexity | $O(2^n)$ | Strict lower bound for outputting every move |
| Space Complexity | $O(n)$ | Left and right subtrees reuse the call stack serially; max depth is $n$ |
| Move Legality Check | $O(1)$ | Inspect only top disk of source and target pegs |

## The Hidden Binary and Gray Code Pattern

Inspect the disk IDs moved across the 7 steps above: `1, 2, 1, 3, 1, 2, 1`. Now write step numbers `1` through `7` in binary: `001, 010, 011, 100, 101, 110, 111`. The 1-based position of the rightmost `1` bit (`lowbit`, see [Bit Manipulation](https://algo.codefather.cn/en/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)) is `1, 2, 1, 3, 1, 2, 1`—an exact match!

![Lowest set bit (lowbit) of binary step numbers 1..7 directly selecting disk 1, 2, 1, 3, 1, 2, 1](../../../../assets/whiteboard/towerOfHanoi-binary-gray-en.jpg)

Every single move corresponds to flipping exactly one bit along a **Gray Code** sequence. Even more delightfully, every odd move always shifts disk `1` in a fixed cyclic direction, while every even move has **only one legal move** available between the remaining two pegs.

## Four Real-World Engineering Applications

In **multi-generation data backup rotation**, the classic Tower of Hanoi backup scheme cycles through media sets using disk numbers `1, 2, 1, 3, 1, 2, 1, 4...` so disk `k` rotates every $2^k$ days—letting just 5 backup tapes retain dense recent snapshots alongside 16 days of historical reach.

In **constrained state migrations**, orchestrators moving ordered database replicas or dependent services through temporary staging clusters mirror the exact auxiliary-slot transfer discipline of Hanoi.

In **AI planning and LLM reasoning benchmarks**, variable-disk Tower of Hanoi serves as a clean testbed for symbolic planners (STRIPS/PDDL) and modern language models to measure long-horizon subgoal decomposition without violating constraints.

In **compiler and runtime engineering**, translating a two-branch recursive function like Hanoi into an explicit heap [Stack](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) state machine is the canonical exercise for manual recursion elimination.

## Tower of Hanoi vs. Naive Fibonacci Recursion

Both Hanoi and naive [Fibonacci](https://algo.codefather.cn/en/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) expand into $O(2^n)$ binary recursion trees, so why does memoization crush Fibonacci to $O(n)$ while failing to compress Hanoi's move list? Fibonacci only returns a single reusable integer for identical inputs, whereas printing Hanoi's complete sequence requires executing $2^n - 1$ distinct ordered peg transfers—the output itself has size $\Theta(2^n)$.

## Build Standard Recursive Hanoi, Then Convert to an Explicit Stack

Let's implement Hanoi twice: first with the classic three-line recursion paired with a live rule-checking peg simulator, then with an explicit stack that eliminates system recursion altogether.

![Pushing subtasks 3, 2, 1 in reverse order onto an explicit LIFO stack to match recursive execution](../../../../assets/whiteboard/towerOfHanoi-explicit-stack-en.jpg)

### 1. Recursive Hanoi With Live Rule Verification

Keep the signature fixed as `move(n, src, aux, dst)`: swap `aux` and `dst` on the first recursive call, transfer disk `n` from `src` to `dst`, then swap `src` and `aux` on the second call.

#### 💻 Recursive Tower of Hanoi With Live Peg Rule Simulator

<details open>
<summary><b>Python</b></summary>

```python
def solve_hanoi_recursive(n: int) -> list[tuple[int, str, str]]:
    moves: list[tuple[int, str, str]] = []

    def hanoi(count: int, src: str, aux: str, dst: str) -> None:
        if count <= 0:
            return
        if count == 1:
            moves.append((1, src, dst))
            return
        hanoi(count - 1, src, dst, aux)
        moves.append((count, src, dst))
        hanoi(count - 1, aux, src, dst)

    hanoi(n, "A", "B", "C")
    return moves
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function solveHanoiRecursive(n) {
  const pegs = { A: [], B: [], C: [] };
  for (let d = n; d >= 1; d--) pegs.A.push(d);
  const moves = [];

  function moveDisk(from, to) {
    const disk = pegs[from].pop();
    const topTarget = pegs[to][pegs[to].length - 1];
    // 铁律校验：大盘绝不允许压在小盘上面
    if (topTarget !== undefined && topTarget < disk) {
      throw new Error("违规移动：大盘 " + disk + " 不能压在小盘 " + topTarget + " 上");
    }
    pegs[to].push(disk);
    moves.push("盘 " + disk + ": " + from + " -> " + to);
  }

  // 把 n 个盘子从 src 借助 aux 移动到 dst
  function hanoi(count, src, aux, dst) {
    if (count === 0) return;
    if (count === 1) {
      moveDisk(src, dst);
      return;
    }
    hanoi(count - 1, src, dst, aux);
    moveDisk(src, dst);
    hanoi(count - 1, aux, src, dst);
  }

  hanoi(n, "A", "B", "C");
  return { moves, pegs };
}

const r3 = solveHanoiRecursive(3);
const r5 = solveHanoiRecursive(5);
console.log("3 盘完整步骤 (" + r3.moves.length + " 步):");
console.log(r3.moves.join(" | "));
console.log("5 盘总步数:", r5.moves.length, "终点 C 柱:", JSON.stringify(r5.pegs.C));

const ok =
  r3.moves.length === 7 &&
  JSON.stringify(r3.pegs.C) === "[3,2,1]" &&
  r3.pegs.A.length === 0 &&
  r5.moves.length === 31 &&
  JSON.stringify(r5.pegs.C) === "[5,4,3,2,1]";
console.log(ok ? "✅ 递归版汉诺塔与规则模拟校验全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface HanoiMove {
  disk: number;
  from: string;
  to: string;
}

export function solveHanoiRecursive(n: number): HanoiMove[] {
  const moves: HanoiMove[] = [];
  const hanoi = (count: number, src: string, aux: string, dst: string): void => {
    if (count <= 0) return;
    if (count === 1) {
      moves.push({ disk: 1, from: src, to: dst });
      return;
    }
    hanoi(count - 1, src, dst, aux);
    moves.push({ disk: count, from: src, to: dst });
    hanoi(count - 1, aux, src, dst);
  };
  hanoi(n, "A", "B", "C");
  return moves;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class TowerOfHanoiRecursive {
    public static List<String> solve(int n) {
        List<String> moves = new ArrayList<>();
        hanoi(n, 'A', 'B', 'C', moves);
        return moves;
    }

    private static void hanoi(int n, char src, char aux, char dst, List<String> moves) {
        if (n <= 0) return;
        if (n == 1) {
            moves.add("1:" + src + "->" + dst);
            return;
        }
        hanoi(n - 1, src, dst, aux, moves);
        moves.add(n + ":" + src + "->" + dst);
        hanoi(n - 1, aux, src, dst, moves);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

void hanoiRec(int n, char src, char aux, char dst, std::vector<std::string>& moves) {
    if (n <= 0) return;
    if (n == 1) {
        moves.push_back(std::string("1:") + src + "->" + dst);
        return;
    }
    hanoiRec(n - 1, src, dst, aux, moves);
    moves.push_back(std::to_string(n) + ":" + src + "->" + dst);
    hanoiRec(n - 1, aux, src, dst, moves);
}

std::vector<std::string> solveHanoiRecursive(int n) {
    std::vector<std::string> moves;
    hanoiRec(n, 'A', 'B', 'C', moves);
    return moves;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package recursion

import "fmt"

func SolveHanoiRecursive(n int) []string {
	var moves []string
	var hanoi func(int, string, string, string)
	hanoi = func(count int, src, aux, dst string) {
		if count <= 0 {
			return
		}
		if count == 1 {
			moves = append(moves, fmt.Sprintf("1:%s->%s", src, dst))
			return
		}
		hanoi(count-1, src, dst, aux)
		moves = append(moves, fmt.Sprintf("%d:%s->%s", count, src, dst))
		hanoi(count-1, aux, src, dst)
	}
	hanoi(n, "A", "B", "C")
	return moves
}
```

</details>


### 2. Zero-Recursion Iterative Hanoi With an Explicit Stack

Because a stack pops in Last-In First-Out order, pushing the three sub-tasks in **reverse order**—task 3 (`n - 1: aux -> dst`), task 2 (`1: src -> dst`), then task 1 (`n - 1: src -> aux`)—reproduces the exact same move sequence with zero call-stack frames.

#### 💻 Explicit-Stack Iterative Tower of Hanoi (Zero Recursion)

<details open>
<summary><b>Python</b></summary>

```python
def solve_hanoi_iterative(n: int) -> list[tuple[int, str, str]]:
    if n <= 0:
        return []
    moves: list[tuple[int, str, str]] = []
    # (count, disk, src, aux, dst, is_direct)
    stack: list[tuple[int, int, str, str, str, bool]] = [(n, n, "A", "B", "C", False)]
    while stack:
        count, disk, src, aux, dst, is_direct = stack.pop()
        if is_direct or count == 1:
            moves.append((disk, src, dst))
            continue
        # 按 LIFO 逆序压入三个子任务
        stack.append((count - 1, count - 1, aux, src, dst, False))
        stack.append((1, count, src, aux, dst, True))
        stack.append((count - 1, count - 1, src, dst, aux, False))
    return moves
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 用显式数组栈模拟递归调用帧：按 LIFO 逆序压入三个子任务
function solveHanoiIterative(n) {
  if (n <= 0) return [];
  const moves = [];
  // 每帧记录 { count, disk, src, aux, dst, isDirect }
  const stack = [{ count: n, disk: n, src: "A", aux: "B", dst: "C", isDirect: false }];

  while (stack.length > 0) {
    const task = stack.pop();
    if (task.isDirect || task.count === 1) {
      moves.push(task.disk + ":" + task.src + "->" + task.dst);
      continue;
    }
    // 逆序压栈：先压任务 3，再压任务 2（单盘直移），栈顶压任务 1
    stack.push({
      count: task.count - 1,
      disk: task.count - 1,
      src: task.aux,
      aux: task.src,
      dst: task.dst,
      isDirect: false,
    });
    stack.push({
      count: 1,
      disk: task.count,
      src: task.src,
      aux: task.aux,
      dst: task.dst,
      isDirect: true,
    });
    stack.push({
      count: task.count - 1,
      disk: task.count - 1,
      src: task.src,
      aux: task.dst,
      dst: task.aux,
      isDirect: false,
    });
  }
  return moves;
}

// 递归参照版用于逐项比对等价性
function refRecursive(n, src = "A", aux = "B", dst = "C", out = []) {
  if (n <= 0) return out;
  if (n === 1) {
    out.push("1:" + src + "->" + dst);
    return out;
  }
  refRecursive(n - 1, src, dst, aux, out);
  out.push(n + ":" + src + "->" + dst);
  refRecursive(n - 1, aux, src, dst, out);
  return out;
}

const iter4 = solveHanoiIterative(4);
const rec4 = refRecursive(4);
console.log("4 盘显式栈步数:", iter4.length, "前 5 步:", iter4.slice(0, 5).join(", "));

const ok =
  iter4.length === 15 &&
  JSON.stringify(iter4) === JSON.stringify(rec4) &&
  solveHanoiIterative(1).length === 1;
console.log(ok ? "✅ 显式栈迭代版与递归版逐项完全一致" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface HanoiTask {
  count: number;
  disk: number;
  src: string;
  aux: string;
  dst: string;
  isDirect: boolean;
}

export function solveHanoiIterative(n: number): string[] {
  if (n <= 0) return [];
  const moves: string[] = [];
  const stack: HanoiTask[] = [{ count: n, disk: n, src: "A", aux: "B", dst: "C", isDirect: false }];
  while (stack.length > 0) {
    const t = stack.pop()!;
    if (t.isDirect || t.count === 1) {
      moves.push(t.disk + ":" + t.src + "->" + t.dst);
      continue;
    }
    stack.push({ count: t.count - 1, disk: t.count - 1, src: t.aux, aux: t.src, dst: t.dst, isDirect: false });
    stack.push({ count: 1, disk: t.count, src: t.src, aux: t.aux, dst: t.dst, isDirect: true });
    stack.push({ count: t.count - 1, disk: t.count - 1, src: t.src, aux: t.dst, dst: t.aux, isDirect: false });
  }
  return moves;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

public class TowerOfHanoiIterative {
    static class Task {
        int count, disk;
        char src, aux, dst;
        boolean direct;
        Task(int c, int d, char s, char a, char t, boolean dir) {
            count = c; disk = d; src = s; aux = a; dst = t; direct = dir;
        }
    }

    public static List<String> solve(int n) {
        List<String> moves = new ArrayList<>();
        if (n <= 0) return moves;
        Deque<Task> stack = new ArrayDeque<>();
        stack.push(new Task(n, n, 'A', 'B', 'C', false));
        while (!stack.isEmpty()) {
            Task t = stack.pop();
            if (t.direct || t.count == 1) {
                moves.add(t.disk + ":" + t.src + "->" + t.dst);
                continue;
            }
            stack.push(new Task(t.count - 1, t.count - 1, t.aux, t.src, t.dst, false));
            stack.push(new Task(1, t.count, t.src, t.aux, t.dst, true));
            stack.push(new Task(t.count - 1, t.count - 1, t.src, t.dst, t.aux, false));
        }
        return moves;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>
#include <string>
#include <vector>

struct HanoiTask {
    int count;
    int disk;
    char src, aux, dst;
    bool direct;
};

std::vector<std::string> solveHanoiIterative(int n) {
    std::vector<std::string> moves;
    if (n <= 0) return moves;
    std::stack<HanoiTask> st;
    st.push({n, n, 'A', 'B', 'C', false});
    while (!st.empty()) {
        HanoiTask t = st.top();
        st.pop();
        if (t.direct || t.count == 1) {
            moves.push_back(std::to_string(t.disk) + ":" + t.src + "->" + t.dst);
            continue;
        }
        st.push({t.count - 1, t.count - 1, t.aux, t.src, t.dst, false});
        st.push({1, t.count, t.src, t.aux, t.dst, true});
        st.push({t.count - 1, t.count - 1, t.src, t.dst, t.aux, false});
    }
    return moves;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package recursion

import "fmt"

type hanoiTask struct {
	count, disk   int
	src, aux, dst string
	direct        bool
}

func SolveHanoiIterative(n int) []string {
	if n <= 0 {
		return nil
	}
	var moves []string
	stack := []hanoiTask{{count: n, disk: n, src: "A", aux: "B", dst: "C"}}
	for len(stack) > 0 {
		t := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		if t.direct || t.count == 1 {
			moves = append(moves, fmt.Sprintf("%d:%s->%s", t.disk, t.src, t.dst))
			continue
		}
		stack = append(stack,
			hanoiTask{count: t.count - 1, disk: t.count - 1, src: t.aux, aux: t.src, dst: t.dst},
			hanoiTask{count: 1, disk: t.count, src: t.src, aux: t.aux, dst: t.dst, direct: true},
			hanoiTask{count: t.count - 1, disk: t.count - 1, src: t.src, aux: t.dst, dst: t.aux},
		)
	}
	return moves
}
```

</details>


## Classic Variants of Tower of Hanoi

Adding a fourth peg creates **Reve's Puzzle (Frame-Stewart algorithm)**: splitting the stack at an optimal threshold `k` slashes 64-disk moves from $1.84 \times 10^{19}$ down to just `18,433` moves ($O(2^{\sqrt{2n}})$). Restricting moves to adjacent pegs only (no direct `A ↔ C` jump) pushes the minimum to $3^n - 1$. Finally, Gray Code bit arithmetic computes the exact $k$-th move of a 50-disk tower in $O(1)$ without simulating prior steps.

## What to Learn Next

1. Revisit [Divide and Conquer](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Stack](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to carry explicit-stack conversion into iterative tree traversals.
2. Tackle [Maximum Subarray (D&C)](https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Closest Pair of Points](https://algo.codefather.cn/en/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for crossing-split divide-and-conquer mastery.
3. Practice recursive decision trees and nested stacks on [Generate Parentheses](https://algo.codefather.cn/en/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Subsets](https://algo.codefather.cn/en/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Decode String](https://algo.codefather.cn/en/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#89 Gray Code](https://leetcode.com/problems/gray-code/) (Medium)
- [#779 K-th Symbol in Grammar](https://leetcode.com/problems/k-th-symbol-in-grammar/) (Medium)
- [#22 Generate Parentheses](https://leetcode.com/problems/generate-parentheses/) (Medium)
- [#394 Decode String](https://leetcode.com/problems/decode-string/) (Medium)

## Frequently Asked Questions

**Q: What is the minimum number of moves for n disks in Tower of Hanoi, and how is it derived?**

It requires exactly 2^n - 1 moves. Moving disk n requires clearing n - 1 disks (T(n - 1)), moving disk n (1), and restoring n - 1 disks (T(n - 1)), giving T(n) = 2T(n - 1) + 1 with T(1) = 1, which solves to 2^n - 1.

**Q: Why is Tower of Hanoi's space complexity O(n) even though its time complexity is O(2^n)?**

Time counts cumulative operations across the whole run, whereas space measures peak simultaneous memory. Because the first recursive call finishes and pops its frames before the second call begins, live stack depth never exceeds n.

**Q: How can you solve Tower of Hanoi iteratively without recursion?**

There are two classic approaches: (1) simulate the call stack with an explicit heap stack pushing subtasks in reverse order, or (2) alternate odd/even moves—on odd moves shift disk 1 cyclically (A→C→B if n is odd, A→B→C if even), and on even moves perform the sole legal move between the other two pegs.

**Q: How is Tower of Hanoi connected to binary Gray Code?**

In step k (1 to 2^n - 1), the position of the lowest set bit of k directly identifies which disk moves—matching the single bit flipped at step k of an n-bit Gray Code.

**Q: How much faster does Tower of Hanoi become with 4 pegs instead of 3?**

Dramatically faster: using the Frame-Stewart algorithm, 64 disks plummet from 1.84 × 10^19 moves on 3 pegs down to just 18,433 moves on 4 pegs—sub-exponential O(2^sqrt(2n)).

**Q: How can I avoid mixing up the src, aux, and dst peg arguments when coding Hanoi?**

Read the signature aloud as 'move n disks from src, using aux, to dst'. Call 1 moves n - 1 from src to aux using dst -> (n - 1, src, dst, aux). Call 2 moves n - 1 from aux to dst using src -> (n - 1, aux, src, dst).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
