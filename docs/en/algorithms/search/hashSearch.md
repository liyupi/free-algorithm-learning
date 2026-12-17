# Hash Search (哈希查找)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/search/hashSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Hash Search — Map keys directly to bucket slots via a hash function for amortized O(1) instant lookups. It runs in O(1) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Searching Algorithms | `O(1)` | `O(n)` | `O(n)` |

## Walking Straight to Your Locker

At the gym, Yupi never opens lockers 1 through 100 looking for his bag. His wristband tells him the exact locker number so he walks straight there.

Hash Search applies the same principle to data. A **hash function** converts a key directly into an array bucket index, trading $O(n)$ extra memory for $O(1)$ average lookups.

## Handling Collisions Cleanly

When two distinct keys map to the same slot, a **hash collision** occurs. Two classic strategies resolve it. **Separate chaining** stores a small linked list (or dynamic list) inside each bucket, while **open addressing** probes forward to the next empty slot.

## Step-by-Step Hand Trace

Take a hash table of size `7` with `h(x) = x % 7` and separate chaining, then insert `[15, 19, 22, 30]`.

| Operation | Bucket `x % 7` | Outcome | Affected Bucket |
| --- | --- | --- | --- |
| Insert `15` | `1` | Placed in bucket `1` | Bucket 1 `[15]` |
| Insert `19` | `5` | Placed in bucket `5` | Bucket 5 `[19]` |
| Insert `22` | `1` | Collides with `15`, appended | Bucket 1 `[15, 22]` |
| Insert `30` | `2` | Placed in bucket `2` | Bucket 2 `[30]` |
| Search `19` | `5` | Instant hit in 1 check | Found |
| Search `22` | `1` | Checks `15`, then hits `22` | Found |
| Search `16` | `2` | Sees only `30`, stops | Not found |

With a well-distributed hash function and controlled load factor, average lookup runs in $O(1)$ time, while the pathological all-collision worst case degrades to $O(n)$.

## When to Use It and Common Pitfalls

Reach for Hash Search for exact-match lookups, deduplication, caching, frequency counting, and Two Sum. Because hashing scrambles key order, switch to Binary Search or balanced trees whenever you need range queries or sorted iteration.

Avoid three classic bugs. Resize and rehash once the load factor climbs too high (around `0.75`). Keep custom key equality and hash functions consistent. And never mutate a key's hash-relevant fields after inserting it into a hash map.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Hash Search?**

Hash Search operates in O(1) time and O(n) space. Worst-case time can reach O(n), so guard against adversarial inputs in production.

**Q: What is the fastest way for beginners to master Hash Search?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Hash Search over alternatives?**

Map keys directly to bucket slots via a hash function for amortized O(1) instant lookups. Inside Searching Algorithms workflows, reach for Hash Search whenever you see 哈希查找, Hash Search, hashSearch requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Hash Search?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Hash Search actually used in real-world software engineering?**

As a core building block of Searching Algorithms, Hash Search powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Hash Search?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Searching Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
