# Manacher 最长回文子串 (Manacher's Algorithm)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Manacher（马拉车）算法是专门用来在严格 O(n) 线性时间内找出字符串中「最长回文子串」以及全部位置回文半径的经典算法。它先在相邻字符间插入分隔符 # 彻底统一奇数与偶数长度回文，再借助当前触达最右边界的对称中心 C 与边界 R，直接复用左侧镜像点的已知半径，跳过海量重复比较。

相比普通中心扩展法的 O(n²) 和区间 DP 的 O(n²) 时空开销，Manacher 把时间和空间双双压进 O(n)，哪怕面对长度十万级、满屏重复字符的极端字符串也能毫秒级出答案。

DNA 回文识别位点检索、大规模文本对称重复模式挖掘，以及在线判题和面试压轴题「最长回文子串」「统计所有回文子串数量」「O(1) 判定任意子串是否回文」，都是它的核心舞台。

新手入门 Manacher 只需要抓住两个画面，一个是「塞 # 号让所有回文都变成奇数中心」，另一个是「拿镜像点 mirror = 2C - i 照出保底半径 min(R - i, p[mirror])，右边界 R 只向右推进绝不回头」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n)` | `O(n)` | `O(n)` |

![Manacher 最长回文子串 Whiteboard Diagram](../../../../assets/whiteboard/manacher-zh.jpg)

## 中心扩展的两个烦心事

鱼皮在给 [面试鸭](https://www.mianshiya.com) 录制 [最长回文子串](https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 视频题解时，先带着大家写了最容易想到的中心扩展法。枚举每一个中心点，用左右两个指针往外一步步扩，只要两边字符相等就继续拉长。

可写完之后立刻能感觉到两个别扭的地方。

第一个烦心事是**奇偶回文得分家**。像 `aba` 这种奇数长度回文，对称中心正好踩在字母 `b` 上；可遇到 `abba` 这种偶数长度回文，对称中心落在两个 `b` 中间的空气缝隙里，代码里不得不每次分别调用两遍 `expand(i, i)` 和 `expand(i, i + 1)`。

第二个烦心事更致命，叫做**海量重复扩展**。遇到 `aaaaaaaaaa` 或者 `babababab` 这种嵌套回文串时，前一个中心刚刚吭哧吭哧向外比对完一大片字符，下一个中心居然装作失忆，又从半径 0 开始把刚刚确认过对称的区域从头比了一遍，总耗时直接飙到 $O(n^2)$。

1975 年，Glenn Manacher 用两招干脆利落的巧思，一口气把这两个麻烦同时清零，把回文搜索直接推进了 $O(n)$ 线性时代。

## 第一招 塞入井号与双哨兵统一起跑线

为了把奇数回文和偶数回文彻底捏成同一种情况，Manacher 在原字符串每个字符的左右两侧统统塞进一个原串里不会出现的分隔符 `#`，顺手在最开头和最末尾分别贴上两个互不相等的哨兵 `^` 和 `@`。

![插入 # 分隔符与 ^ @ 哨兵把奇数 aba 与偶数 abba 统一成单中心回文且 p(i) 直接等于原长](../../../../assets/whiteboard/manacher-hash-unify-zh.jpg)

拿偶数回文 `abba` 试一下，改造完变成了 `^#a#b#b#a#@`。现在它的对称中心稳稳落在了下标 `5` 的那个 `#` 上，左右对称展开得到 `#a#b#b#a#`，单侧半径 `p[5] = 4`。再拿奇数回文 `aba` 试一下，改造完是 `^#a#b#a#@`，对称中心落在下标 `4` 的 `b` 上，展开得到 `#a#b#a#`，单侧半径 `p[4] = 3`。

奇妙的数学巧合出现了，你可以亲自核对一下这两条黄金换算公式。

1. 改造串在位置 `i` 处测出的单侧半径 `p[i]`（不含中心本身），**数值上正好等于原串中该回文子串的真实长度**！比如 `abba` 的 `p[5] = 4`，`aba` 的 `p[4] = 3`，分毫不差。
2. 对应原字符串里的起始下标统一是 `Math.floor((i - p[i] - 1) / 2)`（如果开头没加 `^` 哨兵则是 `Math.floor((i - p[i]) / 2)`）。
3. 至于首尾贴上的 `^` 和 `@`，因为它们俩互不相等且不会在中间出现，左右指针扩到边界时会自动撞上 `^ !== @` 停住，连 `left >= 0 && right < len` 的越界判断都省掉了！

## 第二招 借镜子复用半径实现严格 $O(n)$

统一了格式之后，真正把复杂度从 $O(n^2)$ 砍到 $O(n)$ 的秘密武器是一面「对称镜子」。

![大回文窗 (L, R) 内镜像复用的两种边界：完全在窗内直接抄 p(mirror) vs 触及左界被 R - i 截断](../../../../assets/whiteboard/manacher-mirror-reuse-zh.jpg)

从左到右扫描改造串的过程中，我们时刻记着两个变量，当前覆盖到**最右端点**的那个大回文窗右边界 `R`，以及这个大回文窗的对称中心 `C`（对应的左边界就是 `L = 2C - R`）。

现在轮到计算新位置 `i` 的回文半径 `p[i]`。如果 `i` 还落在已知大回文窗里面（也就是 `i < R`），因为整个 `[L, R]` 关于 `C` 左右完全镜像对称，我们立刻算出 `i` 关于 `C` 的左边镜像点：

$$\text{mirror} = 2C - i$$

`mirror` 在前面早就算好半径 `p[mirror]` 了！照理说 `i` 应该直接抄一份 `p[mirror]` 就行，但这里必须小心一种越界情况。如果 `mirror` 的回文范围超出了大回文窗的左边界 `L`，那么大回文窗外面的字符就不受 `C` 的对称保证了，我们最多只能放心抄到右边界 `R` 为止（距离为 `R - i`）。

把这两种情况合成一行极简代码，就是整篇算法最值钱的核心初始化式：

$$p[i] = i < R \ ? \ \min(R - i,\ p[2C - i]) \ : \ 0$$

拿到保底半径 `p[i]` 之后，再从已知区域外侧 `i - p[i] - 1` 和 `i + p[i] + 1` 开始尝试 `while` 外扩；一旦扩出的新右端 `i + p[i]` 超过了原来的 `R`，就立刻刷新 `C = i`、`R = i + p[i]`。

**为什么哪怕里面套着 while 外扩循环，总时间依然严格是 $O(n)$？**

账算起来极其痛快！如果 `i + p[i]` 还卡在 `R` 里面，说明左右已经不相等了，`while` 循环 `0` 次或者最多比较 `1` 次就退出；每当 `while` 循环真的成功向外多扩 `1` 步，大边界 `R` 就必然严格向右推进 `1` 格！既然 `R` 从 `0` 出发、全程只增不减、最多走到改造串末尾 `2n + 2`，那全流程 `while` 成功外扩的总次数绝对不可能超过 `2n`！

## 一步步手算 babab 的镜像复用过程

拿 `s = "babab"`（改造后 `^#b#a#b#a#b#@`，下标 `0..12`）走一遍完整推演，亲眼看看镜像点如何帮我们省掉大批重复计算。

| 下标 `i` | 字符 | 进循环前 `C, R` | 镜像点 `2C - i` | 保底 `min(R-i, p[mirror])` | `while` 外扩次数 | 最终 `p[i]` | 更新后 `C, R` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `2` | `b` | `0, 0` | 超出 `R` | `0` | `1` 次 | `1`（`b`） | `2, 3` |
| `4` | `a` | `2, 3` | 超出 `R` | `0` | `3` 次 | `3`（`bab`） | `4, 7` |
| `5` | `#` | `4, 7` | `3`（`p[3]=0`） | `min(2, 0) = 0` | `0` 次 | `0` | `4, 7` |
| `6` | `b` | `4, 7` | `2`（`p[2]=1`） | `min(1, 1) = 1` | `4` 次（越过 `R`） | `5`（`babab`） | `6, 11` |
| `7` | `#` | `6, 11` | `5`（`p[5]=0`） | `min(4, 0) = 0` | `0` 次 | `0` | `6, 11` |
| `8` | `a` | `6, 11` | `4`（`p[4]=3`） | `min(3, 3) = 3` | `0` 次 | `3`（`bab`） | `6, 11` |
| `10` | `b` | `6, 11` | `2`（`p[2]=1`） | `min(1, 1) = 1` | `0` 次 | `1`（`b`） | `6, 11` |

紧盯下标 `8` 那一行！轮到第二个 `a` 时，直接照镜子抄来 `p[4] = 3`，`while` 一次都没扩就瞬间拿到了回文子串 `bab`。而下标 `6` 处也直接从保底半径 `1` 起跳，只在旧右边界 `R = 7` 之外推进了 `4` 格，彻底把 `R` 推到 `11`。

| 算法方案 | 时间复杂度 | 空间复杂度 | 奇偶处理 | 面试与工程定位 |
| --- | --- | --- | --- | --- |
| 区间 DP | $O(n^2)$ | $O(n^2)$ | 状态转移统一 | 适合配合 [分割回文串](https://algo.codefather.cn/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 预处理小规模表 |
| 双指针中心扩展 | $O(n^2)$ | $O(1)$ | 需分奇偶两套中心 | 代码极短无内存开销，常规面试 `n <= 1000` 首选 |
| 字符串哈希 + 二分 | $O(n \log n)$ | $O(n)$ | 需分奇偶或插 `#` | 复用滚动哈希模板，思维通用 |
| Manacher 算法 | 严格 $O(n)$ | $O(n)$ | 插 `#` 完全统一 | `n >= 10^5` 超长字符串与线性追问唯一解 |

## 真实工程里 Manacher 都在干什么

虽然日常 CRUD 业务很少让你直接手写回文，但在计算生物学、模式挖掘和高性能题解引擎里，Manacher 的线性回文半径数组非常实用。

第一个经典领域是**生物信息学的 DNA 回文位点检测**。许多限制性内切酶专门识别 DNA 双链上的回文碱基序列（如 `GAATTC` 与其互补链反向一致）并在此处切割，面对动辄数百万碱基对的基因组，只有线性级的 Manacher 类扫描才能秒级定位全基因组内的所有对称候选位点。

第二个应用场景是**数据压缩与信号波形对称结构挖掘**。分析传感器周期采样流或通信编码序列时，将数值离散成符号后用线性回文扫描可以快速捕捉镜像对称的脉冲波形与折叠冗余段。

第三个高频战场是**在线评测系统与竞赛里的 $O(1)$ 回文查询索引**。当一道题需要在一万次甚至十万次查询里反复判断原串任意切片 `s[l..r]` 是不是回文（比如给 [分割回文串](https://algo.codefather.cn/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 做超长字符串预处理），传统区间 DP 开 $O(n^2)$ 布尔表直接爆内存，而跑一遍 Manacher 只需 $O(n)$ 空间存下 `p` 数组，之后任意区间 `[l, r]` 只需检查 `p[l + r + 2] >= r - l + 1` 即可 $O(1)$ 秒答！

第四个直接用途是**线性统计全部回文子串与构造最短回文串**。算出 `p` 数组后，每个位置 `i` 贡献的真实回文子串个数恰好等于 `Math.floor((p[i] + 1) / 2)`（比如半径 `4` 的 `abba` 贡献 `bb` 和 `abba` 共 `2` 个，半径 `3` 的 `aba` 贡献 `b` 和 `aba` 共 `2` 个），一趟累加直接 $O(n)$ 拿下 LeetCode 647 回文子串总数。

## 面试遇到最长回文子串到底写哪种

很多同学在准备 [最长回文子串](https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 时会纠结，面试到底该直接掏 Manacher 还是先写中心扩展？

给你一句非常实在的实战策略。如果题目数据范围 `n <= 2000` 且时间紧迫，先稳稳写出空间 $O(1)$、零 Bug 风险的 [双指针技巧](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 中心扩展法，确保 `5` 分钟内把正确解交出去。接着主动跟面试官补一句「如果数据规模扩大到 `10^5` 以上，我们可以用 Manacher 插入 `#` 号配合对称中心镜像复用把时间压到严格 $O(n)$」，如果面试官眼睛一亮让你展开手写，你再行云流水默出下面这十几行核心代码，印象分直接拉满。

另外千万不要把「回文子串（必须连续）」和「回文子序列（可以跳着选，如 LC 516）」混为一谈。Manacher 只适用于连续的回文子串，遇到不连续的回文子序列要切换去用 [区间 DP](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现最长回文与全能回文查询索引

下面我们用两段递进的代码把 Manacher 彻底写透。第一段聚焦最核心的 `longestPalindrome(s)`，让你看清整套算法其实只有不到 25 行；第二段封装成一个工业级 `ManacherIndex` 工具类，一次 $O(n)$ 预处理同时解锁「最长回文提取」「全部回文子串总数统计」和「任意区间 $O(1)$ 判回文」三大能力。

### 1、先写哨兵版 Manacher 求最长回文子串

留意一下改造字符串的拼接方式 `^#a#b#a#@` 以及反推原串起点的公式 `Math.floor((bestCenter - bestRadius - 1) / 2)`。切到 JavaScript 标签页点一下「运行代码」，亲手验证奇偶回文、全相同字符和单字符边界。

#### 💻 经典 Manacher（O(n) 最长回文子串）

<details open>
<summary><b>Python</b></summary>

```python
def longest_palindrome(s: str) -> str:
    if len(s) <= 1:
        return s

    t = "^#" + "#".join(s) + "#@"
    m = len(t)
    p = [0] * m
    center = right = 0
    best_center = best_radius = 0

    for i in range(1, m - 1):
        if i < right:
            p[i] = min(right - i, p[2 * center - i])
        while t[i + p[i] + 1] == t[i - p[i] - 1]:
            p[i] += 1
        if i + p[i] > right:
            center, right = i, i + p[i]
        if p[i] > best_radius:
            best_center, best_radius = i, p[i]

    start = (best_center - best_radius - 1) // 2
    return s[start : start + best_radius]


if __name__ == "__main__":
    assert longest_palindrome("babab") == "babab"
    assert longest_palindrome("xabbay") == "abba"
    assert longest_palindrome("cbbd") == "bb"
    print("✅ Python Manacher verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// O(n) 线性时间求最长回文子串（带 ^ 与 @ 哨兵免越界检查）
function longestPalindrome(s) {
  if (s.length <= 1) return s;

  // 改造为 ^#c0#c1#...#@
  const t = "^#" + s.split("").join("#") + "#@";
  const m = t.length;
  const p = new Array(m).fill(0);

  let center = 0; // 当前覆盖最右边界的回文中心 C
  let right = 0;  // 当前最右边界 R
  let bestCenter = 0;
  let bestRadius = 0;

  for (let i = 1; i < m - 1; i++) {
    if (i < right) {
      const mirror = 2 * center - i;
      p[i] = Math.min(right - i, p[mirror]);
    }
    // 从保底半径之外继续尝试外扩
    while (t[i + p[i] + 1] === t[i - p[i] - 1]) {
      p[i]++;
    }
    // 突破旧右边界则刷新 (C, R)
    if (i + p[i] > right) {
      center = i;
      right = i + p[i];
    }
    if (p[i] > bestRadius) {
      bestRadius = p[i];
      bestCenter = i;
    }
  }

  const start = Math.floor((bestCenter - bestRadius - 1) / 2);
  return s.slice(start, start + bestRadius);
}

// 运行演示与自测
const r1 = longestPalindrome("babab");
const r2 = longestPalindrome("xabbay");
const r3 = longestPalindrome("cbbd");
const r4 = longestPalindrome("a");
console.log("babab ->", r1, "| xabbay ->", r2, "| cbbd ->", r3);
const ok = r1 === "babab" && r2 === "abba" && r3 === "bb" && r4 === "a";
console.log(ok ? "✅ 经典 Manacher 最长回文子串通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function longestPalindrome(s: string): string {
  if (s.length <= 1) return s;

  const t = "^#" + s.split("").join("#") + "#@";
  const m = t.length;
  const p = new Array<number>(m).fill(0);

  let center = 0;
  let right = 0;
  let bestCenter = 0;
  let bestRadius = 0;

  for (let i = 1; i < m - 1; i++) {
    if (i < right) {
      p[i] = Math.min(right - i, p[2 * center - i]);
    }
    while (t[i + p[i] + 1] === t[i - p[i] - 1]) {
      p[i]++;
    }
    if (i + p[i] > right) {
      center = i;
      right = i + p[i];
    }
    if (p[i] > bestRadius) {
      bestRadius = p[i];
      bestCenter = i;
    }
  }

  const start = Math.floor((bestCenter - bestRadius - 1) / 2);
  return s.slice(start, start + bestRadius);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class Manacher {
    public static String longestPalindrome(String s) {
        if (s.length() <= 1) return s;

        StringBuilder sb = new StringBuilder(s.length() * 2 + 3);
        sb.append("^#");
        for (int i = 0; i < s.length(); i++) {
            sb.append(s.charAt(i)).append('#');
        }
        sb.append('@');
        String t = sb.toString();

        int m = t.length();
        int[] p = new int[m];
        int center = 0, right = 0, bestCenter = 0, bestRadius = 0;

        for (int i = 1; i < m - 1; i++) {
            if (i < right) p[i] = Math.min(right - i, p[2 * center - i]);
            while (t.charAt(i + p[i] + 1) == t.charAt(i - p[i] - 1)) p[i]++;
            if (i + p[i] > right) {
                center = i;
                right = i + p[i];
            }
            if (p[i] > bestRadius) {
                bestRadius = p[i];
                bestCenter = i;
            }
        }
        int start = (bestCenter - bestRadius - 1) / 2;
        return s.substring(start, start + bestRadius);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <string>
#include <vector>

std::string longestPalindrome(const std::string& s) {
    if (s.size() <= 1) return s;

    std::string t = "^#";
    t.reserve(s.size() * 2 + 3);
    for (char c : s) {
        t.push_back(c);
        t.push_back('#');
    }
    t.push_back('@');

    int m = static_cast<int>(t.size());
    std::vector<int> p(m, 0);
    int center = 0, right = 0, bestCenter = 0, bestRadius = 0;

    for (int i = 1; i < m - 1; ++i) {
        if (i < right) p[i] = std::min(right - i, p[2 * center - i]);
        while (t[i + p[i] + 1] == t[i - p[i] - 1]) ++p[i];
        if (i + p[i] > right) {
            center = i;
            right = i + p[i];
        }
        if (p[i] > bestRadius) {
            bestRadius = p[i];
            bestCenter = i;
        }
    }
    int start = (bestCenter - bestRadius - 1) / 2;
    return s.substr(start, bestRadius);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package manacher

import "strings"

func LongestPalindrome(s string) string {
	if len(s) <= 1 {
		return s
	}
	var b strings.Builder
	b.Grow(len(s)*2 + 3)
	b.WriteString("^#")
	for i := 0; i < len(s); i++ {
		b.WriteByte(s[i])
		b.WriteByte('#')
	}
	b.WriteByte('@')
	t := b.String()

	m := len(t)
	p := make([]int, m)
	center, right, bestCenter, bestRadius := 0, 0, 0, 0

	for i := 1; i < m-1; i++ {
		if i < right {
			mirror := 2*center - i
			if right-i < p[mirror] {
				p[i] = right - i
			} else {
				p[i] = p[mirror]
			}
		}
		for t[i+p[i]+1] == t[i-p[i]-1] {
			p[i]++
		}
		if i+p[i] > right {
			center, right = i, i+p[i]
		}
		if p[i] > bestRadius {
			bestCenter, bestRadius = i, p[i]
		}
	}
	start := (bestCenter - bestRadius - 1) / 2
	return s[start : start+bestRadius]
}
```

</details>


看到这么短的代码就能在 $O(n)$ 内搞定十万级长度回文，是不是觉得之前被「马拉车」的名字吓得有点冤？

### 2、再升级成统计总数与 $O(1)$ 区间查询索引

拿到 `p` 数组后不要浪费它宝贵的全盘半径信息！在进阶版里，我们顺手加上两项只需两行代码就能白嫖的强力方法：用 `Math.floor((p[i] + 1) / 2)` 累加算出全部回文子串数量，以及用 `p[l + r + 2] >= r - l + 1` 在 $O(1)$ 时间内回答任意 `[l, r]` 切片是不是回文。

#### 💻 进阶 ManacherIndex（计数 + 任意区间 O(1) 判回文）

<details open>
<summary><b>Python</b></summary>

```python
class ManacherIndex:
    def __init__(self, s: str):
        self.s = s
        t = "^#" + "#".join(s) + "#@"
        m = len(t)
        p = [0] * m
        center = right = 0
        for i in range(1, m - 1):
            if i < right:
                p[i] = min(right - i, p[2 * center - i])
            while t[i + p[i] + 1] == t[i - p[i] - 1]:
                p[i] += 1
            if i + p[i] > right:
                center, right = i, i + p[i]
        self.p = p

    def longest(self) -> str:
        best_r, best_c = max((r, i) for i, r in enumerate(self.p))
        start = (best_c - best_r - 1) // 2
        return self.s[start : start + best_r]

    def count_palindromes(self) -> int:
        return sum((r + 1) // 2 for r in self.p[1:-1])

    def is_palindrome(self, left: int, right: int) -> bool:
        if left < 0 or right >= len(self.s) or left > right:
            return False
        return self.p[left + right + 2] >= right - left + 1


if __name__ == "__main__":
    idx = ManacherIndex("abba")
    assert idx.longest() == "abba"
    assert idx.count_palindromes() == 6
    assert idx.is_palindrome(1, 2) and not idx.is_palindrome(0, 2)
    print("✅ Python ManacherIndex verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 一次 O(n) 预处理，同时支持最长回文、全部回文总数与 O(1) 任意区间判回文
class ManacherIndex {
  constructor(s) {
    this.s = s;
    const t = "^#" + s.split("").join("#") + "#@";
    const m = t.length;
    const p = new Array(m).fill(0);
    let center = 0, right = 0;

    for (let i = 1; i < m - 1; i++) {
      if (i < right) p[i] = Math.min(right - i, p[2 * center - i]);
      while (t[i + p[i] + 1] === t[i - p[i] - 1]) p[i]++;
      if (i + p[i] > right) {
        center = i;
        right = i + p[i];
      }
    }
    this.p = p;
  }

  // O(n) 返回最长回文子串
  longest() {
    let bestC = 0, bestR = 0;
    for (let i = 1; i < this.p.length - 1; i++) {
      if (this.p[i] > bestR) {
        bestR = this.p[i];
        bestC = i;
      }
    }
    const start = Math.floor((bestC - bestR - 1) / 2);
    return this.s.slice(start, start + bestR);
  }

  // O(n) 统计全部回文子串数量（LC 647）
  countPalindromes() {
    let total = 0;
    for (let i = 1; i < this.p.length - 1; i++) {
      total += Math.floor((this.p[i] + 1) / 2);
    }
    return total;
  }

  // O(1) 判断原串闭区间 s[l..r] 是否为回文
  isPalindrome(l, r) {
    if (l < 0 || r >= this.s.length || l > r) return false;
    return this.p[l + r + 2] >= r - l + 1;
  }
}

// 运行演示与自测
const idx1 = new ManacherIndex("abba");
const idx2 = new ManacherIndex("aaa");
console.log("abba -> 最长:", idx1.longest(), "总数:", idx1.countPalindromes());
console.log("查询 abba[1..2](bb):", idx1.isPalindrome(1, 2), "| abba[0..2](abb):", idx1.isPalindrome(0, 2));
const ok =
  idx1.longest() === "abba" &&
  idx1.countPalindromes() === 6 &&
  idx2.countPalindromes() === 6 &&
  idx1.isPalindrome(0, 3) === true &&
  idx1.isPalindrome(1, 2) === true &&
  idx1.isPalindrome(0, 2) === false;
console.log(ok ? "✅ ManacherIndex 计数与 O(1) 查询测试通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export class ManacherIndex {
  private readonly p: number[];

  constructor(private readonly s: string) {
    const t = "^#" + s.split("").join("#") + "#@";
    const m = t.length;
    this.p = new Array<number>(m).fill(0);
    let center = 0;
    let right = 0;

    for (let i = 1; i < m - 1; i++) {
      if (i < right) this.p[i] = Math.min(right - i, this.p[2 * center - i]);
      while (t[i + this.p[i] + 1] === t[i - this.p[i] - 1]) this.p[i]++;
      if (i + this.p[i] > right) {
        center = i;
        right = i + this.p[i];
      }
    }
  }

  longest(): string {
    let bestC = 0, bestR = 0;
    for (let i = 1; i < this.p.length - 1; i++) {
      if (this.p[i] > bestR) {
        bestR = this.p[i];
        bestC = i;
      }
    }
    const start = Math.floor((bestC - bestR - 1) / 2);
    return this.s.slice(start, start + bestR);
  }

  countPalindromes(): number {
    let total = 0;
    for (let i = 1; i < this.p.length - 1; i++) {
      total += Math.floor((this.p[i] + 1) / 2);
    }
    return total;
  }

  isPalindrome(l: number, r: number): boolean {
    if (l < 0 || r >= this.s.length || l > r) return false;
    return this.p[l + r + 2] >= r - l + 1;
  }
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class ManacherIndex {
    private final String s;
    private final int[] p;

    public ManacherIndex(String s) {
        this.s = s;
        StringBuilder sb = new StringBuilder(s.length() * 2 + 3);
        sb.append("^#");
        for (int i = 0; i < s.length(); i++) sb.append(s.charAt(i)).append('#');
        sb.append('@');
        String t = sb.toString();

        int m = t.length();
        this.p = new int[m];
        int center = 0, right = 0;
        for (int i = 1; i < m - 1; i++) {
            if (i < right) p[i] = Math.min(right - i, p[2 * center - i]);
            while (t.charAt(i + p[i] + 1) == t.charAt(i - p[i] - 1)) p[i]++;
            if (i + p[i] > right) {
                center = i;
                right = i + p[i];
            }
        }
    }

    public int countPalindromes() {
        int total = 0;
        for (int i = 1; i < p.length - 1; i++) total += (p[i] + 1) / 2;
        return total;
    }

    public boolean isPalindrome(int l, int r) {
        if (l < 0 || r >= s.length() || l > r) return false;
        return p[l + r + 2] >= r - l + 1;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <string>
#include <vector>

class ManacherIndex {
    std::string s;
    std::vector<int> p;
public:
    explicit ManacherIndex(const std::string& str) : s(str) {
        std::string t = "^#";
        t.reserve(s.size() * 2 + 3);
        for (char c : s) {
            t.push_back(c);
            t.push_back('#');
        }
        t.push_back('@');
        int m = static_cast<int>(t.size());
        p.assign(m, 0);
        int center = 0, right = 0;
        for (int i = 1; i < m - 1; ++i) {
            if (i < right) p[i] = std::min(right - i, p[2 * center - i]);
            while (t[i + p[i] + 1] == t[i - p[i] - 1]) ++p[i];
            if (i + p[i] > right) {
                center = i;
                right = i + p[i];
            }
        }
    }

    long long countPalindromes() const {
        long long total = 0;
        for (size_t i = 1; i + 1 < p.size(); ++i) total += (p[i] + 1) / 2;
        return total;
    }

    bool isPalindrome(int l, int r) const {
        if (l < 0 || r >= static_cast<int>(s.size()) || l > r) return false;
        return p[l + r + 2] >= r - l + 1;
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package manacher

import "strings"

type ManacherIndex struct {
	s string
	p []int
}

func NewManacherIndex(s string) *ManacherIndex {
	var b strings.Builder
	b.Grow(len(s)*2 + 3)
	b.WriteString("^#")
	for i := 0; i < len(s); i++ {
		b.WriteByte(s[i])
		b.WriteByte('#')
	}
	b.WriteByte('@')
	t := b.String()

	m := len(t)
	p := make([]int, m)
	center, right := 0, 0
	for i := 1; i < m-1; i++ {
		if i < right {
			mirror := 2*center - i
			if right-i < p[mirror] {
				p[i] = right - i
			} else {
				p[i] = p[mirror]
			}
		}
		for t[i+p[i]+1] == t[i-p[i]-1] {
			p[i]++
		}
		if i+p[i] > right {
			center, right = i, i+p[i]
		}
	}
	return &ManacherIndex{s: s, p: p}
}

func (m *ManacherIndex) CountPalindromes() int {
	total := 0
	for i := 1; i < len(m.p)-1; i++ {
		total += (m.p[i] + 1) / 2
	}
	return total
}

func (m *ManacherIndex) IsPalindrome(l, r int) bool {
	if l < 0 || r >= len(m.s) || l > r {
		return false
	}
	return m.p[l+r+2] >= r-l+1
}
```

</details>


点击「运行代码」，观察 `abba` 的总数精确算出 `6`（`a, b, b, a, bb, abba`），并且任意区间查询全部命中预期，你手里就多了一件面试和竞赛双杀的线性神器。

## 回文算法家族的常见变种

除了标准 Manacher，回文专题还有三条值得了解的延伸路线。

第一种是**无哨兵下标映射版**。如果不额外在首尾拼 `^` 和 `@`，只在字符之间插 `#`，循环时手动检查 `i - p[i] - 1 >= 0 && i + p[i] + 1 < m`，原串起点就变成简洁的 `Math.floor((i - p[i]) / 2)`。

第二种是**回文自动机（PAM / Eertree）**。Manacher 擅长求每个中心的最长回文和总回文数，但如果题目追问「字符串里一共有多少个**本质不同**的回文子串」或者要求「边追加字符边在线维护回文」，就需要请出结合 Trie 思想与失配指针的回文自动机。

第三种是**双数组奇偶分离版 Manacher**。如果你不想开辟两倍长度的 `#` 字符串，可以把奇数中心半径 `d1[i]` 和偶数中心半径 `d2[i]` 拆成两个长度为 $n$ 的数组各跑一遍镜像逻辑，省掉字符拼接开销，思想与插入 `#` 完全等价。

## 学完 Manacher 后推荐继续学什么

刚啃下线性回文这块硬骨头，顺势完成下面三步联动收尾最舒服。

第一步立刻挑战站内原题 [最长回文子串](https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，亲手对比提交中心扩展法与 Manacher 的运行耗时差距。

第二步打通回文与回溯、动态规划的联动题型，先刷站内 [分割回文串](https://algo.codefather.cn/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 并回顾 [区间 DP](https://algo.codefather.cn/algorithms/dp/intervalDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，彻底分清连续回文子串与非连续回文子序列的解法边界。

第三步如果想继续冲击字符串硬核题，可以刷下方关联的 LC 647 回文子串计数和 LC 214 最短回文串（能同时用 [KMP](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 Manacher 两种思路一题双解）。

## 配套 LeetCode 真题

- [#5 最长回文子串](https://leetcode.cn/problems/longest-palindromic-substring/) (Medium)
- [#647 回文子串](https://leetcode.cn/problems/palindromic-substrings/) (Medium)
- [#214 最短回文串](https://leetcode.cn/problems/shortest-palindrome/) (Hard)
- [#131 分割回文串](https://leetcode.cn/problems/palindrome-partitioning/) (Medium)

## 常见问题 (FAQ)

**Q: Manacher 的 while 循环看起来像是双重嵌套，怎么确认它真的是 O(n)？**

抓住最右边界 R 这个单调变量就一眼看穿。每次 while 循环只要成功向外匹配了一对新字符，i + p[i] 就必然超过旧的 R 并把 R 严格往右推 1 格。R 从 0 开始一路向右绝不回头，最多走到 2n + 2，所以整个算法运行期间 while 主体执行的总次数绝不超过 2n，总复杂度严格 O(n)。

**Q: 如果不加 ^ 和 @ 哨兵直接只插 #，代码会出问题吗？**

完全可以，逻辑本质一模一样。区别在于不加哨兵时，while 外扩条件必须手动补上下标越界检查 i - p[i] - 1 >= 0 && i + p[i] + 1 < t.length，而且原串起点换算式变为 Math.floor((i - p[i]) / 2)。加哨兵的好处是代码更干净且减少两次分支判断。

**Q: 用 Manacher 统计全部回文子串总数时，为什么每个位置贡献 floor((p[i] + 1) / 2)？**

如果中心 i 踩在真实字符上，p[i] 一定是奇数（如半径 3 的 #a#b#a# 包含长度为 1 和 3 的 2 个回文），贡献 (3 + 1) / 2 = 2 个；如果中心 i 踩在 # 号上，p[i] 一定是偶数（如半径 4 的 #a#b#b#a# 包含长度为 2 和 4 的 2 个回文），贡献 floor((4 + 1) / 2) = 2 个。一条公式完美通吃奇偶中心。

**Q: 面试做 LeetCode 5 最长回文子串，不写 Manacher 会不会挂？**

绝大多数普通大厂一面写 O(n²) 时间、O(1) 空间的中心扩展法完全过关，因为它短小易懂且极难写错。但面试官常会顺口追问一句「有没有比 O(n²) 更快的做法」，此时清晰讲出 Manacher 的插 # 统一与镜像复用原理，能熟练手写更是直接加分项。

**Q: 如果想求字符串里「本质不同」的回文子串个数，Manacher 能直接算出来吗？**

单纯累加 p 数组会把相同内容但位置不同的回文重复计入。要统计本质不同的回文子串个数，可以把 Manacher 每次推进右边界 R 时出现的新回文（最多只有 O(n) 个！）丢进滚动哈希集合去重，或者直接使用专门处理去重回文的回文自动机（PAM / Eertree）。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
