# 跳表 (Skip List)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

跳表（Skip List）是给有序链表叠加多层随机索引「快车道」，不用复杂旋转即可实现 O(log n) 查插删，Redis ZSet 底层核心。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高级数据结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**跳表**属于「高级数据结构」核心板块。用最通俗的话来说：给有序链表叠加多层随机索引「快车道」，不用复杂旋转即可实现 O(log n) 查插删，Redis ZSet 底层核心。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **跳表** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候该想到它？

在真实工程或算法面试里，当你看到「跳表、Skip List、skipList、Redis ZSet」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **跳表** 能否把瓶颈降维打击。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
import random

class SkipNode:
    def __init__(self, val: int, level: int):
        self.val = val
        self.next = [None] * level
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class SkipNode {
  constructor(val, level) { this.val = val; this.next = new Array(level).fill(null); }
}
class SkipList {
  constructor(maxLevel = 8) { this.maxLevel = maxLevel; this.head = new SkipNode(-Infinity, maxLevel); }
  search(target) {
    let cur = this.head;
    for (let lv = this.maxLevel - 1; lv >= 0; lv--) {
      while (cur.next[lv] && cur.next[lv].val < target) cur = cur.next[lv];
    }
    cur = cur.next[0];
    return !!cur && cur.val === target;
  }
  insert(val) {
    const update = new Array(this.maxLevel);
    let cur = this.head;
    for (let lv = this.maxLevel - 1; lv >= 0; lv--) {
      while (cur.next[lv] && cur.next[lv].val < val) cur = cur.next[lv];
      update[lv] = cur;
    }
    let level = 1;
    while (level < this.maxLevel && Math.random() < 0.5) level++;
    const node = new SkipNode(val, level);
    for (let lv = 0; lv < level; lv++) {
      node.next[lv] = update[lv].next[lv];
      update[lv].next[lv] = node;
    }
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Skip List
class SkipNode {
  constructor(val, level) { this.val = val; this.next = new Array(level).fill(null); }
}
class SkipList {
  constructor(maxLevel = 8) { this.maxLevel = maxLevel; this.head = new SkipNode(-Infinity, maxLevel); }
  search(target) {
    let cur = this.head;
    for (let lv = this.maxLevel - 1; lv >= 0; lv--) {
      while (cur.next[lv] && cur.next[lv].val < target) cur = cur.next[lv];
    }
    cur = cur.next[0];
    return !!cur && cur.val === target;
  }
  insert(val) {
    const update = new Array(this.maxLevel);
    let cur = this.head;
    for (let lv = this.maxLevel - 1; lv >= 0; lv--) {
      while (cur.next[lv] && cur.next[lv].val < val) cur = cur.next[lv];
      update[lv] = cur;
    }
    let level = 1;
    while (level < this.maxLevel && Math.random() < 0.5) level++;
    const node = new SkipNode(val, level);
    for (let lv = 0; lv < level; lv++) {
      node.next[lv] = update[lv].next[lv];
      update[lv].next[lv] = node;
    }
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Random;

public class SkipList<T extends Comparable<T>> {
    private static final int MAX_LEVEL = 16; // 最大层数
    private static final double P = 0.5;     // 提升层级的概率
    private int level;                       // 当前跳表的最大层数
    private final Node<T> header;            // 头节点
    private final Random random;             // 用于随机层数的生成

    // 节点定义
    private static class Node<T extends Comparable<T>> {
        T value;                  // 节点值
        Node<T>[] forward;        // 前进指针数组

        @SuppressWarnings("unchecked")
        Node(T value, int level) {
            this.value = value;
            this.forward = new Node[level + 1];
        }
    }

    // 构造函数
    public SkipList() {
        this.level = 0;
        this.header = new Node<>(null, MAX_LEVEL);
        this.random = new Random();
    }

    // 随机生成层数
    private int randomLevel() {
        int lvl = 0;
        while (lvl < MAX_LEVEL && random.nextDouble() < P) {
            lvl++;
        }
        return lvl;
    }

    // 查找操作
    public Node<T> search(T value) {
        Node<T> current = header;
        
        // 从最高层开始查找
        for (int i = level; i >= 0; i--) {
            // 在当前层向前移动，直到找到大于等于目标值的节点
            while (current.forward[i] != null && 
                   current.forward[i].value.compareTo(value) < 0) {
                current = current.forward[i];
            }
        }
        
        // 现在我们在第0层，并且current是目标值的前一个节点
        current = current.forward[0];
        
        // 检查是否找到目标值
        if (current != null && current.value.compareTo(value) == 0) {
            return current;
        } else {
            return null;
        }
    }

    // 插入操作
    public void insert(T value) {
        @SuppressWarnings("unchecked")
        Node<T>[] update = new Node[MAX_LEVEL + 1];
        Node<T> current = header;

        // 查找插入位置并记录每层的前驱节点
        for (int i = level; i >= 0; i--) {
            while (current.forward[i] != null && 
                   current.forward[i].value.compareTo(value) < 0) {
                current = current.forward[i];
            }
            update[i] = current;
        }
        
        // 获取新节点的随机层数
        int newLevel = randomLevel();
        
        // 如果新层数比当前跳表的最大层数大，更新跳表层数
        if (newLevel > level) {
            for (int i = level + 1; i <= newLevel; i++) {
                update[i] = header;
            }
            level = newLevel;
        }
        
        // 创建新节点
        Node<T> newNode = new Node<>(value, newLevel);
        
        // 插入节点到各层链表中
        for (int i = 0; i <= newLevel; i++) {
            newNode.forward[i] = update[i].forward[i];
            update[i].forward[i] = newNode;
        }
    }

    // 删除操作
    public void delete(T value) {
        @SuppressWarnings("unchecked")
        Node<T>[] update = new Node[MAX_LEVEL + 1];
        Node<T> current = header;

        // 查找删除位置并记录每层的前驱节点
        for (int i = level; i >= 0; i--) {
            while (current.forward[i] != null && 
                   current.forward[i].value.compareTo(value) < 0) {
                current = current.forward[i];
            }
            update[i] = current;
        }
        
        current = current.forward[0];
        
        // 如果找到节点，进行删除
        if (current != null && current.value.compareTo(value) == 0) {
            for (int i = 0; i <= level; i++) {
                // 如果当前层的前驱节点指向要删除的节点，则修改指针
                if (update[i].forward[i] == current) {
                    update[i].forward[i] = current.forward[i];
                }
            }
            
            // 更新跳表的最大层数
            while (level > 0 && header.forward[level] == null) {
                level--;
            }
        }
    }

    // 打印跳表内容（用于调试）
    public void printSkipList() {
        System.out.println("Skip List Structure:");
        for (int i = level; i >= 0; i--) {
            System.out.print("Level " + i + ": ");
            Node<T> node = header.forward[i];
            while (node != null) {
                System.out.print(node.value + " ");
                node = node.forward[i];
            }
            System.out.println();
        }
    }
    
    // 使用示例
    public static void main(String[] args) {
        SkipList<Integer> skipList = new SkipList<>();
        skipList.insert(3);
        skipList.insert(6);
        skipList.insert(7);
        System.out.println("查找6: " + (skipList.search(6) != null));  // true
        skipList.insert(9);
        skipList.delete(6);
        System.out.println("查找6: " + (skipList.search(6) != null));  // false
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <vector>
#include <cstdlib>
#include <ctime>

template <typename T>
class SkipList {
private:
    static const int MAX_LEVEL = 16;  // 最大层数
    static constexpr double P = 0.5;  // 提升层级的概率
    
    struct Node {
        T value;                 // 节点值
        std::vector<Node*> forward;  // 前进指针数组
        
        Node(const T& val, int level) : value(val), forward(level + 1, nullptr) {}
    };
    
    int level;       // 当前跳表的最大层数
    Node* header;    // 头节点
    
    // 随机生成层数
    int randomLevel() {
        int lvl = 0;
        while (lvl < MAX_LEVEL && (static_cast<double>(rand()) / RAND_MAX) < P) {
            lvl++;
        }
        return lvl;
    }
    
public:
    SkipList() : level(0) {
        // 初始化随机数生成器
        srand(static_cast<unsigned int>(time(nullptr)));
        // 创建头节点
        header = new Node(T(), MAX_LEVEL);
    }
    
    ~SkipList() {
        // 删除所有节点
        Node* current = header;
        while (current->forward[0]) {
            Node* next = current->forward[0];
            delete current;
            current = next;
        }
        delete current;
    }
    
    // 查找操作
    Node* search(const T& value) {
        Node* current = header;
        
        // 从最高层开始查找
        for (int i = level; i >= 0; i--) {
            // 在当前层向前移动，直到找到大于等于目标值的节点
            while (current->forward[i] && current->forward[i]->value < value) {
                current = current->forward[i];
            }
        }
        
        // 现在我们在第0层，并且current是目标值的前一个节点
        current = current->forward[0];
        
        // 检查是否找到目标值
        if (current && current->value == value) {
            return current;
        } else {
            return nullptr;
        }
    }
    
    // 插入操作
    void insert(const T& value) {
        std::vector<Node*> update(MAX_LEVEL + 1, nullptr);
        Node* current = header;
        
        // 查找插入位置并记录每层的前驱节点
        for (int i = level; i >= 0; i--) {
            while (current->forward[i] && current->forward[i]->value < value) {
                current = current->forward[i];
            }
            update[i] = current;
        }
        
        // 获取新节点的随机层数
        int newLevel = randomLevel();
        
        // 如果新层数比当前跳表的最大层数大，更新跳表层数
        if (newLevel > level) {
            for (int i = level + 1; i <= newLevel; i++) {
                update[i] = header;
            }
            level = newLevel;
        }
        
        // 创建新节点
        Node* newNode = new Node(value, newLevel);
        
        // 插入节点到各层链表中
        for (int i = 0; i <= newLevel; i++) {
            newNode->forward[i] = update[i]->forward[i];
            update[i]->forward[i] = newNode;
        }
    }
    
    // 删除操作
    void remove(const T& value) {
        std::vector<Node*> update(MAX_LEVEL + 1, nullptr);
        Node* current = header;
        
        // 查找删除位置并记录每层的前驱节点
        for (int i = level; i >= 0; i--) {
            while (current->forward[i] && current->forward[i]->value < value) {
                current = current->forward[i];
            }
            update[i] = current;
        }
        
        current = current->forward[0];
        
        // 如果找到节点，进行删除
        if (current && current->value == value) {
            for (int i = 0; i <= level; i++) {
                // 如果当前层的前驱节点指向要删除的节点，则修改指针
                if (update[i]->forward[i] == current) {
                    update[i]->forward[i] = current->forward[i];
                }
            }
            
            // 更新跳表的最大层数
            while (level > 0 && header->forward[level] == nullptr) {
                level--;
            }
        }
    }
    
    // 打印跳表内容（用于调试）
    void printSkipList() {
        std::cout << "Skip List Structure:" << std::endl;
        for (int i = level; i >= 0; i--) {
            std::cout << "Level " << i << ": ";
            Node* node = header->forward[i];
            while (node) {
                std::cout << node->value << " ";
                node = node->forward[i];
            }
            std::cout << std::endl;
        }
    }
};

// 使用示例
int main() {
    SkipList<int> skipList;
    
    // 插入测试
    skipList.insert(3);
    skipList.insert(6);
    skipList.insert(7);
    
    // 查找测试
    std::cout << "查找6: " << (skipList.search(6) ? "找到" : "未找到") << std::endl;  // 找到
    
    // 插入更多数据
    skipList.insert(9);
    
    // 删除测试
    skipList.remove(6);
    
    // 再次查找
    std::cout << "查找6: " << (skipList.search(6) ? "找到" : "未找到") << std::endl;  // 未找到
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "math/rand"
)

const (
    MaxLevel = 16  // 最大层数
    P        = 0.5 // 提升层级的概率
)

// Node 代表跳表中的一个节点
type Node struct {
    Value   interface{}  // 节点存储的值
    Forward []*Node      // 前进指针数组
}

// SkipList 表示跳表数据结构
type SkipList struct {
    level  int       // 当前跳表的最大层数
    header *Node     // 头节点
}

// NewSkipList 创建一个新的跳表
func NewSkipList() *SkipList {
    return &SkipList{
        level:  0,
        header: &Node{Forward: make([]*Node, MaxLevel+1)},
    }
}

// randomLevel 随机生成层数
func (sl *SkipList) randomLevel() int {
    lvl := 0
    for lvl < MaxLevel && rand.Float64() < P {
        lvl++
    }
    return lvl
}

// Search 查找操作
func (sl *SkipList) Search(searchValue interface{}) *Node {
    // 使用类型断言确保可比较
    compare := func(a, b interface{}) int {
        switch v := a.(type) {
        case int:
            return v - b.(int)
        case string:
            if v < b.(string) {
                return -1
            } else if v > b.(string) {
                return 1
            }
            return 0
        // 可以根据需要添加更多类型的比较
        default:
            panic("不支持的类型比较")
        }
    }
    
    current := sl.header
    
    // 从最高层开始查找
    for i := sl.level; i >= 0; i-- {
        // 在当前层向前移动，直到找到大于等于目标值的节点
        for current.Forward[i] != nil && compare(current.Forward[i].Value, searchValue) < 0 {
            current = current.Forward[i]
        }
    }
    
    // 现在我们在第0层，并且current是目标值的前一个节点
    current = current.Forward[0]
    
    // 检查是否找到目标值
    if current != nil && compare(current.Value, searchValue) == 0 {
        return current
    }
    return nil
}

// Insert 插入操作
func (sl *SkipList) Insert(value interface{}) {
    // 使用类型断言确保可比较
    compare := func(a, b interface{}) int {
        switch v := a.(type) {
        case int:
            return v - b.(int)
        case string:
            if v < b.(string) {
                return -1
            } else if v > b.(string) {
                return 1
            }
            return 0
        // 可以根据需要添加更多类型的比较
        default:
            panic("不支持的类型比较")
        }
    }
    
    update := make([]*Node, MaxLevel+1)
    current := sl.header
    
    // 查找插入位置并记录每层的前驱节点
    for i := sl.level; i >= 0; i-- {
        for current.Forward[i] != nil && compare(current.Forward[i].Value, value) < 0 {
            current = current.Forward[i]
        }
        update[i] = current
    }
    
    // 获取新节点的随机层数
    newLevel := sl.randomLevel()
    
    // 如果新层数比当前跳表的最大层数大，更新跳表层数
    if newLevel > sl.level {
        for i := sl.level + 1; i <= newLevel; i++ {
            update[i] = sl.header
        }
        sl.level = newLevel
    }
    
    // 创建新节点
    newNode := &Node{
        Value:   value,
        Forward: make([]*Node, newLevel+1),
    }
    
    // 插入节点到各层链表中
    for i := 0; i <= newLevel; i++ {
        newNode.Forward[i] = update[i].Forward[i]
        update[i].Forward[i] = newNode
    }
}

// Delete 删除操作
func (sl *SkipList) Delete(value interface{}) {
    // 使用类型断言确保可比较
    compare := func(a, b interface{}) int {
        switch v := a.(type) {
        case int:
            return v - b.(int)
        case string:
            if v < b.(string) {
                return -1
            } else if v > b.(string) {
                return 1
            }
            return 0
        // 可以根据需要添加更多类型的比较
        default:
            panic("不支持的类型比较")
        }
    }
    
    update := make([]*Node, MaxLevel+1)
    current := sl.header
    
    // 查找删除位置并记录每层的前驱节点
    for i := sl.level; i >= 0; i-- {
        for current.Forward[i] != nil && compare(current.Forward[i].Value, value) < 0 {
            current = current.Forward[i]
        }
        update[i] = current
    }
    
    current = current.Forward[0]
    
    // 如果找到节点，进行删除
    if current != nil && compare(current.Value, value) == 0 {
        for i := 0; i <= sl.level; i++ {
            // 如果当前层的前驱节点指向要删除的节点，则修改指针
            if update[i].Forward[i] == current {
                update[i].Forward[i] = current.Forward[i]
            }
        }
        
        // 更新跳表的最大层数
        for sl.level > 0 && sl.header.Forward[sl.level] == nil {
            sl.level--
        }
    }
}

// PrintSkipList 打印跳表内容（用于调试）
func (sl *SkipList) PrintSkipList() {
    fmt.Println("Skip List Structure:")
    for i := sl.level; i >= 0; i-- {
        fmt.Printf("Level %d: ", i)
        node := sl.header.Forward[i]
        for node != nil {
            fmt.Printf("%v ", node.Value)
            node = node.Forward[i]
        }
        fmt.Println()
    }
}

// 使用示例
func main() {
    sl := NewSkipList()
    sl.Insert(3)
    sl.Insert(6)
    sl.Insert(7)
    fmt.Println("查找6:", sl.Search(6) != nil)  // true
    sl.Insert(9)
    sl.Delete(6)
    fmt.Println("查找6:", sl.Search(6) != nil)  // false
}
```

</details>

## 配套 LeetCode 真题

- [#1206 设计跳表](https://leetcode.cn/problems/design-skiplist/) (Hard)

## 常见问题 (FAQ)

**Q: 跳表 的时间和空间复杂度分别是多少？**

跳表 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 跳表？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 跳表？**

给有序链表叠加多层随机索引「快车道」，不用复杂旋转即可实现 O(log n) 查插删，Redis ZSet 底层核心。 遇到 跳表、Skip List、skipList 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 跳表 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
