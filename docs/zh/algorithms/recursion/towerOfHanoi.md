# 汉诺塔问题 (Tower of Hanoi)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

汉诺塔问题（Tower of Hanoi）是把 n 个盘子拆成「先挪 n-1 到辅助柱 → 挪大盘 → 再挪回」，最经典的递归可视化案例。时间复杂度为 O(2ⁿ)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(2ⁿ)` | `O(n)` | `O(2ⁿ)` |

## 一句话建立直觉

**汉诺塔问题**属于「递归与分治」核心板块。用最通俗的话来说：把 n 个盘子拆成「先挪 n-1 到辅助柱 → 挪大盘 → 再挪回」，最经典的递归可视化案例。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **汉诺塔问题** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(2ⁿ)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「汉诺塔问题、Tower of Hanoi、towerOfHanoi、河内塔」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **汉诺塔问题** 能否把瓶颈降维打击。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 汉诺塔问题 的时间和空间复杂度分别是多少？**

汉诺塔问题 的核心时间复杂度为 O(2ⁿ)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 汉诺塔问题？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 汉诺塔问题？**

把 n 个盘子拆成「先挪 n-1 到辅助柱 → 挪大盘 → 再挪回」，最经典的递归可视化案例。 遇到 汉诺塔问题、Tower of Hanoi、towerOfHanoi 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 汉诺塔问题 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
