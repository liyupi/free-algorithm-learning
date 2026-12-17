# 哈希查找 (Hash Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈希查找（Hash Search）是通过哈希函数直接算出目标存放槽位，用空间换时间实现均摊 O(1) 瞬间命中。时间复杂度为 O(1)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(1)` | `O(n)` | `O(n)` |

## 一句话建立直觉

**哈希查找** 属于「查找算法」核心板块。用最通俗的大白话来理解，通过哈希函数直接算出目标存放槽位，用空间换时间实现均摊 O(1) 瞬间命中。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **哈希查找**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(1)` | 最好 O(1)，最坏 O(n) |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「哈希查找、Hash Search、hashSearch、散列查找」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **哈希查找** 来打破性能瓶颈。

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
