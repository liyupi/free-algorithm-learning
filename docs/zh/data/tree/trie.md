# 字典树（Trie / 前缀树） (Trie (Prefix Tree))

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

字典树（Trie，也叫前缀树）是一种专门存放和检索字符串的树形结构，它把所有拥有相同开头的单词合并到同一条公共路径上，沿着每条边逐个存放单个字符。查一个长度为 L 的单词或前缀，时间复杂度永远只有 $O(L)$，和词库里存了 1000 个词还是 1000 万个词完全无关。

搜索引擎下拉联想补全、IDE 代码提示、社区敏感词过滤以及路由器 IP 最长前缀转发，底层几乎都站着字典树或它的压缩变种。

初学字典树，只要第一时间记住「公共前缀共享树枝，节点靠 isEnd 标记完整单词」这两句话，就能立刻分清「前缀存在」和「完整单词存在」的差别，并轻松写出面试高频手撕题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 树形结构 | `O(L)` | `O(N·Σ)` | `O(L)` |

![字典树（Trie / 前缀树） Whiteboard Diagram](../../../../assets/whiteboard/trie-zh.jpg)

## 从搜索框自动联想看懂字典树

鱼皮在 [面试鸭](https://www.mianshiya.com) 搜索框里刚敲下 `re` 两个字母，输入框下面眨眼就跳出 `redis`、`react`、`red-black-tree` 一排候选词。

如果你只靠普通的数组把 10 万个热门词条全存下来，用户每敲一个字母，后端都得把 10 万个字符串从头扫一遍检查谁以 `re` 开头，并发一高服务器立马冒烟。那换 [哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 行不行？哈希表确实能 $O(1)$ 判断 `redis` 在不在库里，可用户只敲了半截前缀 `re`，哈希函数算出来的散列值和 `redis` 的散列值风马牛不相及，哈希表压根接不住「按前缀找全部候选词」的需求。

字典树（Trie，念作 try，源自单词 re**trie**val「检索」）正是为了治好前缀匹配而生的。它就像新华字典的拼音部首目录，把所有开头相同的词拧成同一根共享树枝。

假设词库里要存 `app`、`apple`、`apt`、`bat`、`bar` 这五个单词。字典树不会傻傻地把 `ap` 重复存三遍，而是从空根节点 `root` 出发，先沿边 `a` 走到节点 `a`，再沿边 `p` 走到节点 `p`，然后再从这里分叉，一条边挂 `p` 通往 `app` 和 `apple`，另一条边挂 `t` 通往 `apt`。

这样一来，所有以 `ap` 开头的单词全都被整整齐齐收拢在节点 `p` 下面的同一棵子树里。

## 两个必须看清的底层机制

理解字典树的工作方式，只要死死盯住两处设计细节就不会写错代码。

![字典树共享前缀与 startsWith vs search 的 isEnd 区别](../../../../assets/whiteboard/trie-prefix-sharing-zh.jpg)

第一处细节是**字符藏在边上，节点本身负责分叉**。字典树的根节点始终代表空字符串 `""`。如果只处理小写英文字母 `a` 到 `z`，每个节点最常见的写法是开一个长度为 `26` 的子节点数组 `children[26]`，字符 `ch` 直接按 `ch.charCodeAt(0) - 97` 映射成数组下标，一步数组寻址就能跳到下一个字母，连哈希计算都省了。如果你的词库包含中文字、表情符或任意 Unicode 字符，把定长数组换成哈希表 `Map` 就能无缝兼容。

第二处细节是新手最容易踩空的 **`isEnd` 单词结尾标记**。假设你往空树里只插入了 `apple` 一个词，从根往下就会依次建出 `a -> p -> p -> l -> e` 这五个节点。此时有人来问两个截然不同的问题。

第一个问题是「词库里有没有以 `app` 开头的词？（`startsWith("app")`）」沿着 `a -> p -> p` 走完三步路没断，答案自然是 `true`。

第二个问题是「词库里有没有完整单词 `app`？（`search("app")`）」虽然 `a -> p -> p` 这三个节点确实存在，但我们当初只存过 `apple`，从来没存过 `app`。全靠停在第二个 `p` 节点时检查它的 `isEnd` 标志位是 `false`，程序才不会把「半截前缀」误判成「完整单词」。只有等你显式调用 `insert("app")`，把第二个 `p` 节点的 `isEnd` 翻成 `true`，`search("app")` 才会返回 `true`。

## 时间复杂度与空间换时间算账

沿着树枝逐个字母往下走的机制，带来了一项极其迷人的性能特性。假设单词长度为 $L$，词库总词数为 $N$，字符集大小为 $\Sigma$（比如小写英文字母 $\Sigma = 26$）。

| 常见操作 | 底层执行动作 | 时间复杂度 |
| --- | --- | --- |
| 插入单词 `insert(word)` | 逐字符走对应分叉，缺节点就新建，末尾置 `isEnd = true` | $O(L)$ |
| 精确查找 `search(word)` | 沿字符路径走 $L$ 步，检查末尾节点 `isEnd` | $O(L)$ |
| 前缀检查 `startsWith(pre)` | 沿前缀路径走 $L$ 步，不断路即返回 `true` | $O(L)$ |
| 联想补全 `autocomplete` | 先 $O(L)$ 走到前缀节点，再 DFS 收集子树内所有 `isEnd` 词 | $O(L + K)$（$K$ 为候选词总长） |
| 逻辑删除 `delete(word)` | 置 `isEnd = false`，按需自底向上清理无子节点的空枝 | $O(L)$ |

**不管词库里装了 1 万个词还是 1 亿个词，查一个 10 个字母的单词永远只需要最多 10 步指针跳转。**

不过任何数据结构都有代价，字典树的短板在于**内存消耗偏大**。如果每个节点都固定开一个 26 格的数组，哪怕一个节点下面只挂着 1 个字母，另外 25 个指针槽也在白白占内存。在真实工程里，处理稀疏中文或大字符集时，通常会用哈希表动态存子节点，或者直接升级成「压缩前缀树（Radix Tree）」，把一长串单叉路径合并进同一个节点里省下大量内存。

## 企业级项目里的字典树实战

字典树在互联网业务和底层基础架构里出镜率极高，绝不只是 LeetCode 208 这一道面试题。

![搜索框输入前缀沿字典树自动补全候选词流程](../../../../assets/whiteboard/trie-autocomplete-zh.jpg)

最贴近日常体验的是**搜索框自动补全与拼写纠错**。用户输入前缀后，前端防抖发请求给后端，后端在字典树里 $O(L)$ 定位到对应前缀节点，直接把该节点预先缓存好的 Top-10 热词原样吐回前端（连 DFS 遍历子树的时间都省了），毫秒级出联想列表。

第二个高频场景是**社区敏感词过滤与内容风控**。像编程导航社区每天有大量帖子和评论发布，风控系统需要检查一篇几千字的文章里有没有夹带违禁词库里的任何一条词。把几万条敏感词建成字典树，再给树加上类似 [KMP 字符串匹配](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的失配跳转指针（这就是著名的 **AC 自动机**），文章从头到尾单趟扫一遍，就能一口气命中全部敏感词。

第三个经典应用在网络底层，也就是**路由器 IP 最长前缀匹配**。互联网的路由表里存着几十万条像 `192.168.0.0/16` 这样的网段前缀。把 IP 地址转成 32 位二进制串放进只有 `0` 和 `1` 两条叉的二进制字典树里，网卡收到数据包后顺着比特位往下滑，最深碰到的那个有效出口就是最佳转发下一跳。

第四个写后端的同学天天在用却可能没注意的场景是 **Web 框架的 HTTP 路由分发**。Go 语言里极受欢迎的 Gin 和 Echo 框架，底层正是用压缩前缀树（Radix Tree）存放 `/api/v1/users/:id` 这类接口路径，每次请求进来不需要逐条正则匹配，顺着 URL 公共前缀一滑就能 $O(L)$ 命中对应 Handler。

## 字典树和哈希表该怎么选

学完字典树，很多同学会拿它和 [哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 做比较。

如果你只需要判断「某个完整的字符串在不在集合里」，比如检查用户名是否已注册、做接口幂等去重，哈希表往往比字典树更省心也更省内存。因为哈希表不存在长路径的指针跳跃，连续桶内存对缓存更友好。

可一旦业务需求带上「前缀」或者「字典序」两个关键词，比如查所有以 `algo` 开头的热词、求字符串数组的最长公共前缀、按字母顺序吐出词典，或者结合二维棋盘做 [单词搜索回溯剪枝](https://algo.codefather.cn/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，哈希表就会瞬间抓瞎，而字典树刚好全都是主场。更多选型细节可以直接翻看 [字典树 vs 哈希表深度对比](https://algo.codefather.cn/compare/trie-vs-hash-map?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现支持自动补全的字典树

下面这份 `Trie` 既完整覆盖了面试必考的 `insert`、`search`、`startsWith` 三个标准方法，又顺手补上了真实搜索框最常用的 `autocomplete(prefix, limit)` 自动联想补全功能。

注意观察代码里的 `_collect` 深度优先收集逻辑，每当走到一个 `node.isEnd === true` 的节点就把当前拼好的词收进结果数组，但千万不要急着 `return`，因为下面可能还挂着更长的完整单词（比如收完 `app` 之后还要继续往下收 `apple`）。

#### 💻 字典树完整实现（插入、精确查找、前缀判断与自动补全）

<details open>
<summary><b>Python</b></summary>

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        cur = self.root
        for ch in word:
            cur = cur.children.setdefault(ch, TrieNode())
        cur.is_end = True

    def _walk(self, text: str):
        cur = self.root
        for ch in text:
            if ch not in cur.children:
                return None
            cur = cur.children[ch]
        return cur

    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> bool:
        return self._walk(prefix) is not None

    def autocomplete(self, prefix: str, limit: int = 5):
        start = self._walk(prefix)
        if not start:
            return []
        res = []
        def dfs(node: TrieNode, path: str):
            if len(res) >= limit:
                return
            if node.is_end:
                res.append(path)
            for ch in sorted(node.children):
                dfs(node.children[ch], path + ch)
        dfs(start, prefix)
        return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class TrieNode {
  constructor() {
    this.children = new Map(); // 用 Map 同时兼容英文、数字与中文字符
    this.isEnd = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  // O(L) 插入完整单词
  insert(word) {
    let cur = this.root;
    for (const ch of word) {
      if (!cur.children.has(ch)) cur.children.set(ch, new TrieNode());
      cur = cur.children.get(ch);
    }
    cur.isEnd = true;
  }

  _walk(str) {
    let cur = this.root;
    for (const ch of str) {
      if (!cur.children.has(ch)) return null;
      cur = cur.children.get(ch);
    }
    return cur;
  }

  // O(L) 精确查找：必须路径完整且 isEnd 为 true
  search(word) {
    const node = this._walk(word);
    return node !== null && node.isEnd;
  }

  // O(L) 判断前缀是否存在
  startsWith(prefix) {
    return this._walk(prefix) !== null;
  }

  // O(L + K) 自动补全：定位前缀节点后 DFS 收集候选词
  autocomplete(prefix, limit = 5) {
    const startNode = this._walk(prefix);
    if (!startNode) return [];
    const results = [];
    const dfs = (node, path) => {
      if (results.length >= limit) return;
      if (node.isEnd) results.push(path);
      // 按字典序遍历分支
      for (const ch of [...node.children.keys()].sort()) {
        dfs(node.children.get(ch), path + ch);
      }
    };
    dfs(startNode, prefix);
    return results;
  }
}

// 运行演示与自测
const trie = new Trie();
["apple", "app", "apt", "bat", "bar", "apply"].forEach((w) => trie.insert(w));
console.log("search('app'):", trie.search("app"), "search('ap'):", trie.search("ap"));
console.log("startsWith('ap'):", trie.startsWith("ap"));
const tips = trie.autocomplete("ap", 5);
console.log("输入 'ap' 联想补全:", tips);
console.log(
  trie.search("app") && !trie.search("ap") && trie.startsWith("ap") && JSON.stringify(tips) === '["app","apple","apply","apt"]'
    ? "✅ 字典树精确匹配与前缀自动补全全部通过"
    : "❌ 检查实现"
);
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class TrieNode {
  children = new Map<string, TrieNode>();
  isEnd = false;
}

class Trie {
  private root = new TrieNode();

  insert(word: string): void {
    let cur = this.root;
    for (const ch of word) {
      if (!cur.children.has(ch)) cur.children.set(ch, new TrieNode());
      cur = cur.children.get(ch)!;
    }
    cur.isEnd = true;
  }

  private walk(str: string): TrieNode | null {
    let cur = this.root;
    for (const ch of str) {
      const next = cur.children.get(ch);
      if (!next) return null;
      cur = next;
    }
    return cur;
  }

  search(word: string): boolean {
    const node = this.walk(word);
    return node !== null && node.isEnd;
  }

  startsWith(prefix: string): boolean {
    return this.walk(prefix) !== null;
  }

  autocomplete(prefix: string, limit = 5): string[] {
    const start = this.walk(prefix);
    if (!start) return [];
    const res: string[] = [];
    const dfs = (node: TrieNode, path: string) => {
      if (res.length >= limit) return;
      if (node.isEnd) res.push(path);
      for (const ch of [...node.children.keys()].sort()) {
        dfs(node.children.get(ch)!, path + ch);
      }
    };
    dfs(start, prefix);
    return res;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class Trie {
    static class Node {
        Map<Character, Node> children = new TreeMap<>();
        boolean isEnd;
    }

    private final Node root = new Node();

    public void insert(String word) {
        Node cur = root;
        for (char ch : word.toCharArray()) {
            cur = cur.children.computeIfAbsent(ch, k -> new Node());
        }
        cur.isEnd = true;
    }

    private Node walk(String s) {
        Node cur = root;
        for (char ch : s.toCharArray()) {
            cur = cur.children.get(ch);
            if (cur == null) return null;
        }
        return cur;
    }

    public boolean search(String word) {
        Node node = walk(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return walk(prefix) != null;
    }

    public List<String> autocomplete(String prefix, int limit) {
        List<String> res = new ArrayList<>();
        Node start = walk(prefix);
        if (start != null) dfs(start, new StringBuilder(prefix), limit, res);
        return res;
    }

    private void dfs(Node node, StringBuilder path, int limit, List<String> res) {
        if (res.size() >= limit) return;
        if (node.isEnd) res.add(path.toString());
        for (Map.Entry<Character, Node> e : node.children.entrySet()) {
            path.append(e.getKey());
            dfs(e.getValue(), path, limit, res);
            path.deleteCharAt(path.length() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <map>
#include <string>
#include <vector>

struct TrieNode {
    std::map<char, TrieNode*> children;
    bool isEnd = false;
};

class Trie {
    TrieNode* root = new TrieNode();

    TrieNode* walk(const std::string& s) const {
        TrieNode* cur = root;
        for (char ch : s) {
            auto it = cur->children.find(ch);
            if (it == cur->children.end()) return nullptr;
            cur = it->second;
        }
        return cur;
    }

    void dfs(TrieNode* node, std::string& path, int limit, std::vector<std::string>& res) const {
        if ((int)res.size() >= limit) return;
        if (node->isEnd) res.push_back(path);
        for (auto& [ch, child] : node->children) {
            path.push_back(ch);
            dfs(child, path, limit, res);
            path.pop_back();
        }
    }

public:
    void insert(const std::string& word) {
        TrieNode* cur = root;
        for (char ch : word) {
            if (!cur->children.count(ch)) cur->children[ch] = new TrieNode();
            cur = cur->children[ch];
        }
        cur->isEnd = true;
    }

    bool search(const std::string& word) const {
        TrieNode* node = walk(word);
        return node && node->isEnd;
    }

    bool startsWith(const std::string& prefix) const {
        return walk(prefix) != nullptr;
    }

    std::vector<std::string> autocomplete(const std::string& prefix, int limit = 5) const {
        std::vector<std::string> res;
        TrieNode* start = walk(prefix);
        if (!start) return res;
        std::string path = prefix;
        dfs(start, path, limit, res);
        return res;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "sort"

type TrieNode struct {
	children map[rune]*TrieNode
	isEnd    bool
}

type Trie struct {
	root *TrieNode
}

func NewTrie() *Trie {
	return &Trie{root: &TrieNode{children: make(map[rune]*TrieNode)}}
}

func (t *Trie) Insert(word string) {
	cur := t.root
	for _, ch := range word {
		if cur.children[ch] == nil {
			cur.children[ch] = &TrieNode{children: make(map[rune]*TrieNode)}
		}
		cur = cur.children[ch]
	}
	cur.isEnd = true
}

func (t *Trie) walk(s string) *TrieNode {
	cur := t.root
	for _, ch := range s {
		next, ok := cur.children[ch]
		if !ok {
			return nil
		}
		cur = next
	}
	return cur
}

func (t *Trie) Search(word string) bool {
	node := t.walk(word)
	return node != nil && node.isEnd
}

func (t *Trie) StartsWith(prefix string) bool {
	return t.walk(prefix) != nil
}

func (t *Trie) Autocomplete(prefix string, limit int) []string {
	start := t.walk(prefix)
	if start == nil {
		return nil
	}
	var res []string
	var dfs func(*TrieNode, string)
	dfs = func(node *TrieNode, path string) {
		if len(res) >= limit {
			return
		}
		if node.isEnd {
			res = append(res, path)
		}
		keys := make([]rune, 0, len(node.children))
		for k := range node.children {
			keys = append(keys, k)
		}
		sort.Slice(keys, func(i, j int) bool { return keys[i] < keys[j] })
		for _, k := range keys {
			dfs(node.children[k], path+string(k))
		}
	}
	dfs(start, prefix)
	return res
}
```

</details>


## 常见变种与下一步路线

掌握标准字典树后，还有三款大厂和竞赛圈高频出现的变种值得顺手记下。第一款是前面提过的 **压缩前缀树（Radix Tree / Patricia Trie）**，Redis 的 `Rax` 模块和 Go Gin 路由都在用它把单链节点合并成一整段字符串大幅省内存。第二款是 **01-Trie（二进制字典树）**，把整数拆成 31 位高位到低位的 `0/1` 放进树里，贪心往相反比特位走，能在 $O(n \log V)$ 内秒解「数组中两个数的最大异或值」。第三款是 **AC 自动机**，在字典树上引入失配指针解决多模式串并行匹配。

接下来建议立刻看一遍 [字典树 vs 哈希表深度对比](https://algo.codefather.cn/compare/trie-vs-hash-map?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 明确工程边界，然后亲手刷掉两道站内必刷真题，先用 [实现 Trie (前缀树)](https://algo.codefather.cn/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练熟手写模板，再结合 [单词搜索](https://algo.codefather.cn/problems/79-word-search?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [单词拆分](https://algo.codefather.cn/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会前缀树给回溯与动态规划剪枝提速的威力。

## 配套 LeetCode 真题

- [#208 实现 Trie (前缀树)](https://leetcode.cn/problems/implement-trie-prefix-tree/) (Medium)
- [#79 单词搜索](https://leetcode.cn/problems/word-search/) (Medium)
- [#139 单词拆分](https://leetcode.cn/problems/word-break/) (Medium)
- [#212 单词搜索 II](https://leetcode.cn/problems/word-search-ii/) (Hard)

## 常见问题 (FAQ)

**Q: Trie 到底怎么发音，为什么中文叫「字典树」又叫「前缀树」？**

Trie 这个词取自英文 retrieval（检索）的中间四个字母，发明者 Edward Fredkin 最初念作 tree，但为了和普通树（Tree）区分，计算机界现在普遍念作 try。因为它像按字母顺序编排的字典目录，又靠共享公共前缀来组织所有词条，所以中文里同时叫「字典树」和「前缀树」。

**Q: 既然哈希表查字符串也是 O(L)（算哈希也要遍历字符串），字典树到底赢在哪？**

哈希表只能整词精确命中，一旦要做「查所有以 re 开头的词」「按字典序输出所有词」「边输入边实时剪枝」或「求最长公共前缀」，哈希表就无能为力；另外字典树不存在哈希冲突和扩容重哈希（Rehash）抖动，海量共享前缀词库下空间还能复用公共路径。

**Q: 字典树节点里的子节点集合，应该用定长 26 格数组还是用哈希表 Map？**

刷题明确限定「仅含小写英文字母」时，用 26 格数组最快、代码最简洁；真实项目需要兼容中文、大写字母、数字或稀疏长单词时，用哈希表 Map 可以大幅省掉大量空槽位内存，如果追求极致内存压缩还可以用压缩前缀树（Radix Tree）或双数组 Trie。

**Q: 01-Trie（二进制字典树）是什么，能解决哪类算法面试题？**

01-Trie 把每个整数看成固定 31 位（或 32 位）的二进制 0/1 字符串，从最高位到最低位插进只有 0 和 1 两个分支的字典树。找与目标数异或结果最大的数时，从高位起每一步贪心尝试走「相反比特位」，就能在 O(31) 常数时间内精准锁定最优搭档。

**Q: 工业界做敏感词过滤时，为什么要在字典树基础上升级成 AC 自动机？**

纯字典树匹配一篇文章时，每走到文本第 i 个字符都要从根重新往下试探，最坏要回退扫描很多次；AC 自动机在字典树上增加了类似 KMP 的 fail 失配指针，匹配失败时直接跳到另一个词的最长可用前缀继续往后扫，让文本指针永不回头，单趟 O(文本长度 + 命中数) 搞定上万条规则。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
