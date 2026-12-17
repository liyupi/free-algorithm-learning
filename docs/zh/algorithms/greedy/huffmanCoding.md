# 哈夫曼编码 (Huffman Coding)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈夫曼编码（Huffman Coding）是高频字符配短编码、低频配长编码，用小根堆自底向上合并出最优前缀无损压缩树。时间复杂度为 O(n log n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 一句话建立直觉

**哈夫曼编码** 属于「贪心算法」核心板块。用最通俗的大白话来理解，高频字符配短编码、低频配长编码，用小根堆自底向上合并出最优前缀无损压缩树。

很多零基础同学一开始学算法容易直接死背代码模板，结果换个题目条件就写不出来。更高效的学习姿势是先看上方的白板示意图，再去互动演示工坊里单步点几下，亲眼看着数组、指针或节点是怎么随着每一步推进发生变化的，等脑海里有了画面，代码自然水到渠成。

## 循序渐进拆解核心流程

要真正掌握 **哈夫曼编码**，我们可以把它的完整思考过程拆成三个连贯的阶段来理解。

首先我们需要把问题里的核心状态和「不变量」定义清楚，也就是想明白程序在运行过程中要靠哪些指针、数组、哈希表或者树节点来记录信息，确保每执行完一步之后，数据之间的基本规则都不会被破坏。

接着我们沿着单步转移规则向前推进算法逻辑。在动手写循环或者递归的时候，一定要格外留意空输入、只有一个元素、全部元素重复以及数组下标边界这些极端情况，因为线上代码和面试手撕中绝大多数隐蔽缺陷都藏在这些角落里。

最后我们在草稿纸上找一组四到五个元素的极小数据，亲手模拟两三轮核对结果，顺便检查一下额外开辟的内存空间还有没有压缩余地，例如能不能用滚动变量或原地交换把空间复杂度再降一个量级。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候应该第一时间想到它？

无论是在日常业务开发里优化慢接口，还是在技术面试中面对限时手撕题，只要你发现需求里出现了「哈夫曼编码、Huffman Coding、huffmanCoding、赫夫曼树」这类高频关键词，或者自己先写出来的暴力双重循环已经卡在超时边缘，就可以立刻评估是否能够用 **哈夫曼编码** 来打破性能瓶颈。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
class HuffmanNode:
    def __init__(self, char, freq):
        self.char = char    # 字符
        self.freq = freq    # 频率
        self.left = None    # 左子节点
        self.right = None   # 右子节点
    
    def __lt__(self, other):
        return self.freq < other.freq

def huffman_coding(frequencies):
    import heapq
    
    # 1. 创建初始节点列表（优先队列）
    heap = []
    for char, freq in frequencies.items():
        heapq.heappush(heap, HuffmanNode(char, freq))
    
    # 2. 构建Huffman树
    while len(heap) > 1:
        # 选择频率最小的两个节点
        left = heapq.heappop(heap)
        right = heapq.heappop(heap)
        
        # 创建新的父节点
        parent = HuffmanNode('', left.freq + right.freq)
        parent.left = left
        parent.right = right
        
        # 将新节点添加到优先队列中
        heapq.heappush(heap, parent)
    
    # 3. 获取树的根节点
    root = heap[0] if heap else None
    
    # 4. 生成编码表
    codes = {}
    generate_codes(root, '', codes)
    
    return codes

def generate_codes(node, code, codes):
    if node is None:
        return
    
    # 如果是叶子节点，保存编码
    if not node.left and not node.right:
        codes[node.char] = code
    
    # 递归处理左子树，添加"0"
    generate_codes(node.left, code + '0', codes)
    
    # 递归处理右子树，添加"1"
    generate_codes(node.right, code + '1', codes)
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class HuffmanNode {
  constructor(char, freq) {
    this.char = char;   // 字符
    this.freq = freq;   // 频率
    this.left = null;   // 左子节点
    this.right = null;  // 右子节点
  }
}

function huffmanCoding(frequencies) {
  // 1. 创建初始节点列表
  const nodes = [];
  for (const char in frequencies) {
    nodes.push(new HuffmanNode(char, frequencies[char]));
  }
  
  // 2. 按频率排序
  nodes.sort((a, b) => a.freq - b.freq);
  
  // 3. 构建Huffman树
  while (nodes.length > 1) {
    // 选择频率最小的两个节点
    const left = nodes.shift();
    const right = nodes.shift();
    
    // 创建新的父节点
    const parent = new HuffmanNode('', left.freq + right.freq);
    parent.left = left;
    parent.right = right;
    
    // 将新节点添加到列表中并重新排序
    nodes.push(parent);
    nodes.sort((a, b) => a.freq - b.freq);
  }
  
  // 4. 获取树的根节点
  const root = nodes[0];
  
  // 5. 生成编码表
  const codes = {};
  generateCodes(root, '', codes);
  
  return codes;
}

function generateCodes(node, code, codes) {
  // 如果是叶子节点，保存编码
  if (!node.left && !node.right) {
    codes[node.char] = code;
    return;
  }
  
  // 递归处理左子树，添加"0"
  if (node.left) {
    generateCodes(node.left, code + '0', codes);
  }
  
  // 递归处理右子树，添加"1"
  if (node.right) {
    generateCodes(node.right, code + '1', codes);
  }
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Huffman Coding
class HuffmanNode {
  constructor(char, freq) {
    this.char = char;   // 字符
    this.freq = freq;   // 频率
    this.left = null;   // 左子节点
    this.right = null;  // 右子节点
  }
}

function huffmanCoding(frequencies) {
  // 1. 创建初始节点列表
  const nodes = [];
  for (const char in frequencies) {
    nodes.push(new HuffmanNode(char, frequencies[char]));
  }
  
  // 2. 按频率排序
  nodes.sort((a, b) => a.freq - b.freq);
  
  // 3. 构建Huffman树
  while (nodes.length > 1) {
    // 选择频率最小的两个节点
    const left = nodes.shift();
    const right = nodes.shift();
    
    // 创建新的父节点
    const parent = new HuffmanNode('', left.freq + right.freq);
    parent.left = left;
    parent.right = right;
    
    // 将新节点添加到列表中并重新排序
    nodes.push(parent);
    nodes.sort((a, b) => a.freq - b.freq);
  }
  
  // 4. 获取树的根节点
  const root = nodes[0];
  
  // 5. 生成编码表
  const codes = {};
  generateCodes(root, '', codes);
  
  return codes;
}

function generateCodes(node, code, codes) {
  // 如果是叶子节点，保存编码
  if (!node.left && !node.right) {
    codes[node.char] = code;
    return;
  }
  
  // 递归处理左子树，添加"0"
  if (node.left) {
    generateCodes(node.left, code + '0', codes);
  }
  
  // 递归处理右子树，添加"1"
  if (node.right) {
    generateCodes(node.right, code + '1', codes);
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class HuffmanNode implements Comparable<HuffmanNode> {
    char character;
    int frequency;
    HuffmanNode left;
    HuffmanNode right;
    
    public HuffmanNode(char character, int frequency) {
        this.character = character;
        this.frequency = frequency;
        this.left = null;
        this.right = null;
    }
    
    @Override
    public int compareTo(HuffmanNode other) {
        return this.frequency - other.frequency;
    }
}

public class HuffmanCoding {
    public static Map<Character, String> encode(Map<Character, Integer> frequencies) {
        // 创建优先队列
        PriorityQueue<HuffmanNode> pq = new PriorityQueue<>();
        
        // 添加所有字符节点到优先队列
        for (Map.Entry<Character, Integer> entry : frequencies.entrySet()) {
            pq.add(new HuffmanNode(entry.getKey(), entry.getValue()));
        }
        
        // 构建Huffman树
        while (pq.size() > 1) {
            // 取出两个频率最小的节点
            HuffmanNode left = pq.poll();
            HuffmanNode right = pq.poll();
            
            // 创建新的内部节点
            HuffmanNode parent = new HuffmanNode('\0', left.frequency + right.frequency);
            parent.left = left;
            parent.right = right;
            
            // 将新节点添加到优先队列
            pq.add(parent);
        }
        
        // 获取Huffman树的根节点
        HuffmanNode root = pq.poll();
        
        // 生成编码表
        Map<Character, String> codes = new HashMap<>();
        generateCodes(root, "", codes);
        
        return codes;
    }
    
    private static void generateCodes(HuffmanNode node, String code, Map<Character, String> codes) {
        if (node == null) {
            return;
        }
        
        // 如果是叶子节点，保存编码
        if (node.left == null && node.right == null) {
            codes.put(node.character, code);
            return;
        }
        
        // 递归处理左子树，添加"0"
        generateCodes(node.left, code + "0", codes);
        
        // 递归处理右子树，添加"1"
        generateCodes(node.right, code + "1", codes);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <queue>
#include <unordered_map>
#include <string>
#include <vector>

struct HuffmanNode {
    char character;
    int frequency;
    HuffmanNode *left, *right;
    
    HuffmanNode(char character, int frequency) : 
        character(character), frequency(frequency), left(nullptr), right(nullptr) {}
};

struct Compare {
    bool operator()(HuffmanNode* a, HuffmanNode* b) {
        return a->frequency > b->frequency;
    }
};

void generateCodes(HuffmanNode* root, std::string code, 
                   std::unordered_map<char, std::string>& codes) {
    if (!root) return;
    
    // 如果是叶子节点，保存编码
    if (!root->left && !root->right) {
        codes[root->character] = code;
        return;
    }
    
    // 递归处理左子树，添加"0"
    generateCodes(root->left, code + "0", codes);
    
    // 递归处理右子树，添加"1"
    generateCodes(root->right, code + "1", codes);
}

std::unordered_map<char, std::string> huffmanCoding(std::unordered_map<char, int>& frequencies) {
    // 创建最小堆（优先队列）
    std::priority_queue<HuffmanNode*, std::vector<HuffmanNode*>, Compare> pq;
    
    // 添加所有字符节点到优先队列
    for (auto& pair : frequencies) {
        pq.push(new HuffmanNode(pair.first, pair.second));
    }
    
    // 构建Huffman树
    while (pq.size() > 1) {
        // 取出两个频率最小的节点
        HuffmanNode* left = pq.top(); pq.pop();
        HuffmanNode* right = pq.top(); pq.pop();
        
        // 创建新的内部节点
        HuffmanNode* parent = new HuffmanNode('\0', left->frequency + right->frequency);
        parent->left = left;
        parent->right = right;
        
        // 将新节点添加到优先队列
        pq.push(parent);
    }
    
    // 获取Huffman树的根节点
    HuffmanNode* root = pq.empty() ? nullptr : pq.top();
    
    // 生成编码表
    std::unordered_map<char, std::string> codes;
    generateCodes(root, "", codes);
    
    return codes;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "container/heap"
    "fmt"
    "strings"
)

// 定义Huffman树的节点
type Node struct {
    char       rune
    frequency  int
    left, right *Node
}

// 优先队列实现
type PriorityQueue []*Node

func (pq PriorityQueue) Len() int { return len(pq) }
func (pq PriorityQueue) Less(i, j int) bool { return pq[i].frequency < pq[j].frequency }
func (pq PriorityQueue) Swap(i, j int) { pq[i], pq[j] = pq[j], pq[i] }

func (pq *PriorityQueue) Push(x interface{}) {
    *pq = append(*pq, x.(*Node))
}

func (pq *PriorityQueue) Pop() interface{} {
    old := *pq
    n := len(old)
    item := old[n-1]
    *pq = old[0 : n-1]
    return item
}

// 构建Huffman树
func buildHuffmanTree(frequencies map[rune]int) *Node {
    pq := &PriorityQueue{}
    heap.Init(pq)
    
    // 创建叶节点并加入优先队列
    for char, freq := range frequencies {
        heap.Push(pq, &Node{char: char, frequency: freq})
    }
    
    // 构建Huffman树
    for pq.Len() > 1 {
        // 取出两个权重最小的节点
        left := heap.Pop(pq).(*Node)
        right := heap.Pop(pq).(*Node)
        
        // 创建新的内部节点，权重为两个节点的权重之和
        parent := &Node{
            char:      0,
            frequency: left.frequency + right.frequency,
            left:      left,
            right:     right,
        }
        
        // 将新节点加入优先队列
        heap.Push(pq, parent)
    }
    
    // 返回Huffman树的根节点
    if pq.Len() > 0 {
        return heap.Pop(pq).(*Node)
    }
    return nil
}

// 生成Huffman编码
func generateCodes(root *Node) map[rune]string {
    codes := make(map[rune]string)
    generateCodesRecursive(root, "", codes)
    return codes
}

func generateCodesRecursive(node *Node, code string, codes map[rune]string) {
    if node == nil {
        return
    }
    
    // 如果是叶节点，存储字符和对应的编码
    if node.left == nil && node.right == nil {
        codes[node.char] = code
    }
    
    // 递归遍历左子树，编码追加0
    generateCodesRecursive(node.left, code+"0", codes)
    
    // 递归遍历右子树，编码追加1
    generateCodesRecursive(node.right, code+"1", codes)
}

// 编码字符串
func encode(text string, codes map[rune]string) string {
    var encodedText strings.Builder
    
    for _, char := range text {
        encodedText.WriteString(codes[char])
    }
    
    return encodedText.String()
}

// 解码字符串
func decode(encodedText string, root *Node) string {
    var decodedText strings.Builder
    current := root
    
    for _, bit := range encodedText {
        // 根据位选择左子树或右子树
        if bit == '0' {
            current = current.left
        } else {
            current = current.right
        }
        
        // 如果到达叶节点，找到一个字符
        if current.left == nil && current.right == nil {
            decodedText.WriteRune(current.char)
            current = root // 重置为根节点，开始下一个字符的解码
        }
    }
    
    return decodedText.String()
}

func main() {
    // 示例文本
    text := "abcdefabcdeabcdabcaba"
    
    // 计算频率
    frequencies := make(map[rune]int)
    for _, char := range text {
        frequencies[char]++
    }
    
    // 构建Huffman树
    root := buildHuffmanTree(frequencies)
    
    // 生成编码
    codes := generateCodes(root)
    
    // 打印编码
    fmt.Println("Huffman编码:")
    for char, code := range codes {
        fmt.Printf("%c: %s\n", char, code)
    }
    
    // 编码文本
    encodedText := encode(text, codes)
    fmt.Printf("\n编码后的文本: %s\n", encodedText)
    
    // 解码文本
    decodedText := decode(encodedText, root)
    fmt.Printf("解码后的文本: %s\n", decodedText)
    
    // 计算压缩率
    originalSize := len(text) * 8 // 假设每个字符用8位表示
    compressedSize := len(encodedText)
    compressionRatio := float64(originalSize-compressedSize) / float64(originalSize) * 100
    
    fmt.Printf("\n原始大小: %d 位\n", originalSize)
    fmt.Printf("压缩后大小: %d 位\n", compressedSize)
    fmt.Printf("压缩率: %.2f%%\n", compressionRatio)
}
```

</details>

<details>
<summary><b>C</b></summary>

```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// 定义Huffman树的节点
typedef struct Node {
    char data;
    int frequency;
    struct Node* left;
    struct Node* right;
} Node;

// 用于优先队列的节点
typedef struct {
    Node* node;
    int priority;
} QueueNode;

// 优先队列
typedef struct {
    QueueNode* nodes;
    int size;
    int capacity;
} PriorityQueue;

// 创建新节点
Node* createNode(char data, int frequency) {
    Node* node = (Node*)malloc(sizeof(Node));
    node->data = data;
    node->frequency = frequency;
    node->left = NULL;
    node->right = NULL;
    return node;
}

// 初始化优先队列
PriorityQueue* initPriorityQueue(int capacity) {
    PriorityQueue* pq = (PriorityQueue*)malloc(sizeof(PriorityQueue));
    pq->nodes = (QueueNode*)malloc(capacity * sizeof(QueueNode));
    pq->size = 0;
    pq->capacity = capacity;
    return pq;
}

// 入队
void enqueue(PriorityQueue* pq, Node* node) {
    int i;
    for (i = pq->size - 1; i >= 0; i--) {
        if (pq->nodes[i].priority <= node->frequency) {
            break;
        }
        pq->nodes[i + 1] = pq->nodes[i];
    }
    
    pq->nodes[i + 1].node = node;
    pq->nodes[i + 1].priority = node->frequency;
    pq->size++;
}

// 出队
Node* dequeue(PriorityQueue* pq) {
    return pq->nodes[--pq->size].node;
}

// 构建Huffman树
Node* buildHuffmanTree(PriorityQueue* pq) {
    while (pq->size > 1) {
        // 取出两个权重最小的节点
        Node* left = dequeue(pq);
        Node* right = dequeue(pq);
        
        // 创建新的内部节点，权重为两个节点的权重之和
        Node* parent = createNode('\0', left->frequency + right->frequency);
        parent->left = left;
        parent->right = right;
        
        // 将新节点加入优先队列
        enqueue(pq, parent);
    }
    
    // 返回Huffman树的根节点
    return pq->size > 0 ? dequeue(pq) : NULL;
}

// 生成Huffman编码
void generateCodes(Node* node, char* code, int depth, char** codes, char* chars, int* index) {
    if (node == NULL) {
        return;
    }
    
    // 如果是叶节点，存储字符和对应的编码
    if (node->left == NULL && node->right == NULL) {
        code[depth] = '\0';
        chars[*index] = node->data;
        codes[*index] = (char*)malloc((depth + 1) * sizeof(char));
        strcpy(codes[*index], code);
        (*index)++;
        return;
    }
    
    // 递归遍历左子树，编码追加0
    code[depth] = '0';
    generateCodes(node->left, code, depth + 1, codes, chars, index);
    
    // 递归遍历右子树，编码追加1
    code[depth] = '1';
    generateCodes(node->right, code, depth + 1, codes, chars, index);
}

// 编码字符串
void encode(char* text, char** codes, char* chars, int charsCount, char* encodedText) {
    encodedText[0] = '\0';
    
    for (int i = 0; text[i] != '\0'; i++) {
        for (int j = 0; j < charsCount; j++) {
            if (text[i] == chars[j]) {
                strcat(encodedText, codes[j]);
                break;
            }
        }
    }
}

// 解码字符串
void decode(char* encodedText, Node* root, char* decodedText) {
    Node* current = root;
    int i = 0, j = 0;
    
    while (encodedText[i] != '\0') {
        // 根据位选择左子树或右子树
        if (encodedText[i] == '0') {
            current = current->left;
        } else {
            current = current->right;
        }
        
        // 如果到达叶节点，找到一个字符
        if (current->left == NULL && current->right == NULL) {
            decodedText[j++] = current->data;
            current = root; // 重置为根节点，开始下一个字符的解码
        }
        
        i++;
    }
    
    decodedText[j] = '\0';
}

// 释放Huffman树的内存
void freeTree(Node* node) {
    if (node == NULL) {
        return;
    }
    
    freeTree(node->left);
    freeTree(node->right);
    free(node);
}

int main() {
    // 示例文本
    char text[] = "abcdefabcdeabcdabcaba";
    int textLength = strlen(text);
    
    // 计算频率
    int frequencies[256] = {0};
    for (int i = 0; i < textLength; i++) {
        frequencies[(unsigned char)text[i]]++;
    }
    
    // 创建优先队列
    int uniqueChars = 0;
    for (int i = 0; i < 256; i++) {
        if (frequencies[i] > 0) {
            uniqueChars++;
        }
    }
    
    PriorityQueue* pq = initPriorityQueue(uniqueChars);
    
    // 将字符节点加入队列
    for (int i = 0; i < 256; i++) {
        if (frequencies[i] > 0) {
            Node* node = createNode((char)i, frequencies[i]);
            enqueue(pq, node);
        }
    }
    
    // 构建Huffman树
    Node* root = buildHuffmanTree(pq);
    
    // 生成编码
    char** codes = (char**)malloc(uniqueChars * sizeof(char*));
    char* chars = (char*)malloc(uniqueChars * sizeof(char));
    char* tempCode = (char*)malloc(100 * sizeof(char)); // 假设编码长度不超过100
    int index = 0;
    
    generateCodes(root, tempCode, 0, codes, chars, &index);
    
    // 打印编码
    printf("Huffman编码:\n");
    for (int i = 0; i < uniqueChars; i++) {
        printf("%c: %s\n", chars[i], codes[i]);
    }
    
    // 编码文本
    char* encodedText = (char*)malloc(textLength * 100 * sizeof(char)); // 假设编码后长度不超过原文本的100倍
    encode(text, codes, chars, uniqueChars, encodedText);
    printf("\n编码后的文本: %s\n", encodedText);
    
    // 解码文本
    char* decodedText = (char*)malloc((textLength + 1) * sizeof(char));
    decode(encodedText, root, decodedText);
    printf("解码后的文本: %s\n", decodedText);
    
    // 计算压缩率
    int originalSize = textLength * 8; // 假设每个字符用8位表示
    int compressedSize = strlen(encodedText);
    double compressionRatio = (double)(originalSize - compressedSize) / originalSize * 100;
    
    printf("\n原始大小: %d 位\n", originalSize);
    printf("压缩后大小: %d 位\n", compressedSize);
    printf("压缩率: %.2f%%\n", compressionRatio);
    
    // 释放内存
    freeTree(root);
    free(pq->nodes);
    free(pq);
    
    for (int i = 0; i < uniqueChars; i++) {
        free(codes[i]);
    }
    free(codes);
    free(chars);
    free(tempCode);
    free(encodedText);
    free(decodedText);
    
    return 0;
}
```

</details>

## 常见问题 (FAQ)

**Q: 哈夫曼编码 的时间和空间复杂度分别是多少？**

哈夫曼编码 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 哈夫曼编码？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 哈夫曼编码？**

高频字符配短编码、低频配长编码，用小根堆自底向上合并出最优前缀无损压缩树。在贪心算法相关的刷题或工程研发中，当你遇到与 哈夫曼编码、Huffman Coding、huffmanCoding 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，哈夫曼编码 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 哈夫曼编码 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 哈夫曼编码 在真实后端或前端软件工程中有哪些应用？**

作为贪心算法中的基础构建模块，哈夫曼编码 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 哈夫曼编码 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「贪心算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
