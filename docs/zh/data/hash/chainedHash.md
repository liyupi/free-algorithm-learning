# 哈希表（链地址法） (Hash Table (Separate Chaining))

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈希表（链地址法）（Hash Table (Separate Chaining)），数组桶 + 链表（Java HashMap 超过 8 节点转红黑树）化解哈希冲突，工程界最核心的 O(1) 键值结构。它的典型操作复杂度为访问 O(1)、查找 O(1)、插入 O(1)、删除 O(1)，空间复杂度为 O(n)，可以直接在下方互动工坊里实时增删查并观察内存变化。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 哈希与缓存 | `O(1)` | `O(n)` | `O(1)` |

## 快递驿站按号找货架

鱼皮双十一买了一堆配件，去楼下快递驿站取件。店里堆着几千个包裹，老板压根不用挨个弯腰翻找。

老板瞄一眼鱼皮的手机尾号，按固定规则（哈希函数）一算，立刻就知道包裹躺在「2 号货架」，走过去一把拎出来。哈希表干的就是一模一样的活儿，它把任意键 `key` 算成一个数组下标，让查找、插入和删除在平均情况下都能做到 **$O(1)$**。

## 两个包裹撞车怎么办

货架数量总归有限，不同手机号算完偶尔也会分到同一个货架上，这就是「**哈希冲突**」。

最经典的解决办法叫「链地址法（拉链法）」，每个货架桶里都挂一条链表，撞车的包裹按顺序挂在同一条链上就行。

我们拿一个只有 5 个桶、哈希规则是 `key % 5` 的迷你哈希表手算一遍，依次存入 `2`、`10` 和 `7`。

| 步骤 | 插入键 `key` | 计算桶号 `key % 5` | 该桶内的链表状态 |
| --- | --- | --- | --- |
| 第 1 步 | `2` | `2` | `桶 2 -> [2]` |
| 第 2 步 | `10` | `0` | `桶 0 -> [10]` |
| 第 3 步 | `7` | `2`（撞车！） | `桶 2 -> [2] -> [7]` |

回头要查 `7` 在不在表里时，先算出它在 `2` 号桶，顺着短链表扫过 `2` 就摸到了 `7`，照样很快。

## 链表变长和扩容机制

万一运气很差，或者有人故意构造一堆撞车数据全挤进同一个桶，一条链表拉得很长，查找就会退化成 $O(n)$。

Java 8 的 `HashMap` 专门打了补丁，当某条链表长度超过 `8` 且总桶数达到 `64` 时，自动把链表原地转成**红黑树**，把最坏查找复杂度拉回 $O(\log n)$。

平时还会盯紧「负载因子（元素总数除以桶总数）」。一旦超过阈值（比如 Java 默认的 `0.75`），说明桶太挤了，哈希表会自动把数组扩容成原来 2 倍，把所有元素重新分配新桶位（Rehash），让每条链表始终保持短短一两节。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
# 链地址法哈希表简化实现
class HashTable:
    def __init__(self, size=7):
        # 创建桶数组，每个桶初始化为空列表
        self.buckets = [[] for _ in range(size)]
        self.size = size
    
    # 哈希函数 - 除法散列法
    def hash(self, key):
        # 数字直接取模
        if isinstance(key, (int, float)):
            return int(key) % self.size
        
        # 字符串计算ASCII码总和再取模
        if isinstance(key, str):
            hash_code = sum(ord(char) for char in key)
            return hash_code % self.size
        
        # 其他类型转为字符串处理
        return len(str(key)) % self.size
    
    # 设置键值对
    def set(self, key, value):
        index = self.hash(key)
        bucket = self.buckets[index]
        
        # 检查键是否已存在
        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)  # 更新现有值
                return
        
        # 添加新键值对
        bucket.append((key, value))
    
    # 获取键对应的值
    def get(self, key):
        index = self.hash(key)
        bucket = self.buckets[index]
        
        # 遍历链表查找键
        for k, v in bucket:
            if k == key:
                return v
        
        return None  # 键不存在
    
    # 删除键值对
    def delete(self, key):
        index = self.hash(key)
        bucket = self.buckets[index]
        
        # 遍历查找并删除
        for i, (k, v) in enumerate(bucket):
            if k == key:
                del bucket[i]
                return True
        
        return False  # 键不存在
    
    # 检查键是否存在
    def has(self, key):
        index = self.hash(key)
        return any(k == key for k, _ in self.buckets[index])

# 使用示例
hash_table = HashTable()
hash_table.set('name', 'Alice')
hash_table.set('age', 25)
print(hash_table.get('name'))  # 输出: Alice
hash_table.delete('name')
print(hash_table.has('name'))  # 输出: False
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 链地址法哈希表简化实现
class HashTable {
  constructor(size = 7) {
    // 创建桶数组，每个桶初始化为空数组
    this.buckets = Array(size).fill().map(() => []);
    this.size = size;
  }
  
  // 哈希函数 - 除法散列法
  hash(key) {
    // 数字直接取模
    if (typeof key === 'number') {
      return key % this.size;
    }
    
    // 字符串计算ASCII码总和再取模
    if (typeof key === 'string') {
      let hashCode = 0;
      for (let i = 0; i < key.length; i++) {
        hashCode += key.charCodeAt(i);
      }
      return hashCode % this.size;
    }
    
    // 其他类型转为字符串处理
    return String(key).length % this.size;
  }
  
  // 设置键值对
  set(key, value) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 检查键是否已存在
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket[i].value = value; // 更新现有值
        return;
      }
    }
    
    // 添加新键值对
    bucket.push({ key, value });
  }
  
  // 获取键对应的值
  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 遍历链表查找键
    for (const entry of bucket) {
      if (entry.key === key) {
        return entry.value;
      }
    }
    
    return undefined; // 键不存在
  }
  
  // 删除键值对
  delete(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 遍历查找并删除
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        return true;
      }
    }
    
    return false; // 键不存在
  }
  
  // 检查键是否存在
  has(key) {
    const index = this.hash(key);
    return this.buckets[index].some(entry => entry.key === key);
  }
}

// 使用示例
const hashTable = new HashTable();
hashTable.set('name', 'Alice');
hashTable.set('age', 25);
console.log(hashTable.get('name')); // 输出: Alice
hashTable.delete('name');
console.log(hashTable.has('name')); // 输出: false
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Hash Table (Separate Chaining)
// 链地址法哈希表简化实现
class HashTable {
  constructor(size = 7) {
    // 创建桶数组，每个桶初始化为空数组
    this.buckets = Array(size).fill().map(() => []);
    this.size = size;
  }
  
  // 哈希函数 - 除法散列法
  hash(key) {
    // 数字直接取模
    if (typeof key === 'number') {
      return key % this.size;
    }
    
    // 字符串计算ASCII码总和再取模
    if (typeof key === 'string') {
      let hashCode = 0;
      for (let i = 0; i < key.length; i++) {
        hashCode += key.charCodeAt(i);
      }
      return hashCode % this.size;
    }
    
    // 其他类型转为字符串处理
    return String(key).length % this.size;
  }
  
  // 设置键值对
  set(key, value) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 检查键是否已存在
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket[i].value = value; // 更新现有值
        return;
      }
    }
    
    // 添加新键值对
    bucket.push({ key, value });
  }
  
  // 获取键对应的值
  get(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 遍历链表查找键
    for (const entry of bucket) {
      if (entry.key === key) {
        return entry.value;
      }
    }
    
    return undefined; // 键不存在
  }
  
  // 删除键值对
  delete(key) {
    const index = this.hash(key);
    const bucket = this.buckets[index];
    
    // 遍历查找并删除
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        return true;
      }
    }
    
    return false; // 键不存在
  }
  
  // 检查键是否存在
  has(key) {
    const index = this.hash(key);
    return this.buckets[index].some(entry => entry.key === key);
  }
}

// 使用示例
const hashTable = new HashTable();
hashTable.set('name', 'Alice');
hashTable.set('age', 25);
console.log(hashTable.get('name')); // 输出: Alice
hashTable.delete('name');
console.log(hashTable.has('name')); // 输出: false
```

</details>

<details>
<summary><b>Java</b></summary>

```java
// 链地址法哈希表简化实现
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class HashTable<K, V> {
    private List<LinkedList<Entry<K, V>>> buckets;
    private int size;
    
    // 键值对节点类
    private static class Entry<K, V> {
        K key;
        V value;
        
        Entry(K key, V value) {
            this.key = key;
            this.value = value;
        }
    }
    
    // 构造函数
    public HashTable(int size) {
        this.size = size;
        this.buckets = new ArrayList<>(size);
        
        // 初始化所有桶
        for (int i = 0; i < size; i++) {
            buckets.add(new LinkedList<>());
        }
    }
    
    public HashTable() {
        this(7);  // 默认大小为7
    }
    
    // 哈希函数
    private int hash(K key) {
        return Math.abs(key.hashCode()) % size;
    }
    
    // 设置键值对
    public void put(K key, V value) {
        int index = hash(key);
        LinkedList<Entry<K, V>> bucket = buckets.get(index);
        
        // 检查键是否已存在
        for (Entry<K, V> entry : bucket) {
            if (entry.key.equals(key)) {
                entry.value = value;  // 更新现有值
                return;
            }
        }
        
        // 添加新键值对
        bucket.add(new Entry<>(key, value));
    }
    
    // 获取键对应的值
    public V get(K key) {
        int index = hash(key);
        LinkedList<Entry<K, V>> bucket = buckets.get(index);
        
        // 遍历链表查找键
        for (Entry<K, V> entry : bucket) {
            if (entry.key.equals(key)) {
                return entry.value;
            }
        }
        
        return null;  // 键不存在
    }
    
    // 删除键值对
    public boolean remove(K key) {
        int index = hash(key);
        LinkedList<Entry<K, V>> bucket = buckets.get(index);
        
        // 遍历查找并删除
        for (Entry<K, V> entry : bucket) {
            if (entry.key.equals(key)) {
                return bucket.remove(entry);
            }
        }
        
        return false;  // 键不存在
    }
    
    // 检查键是否存在
    public boolean containsKey(K key) {
        int index = hash(key);
        LinkedList<Entry<K, V>> bucket = buckets.get(index);
        
        for (Entry<K, V> entry : bucket) {
            if (entry.key.equals(key)) {
                return true;
            }
        }
        
        return false;
    }
}
```

</details>

## 常见问题 (FAQ)

**Q: 哈希表（链地址法） 的时间和空间复杂度分别是多少？**

哈希表（链地址法） 的核心时间复杂度为 O(1)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 哈希表（链地址法）？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 哈希表（链地址法）？**

数组桶 + 链表（Java HashMap 超过 8 节点转红黑树）化解哈希冲突，工程界最核心的 O(1) 键值结构。在哈希与缓存相关的刷题或工程研发中，当你遇到与 哈希表（链地址法）、Hash Table (Separate Chaining)、chainedHash 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，哈希表（链地址法） 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 哈希表（链地址法） 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 哈希表（链地址法） 在真实后端或前端软件工程中有哪些应用？**

作为哈希与缓存中的基础构建模块，哈希表（链地址法） 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 哈希表（链地址法） 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「哈希与缓存」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
