# 字符串 (String)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

字符串是把一连串字符按先后顺序排进连续内存里的数据结构，本质上像给字符专门定做的数组。它的突出特点是在主流语言里大多被设计成「不可变」只读对象，按索引读取字符速度极快，但直接反复拼接会产生大量临时拷贝。

日常项目里的用户昵称、JSON 接口报文、日志全文检索、Markdown 渲染以及大模型提示词和 Token 切分，全都在和字符串打交道。

刚开始学字符串时，你最需要先建立的两个直觉就是「不可变带来的拼接代价」以及「字符个数不等于底层字节数」。把这两件事彻底想明白，无论是写线上业务代码避开乱码和性能抖动，还是刷大厂面试字符串高频题，都会轻松很多。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 线性结构 | `O(1) / O(n)` | `O(n)` | `O(1) / O(n)` |

![字符串 Whiteboard Diagram](../../../../assets/whiteboard/string-zh.jpg)

## 从一块霓虹灯牌认清字符串

鱼皮给工作室门口订做了一块写着 `algo鱼皮` 的一体成型霓虹灯牌。灯牌上每个发光字排得整整齐齐，想看第几个字一眼就能扫过去。

可等到第二天鱼皮想在灯牌末尾多加一个感叹号时，老板摊手说这块灯牌是一整块玻璃封死的，没法原地掰开往里塞新字，只能照着旧文字加上新字重新吹制一块完整的新灯牌。

计算机里的字符串（String）在绝大多数现代语言里，长得就和这块封死的灯牌一模一样。它底层紧攥着一块连续存放字节或字符编码的数组，只不过在 Java、Python、JavaScript、Go 这些语言里，这块底层数组被贴上了「只读封条」，一旦创建完成就绝不允许原地改动里面的某一个字符。

不过和纯整数数组有个非常关键的区别。整数数组里每个 32 位整数老老实实占满 4 个字节，而人类世界里的文字千差万别，英文数字、中文汉字和表情符号所需的编码空间完全不一样。

早期计算机只认识英文字母和标点，用 1 个字节的 ASCII 编码就能装下全部 128 个符号。到了互联网普及全球以后，一套叫 Unicode 的统一编号表给全世界的文字和 Emoji 都分配了唯一身份证号（码点），而日常网络传输和磁盘存储最常用的落地编码方案就是 **UTF-8**。

在 UTF-8 规则里，英文字母依然只占 1 个字节，常见汉字（像「鱼」「皮」）各占 3 个字节，而一个笑脸 Emoji 更是要占 4 个字节。也就是说，你肉眼数出来只有 6 个字符的 `"algo鱼皮"`，在底层字节数组里其实铺了足足 10 个字节。

**如果你直接拿字节下标硬切一段中文字符串，一刀劈在某个汉字 3 个字节的正中间，屏幕上立刻就会吐出一串令人头疼的乱码。**

## 为什么主流语言偏偏把字符串做成不可变

很多刚从 C 语言转到 Java、Python 或 Go 的同学都会纳闷，明明 C 语言的 `char[]` 可以随时写 `s[0] = 'X'` 原地改字符，为什么后来诞生的新语言几乎不约而同把字符串焊死成不可变（Immutable）呢？

其实这背后藏着工程师深思熟虑的三重收益，看看下面这张内存共享示意图就能瞬间想通。

![字符串常量池共享与哈希缓存机制](../../../../assets/whiteboard/string-pool-zh.jpg)

第一个大好处是省内存。真实后端服务里，像 `"success"`、`"UTF-8"`、`"GET"` 这种高频短词会在代码里出现成千上万次。正因为字符串不可变，语言运行时就能大胆搞一块「字符串常量池」，让变量 `s1` 和 `s2` 放心指向内存里同一份 `"algo"`。就算后面代码把 `s1` 重新改成 `"algo2"`，系统也只是给 `s1` 新造一块空间，绝不会把 `s2` 手里的值悄悄改坏。

第二个大好处是天生适合当哈希表的键。像 Java 的 `HashMap` 或 Python 的 `dict` 查数据时，必须把键算成一个整数哈希值来定位桶位。要是字符串存进去以后还能被随便改写，它的哈希值就会漂移，原本存进去的数据瞬间就「失联」找不回来了。而且因为内容永远不变，Java 的 `String` 甚至可以把算出来的 `hashCode` 直接缓存在对象内部，以后无论查多少次哈希表都不用重新遍历字符计算。

第三个大好处是天然线程安全。高并发服务里几十个线程同时读取同一个配置名或接口路径，只要对象只读不可变，连加锁的开销都直接省掉了。

当然，凡事都有代价。享受完不可变的安全感之后，日常写代码时最容易踩的性能暗坑也就跟着冒出来了。

## 循环拼接的隐性代价与缓冲区解法

假设你要把一万条日志行拼成一段完整文本，如果顺手写了一个循环不断执行 `res = res + line`，程序跑起来往往慢得让人怀疑人生。

原因就在不可变特性上。每执行一次 `+` 号拼接，系统都没法在旧字符串屁股后面续写，只能向内存申请一块 `旧长度 + 新长度` 的新连续空间，把旧字符串里的每个字符重新抄一遍，再把新字符补到末尾，顺手把旧字符串扔进垃圾回收桶。

![循环拼接 O(n²) 与 StringBuilder 缓冲区 O(n) 对比](../../../../assets/whiteboard/string-immutability-zh.jpg)

如果每次拼 1 个字符循环拼 $n$ 次，总拷贝次数加起来就是 $1 + 2 + 3 + \dots + n = \frac{n(n+1)}{2}$，时间复杂度直接从原本以为的线性 $O(n)$ 惨烈退化成 $O(n^2)$。拼十万个字符，光拷贝动作就要折腾五十亿次。

破解办法非常优雅，那就是把「拼接阶段」和「定型阶段」拆开。在拼接过程里，我们先借用一块可变的动态数组缓冲区（比如 Java 的 `StringBuilder`、Go 的 `strings.Builder`、Python 先装进 `list` 统一执行 `"".join()`），所有新字符都按均摊 $O(1)$ 直接追加到缓冲区尾部，等到全部装完之后，再一次性转成不可变字符串交出去。整个流程只拷贝一次，耗时稳稳压回 $O(n)$。

我们可以把字符串常见操作的底层代价整理成一张速查表，写代码前心里有数就不会莫名其妙超时。

| 常见操作 | 底层发生了什么 | 时间复杂度 |
| --- | --- | --- |
| 按下标读取 `s[i]` | 直接寻址底层字节或编码单元数组 | $O(1)$ |
| 比较两个字符串相等 | 逐字符比对直到出现不同或末尾 | $O(n)$ |
| 单次切片或拼接 | 申请新数组并拷贝目标区间全部字符 | $O(n)$ |
| 循环 `n` 次 `+=` 拼接 | 每次重建并全量拷贝已有前缀 | $O(n^2)$ |
| `StringBuilder` 拼接 `n` 次 | 动态数组尾部追加，末尾统一转字符串 | $O(n)$ |
| 朴素子串匹配 | 逐个起点暴力比对模式串 | $O(n \cdot m)$ |
| 高效子串匹配（KMP） | 借前缀表跳过重复比对 | $O(n + m)$ |

## 真实项目里字符串都在扛什么重活

不要以为字符串只是打印日志和拼 SQL 时的配角，在真实大厂工程架构里，对字符串的精细压榨直接决定系统吞吐和账单成本。

最直观的例子是 Web 接口解析和日志管道。像编程导航社区每天产生的文章内容、请求 JSON 报文和 Nginx 访问日志，绝大部分负载都是 UTF-8 字符串。像 Go 语言的 `json` 解析器和 Rust 的 `serde` 为了压低内存分配频率，会大量使用「零拷贝切片视图」，直接拿起点和长度框住原始字节缓冲区的某一段，能不复制字符串就坚决不复制。

到了数据库和搜索引擎领域，字符串的存储方式会直接影响磁盘体积和索引效率。MySQL 的 `VARCHAR` 会记录实际字节长度并支持指定 `utf8mb4` 字符集完整存下四字节 Emoji，而 Elasticsearch 在构建倒排索引时，会把整段商品标题或文章切分成一个个词元字符串，再把词元放进压缩前缀树（FST）里，实现毫秒级全文检索。

而在最近最火的大语言模型工程里，字符串同样站在第一线。当你向 AI 发送一段提问时，模型并不会直接拿字符去做矩阵乘法，而是先由分词器（Tokenizer，常见如 BPE 算法）把原始字符串切分成一串整数 Token 编号。像英文单词常常 1 个词对应 1 个 Token，而中文短句可能对应不同数量的 Token，理解字符串编码与分词映射，能帮你精准控制上下文窗口长度和接口调用成本。

在前端和文本编辑器（如 VS Code）里，当你要打开一个几百兆的超大日志文件时，普通连续字符串一改中间一个字就得搬动几百兆内存，编辑器肯定瞬间卡死。工程上会升级成一种叫 **Rope（绳索树）** 或 **Piece Table（片段表）** 的复合结构，把大字符串拆成许多小片段挂在树上，既保留快速翻页能力，又让中间打字插入稳稳保持极速响应。

## 字符串和字符数组容易搞混的地方

刚上手刷算法题时，很多同学会把「不可变字符串」和「可变字符数组」混在一起用，结果写出来的代码又慢又容易报错。

在 C++ 里，`std::string` 本身是可变的，你可以放心直接写 `s[i] = 'a'` 原地修改，甚至用 `push_back` 均摊 $O(1)$ 追加，不用额外搬出 `StringBuilder`。可一旦换到 Java、Python、JavaScript 或 Go，字符串本身只读不可改。如果在算法题里需要原地反转字符串、交换两个字母或者批量替换字符，正确的做法是先把字符串拆成可变字符数组（Java 用 `toCharArray()`，Python 用 `list(s)`，Go 用 `[]rune(s)`，JS 用 `Array.from(s)`），在数组里痛快改完，收尾再合回字符串。

另外还有一个特别容易栽跟头的对比，就是字符串相等判断。在 Java 里，`==` 比的是两把「内存地址钥匙」是不是指向同一个对象，因为常量池的存在，`"abc" == "abc"` 碰巧为真，可一旦换成 `new String("abc")` 或运行期拼接出来的新串，`==` 立马翻车返回假，比内容必须老老实实用 `.equals()`。

如果你接下来要处理在海量文本里找关键词的需求，还可以顺手看看 [KMP vs Rabin-Karp 深度对比](https://algo.codefather.cn/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，摸清不同字符串匹配算法的适用边界。

## 动手实现自己的 StringBuilder 与 Unicode 安全反转

光听概念总觉得隔着一层纱，我们亲手写两段极其实用的代码。第一段用动态数组实现一个迷你版 `MyStringBuilder`，亲自看清均摊 $O(1)$ 拼接和扩容是怎么配合工作的。

### 1、手写自动扩容的 StringBuilder

它的骨架其实和 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里的动态数组如出一辙。内部维护一块容量成倍增长的字符槽位 `buffer` 和当前已写入长度 `length`，每次 `append` 只要空间不够就自动扩容到能装下新内容的 2 倍，把所有字符一口气写进去。

#### 💻 手写自动扩容字符串缓冲区（MyStringBuilder）

<details open>
<summary><b>Python</b></summary>

```python
class MyStringBuilder:
    def __init__(self, initial_capacity: int = 8):
        self.capacity = max(1, initial_capacity)
        self.buffer = [""] * self.capacity
        self.length = 0

    def _ensure_capacity(self, min_cap: int) -> None:
        if min_cap <= self.capacity:
            return
        next_cap = self.capacity
        while next_cap < min_cap:
            next_cap *= 2
        next_buf = [""] * next_cap
        for i in range(self.length):
            next_buf[i] = self.buffer[i]
        self.buffer = next_buf
        self.capacity = next_cap

    def append(self, text: str) -> "MyStringBuilder":
        self._ensure_capacity(self.length + len(text))
        for ch in text:
            self.buffer[self.length] = ch
            self.length += 1
        return self

    def to_string(self) -> str:
        return "".join(self.buffer[: self.length])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
class MyStringBuilder {
  constructor(initialCapacity = 8) {
    this.capacity = Math.max(1, initialCapacity);
    this.buffer = new Array(this.capacity);
    this.length = 0;
  }

  _ensureCapacity(minCapacity) {
    if (minCapacity <= this.capacity) return;
    let nextCap = this.capacity;
    while (nextCap < minCapacity) nextCap *= 2;
    console.log(`[缓冲区扩容] ${this.capacity} -> ${nextCap}`);
    const nextBuf = new Array(nextCap);
    for (let i = 0; i < this.length; i++) nextBuf[i] = this.buffer[i];
    this.buffer = nextBuf;
    this.capacity = nextCap;
  }

  // 均摊 O(1) 追加一段文本
  append(str) {
    const chars = Array.from(str);
    this._ensureCapacity(this.length + chars.length);
    for (let i = 0; i < chars.length; i++) {
      this.buffer[this.length++] = chars[i];
    }
    return this;
  }

  // O(n) 统一产出不可变字符串
  toString() {
    return this.buffer.slice(0, this.length).join("");
  }
}

// 运行演示与自测
const sb = new MyStringBuilder(4);
sb.append("algo").append("-").append("鱼皮").append("🚀");
const result = sb.toString();
console.log("拼接结果:", result, "码点长度:", sb.length, "容量:", sb.capacity);
console.log(result === "algo-鱼皮🚀" && sb.length === 8 ? "✅ MyStringBuilder 运行通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
class MyStringBuilder {
  private buffer: string[];
  public capacity: number;
  public length = 0;

  constructor(initialCapacity = 8) {
    this.capacity = Math.max(1, initialCapacity);
    this.buffer = new Array<string>(this.capacity);
  }

  private ensureCapacity(minCapacity: number): void {
    if (minCapacity <= this.capacity) return;
    let nextCap = this.capacity;
    while (nextCap < minCapacity) nextCap *= 2;
    const nextBuf = new Array<string>(nextCap);
    for (let i = 0; i < this.length; i++) nextBuf[i] = this.buffer[i];
    this.buffer = nextBuf;
    this.capacity = nextCap;
  }

  append(str: string): this {
    const chars = Array.from(str);
    this.ensureCapacity(this.length + chars.length);
    for (const ch of chars) {
      this.buffer[this.length++] = ch;
    }
    return this;
  }

  toString(): string {
    return this.buffer.slice(0, this.length).join("");
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class MyStringBuilder {
    private char[] buffer;
    private int length = 0;

    public MyStringBuilder(int initialCapacity) {
        this.buffer = new char[Math.max(1, initialCapacity)];
    }

    private void ensureCapacity(int minCap) {
        if (minCap <= buffer.length) return;
        int nextCap = buffer.length;
        while (nextCap < minCap) nextCap *= 2;
        char[] nextBuf = new char[nextCap];
        System.arraycopy(buffer, 0, nextBuf, 0, length);
        buffer = nextBuf;
    }

    public MyStringBuilder append(String s) {
        ensureCapacity(length + s.length());
        for (int i = 0; i < s.length(); i++) {
            buffer[length++] = s.charAt(i);
        }
        return this;
    }

    @Override
    public String toString() {
        return new String(buffer, 0, length);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

class MyStringBuilder {
    std::vector<char> buffer;

public:
    explicit MyStringBuilder(size_t initialCap = 8) {
        buffer.reserve(initialCap);
    }

    MyStringBuilder& append(const std::string& s) {
        buffer.insert(buffer.end(), s.begin(), s.end());
        return *this;
    }

    std::string toString() const {
        return std::string(buffer.begin(), buffer.end());
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

type MyStringBuilder struct {
	buf []byte
}

func NewStringBuilder(initialCap int) *MyStringBuilder {
	return &MyStringBuilder{buf: make([]byte, 0, initialCap)}
}

func (sb *MyStringBuilder) Append(s string) *MyStringBuilder {
	sb.buf = append(sb.buf, s...)
	return sb
}

func (sb *MyStringBuilder) String() string {
	return string(sb.buf)
}
```

</details>


点击上面 JavaScript 标签页的「运行代码」，你可以亲眼看到 3 次连续拼接触发扩容并一次性组装出完整文本，彻底告别循环 `+=` 的隐性拷贝。

### 2、处理多字节字符的双指针安全反转

日常写业务或刷题时，经常要判断一段文本是不是回文，或者把字符串原地倒过来。新手在 JavaScript 或 Go 里如果直接按 `str[i]` 下标交换，遇上中文或者像 `😀` 这种 4 字节 Emoji 往往会拆碎编码单元导致乱码。

下面这段代码先按真正的 Unicode 码点拆成数组，再用左右双指针原地对调完成反转和回文校验，同时兼顾多语言工程习惯。

#### 💻 Unicode 安全双指针反转与回文检测

<details open>
<summary><b>Python</b></summary>

```python
def reverse_unicode(text: str) -> str:
    chars = list(text)
    left, right = 0, len(chars) - 1
    while left < right:
        chars[left], chars[right] = chars[right], chars[left]
        left += 1
        right -= 1
    return "".join(chars)


def is_palindrome(text: str) -> bool:
    chars = [ch.lower() for ch in text if ch.isalnum()]
    left, right = 0, len(chars) - 1
    while left < right:
        if chars[left] != chars[right]:
            return False
        left += 1
        right -= 1
    return True
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 按 Unicode 码点安全反转，避免拆碎 4 字节 Emoji
function reverseUnicode(str) {
  const chars = Array.from(str);
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
  return chars.join("");
}

// 忽略非字母数字与大小写的双指针回文校验
function isPalindrome(str) {
  const chars = Array.from(str.toLowerCase()).filter((ch) => /[a-z0-9\u4e00-\u9fa5]/.test(ch));
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    if (chars[left] !== chars[right]) return false;
    left++;
    right--;
  }
  return true;
}

// 运行演示与自测
const rev = reverseUnicode("Hi鱼皮😀");
console.log("安全反转:", rev, "普通 length vs 码点数:", "😀".length, Array.from("😀").length);
const ok1 = isPalindrome("A man, a plan, a canal: Panama");
const ok2 = isPalindrome("上海自来水来自海上");
console.log("回文检测:", ok1, ok2);
console.log(rev === "😀皮鱼iH" && ok1 && ok2 ? "✅ Unicode 安全字符串操作全部通过" : "❌ 检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function reverseUnicode(str: string): string {
  const chars = Array.from(str);
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    [chars[left], chars[right]] = [chars[right], chars[left]];
    left++;
    right--;
  }
  return chars.join("");
}

function isPalindrome(str: string): boolean {
  const chars = Array.from(str.toLowerCase()).filter((ch) => /[a-z0-9\u4e00-\u9fa5]/.test(ch));
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    if (chars[left] !== chars[right]) return false;
    left++;
    right--;
  }
  return true;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class StringTwoPointers {
    public static String reverseCodePoints(String s) {
        int[] cps = s.codePoints().toArray();
        int left = 0, right = cps.length - 1;
        while (left < right) {
            int tmp = cps[left];
            cps[left++] = cps[right];
            cps[right--] = tmp;
        }
        return new String(cps, 0, cps.length);
    }

    public static boolean isPalindrome(String s) {
        int left = 0, right = s.length() - 1;
        while (left < right) {
            while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
            while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
            if (Character.toLowerCase(s.charAt(left++)) != Character.toLowerCase(s.charAt(right--))) {
                return false;
            }
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cctype>
#include <string>

std::string reverseAscii(std::string s) {
    int left = 0, right = static_cast<int>(s.size()) - 1;
    while (left < right) {
        std::swap(s[left++], s[right--]);
    }
    return s;
}

bool isPalindrome(const std::string& s) {
    int left = 0, right = static_cast<int>(s.size()) - 1;
    while (left < right) {
        while (left < right && !std::isalnum(static_cast<unsigned char>(s[left]))) ++left;
        while (left < right && !std::isalnum(static_cast<unsigned char>(s[right]))) --right;
        if (std::tolower(static_cast<unsigned char>(s[left++])) !=
            std::tolower(static_cast<unsigned char>(s[right--]))) {
            return false;
        }
    }
    return true;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import "unicode"

func ReverseUnicode(s string) string {
	runes := []rune(s)
	for l, r := 0, len(runes)-1; l < r; l, r = l+1, r-1 {
		runes[l], runes[r] = runes[r], runes[l]
	}
	return string(runes)
}

func IsPalindrome(s string) bool {
	runes := []rune(s)
	for l, r := 0, len(runes)-1; l < r; {
		for l < r && !unicode.IsLetter(runes[l]) && !unicode.IsDigit(runes[l]) {
			l++
		}
		for l < r && !unicode.IsLetter(runes[r]) && !unicode.IsDigit(runes[r]) {
			r--
		}
		if unicode.ToLower(runes[l]) != unicode.ToLower(runes[r]) {
			return false
		}
		l++
		r--
	}
	return true
}
```

</details>


你可以点「编辑代码」，往测试用例里塞几个中文词组甚至 Emoji 表情跑一遍，直观感受一下码点切分和普通下标切分的差别。

## 常见延伸方向与下一步学习路线

字符串本身是 [数组](https://algo.codefather.cn/data/linear/array?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的近亲，围绕它生长出了算法世界里一整片极具含金量的高频专题。

如果你关心的是怎么在长文本里闪电定位某个子串，可以顺着 [KMP 字符串匹配](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Rabin-Karp 滚动哈希](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 往下学，彻底摆脱 $O(n \cdot m)$ 暴力嵌套循环。如果业务里要做搜索框自动补全或者敏感词过滤，[字典树（Trie）](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 能把共同前缀压成一棵紧凑的树。

想快速把字符串能力转化成面试拿分实力，推荐按这条路线推进。

第一步结合刚学的字符计数直觉，去攻克 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [双指针技巧](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，这两套招式能解决面试里七成以上的子串与回文题。

第二步直接动手刷下面两道站内经典真题巩固手感。先挑战 [无重复字符的最长子串](https://algo.codefather.cn/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 感受字符窗口滑动的流畅节奏，再拿下 [字母异位词分组](https://algo.codefather.cn/problems/49-group-anagrams?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会字符串排序键与哈希表的绝妙搭配。

## 配套 LeetCode 真题

- [#3 无重复字符的最长子串](https://leetcode.cn/problems/longest-substring-without-repeating-characters/) (Medium)
- [#49 字母异位词分组](https://leetcode.cn/problems/group-anagrams/) (Medium)
- [#5 最长回文子串](https://leetcode.cn/problems/longest-palindromic-substring/) (Medium)
- [#76 最小覆盖子串](https://leetcode.cn/problems/minimum-window-substring/) (Hard)

## 常见问题 (FAQ)

**Q: 为什么在循环里拼接字符串不能直接用 +，要用 StringBuilder 或 join？**

在 Java、Python、Go 等语言里字符串是不可变的，每次用 + 拼接都会申请新内存并把旧字符串完整拷贝一遍，循环 n 次累计拷贝量会飙到 O(n²)。使用 StringBuilder、strings.Builder 或数组 join 会先把字符写进一块可变缓冲区，收尾一次性生成结果，总时间复杂度稳稳保持在 O(n)。

**Q: Java 的 StringBuilder 和 StringBuffer 有什么区别，平时该选哪个？**

两者底层都是可扩展的字符缓冲区，唯一区别是 StringBuffer 在每个方法上都加了 synchronized 同步锁保证线程安全，但也带来额外的加锁开销。平时绝大多数字符串拼接都在单个方法局部变量里完成，不存在多线程抢占，直接首选更轻快的 StringBuilder 即可。

**Q: UTF-8 和 UTF-16 编码有什么区别，为什么互联网传输几乎清一色选 UTF-8？**

UTF-8 是按 1 到 4 字节动态变长编码的，完全兼容老的 ASCII 编码，英文字母、数字、HTML 标签和 JSON 语法符号全部只占 1 个字节，而且不存在大小端字节序问题；UTF-16 至少占 2 个字节，在存储大量英文代码和协议头时体积会直接翻倍，因此在网络和磁盘存储领域 UTF-8 占据压倒性优势。

**Q: 在 Go 或 JavaScript 里，怎么正确统计包含中文和 Emoji 的字符串长度并安全截断？**

在 Go 里应先把字符串转成 []rune(s) 再取长度或切片，每个 rune 对应一个完整的 Unicode 码点；在 JavaScript 里可以用 Array.from(s) 或 [...s] 按完整码点拆分，如果需要连复合 Emoji（如家庭表情或肤色修饰符）也算成 1 个视觉字素，则可以借助浏览器和 Node 内置的 Intl.Segmenter API。

**Q: Java 9 以后为什么要把 String 底层从 char[] 悄悄改成 byte[]？**

大量线上 Java 服务统计表明，堆内存里超过一半的对象是字符串，而其中绝大多数内容只包含拉丁字母和数字。原来用 char[] 每个英文字母都要白白占掉 2 个字节；Java 9 引入 Compact Strings 后，纯拉丁字符串改用 1 字节的 byte[] 配合 1 字节 coder 标记，直接把字符串内存占用砍掉接近一半，同时大幅降低了垃圾回收停顿时间。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
