# 哈希查找 (Hash Search)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈希查找（Hash Search）是通过哈希函数直接算出目标存放槽位，用空间换时间实现均摊 O(1) 瞬间命中。时间复杂度为 O(1)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 查找算法 | `O(1)` | `O(n)` | `O(n)` |

## 一句话建立直觉

**哈希查找**属于「查找算法」核心板块。用最通俗的话来说：通过哈希函数直接算出目标存放槽位，用空间换时间实现均摊 O(1) 瞬间命中。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **哈希查找** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(1)` | 最好 O(1)，最坏 O(n) |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「哈希查找、Hash Search、hashSearch、散列查找」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **哈希查找** 能否把瓶颈降维打击。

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

哈希查找 的核心时间复杂度为 O(1)，空间复杂度为 O(n)。在最坏输入下时间可能达到 O(n)。

**Q: 零基础怎么最快掌握 哈希查找？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 哈希查找？**

通过哈希函数直接算出目标存放槽位，用空间换时间实现均摊 O(1) 瞬间命中。 遇到 哈希查找、Hash Search、hashSearch 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 哈希查找 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
