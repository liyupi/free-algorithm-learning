# 汉诺塔问题 (Tower of Hanoi)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

汉诺塔问题（Tower of Hanoi），把 n 个盘子拆成「先挪 n-1 到辅助柱 → 挪大盘 → 再挪回」，最经典的递归可视化案例。它的典型时间复杂度为 O(2ⁿ)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(2ⁿ)` | `O(n)` | `O(2ⁿ)` |

## 古老的搬盘子游戏

桌子上竖着三根柱子，名字叫 `A`、`B`、`C`。鱼皮在 `A` 柱上从大到小套着 3 个圆盘，最大的盘子垫在最底下，最小的盘子顶在最上头。

现在鱼皮想把这 3 个圆盘原封不动搬到 `C` 柱上，游戏定下了两条死规矩。第一条，每次只能动某根柱子最顶上的 1 个盘子；第二条，任何时刻都绝对不允许把大盘子压在小盘子上面。

这就是全世界计算机课最经典的「汉诺塔问题」。

## 为什么硬比划总转晕

盘子只有 2 个或 3 个的时候，你盯着柱子倒腾几下还能碰运气搬过去。可一旦盘子加到 5 个、8 个，刚搬了十几步，脑子就彻底乱了套，根本记不清下一个小盘子该放左柱还是右柱。

汉诺塔之所以被奉为「打破递归心魔的第一神题」，就是因为只要转换一下眼光，哪怕 100 个盘子，核心逻辑居然只有短短三句话！

## 把上层盘子打包看

别去盯着第 1 个盘子怎么跳来跳去，试着把眼光放大，把压在最底下最大盘子上头的 **`n - 1` 个小盘子，全部打包看成一个整体**！

现在我们要把 `n` 个盘子从「起点柱 `from`」，借道「辅助柱 `aux`」，搬到「目标柱 `to`」。你只需要像包工头一样下达 3 条命令。

1. 命令助手，先把上面那 `n - 1` 个小盘子整体从 `from`，借道 `to`，搬去 `aux` 柱暂存起来。
2. 此时最底下的最大盘子终于头顶清空了！你亲自动手，一步把它从 `from` 直接搬到 `to` 柱稳稳落座。
3. 再次命令助手，把刚才暂存在 `aux` 柱上的那 `n - 1` 个小盘子，借道空出来的 `from`，全部搬到 `to` 柱大盘子上头盖好！

至于「那 `n - 1` 个小盘子在助手手里具体怎么一步步搬」，你压根不用操心！助手会自动用一模一样的三步法继续往下拆，一直拆到只剩 `n = 1` 个盘子，直接动手搬过去就结束了！

顺手算一笔惊人的步数账。搬 `n` 个盘子，要先把 `n - 1` 个搬走，再搬 1 次大盘，再把 `n - 1` 个搬回来，所以步数公式是 `f(n) = 2 * f(n - 1) + 1`，展开来正好等于 `2ⁿ - 1`。

3 个盘子要 7 步，10 个盘子要 1023 步，而传说中寺庙里的 64 个金盘子，算下来需要 `1.8 × 10^19` 步！就算每秒搬 1 次不吃不喝，也要搬将近 5800 亿年，这就是指数级复杂度 `O(2ⁿ)` 让人倒吸一口凉气的真实威力。

## 手算三盘七步走法

给 3 个盘子编号，`1` 号最小，`2` 号中等，`3` 号最大，目标是从 `A` 借道 `B` 搬到 `C`。

1. 把 `1` 号从 `A -> C`
2. 把 `2` 号从 `A -> B`
3. 把 `1` 号从 `C -> B`（看！前 3 步刚好完成了命令一，把上面 2 个小盘整体暂存到了 `B` 柱！）
4. 把 `3` 号从 `A -> C`（完成了命令二，最大盘子一步落座终点 `C`！）
5. 把 `1` 号从 `B -> A`
6. 把 `2` 号从 `B -> C`
7. 把 `1` 号从 `A -> C`（后 3 步刚好完成了命令三，把 2 个小盘完整盖回 `C` 柱，7 步通关！）

## 什么时候该用它

现实工程里当然没人真拿代码去搬铁盘子，汉诺塔最大的价值是帮你彻底建立「递归黑盒信任感」，顺便对应面试原题《程序员面试金典》里的「面试题 08.06 汉诺塔问题」。

当你真正体会到「只写清本层三步、放心把 `n - 1` 交给递归」那种松弛感以后，再去写二叉树、回溯和分治代码都会通透一大截。

## 写代码容易踩的坑

头号失误是把函数的三个柱子参数位置传乱！记住每个参数代表的是「角色」（起点、辅助中转、目标），千万别把它们死记成固定的 `A、B、C` 字母。第 1 步递归时「中转和目标互换」，第 3 步递归时「起点和中转互换」，画一遍参数位置表就不会出错。

第二个坑是终止条件写错，漏写 `if (n === 1)`（或者 `if (n === 0) return`）直接无限递归爆栈。

第三个坑出现在面试题 08.06 里，题目传进来的是三个真实的栈数组 `A`、`B`、`C`，要把数字实打实 `pop` 出来再 `push` 进目标数组。记得只操作数组末尾（栈顶），千万别搞反成操作数组开头。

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

## 常见问题 (FAQ)

**Q: 汉诺塔问题 的时间和空间复杂度分别是多少？**

汉诺塔问题 的核心时间复杂度为 O(2ⁿ)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 汉诺塔问题？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 汉诺塔问题？**

把 n 个盘子拆成「先挪 n-1 到辅助柱 → 挪大盘 → 再挪回」，最经典的递归可视化案例。在递归与分治相关的刷题或工程研发中，当你遇到与 汉诺塔问题、Tower of Hanoi、towerOfHanoi 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，汉诺塔问题 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 汉诺塔问题 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 汉诺塔问题 在真实后端或前端软件工程中有哪些应用？**

作为递归与分治中的基础构建模块，汉诺塔问题 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 汉诺塔问题 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「递归与分治」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
