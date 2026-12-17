# 哈夫曼编码 (Huffman Coding)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

哈夫曼编码（Huffman Coding）是高频字符配短编码、低频配长编码，用小根堆自底向上合并出最优前缀无损压缩树。时间复杂度为 O(n log n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 贪心算法 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 一句话建立直觉

**哈夫曼编码**属于「贪心算法」核心板块。用最通俗的话来说：高频字符配短编码、低频配长编码，用小根堆自底向上合并出最优前缀无损压缩树。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **哈夫曼编码** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「哈夫曼编码、Huffman Coding、huffmanCoding、赫夫曼树」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **哈夫曼编码** 能否把瓶颈降维打击。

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

哈夫曼编码 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 哈夫曼编码？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 哈夫曼编码？**

高频字符配短编码、低频配长编码，用小根堆自底向上合并出最优前缀无损压缩树。 遇到 哈夫曼编码、Huffman Coding、huffmanCoding 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: 哈夫曼编码 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
