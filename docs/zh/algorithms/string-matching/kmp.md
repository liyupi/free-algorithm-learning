# KMP 字符串匹配 (KMP String Matching)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

KMP（Knuth-Morris-Pratt）是一种专门用来在长文本中快速查找指定子串的线性时间字符串匹配算法。它会提前分析模式串自身的重复结构，算出一张记录「最长相等真前后缀长度」的 next（LPS）表，一旦比对中途卡壳，就只按表把模式串向右滑移到最稳妥的位置，主串指针全程绝不回头。

凭借主串单向推进不回退的设计，KMP 把最坏时间复杂度稳稳钉死在 O(n + m)，额外空间只需 O(m)，彻底消灭了暴力匹配遇到大量重复前缀时退化成 O(nm) 的隐患。

网络防火墙与入侵检测的流式字节包匹配、DNA 碱基序列检索、代码与题库查重以及字符串最小循环节检测，底层都能见到 KMP 及其衍生算法 AC 自动机的身影。

刚开始学 KMP 最需要死死抓住的一条核心直觉就是「失配不丢旧情报，主串指针永不回退」。只要把 next 表的物理含义看透，写代码时就不会被各种下标加一减一绕晕。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n + m)` | `O(m)` | `O(n + m)` |

![KMP 字符串匹配 Whiteboard Diagram](../../../../assets/whiteboard/kmp-zh.jpg)

## 从日志搜关键词看懂 KMP

鱼皮半夜排查编程导航的线上告警日志，需要在一条满屏重复字段的请求记录 `ababababac` 里，精准找出异常标记 `ababac` 第一次出现的位置。

要是用最朴素的暴力匹配，每对齐一个起点就从头逐字核对。眼看着前面 `ababa` 已经连续对上了整整 `5` 个字符，偏偏在第 `6` 个字符 `b` 和 `c` 撞了车。暴力法的反应很憨厚，直接把刚刚费劲核对过的 `5` 个字符全忘干净，让主串指针灰溜溜退回第 `1` 格重新开核。

KMP 算法（由 Knuth、Morris 和 Pratt 三位大师共同提出）看到这一幕当场喊停。

刚刚明明已经亲眼确认主串这一段就是 `ababa`，你仔细瞄一眼 `ababa`，它的开头 3 个字符 `aba` 和结尾 3 个字符 `aba` 长得一模一样！既然主串刚扫过的尾巴是 `aba`，而模式串的开头正好也是 `aba`，那模式串压根不用傻傻从零开始对，直接把开头的 `aba` 滑过来贴在主串末尾的 `aba` 上，主串指针 `i` 站在原地一动不动，接着核对模式串下标 `3` 就行。

**KMP 的全部秘密就浓缩在一句话里，利用已经匹配成功的那段前缀里的自我重叠，让主串指针一路向前永不回退。**

## 暴力匹配到底浪费了什么

为了体会这份「绝不回退」有多值钱，我们拿一组专门坑人的输入试试看。假设主串是 `10000` 个 `a` 末尾带一个 `b`，模式串是 `100` 个 `a` 末尾带一个 `b`。

暴力匹配在主串的每一个起点，都会勤勤恳恳比对完前面 `99` 个 `a`，直到第 `100` 格撞上 `a != b` 才宣告失败，接着主串指针退回 `99` 步只前进 `1` 格重来。整趟下来比较次数直接飙到接近 $n \times m$，也就是百万次级别，时间复杂度恶化成 $O(nm)$。

再看 KMP 这边，主串指针 `i` 从 `0` 走到 `n - 1`，每一步要么匹配成功跟着往右挪 `1` 格，要么原地等待模式串指针 `j` 往左回跳。因为 `j` 每次匹配成功最多加 `1`，全程最多增加 $n$ 次，那它在整个过程里能往左回跳的总步数也绝对不可能超过 $n$ 次！

把预处理模式串花掉的 $O(m)$ 和主串扫描花掉的 $O(n)$ 合并，不管文本里藏着多么刁钻的重复字符，KMP 的最坏时间复杂度都死死锁在 $O(n + m)$。

## 吃透最关键的 next 前缀表

新手学 KMP 经常被各种教材里「下标从 0 还是从 1 开始」「整体右移一位填 -1」的不同版本搞到头晕。工程与面试里最清晰、最不容易写错的版本，就是直接定义语义直观的 **LPS 数组**（Longest Proper Prefix which is also Suffix，中文常直接叫 `next` 表或前缀函数 `pi`）。

![模式串 ababac 构建 LPS 前缀表与 k=5 时 while 连续多级回退 3→1→0](../../../../assets/whiteboard/kmp-lps-table-zh.jpg)

记住它的唯一定义，`lps[k]` 表示模式串子串 `pattern[0..k]` 里，**最长的「相等真前后缀」的长度**。这里「真」字很关键，意思是前缀和后缀都不能等于整个子串本身，否则每个位置都会无意义地等于自身长度。

我们拿模式串 `ababac` 亲自把每个位置的 `lps[k]` 算一遍，你会瞬间看懂它的威力。

| 下标 `k` | 子串 `pattern[0..k]` | 相等的真前后缀 | `lps[k]` | 含义解读 |
| --- | --- | --- | --- | --- |
| `0` | `a` | 无（长度 1 无真前后缀） | `0` | 单字符永远是 `0` |
| `1` | `ab` | 无 | `0` | `a` 与 `b` 不相等 |
| `2` | `aba` | `a` | `1` | 开头 `a` 与结尾 `a` 重合 |
| `3` | `abab` | `ab` | `2` | 开头 `ab` 与结尾 `ab` 重合 |
| `4` | `ababa` | `aba` | `3` | 开头 `aba` 与结尾 `aba` 重合 |
| `5` | `ababac` | 无 | `0` | 连续回退 `3 → 1 → 0` 均不等于 `c` |

盯紧表里 `k = 5` 那一行，这里藏着写对 `buildLps` 的灵魂细节。当新字符 `c` 拼在 `ababa` 后面时，原本匹配长度 `j = 3`，我们先看 `pattern[3]`（`b`）和 `c` 相不相等。不相等怎么办？不能直接把 `j` 粗暴清零，而要退一步看次长公共前后缀，也就是 `j = lps[j - 1] = lps[2] = 1`！

再拿 `pattern[1]`（`b`）跟 `c` 比，还是不等，继续 `j = lps[0] = 0`，直到匹配成功或者 `j` 退到 `0` 为止。所以构建 `lps` 表的回退语句必须写成 `while (j > 0 && pattern[i] !== pattern[j])`，绝不能图省事写成 `if`。

## 一步步手算 KMP 零回退匹配

有了 `ababac` 对应的 `lps = [0, 0, 1, 2, 3, 0]`，现在我们拿它去匹配主串 `ababababac`，亲眼见证主串指针 `i` 是如何像单行道上的火车一样一路往前开的。

![失配时主串指针 i 原地停在下标 5，模式串直接滑移至 j=3 命中 b 并推进](../../../../assets/whiteboard/kmp-shift-no-backtrack-zh.jpg)

| 主串下标 `i` | 主串字符 | 模式下标 `j` | 核对结果与动作 | 动作后 `j` |
| --- | --- | --- | --- | --- |
| `0..4` | `ababa` | `0..4` | 连续 `5` 字符全部命中 | `5` |
| `5` | `b` | `5`（`c`） | 失配！回退 `j = lps[4] = 3`，`i` 不动再比 `pattern[3]`（`b`）命中 | `4` |
| `6` | `a` | `4`（`a`） | 命中，双双推进 | `5` |
| `7` | `b` | `5`（`c`） | 失配！回退 `j = lps[4] = 3`，`i` 不动再比 `pattern[3]`（`b`）命中 | `4` |
| `8` | `a` | `4`（`a`） | 命中，双双推进 | `5` |
| `9` | `c` | `5`（`c`） | 命中，`j` 抵达 `6`，精准报告起始下标 `9 - 6 + 1 = 4` | `6` |

你看，在 `i = 5` 和 `i = 7` 两次失配时，主串指针一步都没往回退，模式串像自带磁铁一样直接滑到 `j = 3` 接上节奏继续推进。我们把 KMP 与暴力匹配的核心指标汇总到一张表里对照记忆。

| 评估维度 | 暴力匹配（Brute Force） | KMP 算法 | 核心差异 |
| --- | --- | --- | --- |
| 预处理时间 | $O(1)$ | $O(m)$ | KMP 提前算一次 `lps` 表 |
| 最坏匹配时间 | $O(nm)$ | $O(n + m)$ | KMP 杜绝主串指针回退 |
| 额外空间复杂度 | $O(1)$ | $O(m)$ | 存储模式串对应的 `lps` 数组 |
| 流式输入支持 | 需缓存回溯窗口 | 原生单向流式支持 | 来一个字节算一步，内存零积压 |

## 真实工程里 KMP 都在干什么

别以为 KMP 只活在数据结构期末卷和 LeetCode 第 28 题里，在讲究最坏延迟兜底和流式处理的工业系统里，它非常能打。

第一个高频战场是**网络安全网关（WAF / IDS）的深度包检测**。网卡每秒涌入海量 TCP 字节流，数据包可能拆成好几个分片陆续到达，系统根本没法把整段历史报文全塞进内存反复回头扫。KMP 主串指针永不回退的特性天生契合流式状态机，每来一个新字节只需更新当前状态 `j`，哪怕遭遇恶意构造的重复字符攻击载荷，最坏耗时也稳如磐石。

第二个实战场景是**生物信息学的 DNA 与 RNA 碱基片段检索**。基因序列由 `A`、`C`、`G`、`T` 这 4 种碱基组成，字符集极小，动辄出现成百上千个重复片段（例如 `ATATATAT...`）。在这类小字母表数据上，很多按坏字符跳步的算法优势会大幅缩水，暴力匹配更是直接超时，KMP 稳稳守住线性上界的能力就显得格外靠谱。

第三个常见用途是**日志异常刷屏识别与字符串最小周期分析**。利用 KMP `lps` 数组附带的一条神奇定理，如果长度为 $n$ 的字符串满足 $n \bmod (n - \text{lps}[n - 1]) = 0$ 且 $\text{lps}[n - 1] > 0$，那么 $p = n - \text{lps}[n - 1]$ 就是它的最小循环节！监控平台和编码压缩模块常用这一特性快速识别周期性重复信号或死循环日志模板。

第四个延伸应用是**多关键词敏感词过滤系统的基石**。像鱼皮团队维护的编程导航社区和 [面试鸭](https://www.mianshiya.com) 评论区，上线前必须毫秒级拦截成千上万条违禁词。工业界标配的 AC 自动机（Aho-Corasick），本质上就是把 [字典树（Trie / 前缀树）](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 KMP 的失配回跳指针嫁接在一起，实现一趟扫描同时匹配上万个关键词。

## KMP、Rabin-Karp 和 Boyer-Moore 怎么选

字符串匹配三剑客经常在面试里被拉出来做选型对比，分清各自的强项就能对答如流。

如果业务场景是**单模式匹配、要求最坏时间严格 $O(n + m)$ 且不能出现退化抖动**，或者数据来自**只能顺着读一遍的字节流**，优先选 KMP 准没错。

如果你的需求变成了**同时匹配几十个等长模式串、文档块级查重，或者配合二分答案寻找最长重复子串**，那把子串转成整数指纹的 [Rabin-Karp 滚动哈希](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 会顺手得多。想看两者从原理到代码实现的全方位拆解，推荐顺手读一遍 [KMP vs Rabin-Karp 深度对比](https://algo.codefather.cn/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

如果你是在写**文本编辑器里的 Ctrl+F 或命令行搜索工具**，主串已经完整躺在内存里而且字母表比较大（英文、代码、中文），那么从模式串尾部倒着比、动辄跳过一整段字符的 [Boyer-Moore 算法](https://algo.codefather.cn/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 在实际跑分中往往比 KMP 更快，甚至能跑出亚线性 $O(n / m)$ 的速度。

## 动手实现标准匹配与最小循环节

光盯着 `lps` 的定义看很容易觉得抽象，亲手把构建 `lps` 和主串扫描两段几乎对称的循环敲出来，你会发现代码短得惊人。下面我们分两步推进，先写出最干净的单次定位标准版，再升级成支持全部重叠匹配和最小循环节检测的实用工具版。

### 1、先写构建 next 表与单次定位

写代码时可以刻意留意一个很有意思的现象，构建 `lps` 表的循环（模式串自己匹配自己）和扫描主串的循环（主串匹配模式串）几乎长得一模一样，连 `while (j > 0 && ...)` 的回退写法都完全对称。下面这份实现支持切换六种主流语言阅读，点一下 JavaScript 标签页的「运行代码」就能立即运行多组边界测试。

#### 💻 标准 KMP（LPS 表 + 单次定位）

<details open>
<summary><b>Python</b></summary>

```python
def build_lps(pattern: str) -> list[int]:
    m = len(pattern)
    lps = [0] * m
    j = 0
    for i in range(1, m):
        while j > 0 and pattern[i] != pattern[j]:
            j = lps[j - 1]
        if pattern[i] == pattern[j]:
            j += 1
        lps[i] = j
    return lps


def kmp_index_of(text: str, pattern: str) -> int:
    if not pattern:
        return 0
    if len(pattern) > len(text):
        return -1

    lps = build_lps(pattern)
    j = 0
    for i, ch in enumerate(text):
        while j > 0 and ch != pattern[j]:
            j = lps[j - 1]
        if ch == pattern[j]:
            j += 1
        if j == len(pattern):
            return i - len(pattern) + 1
    return -1


if __name__ == "__main__":
    assert build_lps("ababac") == [0, 0, 1, 2, 3, 0]
    assert kmp_index_of("ababababac", "ababac") == 4
    assert kmp_index_of("aaaaaaaaab", "aaaab") == 5
    print("✅ Python KMP verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 构建最长相等真前后缀表（LPS / next）
function buildLps(pattern) {
  const m = pattern.length;
  const lps = new Array(m).fill(0);
  let j = 0; // 当前最长公共前后缀长度
  for (let i = 1; i < m; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) {
      j = lps[j - 1];
    }
    if (pattern[i] === pattern[j]) j++;
    lps[i] = j;
  }
  return lps;
}

// O(n + m) 查找 pattern 在 text 中首次出现的下标
function kmpIndexOf(text, pattern) {
  if (pattern.length === 0) return 0;
  if (pattern.length > text.length) return -1;

  const lps = buildLps(pattern);
  let j = 0;
  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) {
      j = lps[j - 1];
    }
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      return i - pattern.length + 1;
    }
  }
  return -1;
}

// 运行演示与自测
const lps = buildLps("ababac");
const pos1 = kmpIndexOf("ababababac", "ababac");
const pos2 = kmpIndexOf("hello codefather", "algo");
const pos3 = kmpIndexOf("aaaaaaaaab", "aaaab");
console.log("LPS(ababac):", JSON.stringify(lps));
console.log("匹配位置:", pos1, "未命中:", pos2, "重复前缀:", pos3);
const ok = JSON.stringify(lps) === "[0,0,1,2,3,0]" && pos1 === 4 && pos2 === -1 && pos3 === 5;
console.log(ok ? "✅ 标准 KMP 算法运行通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function buildLps(pattern: string): number[] {
  const m = pattern.length;
  const lps = new Array<number>(m).fill(0);
  let j = 0;
  for (let i = 1; i < m; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) {
      j = lps[j - 1];
    }
    if (pattern[i] === pattern[j]) j++;
    lps[i] = j;
  }
  return lps;
}

export function kmpIndexOf(text: string, pattern: string): number {
  if (pattern.length === 0) return 0;
  if (pattern.length > text.length) return -1;

  const lps = buildLps(pattern);
  let j = 0;
  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) {
      j = lps[j - 1];
    }
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      return i - pattern.length + 1;
    }
  }
  return -1;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class KMPMatcher {
    public static int[] buildLps(String pattern) {
        int m = pattern.length();
        int[] lps = new int[m];
        int j = 0;
        for (int i = 1; i < m; i++) {
            while (j > 0 && pattern.charAt(i) != pattern.charAt(j)) {
                j = lps[j - 1];
            }
            if (pattern.charAt(i) == pattern.charAt(j)) j++;
            lps[i] = j;
        }
        return lps;
    }

    public static int indexOf(String text, String pattern) {
        int n = text.length(), m = pattern.length();
        if (m == 0) return 0;
        if (m > n) return -1;

        int[] lps = buildLps(pattern);
        int j = 0;
        for (int i = 0; i < n; i++) {
            while (j > 0 && text.charAt(i) != pattern.charAt(j)) {
                j = lps[j - 1];
            }
            if (text.charAt(i) == pattern.charAt(j)) j++;
            if (j == m) return i - m + 1;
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
#include <vector>

std::vector<int> buildLps(const std::string& pattern) {
    int m = static_cast<int>(pattern.size());
    std::vector<int> lps(m, 0);
    int j = 0;
    for (int i = 1; i < m; ++i) {
        while (j > 0 && pattern[i] != pattern[j]) {
            j = lps[j - 1];
        }
        if (pattern[i] == pattern[j]) ++j;
        lps[i] = j;
    }
    return lps;
}

int kmpIndexOf(const std::string& text, const std::string& pattern) {
    int n = static_cast<int>(text.size()), m = static_cast<int>(pattern.size());
    if (m == 0) return 0;
    if (m > n) return -1;

    auto lps = buildLps(pattern);
    int j = 0;
    for (int i = 0; i < n; ++i) {
        while (j > 0 && text[i] != pattern[j]) {
            j = lps[j - 1];
        }
        if (text[i] == pattern[j]) ++j;
        if (j == m) return i - m + 1;
    }
    return -1;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package kmp

func BuildLPS(pattern string) []int {
	m := len(pattern)
	lps := make([]int, m)
	j := 0
	for i := 1; i < m; i++ {
		for j > 0 && pattern[i] != pattern[j] {
			j = lps[j-1]
		}
		if pattern[i] == pattern[j] {
			j++
		}
		lps[i] = j
	}
	return lps
}

func IndexOf(text, pattern string) int {
	n, m := len(text), len(pattern)
	if m == 0 {
		return 0
	}
	if m > n {
		return -1
	}
	lps := BuildLPS(pattern)
	j := 0
	for i := 0; i < n; i++ {
		for j > 0 && text[i] != pattern[j] {
			j = lps[j-1]
		}
		if text[i] == pattern[j] {
			j++
		}
		if j == m {
			return i - m + 1
		}
	}
	return -1
}
```

</details>


把标准单次定位跑通之后，很多同学会顺势产生两个新疑问，如果我想找出主串里**所有出现的位置**（包括互相重叠的，比如在 `aaaa` 里找 `aa` 应该返回 `[0, 1, 2]`），匹配成功那一刻指针该怎么动？顺便还能怎么用这张表一举判断字符串是不是由某个子串重复拼出来的？

### 2、再升级成全量匹配与周期检测

其实找到一处完整匹配（`j === m`）之后，只要顺手把 `j` 沿着 `lps[j - 1]` 回退一次，就能无缝接上重叠后缀继续往后找，完全不会漏掉重叠出现的位置！与此同时，利用 `period = n - lps[n - 1]` 还能在 $O(n)$ 时间内直接揪出最小循环节，一行多余循环都不用写。

#### 💻 进阶 KMP（全量重叠匹配 + 最小循环节）

<details open>
<summary><b>Python</b></summary>

```python
def build_lps(pattern: str) -> list[int]:
    lps = [0] * len(pattern)
    j = 0
    for i in range(1, len(pattern)):
        while j > 0 and pattern[i] != pattern[j]:
            j = lps[j - 1]
        if pattern[i] == pattern[j]:
            j += 1
        lps[i] = j
    return lps


def kmp_find_all(text: str, pattern: str) -> list[int]:
    if not pattern or len(pattern) > len(text):
        return []
    lps = build_lps(pattern)
    hits: list[int] = []
    j = 0
    for i, ch in enumerate(text):
        while j > 0 and ch != pattern[j]:
            j = lps[j - 1]
        if ch == pattern[j]:
            j += 1
        if j == len(pattern):
            hits.append(i - len(pattern) + 1)
            j = lps[j - 1]
    return hits


def smallest_repeating_unit(s: str) -> str | None:
    n = len(s)
    if n <= 1:
        return None
    lps = build_lps(s)
    longest = lps[-1]
    period = n - longest
    return s[:period] if longest > 0 and n % period == 0 else None


if __name__ == "__main__":
    assert kmp_find_all("aaaa", "aa") == [0, 1, 2]
    assert smallest_repeating_unit("ababab") == "ab"
    assert smallest_repeating_unit("ababa") is None
    print("✅ Python extended KMP verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function buildLps(pattern) {
  const lps = new Array(pattern.length).fill(0);
  for (let i = 1, j = 0; i < pattern.length; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) j = lps[j - 1];
    if (pattern[i] === pattern[j]) j++;
    lps[i] = j;
  }
  return lps;
}

// 查找主串中所有匹配起点（支持重叠匹配）
function kmpFindAll(text, pattern) {
  const res = [];
  if (pattern.length === 0 || pattern.length > text.length) return res;
  const lps = buildLps(pattern);
  for (let i = 0, j = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) j = lps[j - 1];
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      res.push(i - pattern.length + 1);
      // 关键：回退到最长相等真前后缀，避免遗漏重叠匹配
      j = lps[j - 1];
    }
  }
  return res;
}

// 返回最小循环节子串；若字符串非周期重复则返回 null
function smallestRepeatingUnit(s) {
  const n = s.length;
  if (n <= 1) return null;
  const lps = buildLps(s);
  const longest = lps[n - 1];
  const period = n - longest;
  if (longest > 0 && n % period === 0) {
    return s.slice(0, period);
  }
  return null;
}

// 运行演示与自测
const overlap = kmpFindAll("aaaa", "aa");
const allHits = kmpFindAll("ababaababa", "aba");
const unit1 = smallestRepeatingUnit("ababab");
const unit2 = smallestRepeatingUnit("ababa");
console.log("重叠匹配 aaaa 查 aa:", JSON.stringify(overlap));
console.log("全量匹配 ababaababa 查 aba:", JSON.stringify(allHits));
console.log("ababab 最小循环节:", unit1, "| ababa:", unit2);
const ok =
  JSON.stringify(overlap) === "[0,1,2]" &&
  JSON.stringify(allHits) === "[0,2,5,7]" &&
  unit1 === "ab" &&
  unit2 === null;
console.log(ok ? "✅ 全量重叠匹配与最小循环节测试通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function buildLps(pattern: string): number[] {
  const lps = new Array<number>(pattern.length).fill(0);
  for (let i = 1, j = 0; i < pattern.length; i++) {
    while (j > 0 && pattern[i] !== pattern[j]) j = lps[j - 1];
    if (pattern[i] === pattern[j]) j++;
    lps[i] = j;
  }
  return lps;
}

export function kmpFindAll(text: string, pattern: string): number[] {
  const res: number[] = [];
  if (!pattern.length || pattern.length > text.length) return res;
  const lps = buildLps(pattern);
  for (let i = 0, j = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) j = lps[j - 1];
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      res.push(i - pattern.length + 1);
      j = lps[j - 1];
    }
  }
  return res;
}

export function smallestRepeatingUnit(s: string): string | null {
  const n = s.length;
  if (n <= 1) return null;
  const lps = buildLps(s);
  const longest = lps[n - 1];
  const period = n - longest;
  return longest > 0 && n % period === 0 ? s.slice(0, period) : null;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class KMPExtended {
    public static int[] buildLps(String p) {
        int[] lps = new int[p.length()];
        for (int i = 1, j = 0; i < p.length(); i++) {
            while (j > 0 && p.charAt(i) != p.charAt(j)) j = lps[j - 1];
            if (p.charAt(i) == p.charAt(j)) j++;
            lps[i] = j;
        }
        return lps;
    }

    public static List<Integer> findAll(String text, String pattern) {
        List<Integer> res = new ArrayList<>();
        if (pattern.isEmpty() || pattern.length() > text.length()) return res;
        int[] lps = buildLps(pattern);
        for (int i = 0, j = 0; i < text.length(); i++) {
            while (j > 0 && text.charAt(i) != pattern.charAt(j)) j = lps[j - 1];
            if (text.charAt(i) == pattern.charAt(j)) j++;
            if (j == pattern.length()) {
                res.add(i - pattern.length() + 1);
                j = lps[j - 1];
            }
        }
        return res;
    }

    public static String smallestPeriod(String s) {
        int n = s.length();
        if (n <= 1) return null;
        int[] lps = buildLps(s);
        int longest = lps[n - 1], period = n - longest;
        return (longest > 0 && n % period == 0) ? s.substring(0, period) : null;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <optional>
#include <string>
#include <vector>

std::vector<int> buildLps(const std::string& p) {
    std::vector<int> lps(p.size(), 0);
    for (size_t i = 1, j = 0; i < p.size(); ++i) {
        while (j > 0 && p[i] != p[j]) j = lps[j - 1];
        if (p[i] == p[j]) ++j;
        lps[i] = static_cast<int>(j);
    }
    return lps;
}

std::vector<int> kmpFindAll(const std::string& text, const std::string& pattern) {
    std::vector<int> hits;
    if (pattern.empty() || pattern.size() > text.size()) return hits;
    auto lps = buildLps(pattern);
    for (size_t i = 0, j = 0; i < text.size(); ++i) {
        while (j > 0 && text[i] != pattern[j]) j = lps[j - 1];
        if (text[i] == pattern[j]) ++j;
        if (j == pattern.size()) {
            hits.push_back(static_cast<int>(i - pattern.size() + 1));
            j = lps[j - 1];
        }
    }
    return hits;
}

std::optional<std::string> smallestPeriod(const std::string& s) {
    int n = static_cast<int>(s.size());
    if (n <= 1) return std::nullopt;
    auto lps = buildLps(s);
    int longest = lps[n - 1], period = n - longest;
    if (longest > 0 && n % period == 0) return s.substr(0, period);
    return std::nullopt;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package kmp

func FindAll(text, pattern string) []int {
	if len(pattern) == 0 || len(pattern) > len(text) {
		return nil
	}
	lps := BuildLPS(pattern)
	var hits []int
	j := 0
	for i := 0; i < len(text); i++ {
		for j > 0 && text[i] != pattern[j] {
			j = lps[j-1]
		}
		if text[i] == pattern[j] {
			j++
		}
		if j == len(pattern) {
			hits = append(hits, i-len(pattern)+1)
			j = lps[j-1]
		}
	}
	return hits
}

func SmallestPeriod(s string) (string, bool) {
	n := len(s)
	if n <= 1 {
		return "", false
	}
	lps := BuildLPS(s)
	longest := lps[n-1]
	period := n - longest
	if longest > 0 && n%period == 0 {
		return s[:period], true
	}
	return "", false
}
```

</details>


点击「运行代码」观察重叠匹配 `aaaa` 查找 `aa` 精准输出 `[0, 1, 2]`，以及 `ababab` 自动识别最小循环节 `ab` 的过程，你对 `lps` 表的理解就彻底从死记硬背升华成活学活用了。

## 刷题和工程里常见的 KMP 变种

吃透基础 KMP 之后，竞赛和高级工程里还有三种沿同一脉络长出来的强力变种。

第一种是 **Z 算法（扩展 KMP）**。KMP 算的是「以 `i` 结尾的最长前后缀」，而 Z 算法算的是「从 `i` 出发的后缀与整个字符串的最长公共前缀长度 `z[i]`」。在解决字符串拼接匹配与回文构造问题时，Z 算法有时比 KMP 更直接。

第二种是 **AC 自动机（Aho-Corasick）**。把多个模式串放进一棵 [字典树](https://algo.codefather.cn/data/tree/trie?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里，再用 BFS 给树上每个节点补上一根类似 KMP `lps` 的失配指针 `fail`，就能在 $O(n + \sum m_k + z)$ 时间内一次性扫完上万条规则。

第三种是 **KMP 状态自动机（Prefix Automaton）**。在字符集较小且动态规划需要反复查询「当前已经匹配了 `j` 位，下一个字母选 `c` 会转移到几位」时，可以提前把跳转表 `aut[j][c]` 预处理成二维数组，实现严格 $O(1)$ 零循环转移。

## 学完 KMP 后推荐继续学什么

趁着脑海里对前缀表和线性匹配的直觉还热乎，推荐按下面这条路径继续打通整个字符串专题。

第一步直接学习 [Rabin-Karp 滚动哈希](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体验用数学指纹代替字符逐位回退的另一种巧妙思路，并顺手刷一遍 [KMP vs Rabin-Karp 深度对比](https://algo.codefather.cn/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

第二步进阶挑战 [Boyer-Moore 算法](https://algo.codefather.cn/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [Manacher 最长回文子串](https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把文本搜索实战之王和线性回文神器一并收入囊中。

第三步结合下方关联的 LeetCode 经典题亲手过一遍模板，先拿 LC 28 练手单次匹配，再用 LC 459 验证最小循环节定理，同时可以刷站内 [找到字符串中所有字母异位词](https://algo.codefather.cn/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [实现 Trie 前缀树](https://algo.codefather.cn/problems/208-implement-trie-prefix-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 拓宽字符串工程视野。

## 配套 LeetCode 真题

- [#28 找出字符串中第一个匹配项的下标](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/) (Easy)
- [#459 重复的子字符串](https://leetcode.cn/problems/repeated-substring-pattern/) (Easy)
- [#214 最短回文串](https://leetcode.cn/problems/shortest-palindrome/) (Hard)
- [#1392 最长快乐前缀](https://leetcode.cn/problems/longest-happy-prefix/) (Hard)

## 常见问题 (FAQ)

**Q: 为什么主流编程语言标准库的 String.indexOf 默认大多没用 KMP？**

KMP 需要额外分配 O(m) 内存并先扫一遍模式串建表。日常业务里的普通文本字符集大、失配往往发生在前 1 到 2 个字符，简单双循环或 Two-Way、Boyer-Moore-Horspool 在常数时间和零内存分配上实际更快。只有在最坏时间敏感、字符集极小或流式扫描场景下，KMP 的 O(n + m) 严格兜底优势才会彻底显现。

**Q: KMP 里的 next 数组、prefix 函数和 LPS 数组到底是不是同一个东西？**

核心思想完全一致，只是工程记法略有差别。LPS（Longest Proper Prefix-Suffix）和竞赛里常用的前缀函数 pi 完全等价，下标 k 处直接存子串 [0..k] 的最长相等真前后缀长度；部分老教材里的 next 数组会把 LPS 整体右移一位并在 0 号位填 -1。新手建议统一用 LPS 长度定义，含义直观且极难写错边界。

**Q: 遇到空模式串或模式串比主串更长时，KMP 应该怎么处理？**

按照各大语言标准库和 LeetCode 28 的通用约定，如果模式串长度为 0，直接返回匹配下标 0；如果模式串长度大于主串长度，直接返回 -1（或空结果列表），压根不需要花时间去建 lps 表。

**Q: KMP 和 AC 自动机之间是什么关系？**

可以把 AC 自动机直接看成「长在字典树上的多模式 KMP」。单模式串是一条单链，KMP 为每个位置算失配回跳指针 lps；当模式串变成几千个词时，把它们合并成一棵 Trie 树，给每个树节点算一条指向最长可匹配后缀节点的 fail 指针，就得到了线性扫描多词的 AC 自动机。

**Q: 面试官要求手撕 KMP，记不住代码怎么办？**

千万别死背下标，只记两句话。第一句是「buildLps 就是模式串自己匹配自己」，i 从 1 起跑、j 从 0 起跑；第二句是「失配就 while (j > 0 && 不等) j = lps[j - 1]，相等就 j++」。主循环里把 pattern[i] 换成 text[i]，再加一句 if (j === m) 返回 i - m + 1，十来行代码自然就流出来了。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
