# 跳表 (Skip List)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

跳表（Skip List）是给有序链表叠加多层随机索引「快车道」，不用复杂旋转即可实现 O(log n) 查插删，Redis ZSet 底层核心。典型操作复杂度：访问 O(log n)、查找 O(log n)、插入 O(log n)、删除 O(log n)，空间复杂度 O(n)。通过浏览器互动操作台可实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高级数据结构 | `O(log n)` | `O(n)` | `O(log n)` |

## 一句话建立直觉

**跳表** 属于「高级数据结构」核心板块。用最通俗的大白话来理解，给有序链表叠加多层随机索引「快车道」，不用复杂旋转即可实现 O(log n) 查插删，Redis ZSet 底层核心。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **跳表**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 操作 | 时间复杂度 | 说明 |
| --- | --- | --- |
| 访问（Access） | `O(log n)` | 按位置或键读取元素 |
| 查找（Search） | `O(log n)` | 定位目标元素是否存在 |
| 插入（Insert） | `O(log n)` | 新增一个元素并维持结构不变量 |
| 删除（Delete） | `O(log n)` | 移除元素并重新调整结构 |
| 空间复杂度 | `O(n)` | 整体内存占用量级 |

## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「跳表、Skip List、skipList、Redis ZSet」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **跳表** 来打破性能瓶颈。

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

跳表 的核心时间复杂度为 O(log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 跳表？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 跳表？**

给有序链表叠加多层随机索引「快车道」，不用复杂旋转即可实现 O(log n) 查插删，Redis ZSet 底层核心。在高级数据结构相关的刷题或工程研发中，当你遇到与 跳表、Skip List、skipList 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，跳表 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 跳表 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 跳表 在真实后端或前端软件工程中有哪些应用？**

作为高级数据结构中的基础构建模块，跳表 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 跳表 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「高级数据结构」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
