# Skip List (跳表)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/data/advance/skipList?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Skip List — Layer probabilistic express lanes atop a sorted linked list for rotation-free O(log n) — Redis ZSet engine. Typical complexities: Access O(log n), Search O(log n), Insert O(log n), Delete O(log n), Space O(n). Experiment directly in the interactive sandbox below.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Advanced Structures | `O(log n)` | `O(n)` | `O(log n)` |

## Express Lanes for Linked Lists

Sorted arrays allow fast binary search yet crawl during middle insertions. Sorted linked lists insert cleanly yet cannot jump to the middle, dragging lookups to `O(n)`. Red-Black trees fix both, yet their rotations and locking logic are tricky to write.

**A Skip List keeps the simplicity of linked lists while adding express lanes above them to achieve `O(log n)` speed.**

## Express Trains and Local Stops

Picture a subway corridor. Level 1 is the local train stopping at every single sorted node. Level 2 skips ahead across roughly half the stations, and Level 3 runs express between major hubs.

To search for a target, ride the highest express line as far as you can without overshooting, then step down one level whenever the next stop goes too far, repeating until you land right on your destination.

## Hand-Tracing a Lookup

Suppose Level 1 holds `3 -> 7 -> 11 -> 19 -> 25 -> 30`, Level 2 holds `3 -> 11 -> 25`, and Level 3 holds `3 -> 25`. Let us search for `19`.

1. Start at Level 3 node `3`. Next stop is `25 > 19`, so drop down to Level 2 node `3`.
2. On Level 2, next stop `11 < 19`, so jump ahead to `11`. Peek ahead to `25 > 19`, so drop down to Level 1 node `11`.
3. On Level 1, step forward once and hit `19` immediately.

When inserting a new key, Skip Lists skip complex tree rotations entirely and **flip a coin**. Every heads promotes the node up one more express level; the first tails stops. Over many insertions, levels stay naturally balanced in `O(log n)` expected height.

## Why Redis Chose Skip Lists

Skip Lists power Redis Sorted Sets (`ZSET`), LevelDB and RocksDB MemTables, and Java's `ConcurrentSkipListMap`.

Why did Redis pick Skip Lists over Red-Black trees? Range queries (such as fetching leaderboard ranks 10 through 30) simply locate rank 10 and walk forward along Level 1, the implementation is dramatically simpler, and lock-free or fine-grained concurrency is much easier without tree-wide rotations. The small trade-off is extra pointer memory across levels, which production implementations tune using a `0.25` promotion probability and a cap like 32 max levels.

## Multi-Language Implementations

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

## Curated LeetCode Practice

- [#1206 Design Skiplist](https://leetcode.com/problems/design-skiplist/) (Hard)

## Frequently Asked Questions

**Q: What are the time and space complexities of Skip List?**

Skip List operates in O(log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Skip List?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Skip List over alternatives?**

Layer probabilistic express lanes atop a sorted linked list for rotation-free O(log n) — Redis ZSet engine. Inside Advanced Structures workflows, reach for Skip List whenever you see 跳表, Skip List, skipList requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Skip List?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Skip List actually used in real-world software engineering?**

As a core building block of Advanced Structures, Skip List powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Skip List?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Advanced Structures, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
