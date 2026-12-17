# Recursion & Call Stack (递归思维与调用栈)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Recursion & Call Stack — Master base cases, recurrence relations, and stack frames so recursion feels natural instead of magical. It runs in O(n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(n)` | `O(n)` | `O(n)` |

## Intuition First

**Recursion & Call Stack** is a foundational pillar of **Recursion & Divide-Conquer**. In plain English: Master base cases, recurrence relations, and stack frames so recursion feels natural instead of magical.

Skip rote memorization at the start. Step through the interactive workshop above first to see how the state evolves — once the visual clicks, writing clean code becomes effortless.

## 3-Step Mental Model

1. **Lock down the invariant**: Identify the exact pointers, containers, or structural rules that must hold after every single step.
2. **Execute the core step cleanly**: Handle empty inputs, single elements, and boundary conditions explicitly so off-by-one bugs cannot sneak in.
3. **Verify & optimize**: Dry-run a tiny 4-element trace by hand, then check whether extra memory can be trimmed in-place.

## Complexity Cheat Sheet

| Metric | Complexity | Notes |
| --- | --- | --- |
| Time | `O(n)` | Core asymptotic runtime |
| Space | `O(n)` | Auxiliary buffers or recursion call stack |


## When to Reach for Recursion & Call Stack

Whenever a problem mentions cues like 递归思维与调用栈, Recursion & Call Stack, recursiveFunction, 递归三要素, or your brute-force draft risks Time Limit Exceeded, check whether **Recursion & Call Stack** eliminates the bottleneck.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def factorial(n):
    # 基准情况
    if n <= 1:
        return 1
    
    # 递归情况
    return n * factorial(n - 1)

# 测试
for i in range(11):
    print(f"{i}! = {factorial(i)}")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function factorial(n) {
  // 基准情况
  if (n <= 1) {
    return 1;
  }
  
  // 递归情况
  return n * factorial(n - 1);
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Recursion & Call Stack
function factorial(n) {
  // 基准情况
  if (n <= 1) {
    return 1;
  }
  
  // 递归情况
  return n * factorial(n - 1);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Factorial {
    public static int factorial(int n) {
        // 基准情况
        if (n == 0 || n == 1) {
            return 1;
        }
        
        // 递归情况
        return n * factorial(n - 1);
    }
    
    public static void main(String[] args) {
        for (int i = 0; i <= 10; i++) {
            System.out.println(i + "! = " + factorial(i));
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>

int factorial(int n) {
    // 基准情况
    if (n == 0 || n == 1) {
        return 1;
    }
    
    // 递归情况
    return n * factorial(n - 1);
}

int main() {
    for (int i = 0; i <= 10; i++) {
        std::cout << i << "! = " << factorial(i) << std::endl;
    }
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "fmt"

func factorial(n int) int {
    // 基准情况
    if n <= 1 {
        return 1
    }
    
    // 递归情况
    return n * factorial(n - 1)
}

func main() {
    for i := 0; i <= 10; i++ {
        fmt.Printf("%d! = %d\n", i, factorial(i))
    }
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>

int factorial(int n) {
    // 基准情况
    if (n == 0 || n == 1) {
        return 1;
    }
    
    // 递归情况
    return n * factorial(n - 1);
}

int main() {
    for (int i = 0; i <= 10; i++) {
        printf("%d! = %d\n", i, factorial(i));
    }
    
    return 0;
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Recursion & Call Stack?**

Recursion & Call Stack operates in O(n) time and O(n) space.

**Q: What is the fastest way for beginners to master Recursion & Call Stack?**

Follow 3 steps: grasp the intuition from the whiteboard diagram, step through the interactive workshop to observe state transitions, then tweak and run the live JS sandbox before solving 2 linked LeetCode exercises.

**Q: When should I choose Recursion & Call Stack over alternatives?**

Master base cases, recurrence relations, and stack frames so recursion feels natural instead of magical. Reach for it whenever you encounter 递归思维与调用栈, Recursion & Call Stack, recursiveFunction requirements.

**Q: What is the #1 interview pitfall with Recursion & Call Stack?**

Missing edge cases (empty inputs, single nodes, duplicates) and skipping complexity trade-offs before coding. Always state your invariant and Big-O aloud first.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
