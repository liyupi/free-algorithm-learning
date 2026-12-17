# Huffman Coding (哈夫曼编码)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/greedy/huffmanCoding?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Huffman Coding — Greedily merge the two lowest-frequency nodes via a min-heap to build an optimal prefix-free compression tree. It runs in O(n log n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Greedy Algorithms | `O(n log n)` | `O(n)` | `O(n log n)` |

## Start with a Compression Idea

Suppose a document uses only four letters: `A` appears 45 times, `B` 13 times, `C` 12 times, and `D` 5 times. With fixed-length 2-bit codes (`00, 01, 10, 11`), storing all 75 characters costs `75 * 2 = 150` bits. Giving the super-frequent `A` a 1-bit code and reserving longer codes for rare letters `C` and `D` should shrink the file dramatically.

## Why Naive Variable-Length Codes Break Decoding

Shortening codes carelessly creates ambiguity. If you assign `A = 0`, `B = 1`, and `C = 01`, then reading `01` from a bitstream could mean either `AB` or `C`. To guarantee unambiguous decoding, every code must satisfy the **prefix-free property**: no character's bit string can be the prefix of another character's bit string.

## Build the Optimal Tree Bottom-Up

**Huffman Coding** guarantees the shortest possible prefix-free encoding using a min-heap (priority queue):

1. Insert every character and its frequency into a min-heap.
2. Repeatedly pop the **two lowest-frequency nodes**, join them under a new internal parent whose weight equals their sum, and push that parent back into the heap.
3. Stop when one root node remains.

Label every left edge `0` and right edge `1`. Reading the path from root to each leaf yields each character's code. Because characters live exclusively at leaves, no path passes through another character, guaranteeing zero ambiguity. Meanwhile, rare characters merge earliest and sink deepest (longest codes), while frequent characters merge last and stay near the root (shortest codes).

## Hand Trace on `A(45), B(13), C(12), D(5)`

1. Pop `D(5)` and `C(12)` -> merge into `N1(17)`. Heap: `B(13), N1(17), A(45)`.
2. Pop `B(13)` and `N1(17)` -> merge into `N2(30)`. Heap: `N2(30), A(45)`.
3. Pop `N2(30)` and `A(45)` -> merge into `Root(75)`.

Reading left = `0`, right = `1` gives `A = 1`, `B = 00`, `D = 010`, `C = 011`. Total bits drop to `45*1 + 13*2 + 12*3 + 5*3 = 122` bits, saving nearly 20% with zero data loss, built in `O(n log n)` time.

## When to Reach for It

Huffman coding sits inside ZIP, GZIP (DEFLATE), JPEG, PNG, and MP3 compression pipelines. The same min-heap merging trick also solves interview problems like Minimum Cost to Connect Sticks (LeetCode 1167).

## Common Coding Pitfalls

Always handle the single-unique-character edge case (like `"aaaa"`): without a special check, the root has no edges and produces an empty code `""`; assign it `"0"` explicitly. Use a min-heap instead of re-sorting an array every round, and note that swapping left and right children yields different bit strings with the exact same optimal total length.

## Multi-Language Implementations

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

## Frequently Asked Questions

**Q: What are the time and space complexities of Huffman Coding?**

Huffman Coding operates in O(n log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Huffman Coding?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Huffman Coding over alternatives?**

Greedily merge the two lowest-frequency nodes via a min-heap to build an optimal prefix-free compression tree. Inside Greedy Algorithms workflows, reach for Huffman Coding whenever you see 哈夫曼编码, Huffman Coding, huffmanCoding requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Huffman Coding?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Huffman Coding actually used in real-world software engineering?**

As a core building block of Greedy Algorithms, Huffman Coding powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Huffman Coding?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Greedy Algorithms, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
