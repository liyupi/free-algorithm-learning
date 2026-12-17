# Tower of Hanoi (汉诺塔问题)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tower of Hanoi — Move n-1 disks aside, move the largest disk, and move n-1 back — the classic recursion demonstration. It runs in O(2ⁿ) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(2ⁿ)` | `O(n)` | `O(2ⁿ)` |

## Start with the Classic Disk Puzzle

Three pegs labeled `A`, `B`, and `C` sit on a table. Peg `A` holds `n` disks stacked from largest on the bottom to smallest on top. Your goal is to move the entire tower to peg `C` following two strict rules: move only one top disk at a time, and never place a larger disk on top of a smaller disk.

## Why Manual Planning Breaks Down Quickly

With 2 or 3 disks you can juggle them into place by intuition. Jump to 6 or 8 disks, and you rapidly lose track of which peg should hold the next disk. Yet viewed through recursion, the entire strategy for any number of disks boils down to just three lines.

## Treat the Top `n - 1` Disks as One Unit

Stop tracking individual tiny disks. To move `n` disks from `from` to `to` using `aux` as a spare peg, issue three high-level commands:

1. Move the top `n - 1` disks as a block from `from` to `aux` (using `to` as the spare).
2. Move the single largest disk directly from `from` to `to`.
3. Move those `n - 1` disks from `aux` onto `to` (using `from` as the spare).

Whenever `n === 1`, simply move that one disk directly and return. How many moves does this take? Each level doubles the smaller work plus one move: `T(n) = 2 * T(n - 1) + 1 = 2ⁿ - 1`. That is strict `O(2ⁿ)` exponential time (with `O(n)` call-stack space): 3 disks take 7 moves, while 64 disks would take nearly 580 billion years at one move per second!

## Hand Trace for 3 Disks (`A` to `C` via `B`)

Disk `1` is smallest, `3` is largest:

1. Disk `1`: `A -> C`
2. Disk `2`: `A -> B`
3. Disk `1`: `C -> B` (Phase 1 done: top 2 disks parked on `B`)
4. Disk `3`: `A -> C` (Phase 2 done: largest disk locked on `C`)
5. Disk `1`: `B -> A`
6. Disk `2`: `B -> C`
7. Disk `1`: `A -> C` (Phase 3 done: top 2 disks stacked onto `C`)

## When to Reach for It

Tower of Hanoi is the premier mental model for trusting recursive abstraction and understanding exponential growth, and appears directly in classic coding interview exercises.

## Common Coding Pitfalls

Avoid scrambling the `(from, aux, to)` parameter order: think in **roles** (Step 1 swaps `aux` and `to`, Step 3 swaps `from` and `aux`). Always include the `n === 1` base case, and when manipulating real stack arrays, always `pop` and `push` at the top end.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def hanoi(n, source, target, auxiliary):
    """
    汉诺塔递归函数
    
    参数:
    n -- 圆盘数量
    source -- 源柱子
    target -- 目标柱子
    auxiliary -- 辅助柱子
    """
    # 基本情况：只有一个圆盘
    if n == 1:
        print(f"将圆盘1从{source}移动到{target}")
        return
    
    # 将n-1个圆盘从源柱子移动到辅助柱子
    hanoi(n - 1, source, auxiliary, target)
    
    # 将最大的圆盘从源柱子移动到目标柱子
    print(f"将圆盘{n}从{source}移动到{target}")
    
    # 将n-1个圆盘从辅助柱子移动到目标柱子
    hanoi(n - 1, auxiliary, target, source)

# 示例：解决3个圆盘的汉诺塔问题
hanoi(3, 'A', 'C', 'B')
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 汉诺塔递归函数
 * @param {number} n - 圆盘数量
 * @param {string} source - 源柱子
 * @param {string} target - 目标柱子
 * @param {string} auxiliary - 辅助柱子
 */
function hanoi(n, source, target, auxiliary) {
  if (n === 1) {
    console.log(`将圆盘 1 从 ${source} 移动到 ${target}`);
    return;
  }
  hanoi(n - 1, source, auxiliary, target);
  console.log(`将圆盘 ${n} 从 ${source} 移动到 ${target}`);
  hanoi(n - 1, auxiliary, target, source);
}

hanoi(3, "A", "C", "B");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Tower of Hanoi
/**
 * 汉诺塔递归函数
 * @param {number} n - 圆盘数量
 * @param {string} source - 源柱子
 * @param {string} target - 目标柱子
 * @param {string} auxiliary - 辅助柱子
 */
function hanoi(n, source, target, auxiliary) {
  if (n === 1) {
    console.log(`将圆盘 1 从 ${source} 移动到 ${target}`);
    return;
  }
  hanoi(n - 1, source, auxiliary, target);
  console.log(`将圆盘 ${n} 从 ${source} 移动到 ${target}`);
  hanoi(n - 1, auxiliary, target, source);
}

hanoi(3, "A", "C", "B");
```

</details>

<details>
<summary><b>Java</b></summary>

```java
/**
 * 汉诺塔递归解法
 */
public class TowerOfHanoi {
    public static void main(String[] args) {
        int n = 3; // 圆盘数量
        hanoi(n, 'A', 'C', 'B');
    }
    
    /**
     * 汉诺塔递归函数
     * @param n 圆盘数量
     * @param source 源柱子
     * @param target 目标柱子
     * @param auxiliary 辅助柱子
     */
    public static void hanoi(int n, char source, char target, char auxiliary) {
        // 基本情况：只有一个圆盘
        if (n == 1) {
            System.out.println("将圆盘1从" + source + "移动到" + target);
            return;
        }
        
        // 将n-1个圆盘从源柱子移动到辅助柱子
        hanoi(n - 1, source, auxiliary, target);
        
        // 将最大的圆盘从源柱子移动到目标柱子
        System.out.println("将圆盘" + n + "从" + source + "移动到" + target);
        
        // 将n-1个圆盘从辅助柱子移动到目标柱子
        hanoi(n - 1, auxiliary, target, source);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>

/**
 * 汉诺塔递归函数
 * 
 * @param n 圆盘数量
 * @param source 源柱子
 * @param target 目标柱子
 * @param auxiliary 辅助柱子
 */
void hanoi(int n, char source, char target, char auxiliary) {
    // 基本情况：只有一个圆盘
    if (n == 1) {
        std::cout << "将圆盘1从" << source << "移动到" << target << std::endl;
        return;
    }
    
    // 将n-1个圆盘从源柱子移动到辅助柱子
    hanoi(n - 1, source, auxiliary, target);
    
    // 将最大的圆盘从源柱子移动到目标柱子
    std::cout << "将圆盘" << n << "从" << source << "移动到" << target << std::endl;
    
    // 将n-1个圆盘从辅助柱子移动到目标柱子
    hanoi(n - 1, auxiliary, target, source);
}

int main() {
    int n = 3; // 圆盘数量
    hanoi(n, 'A', 'C', 'B');
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

/**
 * 汉诺塔递归函数
 * 
 * @param n 圆盘数量
 * @param source 源柱子
 * @param target 目标柱子
 * @param auxiliary 辅助柱子
 */
func hanoi(n int, source, target, auxiliary rune) {
    // 基本情况：只有一个圆盘
    if n == 1 {
        fmt.Printf("将圆盘1从%c移动到%c\n", source, target)
        return
    }
    
    // 将n-1个圆盘从源柱子移动到辅助柱子
    hanoi(n-1, source, auxiliary, target)
    
    // 将最大的圆盘从源柱子移动到目标柱子
    fmt.Printf("将圆盘%d从%c移动到%c\n", n, source, target)
    
    // 将n-1个圆盘从辅助柱子移动到目标柱子
    hanoi(n-1, auxiliary, target, source)
}

func main() {
    n := 3 // 圆盘数量
    hanoi(n, 'A', 'C', 'B')
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>

/**
 * 汉诺塔递归函数
 * 
 * @param n 圆盘数量
 * @param source 源柱子
 * @param target 目标柱子
 * @param auxiliary 辅助柱子
 */
void hanoi(int n, char source, char target, char auxiliary) {
    // 基本情况：只有一个圆盘
    if (n == 1) {
        printf("将圆盘1从%c移动到%c\n", source, target);
        return;
    }
    
    // 将n-1个圆盘从源柱子移动到辅助柱子
    hanoi(n - 1, source, auxiliary, target);
    
    // 将最大的圆盘从源柱子移动到目标柱子
    printf("将圆盘%d从%c移动到%c\n", n, source, target);
    
    // 将n-1个圆盘从辅助柱子移动到目标柱子
    hanoi(n - 1, auxiliary, target, source);
}

int main() {
    int n = 3; // 圆盘数量
    hanoi(n, 'A', 'C', 'B');
    return 0;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Tower of Hanoi?**

Tower of Hanoi operates in O(2ⁿ) time and O(n) space.

**Q: What is the fastest way for beginners to master Tower of Hanoi?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Tower of Hanoi over alternatives?**

Move n-1 disks aside, move the largest disk, and move n-1 back — the classic recursion demonstration. Inside Recursion & Divide-Conquer workflows, reach for Tower of Hanoi whenever you see 汉诺塔问题, Tower of Hanoi, towerOfHanoi requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Tower of Hanoi?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Tower of Hanoi actually used in real-world software engineering?**

As a core building block of Recursion & Divide-Conquer, Tower of Hanoi powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Tower of Hanoi?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Recursion & Divide-Conquer, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
