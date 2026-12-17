# Tower of Hanoi (汉诺塔问题)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Tower of Hanoi — Move n-1 disks aside, move the largest disk, and move n-1 back — the classic recursion demonstration. It runs in O(2ⁿ) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(2ⁿ)` | `O(n)` | `O(2ⁿ)` |

## Intuition First

**Tower of Hanoi** is a foundational pillar of **Recursion & Divide-Conquer**. In plain English: Move n-1 disks aside, move the largest disk, and move n-1 back — the classic recursion demonstration.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(2ⁿ)` | Core asymptotic runtime |
| Space | `O(n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Tower of Hanoi

Whenever a problem mentions cues like 汉诺塔问题, Tower of Hanoi, towerOfHanoi, 河内塔, or your brute-force draft risks Time Limit Exceeded, check whether **Tower of Hanoi** eliminates the bottleneck.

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
  // 基本情况：只有一个圆盘
  if (n === 1) {
    console.log(`将圆盘1从${source}移动到${target}`);
    return;
  }
  
  // 将n-1个圆盘从源柱子移动到辅助柱子
  hanoi(n - 1, source, auxiliary, target);
  
  // 将最大的圆盘从源柱子移动到目标柱子
  console.log(`将圆盘${n}从${source}移动到${target}`);
  
  // 将n-1个圆盘从辅助柱子移动到目标柱子
  hanoi(n - 1, auxiliary, target, source);
}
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
  // 基本情况：只有一个圆盘
  if (n === 1) {
    console.log(`将圆盘1从${source}移动到${target}`);
    return;
  }
  
  // 将n-1个圆盘从源柱子移动到辅助柱子
  hanoi(n - 1, source, auxiliary, target);
  
  // 将最大的圆盘从源柱子移动到目标柱子
  console.log(`将圆盘${n}从${source}移动到${target}`);
  
  // 将n-1个圆盘从辅助柱子移动到目标柱子
  hanoi(n - 1, auxiliary, target, source);
}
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

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Tower of Hanoi over alternatives?**

Move n-1 disks aside, move the largest disk, and move n-1 back — the classic recursion demonstration. Reach for it whenever you encounter 汉诺塔问题, Tower of Hanoi, towerOfHanoi requirements.

**Q: What is the #1 interview pitfall with Tower of Hanoi?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
