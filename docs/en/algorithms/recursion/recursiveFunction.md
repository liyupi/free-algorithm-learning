# Recursion & Call Stack (递归思维与调用栈)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Recursion solves a problem by having a function call itself on smaller instances of the exact same structure until it reaches a simple base case. Every nested call pushes a dedicated stack frame onto the system call stack, and once the base case returns, frames unwind one by one to assemble the final answer.

Its core strength is expressive clarity on naturally self-similar structures like trees, graphs, and nested syntax; its main risks are stack overflow from missing or deep base cases and exponential slowdowns when subproblems overlap without caching.

Directory crawlers, compiler parsers, nested comment threads, and recursive SQL queries rely on it every day. The #1 intuition for beginners is the recursive leap of faith: lock down the base case, shrinking subproblem, and single-layer contract instead of trying to mentally unroll ten levels at once.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(n)` | `O(n)` | `O(n)` |

![Recursion & Call Stack Whiteboard Diagram](../../../../assets/whiteboard/recursiveFunction-en.jpg)

## Finding Your Cinema Row Without Standing Up

Imagine walking into a pitch-dark movie theater and losing track of which row you are sitting in. Too lazy to walk all the way to the aisle, you tap the person in front of you and ask, "Which row are you in?" They cannot see either, so they tap the person ahead of them—all the way down to Row 1.

The person in Row 1 has nobody in front of them, so they immediately answer "1." Row 2 adds 1 and replies "2," Row 3 adds 1 and replies "3," and seconds later the exact row number ripples straight back to you.

That outward-and-return journey is **Recursion** in a nutshell. Asking forward shrinks the problem one step at a time until a trivial **base case** responds directly; passing answers backward unwinds every waiting question to produce the final result.

## Three Elements That Make Recursion Click

Many beginners get dizzy because they try to mentally unroll ten levels of nested function calls like peeling an onion. Stop doing that. Instead, practice the **Recursive Leap of Faith**: design the current frame cleanly and trust the recursive call to honor its contract on smaller inputs. Every sound recursive function rests on three pillars.

First, define a crystal-clear **function contract** stating exact inputs and outputs. For `rowNumber(seat)`, the contract promises to return the true row number of any given seat. Inside the body, you treat `rowNumber(frontSeat)` as an already-correct black box without tracing deeper.

Second, guard an unmistakable **Base Case**. Just like Row 1 stops the chain of questions, your code needs a smallest valid input that returns immediately without recursing. Missing or unreachable base cases trigger runaway infinite recursion and crash the program in milliseconds.

Third, enforce **single-layer transition and strict progress**. Combine the smaller subproblem's return value with the current layer's work (`1 + rowNumber(frontSeat)`), and guarantee that every recursive argument moves strictly closer to the base case. Passing `n` unchanged instead of `n - 1` breaks convergence and blows the stack.

**Mastering recursion is never about tracing ten layers in your head—it is about writing one airtight layer plus a solid base case and trusting the contract.**

## Inside the Call Stack and Stack Frames

Recursion feels magical only until you peek at the **Call Stack** managed by the runtime (review [Stack](https://algo.codefather.cn/en/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) if LIFO ordering feels rusty). Each function invocation pushes a brand-new **Stack Frame** containing its own parameters, local variables, and the return address telling the CPU where to resume once the child call finishes.

![Call stack frames pushing down to f(1) and popping back with 1 -> 2 -> 6 -> 24 for factorial(4)](../../../../assets/whiteboard/recursiveFunction-stack-frames-en.jpg)

Trace `factorial(4)` frame by frame to watch the stack grow and unwind:

| Phase | Action | Active Depth | Call Stack (Bottom → Top) | Return Flow |
| --- | --- | --- | --- | --- |
| Push 1 | Call `f(4)`, pauses for `f(3)` | 1 | `[f(4)]` | Waiting |
| Push 2 | Call `f(3)`, pauses for `f(2)` | 2 | `[f(4), f(3)]` | Waiting |
| Push 3 | Call `f(2)`, pauses for `f(1)` | 3 | `[f(4), f(3), f(2)]` | Waiting |
| Base Case | Call `f(1)`, hits `n <= 1` | 4 | `[f(4), f(3), f(2), f(1)]` | Returns `1` |
| Pop 1 | `f(1)` pops; `f(2)` computes `2 * 1` | 3 | `[f(4), f(3), f(2)]` | Returns `2` |
| Pop 2 | `f(2)` pops; `f(3)` computes `3 * 2` | 2 | `[f(4), f(3)]` | Returns `6` |
| Pop 3 | `f(3)` pops; `f(4)` computes `4 * 6` | 1 | `[f(4)]` | Final answer `24` |

This trace exposes two realities immediately. First, recursion always carries hidden space complexity of **$O(\text{max depth})$** for active stack frames, even if you allocate zero arrays. Second, thread call stacks are tiny—typically 1–8 MB. Python caps recursion depth at `1000` by default, and JavaScript V8 throws `RangeError: Maximum call stack size exceeded` around ~10,000 frames. Running raw linear recursion on a 100,000-node linked list or skewed tree will crash production services.

## Overlapping Subproblems and the Tail-Recursion Myth

Once basic recursion makes sense, two major traps separate hobby code from engineering mastery.

![Overlapping fib(5) recursion tree pruned from exponential duplicate subtrees to O(n) via memoization](../../../../assets/whiteboard/recursiveFunction-overlap-tree-en.jpg)

The first trap is **overlapping subproblems**. Writing naive `fib(n) = fib(n - 1) + fib(n - 2)` (see [Fibonacci & DP Intro](https://algo.codefather.cn/en/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)) looks clean, yet recomputes `fib(3)`, `fib(2)`, and smaller branches exponentially many times in $O(2^n)$. Adding a lookup table (**Memoization**) caches each subproblem the first time it is solved and returns cached hits in $O(1)$, collapsing runtime straight down to $O(n)$.

The second trap is assuming **Tail Recursion** automatically prevents stack overflow. A tail-recursive function makes its recursive call as the very final operation, passing accumulated state forward (`return factTail(n - 1, n * acc)`) so the current frame is no longer needed. In theory, **Tail Call Optimization (TCO)** reuses the single frame in $O(1)$ space. In reality, while C/C++ (`-O2`), Scheme, and Erlang perform TCO, **Python, Java JVM, Go, and mainstream V8 JavaScript engines do NOT enable TCO**. Whenever depth can grow large in production, rewrite to an explicit loop or heap-allocated stack.

| Recursion Pattern | Classic Example | Time | Space (Incl. Stack) | Engineering Note |
| --- | --- | --- | --- | --- |
| Single-branch linear | Factorial, reverse linked list | $O(n)$ | $O(n)$ | Risk of stack overflow for large $n$ |
| Balanced halving | Binary search, fast power | $O(\log n)$ | $O(\log n)$ | Only ~30 frames for $10^9$ items |
| Naive overlapping tree | Uncached `fib(n)` | $O(2^n)$ | $O(n)$ | Massive recomputation; add memoization |
| Memoized recursion | Cached `fib(n)`, tree DP | $O(n)$ | $O(n)$ | Clean recursive readability + linear speed |
| Iterative / explicit stack | Rolling variables, manual stack | $O(n)$ | $O(1)$ or $O(d)$ | Uses abundant heap RAM; never blows call stack |

## Four Real-World Engineering Uses of Recursion

Recursion is far more than a textbook puzzle—it powers core layers of modern infrastructure.

In **filesystem crawlers and frontend bundlers**, commands like `find` / `du` and module graph scanners inside Vite or Webpack traverse arbitrarily deep folder trees. A ten-line recursive walker handles arbitrary nesting naturally without hand-coding directory state machines.

In **compilers, parsers, and UI trees**, JSON documents, HTML DOM nodes, and parenthesized math expressions follow recursive grammars. Recursive-descent parsers mirror those grammar rules directly to construct Abstract Syntax Trees (ASTs). Notably, React originally reconciled Virtual DOM trees recursively until large UI trees blocked the main thread—prompting React Fiber to convert that recursion into an interruptible linked-list loop.

In **nested comments, permissions, and org charts**, threaded discussions and multi-level navigation menus render via recursive UI components while backend services aggregate subtree headcounts or permissions in one bottom-up pass.

In **databases and distributed tracing**, SQL engines (MySQL 8+, PostgreSQL) offer `WITH RECURSIVE` Common Table Expressions to query Bills of Materials (BOM) and manager hierarchies, while observability platforms assemble nested microservice span trees recursively.

## Recursion vs. Iteration, DFS, and Backtracking

Any recursive algorithm can be transformed into an iterative loop (with an explicit heap stack if needed), and vice versa. Prefer simple iteration for flat linear passes over arrays; prefer recursion on hierarchical trees or nested structures when maximum depth is safely bounded.

Also keep recursion distinct from search strategies. Recursion is an **implementation mechanism**, whereas [Depth-First Search (DFS)](https://algo.codefather.cn/en/algorithms/graph/dfs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) is a **traversal strategy** that typically marks visited graph nodes permanently. Backtracking adds an explicit undo step when returning up a branch so choices can be reused across sibling paths—read [DFS vs. Backtracking](https://algo.codefather.cn/en/compare/dfs-vs-backtracking?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for side-by-side rules.

## Build a Call-Stack Tracer, Then Upgrade to Memoization and Iteration

Let's move from intuition to runnable code in two progressive labs: first watch real stack frames push and pop, then crush exponential blowup with memoization and zero-stack iteration.

![Deep call stack overflowing 1-8MB thread stack vs. O(1)-space iterative loop using constant variables](../../../../assets/whiteboard/recursiveFunction-tail-vs-stack-en.jpg)

### 1. Recursive Factorial and Nested Sum With Stack Trace

This lab pairs `factorialTrace` (which prints indented push/pop logs so you can see the exact stack lifecycle) with `sumNested`, which sums arbitrarily nested arrays cleanly. Switch across 6 languages or click **Run** on JavaScript to inspect the live trace.

#### 💻 Call-Stack Traced Factorial & Nested Array Sum

<details open>
<summary><b>Python</b></summary>

```python
from typing import Sequence, Union

NestedInt = Union[int, Sequence["NestedInt"]]

def factorial(n: int) -> int:
    if n < 0:
        raise ValueError("n must be non-negative")
    # 终止条件：0! 和 1! 均为 1
    if n <= 1:
        return 1
    return n * factorial(n - 1)

def sum_nested(items: Sequence[NestedInt]) -> int:
    total = 0
    for item in items:
        if isinstance(item, (list, tuple)):
            total += sum_nested(item)
        else:
            total += item
    return total
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 带缩进日志的阶乘递归：直观观察「压栈递进」与「弹栈返回」
function factorialTrace(n, depth = 0, logs = []) {
  if (n < 0) throw new Error("n 必须是非负整数");
  const indent = "  ".repeat(depth);
  logs.push(indent + "-> 进入 f(" + n + ")");

  // 终止条件（Base Case）：0! = 1, 1! = 1
  if (n <= 1) {
    logs.push(indent + "<- 触底返回 1");
    return 1;
  }

  const sub = factorialTrace(n - 1, depth + 1, logs);
  const ans = n * sub;
  logs.push(indent + "<- f(" + n + ") = " + n + " * " + sub + " = " + ans);
  return ans;
}

// 2. 任意深度嵌套数组求和：感受递归处理自相似结构的简洁威力
function sumNested(items) {
  let total = 0;
  for (const item of items) {
    if (Array.isArray(item)) {
      total += sumNested(item);
    } else {
      total += item;
    }
  }
  return total;
}

const logs = [];
const fact4 = factorialTrace(4, 0, logs);
console.log(logs.join("\n"));

const nested = [1, [2, [3, 4], 5], [[6]], []];
const nestedSum = sumNested(nested);
console.log("嵌套数组求和:", nestedSum);

const ok =
  factorialTrace(0) === 1 &&
  fact4 === 24 &&
  nestedSum === 21 &&
  sumNested([]) === 0;
console.log(ok ? "✅ 调用栈追踪与嵌套求和自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function factorial(n: number): number {
  if (n < 0) throw new Error("n must be non-negative");
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

type NestedNum = number | NestedNum[];

export function sumNested(items: NestedNum[]): number {
  let total = 0;
  for (const item of items) {
    total += Array.isArray(item) ? sumNested(item) : item;
  }
  return total;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.List;

public class RecursionBasics {
    public static long factorial(int n) {
        if (n < 0) throw new IllegalArgumentException("n must be >= 0");
        if (n <= 1) return 1L;
        return n * factorial(n - 1);
    }

    public static int sumNested(List<?> items) {
        int total = 0;
        for (Object item : items) {
            if (item instanceof List<?>) {
                total += sumNested((List<?>) item);
            } else if (item instanceof Integer) {
                total += (Integer) item;
            }
        }
        return total;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stdexcept>
#include <variant>
#include <vector>

long long factorial(int n) {
    if (n < 0) throw std::invalid_argument("n must be >= 0");
    if (n <= 1) return 1LL;
    return static_cast<long long>(n) * factorial(n - 1);
}

struct NestedItem {
    std::variant<int, std::vector<NestedItem>> data;
};

int sumNested(const std::vector<NestedItem>& items) {
    int total = 0;
    for (const auto& item : items) {
        if (std::holds_alternative<int>(item.data)) {
            total += std::get<int>(item.data);
        } else {
            total += sumNested(std::get<std::vector<NestedItem>>(item.data));
        }
    }
    return total;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package recursion

func Factorial(n int) int64 {
	if n <= 1 {
		return 1
	}
	return int64(n) * Factorial(n-1)
}

func SumNested(items []any) int {
	total := 0
	for _, item := range items {
		switch v := item.(type) {
		case int:
			total += v
		case []any:
			total += SumNested(v)
		}
	}
	return total
}
```

</details>


### 2. Upgrade From Exponential Recursion to Memoization and O(1) Iteration

Now compare three implementations of Climbing Stairs (1 or 2 steps per move): naive $O(2^n)$ recursion, top-down memoization in $O(n)$, and a bottom-up $O(1)$-space loop that handles arbitrarily large inputs without touching the call stack.

#### 💻 Climbing Stairs: Naive Recursion -> Memoization -> O(1) Iteration

<details open>
<summary><b>Python</b></summary>

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def climb_memo(n: int) -> int:
    if n <= 2:
        return max(1, n)
    return climb_memo(n - 1) + climb_memo(n - 2)

def climb_iterative(n: int) -> int:
    if n <= 2:
        return max(1, n)
    prev2, prev1 = 1, 2
    for _ in range(3, n + 1):
        prev2, prev1 = prev1, prev1 + prev2
    return prev1
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 版本 1：朴素双分支递归 O(2^n)（存在海量重叠子问题）
function climbNaive(n, counter) {
  counter.calls++;
  if (n <= 2) return Math.max(1, n);
  return climbNaive(n - 1, counter) + climbNaive(n - 2, counter);
}

// 版本 2：记忆化搜索 O(n) 时间 / O(n) 空间（缓存每个子问题答案）
function climbMemo(n, memo = new Map(), counter = { calls: 0 }) {
  counter.calls++;
  if (n <= 2) return Math.max(1, n);
  if (memo.has(n)) return memo.get(n);
  const ans = climbMemo(n - 1, memo, counter) + climbMemo(n - 2, memo, counter);
  memo.set(n, ans);
  return ans;
}

// 版本 3：自底向上迭代 O(n) 时间 / O(1) 空间（零递归栈，深输入绝不爆栈）
function climbIterative(n) {
  if (n <= 2) return Math.max(1, n);
  let prev2 = 1;
  let prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const cur = prev1 + prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}

const cNaive = { calls: 0 };
const cMemo = { calls: 0 };
const ans1 = climbNaive(20, cNaive);
const ans2 = climbMemo(20, new Map(), cMemo);
const ans3 = climbIterative(20);
const bigAns = climbIterative(50);

console.log("n=20 朴素递归结果:", ans1, "| 调用次数:", cNaive.calls);
console.log("n=20 记忆化结果:", ans2, "| 调用次数:", cMemo.calls);
console.log("n=20 迭代消栈结果:", ans3, "| n=50 迭代结果:", bigAns);

const ok =
  ans1 === 10946 &&
  ans2 === 10946 &&
  ans3 === 10946 &&
  cMemo.calls === 37 &&
  cNaive.calls === 13529 &&
  bigAns === 20365011074;
console.log(ok ? "✅ 记忆化剪枝与迭代消栈对比校验全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function climbMemo(n: number, memo: Map<number, number> = new Map()): number {
  if (n <= 2) return Math.max(1, n);
  const cached = memo.get(n);
  if (cached !== undefined) return cached;
  const ans = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);
  memo.set(n, ans);
  return ans;
}

export function climbIterative(n: number): number {
  if (n <= 2) return Math.max(1, n);
  let prev2 = 1;
  let prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const cur = prev1 + prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.HashMap;
import java.util.Map;

public class ClimbStairsUpgrade {
    public static long climbMemo(int n, Map<Integer, Long> memo) {
        if (n <= 2) return Math.max(1L, n);
        if (memo.containsKey(n)) return memo.get(n);
        long ans = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);
        memo.put(n, ans);
        return ans;
    }

    public static long climbIterative(int n) {
        if (n <= 2) return Math.max(1L, n);
        long prev2 = 1L, prev1 = 2L;
        for (int i = 3; i <= n; i++) {
            long cur = prev1 + prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <unordered_map>

long long climbMemo(int n, std::unordered_map<int, long long>& memo) {
    if (n <= 2) return n <= 1 ? 1LL : 2LL;
    if (auto it = memo.find(n); it != memo.end()) return it->second;
    return memo[n] = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);
}

long long climbIterative(int n) {
    if (n <= 2) return n <= 1 ? 1LL : 2LL;
    long long prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; ++i) {
        long long cur = prev1 + prev2;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package recursion

func ClimbMemo(n int, memo map[int]int64) int64 {
	if n <= 2 {
		if n <= 1 {
			return 1
		}
		return 2
	}
	if v, ok := memo[n]; ok {
		return v
	}
	ans := ClimbMemo(n-1, memo) + ClimbMemo(n-2, memo)
	memo[n] = ans
	return ans
}

func ClimbIterative(n int) int64 {
	if n <= 2 {
		if n <= 1 {
			return 1
		}
		return 2
	}
	var prev2, prev1 int64 = 1, 2
	for i := 3; i <= n; i++ {
		prev2, prev1 = prev1, prev1+prev2
	}
	return prev1
}
```

</details>


Watch the call counts in the live output: for `n = 20`, naive recursion fires `13,529` calls, memoization cuts that to `37`, and the iterative loop finishes in `18` iterations with zero recursion frames.

## Common Recursive Patterns and Variants

Beyond simple linear calls, four patterns appear constantly in interviews and systems code: **post-order tree aggregation** (combining left and right child summaries in [Binary Tree Traversals](https://algo.codefather.cn/en/data/tree/binaryTreeTraversal?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), **mutual recursion** (two parser functions calling each other for expressions and parentheses), **explicit stack simulation** (moving frames from the tiny call stack onto heap memory), and **pruned backtracking** (exiting invalid decision branches early).

## What to Learn Next

1. Experience pure recursive elegance on [Tower of Hanoi](https://algo.codefather.cn/en/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), where three lines solve an entire disk-transfer puzzle.
2. Level up to [Divide and Conquer](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to split independent subproblems and estimate runtime with the Master Theorem.
3. Reinforce your muscle memory on [Climbing Stairs](https://algo.codefather.cn/en/problems/70-climbing-stairs?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), [Reverse Linked List](https://algo.codefather.cn/en/problems/206-reverse-linked-list?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and [Decode String](https://algo.codefather.cn/en/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#509 Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) (Easy)
- [#206 Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) (Easy)
- [#104 Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) (Easy)
- [#394 Decode String](https://leetcode.com/problems/decode-string/) (Medium)
- [#50 Pow(x, n)](https://leetcode.com/problems/powx-n/) (Medium)

## Frequently Asked Questions

**Q: Why does faulty recursion cause Stack Overflow, and what are typical depth limits across languages?**

Each active call consumes a stack frame from a fixed-size thread stack. Missing base cases or excessive depth exhaust that space. Python caps depth at 1,000 by default, JS V8 typically tops out around ~10,000 frames, and Java/C++ depend on thread stack size (usually 1–8 MB).

**Q: Is recursion or iteration faster, and how should I choose in real projects?**

Iteration is generally faster and leaner because it avoids call-frame allocation overhead. However, on hierarchical data with bounded depth (like balanced trees or ASTs), recursion is vastly cleaner with negligible cost; switch to iteration for flat linear passes or very deep chains.

**Q: How do I know when a recursive solution needs Memoization?**

Sketch a tiny recursion tree for n = 4 or 5. If identical parameter states reappear across branches (like fib(2) or the same grid cell (r, c)), overlapping subproblems exist and memoization cuts exponential blowup; disjoint branches (like Merge Sort) do not benefit from caching.

**Q: What is tail recursion, and why does it still overflow the stack in many languages?**

In tail recursion, the recursive call is the very last action before returning, allowing theoretical O(1) frame reuse (TCO). In practice, Python, Java, Go, and V8 JS intentionally skip TCO by default to preserve readable stack traces, so tail recursion still grows the stack there.

**Q: Is there a universal recipe for converting any recursive function into an iterative one?**

Yes: single-branch tail-like recursion simplifies directly into a while loop updating variables in O(1) space. Multi-branch recursion can always be simulated with an explicit heap-allocated stack holding parameter tuples plus a stage flag, completely eliminating call-stack overflow risk.

**Q: Do the downward and upward phases of recursion correspond to preorder and postorder logic?**

Spot on. Code placed before the recursive call runs on the way down (preorder position, passing top-down context), while code placed after the recursive call runs as frames unwind upward (postorder position, aggregating child results).

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
