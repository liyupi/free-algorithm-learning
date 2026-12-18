# Boyer-Moore 算法 (Boyer-Moore Search)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Boyer-Moore 是文本编辑器和命令行搜索工具里实战速度极快的字符串匹配算法。与常规从左往右核对完全相反，它把模式串对齐后从最右侧末尾字符倒着往左比对，一旦失配就结合「坏字符规则」与「好后缀规则」算出两条跳跃距离，挑步子更大的那一条直接大跨步向右滑移。

在英文、代码和中文这类字符集较大的常见文本中，很多主串字符压根一次都不用读就会被整段越过，平均运行速度达到亚线性的 O(n / m)，而且模式串越长跳得越狠；搭配完整好后缀与 Galil 优化后最坏也能守住线性，预处理与额外空间为 O(k + m)。

GNU grep、ripgrep、VS Code 与 Sublime Text 的大文件检索，以及 Go 语言标准库长模式串查找，底层都在使用 Boyer-Moore 及其轻量变体 Boyer-Moore-Horspool。

新手学 Boyer-Moore 最先要记住的直觉就是「倒着比才能大步跳」。先瞄最右边，只要遇到模式串里压根不存在的坏字符，整整 m 格就能一步跨越，彻底打破「找子串至少要把每个字符读一遍」的思维定势。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n / m) ~ O(nm)` | `O(k + m)` | `O(n / m) ~ O(nm)` |

![Boyer-Moore 算法 Whiteboard Diagram](../../../../assets/whiteboard/boyerMoore-zh.jpg)

## 为什么 Ctrl+F 倒着看反而更快

鱼皮在 VS Code 里打开一份十几万行的日志文件，按下 `Ctrl+F` 搜索关键词 `ABCBAB`（长度 `6`）。

按照普通人的阅读习惯，总是把模式串对准主串开头 `QWERTY`，先看第 `0` 个字母 `Q` 和 `A` 不相等，于是小心翼翼往右挪 `1` 格再试。可 Boyer-Moore 偏偏反其道而行之，对齐之后直接先瞄模式串**最右端**的下标 `5`！

它往主串下标 `5` 一瞥，发现那里躺着字母 `Y`。再查一眼小抄，`Y` 压根就没在 `ABCBAB` 里出现过！既然下标 `5` 是 `Y`，那包含下标 `5` 的任何对齐窗口（起点 `0` 到 `5`）统统不可能匹配成功，模式串直接一脚跨出 `6` 格，稳稳落到下标 `6` 继续比对！

**仅仅花了 1 次字符比较，就把前面的 Q、W、E、R、T 这 5 个字符连看都没看一眼直接越了过去。**

这就是 1977 年由 Boyer 和 Moore 提出的亚线性奇迹。模式串越长，单次跨步的上限 $m$ 就越大，在正常文本里搜长单词反而比搜短单词跑得更快，平均时间甚至能做到惊人的 $O(n / m)$。

## 坏字符与好后缀两条跳跃铁律

只靠「没出现过就跳过整串」还不够，如果失配时主串里的那个字符恰好在模式串里出现过，或者末尾已经连续对上了一小段，该怎么跳才既大步又绝不错过答案？Boyer-Moore 准备了两条互相兜底的黄金规则。

### 1、坏字符规则（Bad Character Rule）

从右往左比对时，第一个撞上不相等的主串字符称为**坏字符**，记当前模式串失配位置为 `j`，坏字符在模式串中**最靠右**一次出现的下标为 `lastOcc[c]`（若压根没出现过则记为 `-1`）。

![坏字符规则两种核心情形：未出现整串跨步与已出现右对齐公式 j - lastOcc(c)](../../../../assets/whiteboard/boyerMoore-bad-char-zh.jpg)

为了把模式串里这个 `lastOcc[c]` 滑过来和主串里的坏字符对齐，需要向右移动的步长极其直观：

$$\text{badShift} = j - \text{lastOcc}[c]$$

当坏字符完全没在模式串里出现时，`lastOcc[c] = -1`，步长直接拉满到 `j + 1`（如果在最右端 `j = m - 1` 失配，直接跳过整整 `m` 格）。

不过坏字符规则有一个致命软肋。如果坏字符在模式串最靠右的位置居然比当前 `j` 还靠右（`lastOcc[c] > j`），上面公式算出来的 `badShift` 居然是个**负数**！难不成让模式串倒退着往左滑？当然不行，这时候就要靠第二条规则挺身而出。

### 2、好后缀规则（Good Suffix Rule）

如果在失配位置 `j` 的右边，模式串和主串已经辛辛苦苦对齐了一段后缀 `u = pattern[j + 1 .. m - 1]`，这段已经确认相等的尾巴叫做**好后缀**。好后缀按情况分成三条分支计算跳跃距离：

第一种情况，模式串前面其他地方还能找到一段和好后缀 `u` 一模一样的子串（严格版本还要求它前面紧挨的字符和当前失配字符 `pattern[j]` 不同，免得滑过去立刻再次撞车）。直接把最靠右的那段候选子串滑过来和 `u` 对齐即可。

第二种情况，模式串前面找不到完整的 `u` 了，但 `u` 的某个**后缀**恰好和模式串的**前缀**长得一样。那就找出最长的那段公共前后缀，把模式串开头滑过去贴紧对齐，绝不能滑过头漏掉潜在解。

第三种情况，既没有完整副本，也没有任何后缀能对上模式串前缀。那就放心大胆一口气跳出整个模式串长度 `m`。

每一轮失配时，Boyer-Moore 同时算出 `badShift` 和 `goodShift`，**永远取两者的较大值** `Math.max(badShift, goodShift)` 作为实际跳跃距离。坏字符算成负数时，好后缀稳稳兜底大步推进，两者强强联手。

## 一步步手算坏字符与好后缀接力

下面我们拿主串 `QWERTYXBABABCBAB`（长度 `16`）搜索模式串 `ABCBAB`（长度 `6`）走一遍完整手算，亲眼见证坏字符满格大跳和好后缀救场的经典配合。

![第 2 轮坏字符 A 算得负步长 -2 时，好后缀 BAB 匹配前缀 AB 果断跳 4 格救场](../../../../assets/whiteboard/boyerMoore-good-suffix-zh.jpg)

先预处理两张小表。坏字符最右位置表为 `lastOcc['A'] = 4`、`lastOcc['B'] = 5`、`lastOcc['C'] = 2`，其余字符均为 `-1`；按 $O(m)$ 规则预处理出的好后缀跳跃表为 `gsShift = [4, 4, 4, 4, 2, 1]`。

| 轮次 | 对齐起点 `s` | 对齐窗口子串 | 从右往左比对过程 | 坏字符步长 | 好后缀步长 | 最终跳步与落点 |
| --- | --- | --- | --- | --- | --- | --- |
| 第 1 轮 | `0` | `QWERTY` | `j = 5` 时 `Y != B`，仅比 1 次 | `5 - (-1) = 6` | `gsShift[5] = 1` | 取大值跳 `6` 格到 `s = 6` |
| 第 2 轮 | `6` | `XBABAB` | `j = 5, 4, 3` 连续命中 `BAB`，`j = 2` 时 `A != C` | `2 - 4 = -2`（失效） | 好后缀 `BAB` 匹配前缀 `AB`，`gsShift[2] = 4` | 好后缀救场，跳 `4` 格到 `s = 10` |
| 第 3 轮 | `10` | `ABCBAB` | `j = 5..0` 全部 6 字符命中 | 无需跳跃 | 无需跳跃 | 精准报告下标 `10` |

回味一下第 2 轮的精彩逆转。当坏字符 `A` 因为 `lastOcc['A'] = 4 > 2` 算出了没法用的 `-2` 时，好后缀规则敏锐地发现已经对上的 `BAB` 尾巴里藏着前缀 `AB`，果断甩出 `4` 步大跳，一举对齐正确答案下标 `10`！整趟搜索长度为 `16` 的文本，总共只做了 `1 + 4 + 6 = 11` 次字符比较。

| 评估维度 | 表现结果 | 核心成因 |
| --- | --- | --- |
| 最好 / 典型时间 | $O(n / m)$ 亚线性 | 字母表大、模式串长时每次大跨步跳过未读字符 |
| 最坏时间复杂度 | $O(n + m)$（加 Galil 规则）或 $O(nm)$（仅坏字符版） | 完整好后缀配 Galil 规则避免重复比较已匹配段 |
| 预处理时间 | $O(k + m)$ | $k$ 为字符集大小（ASCII 为 256），$m$ 为模式串长度 |
| 额外空间复杂度 | $O(k + m)$ | 存储坏字符表 `lastOcc` 与好后缀跳跃表 `gsShift` |

## 真实工程里 Boyer-Moore 都在干什么

在所有经典单模式字符串算法里，Boyer-Moore 在真实软件代码库中的出镜率常年稳居榜首。

第一个王牌落地是 **GNU grep、ripgrep 以及代码编辑器的全局文本检索**。当你在终端敲一条 `grep` 在 500 MB 日志里搜固定关键词，或者在 VS Code 里按 `Ctrl+F` 翻查代码时，底层核心引擎就是基于 Boyer-Moore（配合 SIMD 向量指令找首末字符加速）实现的，很多磁盘页里的字节连碰都没碰就被越过去了。

第二个代表案例是**主流编程语言标准库的长模式串优化**。比如 Go 语言标准库 `strings` 包里专门内置了一个基于 Boyer-Moore 思想的 `stringFinder` 结构，当你要反复用同一个较长模式串去切分或搜索大量文本时，提前构造好跳转表能把查找吞吐拉高数倍。

第三个高频战场是**安全网关与杀毒软件的特征码离线扫描**。相比短促的几个字符，恶意软件签名和固定二进制协议头往往长达几十上百字节。恰恰模式串越长，Boyer-Moore 每次坏字符大跳的跨度就越夸张，扫描整块磁盘镜像的效率非常可观。

第四个常见用途是**静态文档站与本地知识库全文检索**。像鱼皮团队维护的编程导航和各类开源文档仓库，在构建期批量扫描几千篇 Markdown 替换固定短代码标记时，基于坏字符规则的轻量检索既省内存又极快。

## Boyer-Moore、Horspool 和 KMP 怎么选

实际写工程代码时，大家最常在三个名字之间犹豫不决，分别是完整 Boyer-Moore、简化版 Horspool（BMH），以及 [KMP 字符串匹配](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

如果输入文本是**普通的英文、代码或 UTF-8 业务日志**，而且整个文本都躺在内存数组里支持随机下标读取，**Boyer-Moore 系列几乎总是实测最快的王者**。尤其是工程里非常讨喜的 **Boyer-Moore-Horspool（BMH）** 简化版，它直接放弃复杂的好后缀表，每轮失配只看「当前对齐窗口最末尾那个主串字符」在模式串前 `m - 1` 位里的距离来跳步，代码不到 15 行，预处理零负担，在绝大多数随机文本里跑分居然能和完整版打得有来有回！

反过来，如果遇到两种极端环境，就该果断换将。第一种是**数据以单向字节流到达、无法跳到后面随机读字符**，或者**字符集极小（如 0/1 二进制串、DNA 碱基）且严禁出现任何最坏退化**，这时候老老实实请出 [KMP 字符串匹配](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 最稳妥。第二种是**要同时匹配上百个等长模式串**，直接切换去用 [Rabin-Karp 滚动哈希](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 或 AC 自动机才省劲。

## 动手实现 Horspool 简化版与完整双规则版

学 Boyer-Moore 最舒服的节奏就是先简后繁。我们先用十几行写一个工业界高频使用的 Horspool 坏字符简化版感受亚线性跳跃的快感，再完整写出「坏字符 + $O(m)$ 好后缀表」双规则全副武装版。

### 1、先写工程极简的 Horspool 坏字符跳跃版

Horspool 的巧妙在于，无论失配发生在模式串的哪一位，它统一只查「当前窗口最右端主串字符 `text[s + m - 1]`」对应的跳跃表 `shift[ch]`（只由模式串前 `m - 1` 个字符决定，保证每步至少安全右移 `1` 格，永远不会算出负数！）。切到 JavaScript 标签页点击「运行代码」，顺便观察它总共只做了几次比较就搜完了全文。

#### 💻 Boyer-Moore-Horspool（极简坏字符跳跃版）

<details open>
<summary><b>Python</b></summary>

```python
def bm_horspool_search(text: str, pattern: str) -> int:
    n, m = len(text), len(pattern)
    if m == 0:
        return 0
    if m > n:
        return -1

    shift = {pattern[i]: m - 1 - i for i in range(m - 1)}
    s = 0
    while s <= n - m:
        j = m - 1
        while j >= 0 and text[s + j] == pattern[j]:
            j -= 1
        if j < 0:
            return s
        s += shift.get(text[s + m - 1], m)
    return -1


if __name__ == "__main__":
    assert bm_horspool_search("QWERTYXBABABCBAB", "ABCBAB") == 10
    assert bm_horspool_search("CODEFATHER_FAST_TEXT_SEARCH", "SEARCH") == 21
    assert bm_horspool_search("HELLO_WORLD", "RUST") == -1
    print("✅ Python Boyer-Moore-Horspool verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// Boyer-Moore-Horspool：只用坏字符位移表实现极速右向左跳跃搜索
function bmHorspoolSearch(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return { index: 0, comparisons: 0 };
  if (m > n) return { index: -1, comparisons: 0 };

  // 只统计前 m - 1 个字符到末尾的距离，保证最小跳步 >= 1
  const shift = new Map();
  for (let i = 0; i < m - 1; i++) {
    shift.set(pattern[i], m - 1 - i);
  }

  let s = 0;
  let comparisons = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0) {
      comparisons++;
      if (text[s + j] !== pattern[j]) break;
      j--;
    }
    if (j < 0) return { index: s, comparisons };
    // 按当前窗口最右端主串字符查表跳跃
    const step = shift.get(text[s + m - 1]) ?? m;
    s += step;
  }
  return { index: -1, comparisons };
}

// 运行演示与自测
const r1 = bmHorspoolSearch("QWERTYXBABABCBAB", "ABCBAB");
const r2 = bmHorspoolSearch("CODEFATHER_FAST_TEXT_SEARCH", "SEARCH");
const r3 = bmHorspoolSearch("HELLO_WORLD", "RUST");
console.log("搜索 ABCBAB ->", JSON.stringify(r1));
console.log("搜索 SEARCH ->", JSON.stringify(r2), "(主串长 27，仅比较", r2.comparisons, "次！)");
const ok = r1.index === 10 && r2.index === 21 && r3.index === -1 && r2.comparisons < 27;
console.log(ok ? "✅ Boyer-Moore-Horspool 运行通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface HorspoolResult {
  index: number;
  comparisons: number;
}

export function bmHorspoolSearch(text: string, pattern: string): HorspoolResult {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return { index: 0, comparisons: 0 };
  if (m > n) return { index: -1, comparisons: 0 };

  const shift = new Map<string, number>();
  for (let i = 0; i < m - 1; i++) {
    shift.set(pattern[i], m - 1 - i);
  }

  let s = 0;
  let comparisons = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0) {
      comparisons++;
      if (text[s + j] !== pattern[j]) break;
      j--;
    }
    if (j < 0) return { index: s, comparisons };
    s += shift.get(text[s + m - 1]) ?? m;
  }
  return { index: -1, comparisons };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BoyerMooreHorspool {
    public static int search(String text, String pattern) {
        int n = text.length(), m = pattern.length();
        if (m == 0) return 0;
        if (m > n) return -1;

        Map<Character, Integer> shift = new HashMap<>();
        for (int i = 0; i < m - 1; i++) {
            shift.put(pattern.charAt(i), m - 1 - i);
        }

        int s = 0;
        while (s <= n - m) {
            int j = m - 1;
            while (j >= 0 && text.charAt(s + j) == pattern.charAt(j)) j--;
            if (j < 0) return s;
            s += shift.getOrDefault(text.charAt(s + m - 1), m);
        }
        return -1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <unordered_map>

int bmHorspoolSearch(const std::string& text, const std::string& pattern) {
    int n = static_cast<int>(text.size()), m = static_cast<int>(pattern.size());
    if (m == 0) return 0;
    if (m > n) return -1;

    std::unordered_map<char, int> shift;
    for (int i = 0; i < m - 1; ++i) {
        shift[pattern[i]] = m - 1 - i;
    }

    int s = 0;
    while (s <= n - m) {
        int j = m - 1;
        while (j >= 0 && text[s + j] == pattern[j]) --j;
        if (j < 0) return s;
        auto it = shift.find(text[s + m - 1]);
        s += (it != shift.end()) ? it->second : m;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package boyermoore

func HorspoolSearch(text, pattern string) int {
	n, m := len(text), len(pattern)
	if m == 0 {
		return 0
	}
	if m > n {
		return -1
	}
	var shift [256]int
	for i := range shift {
		shift[i] = m
	}
	for i := 0; i < m-1; i++ {
		shift[pattern[i]] = m - 1 - i
	}

	for s := 0; s <= n-m; {
		j := m - 1
		for j >= 0 && text[s+j] == pattern[j] {
			j--
		}
		if j < 0 {
			return s
		}
		s += shift[text[s+m-1]]
	}
	return -1
}
```

</details>


Horspool 版本代码极其清爽，日常检索自然语言和代码非常能打。但如果碰到 `text = "aaaaaaaaaaaa"` 搜索 `pattern = "baaaa"` 这种恶意构造的重复串，窗口最右端总是 `a`，每次只能挪 `1` 格，退化成 $O(nm)$。

### 2、再升级成完整双规则（坏字符 + O(m) 好后缀）版

想要正面抗住重复后缀陷阱并复现正文里第 2 轮「坏字符失效、好后缀 4 步救场」的经典过程，就需要把 $O(m)$ 预处理的好后缀表 `gsShift` 补齐。下面这份完整实现通过反向后缀匹配数组 `suff` 严谨覆盖了「内部副本对齐」「最长前缀对齐」和「整串跨步」三种分支，还支持一口气找出全部重叠匹配位置。

#### 💻 完整 Boyer-Moore（坏字符 + O(m) 好后缀全量匹配）

<details open>
<summary><b>Python</b></summary>

```python
def _build_suffix_lengths(pattern: str) -> list[int]:
    m = len(pattern)
    suff = [0] * m
    suff[m - 1] = m
    g = m - 1
    f = 0
    for i in range(m - 2, -1, -1):
        if i > g and suff[i + m - 1 - f] < i - g:
            suff[i] = suff[i + m - 1 - f]
        else:
            if i < g:
                g = i
            f = i
            while g >= 0 and pattern[g] == pattern[g + m - 1 - f]:
                g -= 1
            suff[i] = f - g
    return suff


def build_good_suffix(pattern: str) -> list[int]:
    m = len(pattern)
    suff = _build_suffix_lengths(pattern)
    gs = [m] * m
    j = 0
    for i in range(m - 1, -1, -1):
        if suff[i] == i + 1:
            while j < m - 1 - i:
                if gs[j] == m:
                    gs[j] = m - 1 - i
                j += 1
    for i in range(m - 1):
        gs[m - 1 - suff[i]] = m - 1 - i
    return gs


def boyer_moore_find_all(text: str, pattern: str) -> list[int]:
    n, m = len(text), len(pattern)
    if m == 0:
        return [0]
    if m > n:
        return []
    last_occ = {ch: i for i, ch in enumerate(pattern)}
    gs = build_good_suffix(pattern)
    hits: list[int] = []
    s = 0
    while s <= n - m:
        j = m - 1
        while j >= 0 and text[s + j] == pattern[j]:
            j -= 1
        if j < 0:
            hits.append(s)
            s += gs[0]
        else:
            bad_shift = j - last_occ.get(text[s + j], -1)
            s += max(bad_shift, gs[j])
    return hits


if __name__ == "__main__":
    assert build_good_suffix("ABCBAB") == [4, 4, 4, 4, 2, 1]
    assert boyer_moore_find_all("QWERTYXBABABCBAB", "ABCBAB") == [10]
    assert boyer_moore_find_all("ABCBABCBAB", "ABCBAB") == [0, 4]
    print("✅ Python full Boyer-Moore verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// O(m) 计算后缀匹配长度数组 suff[i]：pattern[0..i] 与 pattern 的最长公共后缀长度
function buildSuffixLengths(pattern) {
  const m = pattern.length;
  const suff = new Array(m).fill(0);
  suff[m - 1] = m;
  let g = m - 1;
  let f = 0;
  for (let i = m - 2; i >= 0; i--) {
    if (i > g && suff[i + m - 1 - f] < i - g) {
      suff[i] = suff[i + m - 1 - f];
    } else {
      if (i < g) g = i;
      f = i;
      while (g >= 0 && pattern[g] === pattern[g + m - 1 - f]) g--;
      suff[i] = f - g;
    }
  }
  return suff;
}

// O(m) 构建好后缀跳跃表 gsShift
function buildGoodSuffix(pattern) {
  const m = pattern.length;
  const suff = buildSuffixLengths(pattern);
  const gsShift = new Array(m).fill(m);

  // 分支 2：好后缀的某段后缀匹配模式串前缀
  let j = 0;
  for (let i = m - 1; i >= 0; i--) {
    if (suff[i] === i + 1) {
      for (; j < m - 1 - i; j++) {
        if (gsShift[j] === m) gsShift[j] = m - 1 - i;
      }
    }
  }
  // 分支 1：模式串内部存在完整好后缀副本（且前驱字符不同）
  for (let i = 0; i <= m - 2; i++) {
    gsShift[m - 1 - suff[i]] = m - 1 - i;
  }
  return gsShift;
}

// 完整 Boyer-Moore 查找全部匹配位置（支持重叠）
function boyerMooreFindAll(text, pattern) {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return [0];
  if (m > n) return [];

  const lastOcc = new Map();
  for (let i = 0; i < m; i++) lastOcc.set(pattern[i], i);
  const gsShift = buildGoodSuffix(pattern);

  const hits = [];
  let s = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0 && text[s + j] === pattern[j]) j--;
    if (j < 0) {
      hits.push(s);
      s += gsShift[0];
    } else {
      const last = lastOcc.has(text[s + j]) ? lastOcc.get(text[s + j]) : -1;
      const badShift = j - last;
      s += Math.max(badShift, gsShift[j]);
    }
  }
  return hits;
}

// 运行演示与自测
const gs = buildGoodSuffix("ABCBAB");
const h1 = boyerMooreFindAll("QWERTYXBABABCBAB", "ABCBAB");
const h2 = boyerMooreFindAll("ABCBABCBAB", "ABCBAB");
const h3 = boyerMooreFindAll("aaaaaaaa", "aaaa");
console.log("gsShift(ABCBAB):", JSON.stringify(gs));
console.log("正文手算命中:", JSON.stringify(h1), "| 重叠命中:", JSON.stringify(h2));
const ok =
  JSON.stringify(gs) === "[4,4,4,4,2,1]" &&
  JSON.stringify(h1) === "[10]" &&
  JSON.stringify(h2) === "[0,4]" &&
  JSON.stringify(h3) === "[0,1,2,3,4]";
console.log(ok ? "✅ 完整 Boyer-Moore 双规则运行通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function buildSuffixLengths(pattern: string): number[] {
  const m = pattern.length;
  const suff = new Array<number>(m).fill(0);
  suff[m - 1] = m;
  let g = m - 1;
  let f = 0;
  for (let i = m - 2; i >= 0; i--) {
    if (i > g && suff[i + m - 1 - f] < i - g) {
      suff[i] = suff[i + m - 1 - f];
    } else {
      if (i < g) g = i;
      f = i;
      while (g >= 0 && pattern[g] === pattern[g + m - 1 - f]) g--;
      suff[i] = f - g;
    }
  }
  return suff;
}

export function buildGoodSuffix(pattern: string): number[] {
  const m = pattern.length;
  const suff = buildSuffixLengths(pattern);
  const gsShift = new Array<number>(m).fill(m);

  let j = 0;
  for (let i = m - 1; i >= 0; i--) {
    if (suff[i] === i + 1) {
      for (; j < m - 1 - i; j++) {
        if (gsShift[j] === m) gsShift[j] = m - 1 - i;
      }
    }
  }
  for (let i = 0; i <= m - 2; i++) {
    gsShift[m - 1 - suff[i]] = m - 1 - i;
  }
  return gsShift;
}

export function boyerMooreFindAll(text: string, pattern: string): number[] {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return [0];
  if (m > n) return [];

  const lastOcc = new Map<string, number>();
  for (let i = 0; i < m; i++) lastOcc.set(pattern[i], i);
  const gsShift = buildGoodSuffix(pattern);

  const hits: number[] = [];
  let s = 0;
  while (s <= n - m) {
    let j = m - 1;
    while (j >= 0 && text[s + j] === pattern[j]) j--;
    if (j < 0) {
      hits.push(s);
      s += gsShift[0];
    } else {
      const badShift = j - (lastOcc.get(text[s + j]) ?? -1);
      s += Math.max(badShift, gsShift[j]);
    }
  }
  return hits;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class BoyerMooreFull {
    private static int[] buildGoodSuffix(String p) {
        int m = p.length();
        int[] suff = new int[m];
        suff[m - 1] = m;
        int g = m - 1, f = 0;
        for (int i = m - 2; i >= 0; i--) {
            if (i > g && suff[i + m - 1 - f] < i - g) {
                suff[i] = suff[i + m - 1 - f];
            } else {
                if (i < g) g = i;
                f = i;
                while (g >= 0 && p.charAt(g) == p.charAt(g + m - 1 - f)) g--;
                suff[i] = f - g;
            }
        }
        int[] gs = new int[m];
        Arrays.fill(gs, m);
        int j = 0;
        for (int i = m - 1; i >= 0; i--) {
            if (suff[i] == i + 1) {
                for (; j < m - 1 - i; j++) {
                    if (gs[j] == m) gs[j] = m - 1 - i;
                }
            }
        }
        for (int i = 0; i <= m - 2; i++) gs[m - 1 - suff[i]] = m - 1 - i;
        return gs;
    }

    public static List<Integer> findAll(String text, String pattern) {
        List<Integer> hits = new ArrayList<>();
        int n = text.length(), m = pattern.length();
        if (m == 0) { hits.add(0); return hits; }
        if (m > n) return hits;

        Map<Character, Integer> lastOcc = new HashMap<>();
        for (int i = 0; i < m; i++) lastOcc.put(pattern.charAt(i), i);
        int[] gs = buildGoodSuffix(pattern);

        int s = 0;
        while (s <= n - m) {
            int j = m - 1;
            while (j >= 0 && text.charAt(s + j) == pattern.charAt(j)) j--;
            if (j < 0) {
                hits.add(s);
                s += gs[0];
            } else {
                int badShift = j - lastOcc.getOrDefault(text.charAt(s + j), -1);
                s += Math.max(badShift, gs[j]);
            }
        }
        return hits;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <string>
#include <unordered_map>
#include <vector>

std::vector<int> buildGoodSuffix(const std::string& p) {
    int m = static_cast<int>(p.size());
    std::vector<int> suff(m, 0);
    suff[m - 1] = m;
    int g = m - 1, f = 0;
    for (int i = m - 2; i >= 0; --i) {
        if (i > g && suff[i + m - 1 - f] < i - g) {
            suff[i] = suff[i + m - 1 - f];
        } else {
            if (i < g) g = i;
            f = i;
            while (g >= 0 && p[g] == p[g + m - 1 - f]) --g;
            suff[i] = f - g;
        }
    }
    std::vector<int> gs(m, m);
    int j = 0;
    for (int i = m - 1; i >= 0; --i) {
        if (suff[i] == i + 1) {
            for (; j < m - 1 - i; ++j) {
                if (gs[j] == m) gs[j] = m - 1 - i;
            }
        }
    }
    for (int i = 0; i <= m - 2; ++i) gs[m - 1 - suff[i]] = m - 1 - i;
    return gs;
}

std::vector<int> boyerMooreFindAll(const std::string& text, const std::string& pattern) {
    int n = static_cast<int>(text.size()), m = static_cast<int>(pattern.size());
    if (m == 0) return {0};
    if (m > n) return {};
    std::unordered_map<char, int> lastOcc;
    for (int i = 0; i < m; ++i) lastOcc[pattern[i]] = i;
    auto gs = buildGoodSuffix(pattern);

    std::vector<int> hits;
    int s = 0;
    while (s <= n - m) {
        int j = m - 1;
        while (j >= 0 && text[s + j] == pattern[j]) --j;
        if (j < 0) {
            hits.push_back(s);
            s += gs[0];
        } else {
            auto it = lastOcc.find(text[s + j]);
            int badShift = j - (it != lastOcc.end() ? it->second : -1);
            s += std::max(badShift, gs[j]);
        }
    }
    return hits;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package boyermoore

func buildGoodSuffix(p string) []int {
	m := len(p)
	suff := make([]int, m)
	suff[m-1] = m
	g, f := m-1, 0
	for i := m - 2; i >= 0; i-- {
		if i > g && suff[i+m-1-f] < i-g {
			suff[i] = suff[i+m-1-f]
		} else {
			if i < g {
				g = i
			}
			f = i
			for g >= 0 && p[g] == p[g+m-1-f] {
				g--
			}
			suff[i] = f - g
		}
	}
	gs := make([]int, m)
	for i := range gs {
		gs[i] = m
	}
	j := 0
	for i := m - 1; i >= 0; i-- {
		if suff[i] == i+1 {
			for ; j < m-1-i; j++ {
				if gs[j] == m {
					gs[j] = m - 1 - i
				}
			}
		}
	}
	for i := 0; i <= m-2; i++ {
		gs[m-1-suff[i]] = m - 1 - i
	}
	return gs
}

func FindAll(text, pattern string) []int {
	n, m := len(text), len(pattern)
	if m == 0 {
		return []int{0}
	}
	if m > n {
		return nil
	}
	var lastOcc [256]int
	for i := range lastOcc {
		lastOcc[i] = -1
	}
	for i := 0; i < m; i++ {
		lastOcc[pattern[i]] = i
	}
	gs := buildGoodSuffix(pattern)

	var hits []int
	for s := 0; s <= n-m; {
		j := m - 1
		for j >= 0 && text[s+j] == pattern[j] {
			j--
		}
		if j < 0 {
			hits = append(hits, s)
			s += gs[0]
		} else {
			badShift := j - lastOcc[text[s+j]]
			if gs[j] > badShift {
				s += gs[j]
			} else {
				s += badShift
			}
		}
	}
	return hits
}
```

</details>


运行代码后，对照控制台输出的 `gsShift = [4, 4, 4, 4, 2, 1]` 以及重叠匹配结果，你会彻底明白完整 Boyer-Moore 为什么既能在常规文本里健步如飞，又能在复杂后缀里步步精准。

## 实战里常见的三种 Boyer-Moore 衍生变体

围绕「倒着比、大步跳」这套思想，计算机科学界又演化出了三款极其经典的实用变体。

第一种是上面刚手写过的 **Boyer-Moore-Horspool（BMH）**。它丢掉好后缀表换来极小的代码体积和预处理开销，非常适合短模式串和常规业务字符串搜索。

第二种是 **Sunday 算法**。它比 Horspool 更激进，失配时不看窗口最右字符，而是往窗口外面再多瞄一格，直接看 `text[s + m]` 那个字符在不在模式串里。如果不在，模式串一口气就能跨出 `m + 1` 格，实现甚至比 Horspool 还要简短，平均实测速度常常再快一截。

第三种是 **Galil 规则加固版**。在查找全部匹配位置时，如果遇到全重复文本（如 `aaaa...` 查 `aaaa`），普通好后缀跳转后还会重复核对已经对齐过的那段前缀；加上 Galil 边界记录跳过已确认一致的区段，即可把多匹配最坏时间复杂度也牢牢压回严格 $O(n + m)$。

## 学完 Boyer-Moore 后推荐继续学什么

把字符串搜索三剑客的拼图凑齐之后，继续沿着这条路线进阶最划算。

第一步顺手回顾 [KMP 字符串匹配](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Rabin-Karp 滚动哈希](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，结合 [KMP vs Rabin-Karp 深度对比](https://algo.codefather.cn/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 亲手把三种算法在「字母表大小、流式支持、多模式扩展、最坏退化」四个维度上的取舍梳理成自己的选型口诀。

第二步继续攻克字符串专题的线性回文大杀器 [Manacher 最长回文子串](https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会如何用对称镜像在 $O(n)$ 内破解回文难题。

第三步回到基础容器 [字符串](https://algo.codefather.cn/data/linear/string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 补牢 UTF-8 编码与不可变性细节，再刷一遍站内 [无重复字符的最长子串](https://algo.codefather.cn/problems/3-longest-substring-without-repeating-characters?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 以及下方关联的 LeetCode 字符串匹配真题巩固编码手感。

## 配套 LeetCode 真题

- [#28 找出字符串中第一个匹配项的下标](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/) (Easy)
- [#686 重复叠加字符串匹配](https://leetcode.cn/problems/repeated-string-match/) (Medium)
- [#796 旋转字符串](https://leetcode.cn/problems/rotate-string/) (Easy)
- [#1408 数组中的字符串匹配](https://leetcode.cn/problems/string-matching-in-an-array/) (Easy)

## 常见问题 (FAQ)

**Q: Boyer-Moore-Horspool（BMH）和完整 Boyer-Moore 相比到底省掉了什么？**

BMH 彻底省掉了实现起来相对复杂的好后缀表，只保留一张极简的坏字符位移表，而且失配后不再看失配点 j 的字符，统一改为查询「当前对齐窗口最右侧字符」对应的跳步。因为只预处理模式串前 m - 1 位，最小步长天然大于等于 1，代码短小精悍且在绝大多数自然文本中跑得极快。

**Q: Sunday 算法和 Boyer-Moore 有什么区别，为什么很多人说它更好写？**

Sunday 算法同样主打坏字符大跨步，不同点在于它不限制必须从右往左比对，而且失配时直接跳过窗口最右字符，改盯「紧挨着窗口右边的下一个字符 text[s + m]」。因为这个字符必然会落进下一次对齐里，如果它不在模式串中，直接能跨出 m + 1 格，比 Horspool 还多跳 1 格且逻辑更直白。

**Q: 既然 Boyer-Moore 实测常比 KMP 快，为什么算法面试问 KMP 的频率反而更高？**

两方面原因。一方面 KMP 的核心 lps 前缀表只有十来行，而且衍生出了最小循环节、最长快乐前缀、最短回文串和 AC 自动机等大量经典衍生考题；另一方面完整 Boyer-Moore 的好后缀表预处理细节繁琐，不适合在 20 分钟白板手写里考察，不过面试官聊系统设计与 grep 原理时经常会追问 Boyer-Moore 的跳跃直觉。

**Q: Boyer-Moore 的好后缀表一定要花 O(m²) 预处理吗？**

不需要。虽然朴素双循环写法是 O(m²)，但借助类似 Z 算法的反向后缀匹配数组 suff，只需要维持一个已知匹配盒 [g, f] 就能把好后缀表的预处理严格压缩到 O(m) 线性时间（本文第二个代码工坊给出的正是标准 O(m) 线性预处理写法）。

**Q: 如果需要在 UTF-8 中文长文里跑 Boyer-Moore，应该按字符切还是按字节扫？**

工程底层（如 Go、Rust、ripgrep）几乎全部直接按 UTF-8 原始字节数组扫描。因为 UTF-8 具有自同步特性，一个合法字符的字节序列绝对不可能错误地拼出另一个合法字符的内部字节，按字节跑还能直接用固定 256 大小数组查坏字符表，既省内存又完美兼容任意语言和 Emoji。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
