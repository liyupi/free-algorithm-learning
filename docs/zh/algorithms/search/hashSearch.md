# 哈希查找 (Hash Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈希查找（Hash Search），通过哈希函数直接算出目标存放槽位，用空间换时间实现均摊 O(1) 瞬间命中。它的典型时间复杂度为 O(1)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(1)` | `O(n)` | `O(n)` |

## 健身房的存包柜

鱼皮去健身房锻炼，前台发了一个专属存包手环，上面写着固定柜号。锻炼完回来拿包，鱼皮压根不需要从 1 号柜一个个拉开找（线性查找），也不需要猜中间柜子（二分查找），直接走到手环对应的柜号前一刷就开。

哈希查找（Hash Search）的本质就是给每一条数据配一个「自动算柜号的函数」，让你不管数据有多少，都能 $O(1)$ 一步直达。

## 它怎么做到一步命中

前面学过的线性查找、跳跃查找、二分查找，核心动作都是「拿目标值和数组里的元素比大小」，哪怕强如二分查找也得比 $O(\log n)$ 次，还得提前把数据排好序。

哈希查找彻底换了赛道，它用**空间换时间**。

我们先准备一块固定长度的数组当作「存包柜」（哈希表），再定好一条**哈希函数**，比如最简单的取模公式 `h(key) = key % tableSize`。存数据时，把 `key` 丢进哈希函数算出槽位号直接放进去；查数据时，拿目标 `key` 再算一遍同一个公式，直接去那个槽位里拿，压根不看其他槽位！

万一两个不同的 `key` 不巧算出了同一个槽位号怎么办？这就叫**哈希冲突**。工程里最常见的化解办法有两种，一种叫「拉链法」，在同一个槽位后面挂一条小链表把撞车的几条数据串起来；另一种叫「开放寻址法」，发现当前槽位有人坐了，就顺着往后找下一个空槽位坐下。

## 一步步手算演示

假设哈希表长度 `tableSize = 7`，哈希函数 `h(x) = x % 7`，采用拉链法依次存入 `[15, 19, 22, 30]`。

| 操作 | 计算槽位 `x % 7` | 是否冲突与结果 | 当前涉及槽位状态 |
| --- | --- | --- | --- |
| 存入 `15` | `15 % 7 = 1` | 无冲突，放入槽 1 | 槽 1 `[15]` |
| 存入 `19` | `19 % 7 = 5` | 无冲突，放入槽 5 | 槽 5 `[19]` |
| 存入 `22` | `22 % 7 = 1` | 与 `15` 冲突，挂到槽 1 链表尾 | 槽 1 `[15, 22]` |
| 存入 `30` | `30 % 7 = 2` | 无冲突，放入槽 2 | 槽 2 `[30]` |
| 查找 `19` | `19 % 7 = 5` | 直接查看槽 5，1 步命中 | 返回找到 |
| 查找 `22` | `22 % 7 = 1` | 查看槽 1，依次核对 `15`、`22`，2 步命中 | 返回找到 |
| 查找 `16` | `16 % 7 = 2` | 查看槽 2 只有 `30`，立刻确认不存在 | 返回未找到 |

只要哈希函数分散得够均匀、表里别塞得太满，每个槽位平均只挂着寥寥一两个元素，查找、插入、删除的均摊时间复杂度全是 $O(1)$，额外空间复杂度是 $O(n)$。

## 什么时候该用它

不管是日常开发里做接口缓存、用户 Session 查询、去重统计，还是刷算法题第一道「两数之和」，只要需求是**按精确的键（Key）高频快速查找**，哈希表永远是第一顺位选择。

不过如果需求变成「查 100 到 200 之间的所有订单」或者「按金额从小到大翻页」，哈希表就爱莫能助了，因为哈希打散后数据完全无序，这时候要换有序数组二分或者 B+ 树、红黑树。

## 写代码容易踩的坑

第一，**别让哈希表装太满**。表里元素数量除以总槽位数叫「负载因子」，负载因子一高冲突就会扎堆，极端情况下所有数据全挤在同一个槽位，查找瞬间从 $O(1)$ 退化成 $O(n)$！主流语言的 `HashMap` 通常在负载因子超过 `0.75` 时自动扩容并重新哈希（Rehash）。

第二，用自定义对象做 Key 时（比如 Java 里的类），必须同时正确重写 `hashCode` 和 `equals`，确保两个逻辑相等的对象一定算出相同的哈希值，否则存进去以后自己都查不出来。

第三，千万别在把对象塞进哈希表当 Key 之后，又去偷偷修改会影响它哈希值的字段，那样它的槽位号变了，对象就彻底「失联」在哈希表里了。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class HashTable:
    def __init__(self, capacity=10):
        self.capacity = capacity
        self.buckets = [[] for _ in range(capacity)]
        self.size = 0
        self.LOAD_FACTOR = 0.75
    
    # 哈希函数
    def hash(self, key):
        hash_value = 0
        for char in key:
            hash_value = (hash_value * 31 + ord(char)) % self.capacity
        return abs(hash_value)
    
    # 插入键值对
    def put(self, key, value):
        if self.size / self.capacity >= self.LOAD_FACTOR:
            self.resize(2 * self.capacity)
        
        index = self.hash(key)
        bucket = self.buckets[index]
        
        # 检查是否已存在相同的键
        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)  # 更新值
                return
        
        # 添加新的键值对
        bucket.append((key, value))
        self.size += 1
    
    # 查找键对应的值
    def get(self, key):
        index = self.hash(key)
        bucket = self.buckets[index]
        
        for k, v in bucket:
            if k == key:
                return v
        
        # 未找到
        return None
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class HashTable {
    constructor(capacity = 10) {
        this.capacity = capacity;
        this.buckets = new Array(capacity).fill(null).map(() => []);
        this.size = 0;
        this.LOAD_FACTOR = 0.75;
    }
    
    // 哈希函数
    hash(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash * 31 + key.charCodeAt(i)) % this.capacity;
        }
        return Math.abs(hash);
    }
    
    // 插入键值对
    put(key, value) {
        if (this.size / this.capacity >= this.LOAD_FACTOR) {
            this.resize(2 * this.capacity);
        }
        
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        // 检查是否已存在相同的键
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
                bucket[i].value = value; // 更新值
                return;
            }
        }
        
        // 添加新的键值对
        bucket.push({ key, value });
        this.size++;
    }
    
    // 查找键对应的值
    get(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
                return bucket[i].value;
            }
        }
        
        // 未找到
        return undefined;
    }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Hash Search
class HashTable {
    constructor(capacity = 10) {
        this.capacity = capacity;
        this.buckets = new Array(capacity).fill(null).map(() => []);
        this.size = 0;
        this.LOAD_FACTOR = 0.75;
    }
    
    // 哈希函数
    hash(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash * 31 + key.charCodeAt(i)) % this.capacity;
        }
        return Math.abs(hash);
    }
    
    // 插入键值对
    put(key, value) {
        if (this.size / this.capacity >= this.LOAD_FACTOR) {
            this.resize(2 * this.capacity);
        }
        
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        // 检查是否已存在相同的键
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
                bucket[i].value = value; // 更新值
                return;
            }
        }
        
        // 添加新的键值对
        bucket.push({ key, value });
        this.size++;
    }
    
    // 查找键对应的值
    get(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].key === key) {
                return bucket[i].value;
            }
        }
        
        // 未找到
        return undefined;
    }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class HashSearch {
    // 哈希表节点类
    static class Node {
        String key;
        int value;
        Node next;
        
        public Node(String key, int value) {
            this.key = key;
            this.value = value;
            this.next = null;
        }
    }
    
    // 哈希表类
    static class HashTable {
        private Node[] buckets;
        private int capacity;
        private int size;
        private final float LOAD_FACTOR = 0.75f; // 负载因子阈值
        
        public HashTable(int capacity) {
            this.capacity = capacity;
            this.buckets = new Node[capacity];
            this.size = 0;
        }
        
        // 哈希函数
        private int hash(String key) {
            int hash = 0;
            for (char c : key.toCharArray()) {
                hash = (hash * 31 + c) % capacity;
            }
            return Math.abs(hash);
        }
        
        // 插入键值对
        public void put(String key, int value) {
            if ((float)size / capacity >= LOAD_FACTOR) {
                resize(2 * capacity);
            }
            
            int index = hash(key);
            Node newNode = new Node(key, value);
            
            // 如果桶为空，直接插入
            if (buckets[index] == null) {
                buckets[index] = newNode;
                size++;
                return;
            }
            
            // 处理哈希冲突，使用链地址法
            Node current = buckets[index];
            
            // 检查是否已存在相同的键
            while (current != null) {
                if (current.key.equals(key)) {
                    current.value = value; // 更新值
                    return;
                }
                if (current.next == null) {
                    break;
                }
                current = current.next;
            }
            
            // 在链表末尾添加新节点
            current.next = newNode;
            size++;
        }
        
        // 扩容并重新哈希
        private void resize(int newCapacity) {
            Node[] oldBuckets = buckets;
            this.capacity = newCapacity;
            this.buckets = new Node[newCapacity];
            this.size = 0;
            for (Node head : oldBuckets) {
                Node cur = head;
                while (cur != null) {
                    put(cur.key, cur.value);
                    cur = cur.next;
                }
            }
        }

        // 查找键对应的值
        public Integer get(String key) {
            int index = hash(key);
            Node current = buckets[index];
            
            // 遍历链表查找匹配的键
            while (current != null) {
                if (current.key.equals(key)) {
                    return current.value;
                }
                current = current.next;
            }
            
            // 未找到
            return null;
        }
    }
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "math"
)

// 哈希表节点
type Node struct {
    Key   string
    Value int
    Next  *Node
}

// 哈希表
type HashTable struct {
    Buckets    []*Node
    Capacity   int
    Size       int
    LoadFactor float64
}

// 创建新的哈希表
func NewHashTable(capacity int) *HashTable {
    return &HashTable{
        Buckets:    make([]*Node, capacity),
        Capacity:   capacity,
        Size:       0,
        LoadFactor: 0.75,
    }
}

// 哈希函数
func (ht *HashTable) hash(key string) int {
    h := 0
    for _, c := range key {
        h = (h*31 + int(c)) % ht.Capacity
    }
    return int(math.Abs(float64(h)))
}

// 插入键值对
func (ht *HashTable) Put(key string, value int) {
    if float64(ht.Size)/float64(ht.Capacity) >= ht.LoadFactor {
        ht.resize(2 * ht.Capacity)
    }
    
    index := ht.hash(key)
    newNode := &Node{Key: key, Value: value}
    
    // 如果桶为空，直接插入
    if ht.Buckets[index] == nil {
        ht.Buckets[index] = newNode
        ht.Size++
        return
    }
    
    // 处理哈希冲突，使用链地址法
    current := ht.Buckets[index]
    
    // 检查是否已存在相同的键
    for current != nil {
        if current.Key == key {
            current.Value = value // 更新值
            return
        }
        if current.Next == nil {
            break
        }
        current = current.Next
    }
    
    // 在链表末尾添加新节点
    current.Next = newNode
    ht.Size++
}

// 查找键对应的值
func (ht *HashTable) Get(key string) (int, bool) {
    index := ht.hash(key)
    current := ht.Buckets[index]
    
    // 遍历链表查找匹配的键
    for current != nil {
        if current.Key == key {
            return current.Value, true
        }
        current = current.Next
    }
    
    // 未找到
    return 0, false
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

// 哈希表节点
typedef struct Node {
    char* key;
    int value;
    struct Node* next;
} Node;

// 哈希表
typedef struct {
    Node** buckets;
    int capacity;
    int size;
    float load_factor;
} HashTable;

// 创建新节点
Node* create_node(const char* key, int value) {
    Node* node = (Node*)malloc(sizeof(Node));
    node->key = strdup(key);
    node->value = value;
    node->next = NULL;
    return node;
}

// 创建哈希表
HashTable* create_hash_table(int capacity) {
    HashTable* ht = (HashTable*)malloc(sizeof(HashTable));
    ht->capacity = capacity;
    ht->size = 0;
    ht->load_factor = 0.75f;
    ht->buckets = (Node**)calloc(capacity, sizeof(Node*));
    return ht;
}

// 哈希函数
int hash(HashTable* ht, const char* key) {
    unsigned long hash = 0;
    for (int i = 0; i < strlen(key); i++) {
        hash = (hash * 31 + key[i]) % ht->capacity;
    }
    return (int)hash;
}

// 插入键值对
void put(HashTable* ht, const char* key, int value) {
    // 检查负载因子
    if ((float)ht->size / ht->capacity >= ht->load_factor) {
        // 实际应用中需要实现扩容
    }
    
    int index = hash(ht, key);
    Node* new_node = create_node(key, value);
    
    // 如果桶为空，直接插入
    if (ht->buckets[index] == NULL) {
        ht->buckets[index] = new_node;
        ht->size++;
        return;
    }
    
    // 处理哈希冲突，使用链地址法
    Node* current = ht->buckets[index];
    
    // 检查是否已存在相同的键
    while (current != NULL) {
        if (strcmp(current->key, key) == 0) {
            current->value = value; // 更新值
            free(new_node->key);
            free(new_node);
            return;
        }
        if (current->next == NULL) {
            break;
        }
        current = current->next;
    }
    
    // 在链表末尾添加新节点
    current->next = new_node;
    ht->size++;
}

// 查找键对应的值
bool get(HashTable* ht, const char* key, int* value) {
    int index = hash(ht, key);
    Node* current = ht->buckets[index];
    
    // 遍历链表查找匹配的键
    while (current != NULL) {
        if (strcmp(current->key, key) == 0) {
            *value = current->value;
            return true;
        }
        current = current->next;
    }
    
    // 未找到
    return false;
}
```

</details>

## 常见问题 (FAQ)

**Q: 哈希查找 的时间和空间复杂度分别是多少？**

哈希查找 的核心时间复杂度为 O(1)，空间复杂度为 O(n)。在极端最坏输入下时间复杂度可能退化到 O(n)，因此在实际工程与面试里要结合数据分布做保护。

**Q: 完全零基础的新手怎么最快学会 哈希查找？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 哈希查找？**

通过哈希函数直接算出目标存放槽位，用空间换时间实现均摊 O(1) 瞬间命中。在查找算法相关的刷题或工程研发中，当你遇到与 哈希查找、Hash Search、hashSearch 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，哈希查找 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 哈希查找 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 哈希查找 在真实后端或前端软件工程中有哪些应用？**

作为查找算法中的基础构建模块，哈希查找 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 哈希查找 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「查找算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
