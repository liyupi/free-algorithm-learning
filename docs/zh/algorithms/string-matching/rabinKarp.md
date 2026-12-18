# Rabin-Karp 滚动哈希 (Rabin-Karp Rolling Hash)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/string-matching/rabinKarp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Rabin-Karp 是一种把字符串转换成数字指纹、再靠滑动窗口 O(1) 滚动更新指纹的高效字符串匹配算法。它在比较窗口子串和模式串时，先直接比对两个整数哈希值，只有指纹撞上时才触发逐字符二次核验，从而跳过绝大多数明显不匹配的区域。

平均情况下只需 O(n + m) 时间和 O(1) 额外空间，最大杀手锏在于把上百个等长模式串的指纹一起塞进哈希集合，一趟线性扫描就能完成多模式批量检索；短板在于单一模数遭遇恶意哈希碰撞时最坏可能退化到 O(nm)，工程中常采用双模数滚动哈希把碰撞概率压到近乎为零。

论文查重系统、rsync 远程文件增量同步、DNA 重复片段挖掘以及二维图像模板快速筛查，底层都离不开滚动哈希这套精妙技巧。

零基础同学第一时间要牢记的核心直觉是「把文字当成 B 进制大数，窗口右移一格只需踢掉最高位、整体乘基数、加上新末位」，三步算术就省掉了重新遍历整段子串的开销。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 字符串算法 | `O(n + m)` | `O(1)` | `O(n + m)` |

![Rabin-Karp 滚动哈希 Whiteboard Diagram](../../../../assets/whiteboard/rabinKarp-zh.jpg)

## 给文字按上数字指纹

鱼皮在给编程导航做技术文章查重工具时，遇到一个棘手问题。稿件库里有上千篇老文章，每当有新投稿进来，系统都要检查里面有没有连续 `50` 个字和历史文章完全雷同。

如果拿 KMP 把几万条老片段逐个对新文章扫一遍，工作量会随着片段数量成倍暴涨。换个思路就会豁然开朗，既然直接比对两段长文字很慢，那我们能不能给每段文字按上一个简短的「整数指纹」，比对两个整数不就只要 $O(1)$ 一瞬间吗？

可紧接着问题来了，每滑动一格窗口，如果都从头把 `50` 个字符重新算一遍指纹，总耗时依然是 $O(nm)$，跟暴力比对没啥两样。

1987 年，Rabin 和 Karp 两位计算机科学家给出了一招极其优雅的解药，也就是**多项式滚动哈希（Rolling Hash）**。只要上一格窗口的指纹已经算好，窗口向右挪动一格时，用三步小学算术就能在 $O(1)$ 时间内把新窗口的指纹直接「滚」出来。

## 多项式滚动哈希怎么 $O(1)$ 滑窗

别被「多项式」三个字吓住，平时天天用的十进制数字就是最好的例子。

假设窗口长度 $m = 3$，当前窗口里的数字串是 `314`。把它拆开其实就是 $3 \times 10^2 + 1 \times 10^1 + 4 \times 10^0 = 314$。现在窗口往右滑一格，最左边的 `3` 离开窗口，右边新进来一个 `1`，新窗口变成 `141`。

你根本不用重新从百位算到个位，只需要顺着三步走就行。第一步，减去离开窗口的最高位贡献：$314 - 3 \times 10^2 = 14$。第二步，把剩下的数整体往左挪一位（乘以基数 $10$）：$14 \times 10 = 140$。第三步，加上新进来的最低位：$140 + 1 = 141$。

把十进制的基数 $10$ 换成适合字符编码的质数基数 $B$（比如 $131$ 或 $256$），为了防止子串太长把整数撑爆，每一步顺手对一个大质数 $M$ 取模，就得到了完整的滚动更新公式。

$$H_{\text{next}} = \big((H_{\text{cur}} - s[i] \cdot B^{m-1}) \cdot B + s[i+m]\big) \bmod M$$

**因为 $B^{m-1} \bmod M$ 可以提前算好存进一个常量里，无论模式串长 `10` 个字还是 `10` 万个字，每次滑窗算新指纹永远只需要固定几次加减乘模运算。**

## 一步步手算滚动指纹与伪命中拦截

为了同时看清「如何滚动计算」和「为什么指纹相等后必须二次核验」，我们用极小参数在主串 `31415926` 里搜索模式串 `159`，取基数 $B = 10$、模数 $M = 13$。

![在 31415926 中以 mod 13 搜 159：真命中 159 与拦截伪命中 926 对比](../../../../assets/whiteboard/rabinKarp-rolling-update-zh.jpg)

先算两个常备数字。最高位权重 $h = 10^2 \bmod 13 = 100 \bmod 13 = 9$；模式串 `159` 的目标指纹是 $159 \bmod 13 = 3$。现在顺着窗口从下标 `0` 一步步滚到下标 `5`。

| 窗口位置 | 当前子串 | 滚动计算过程（$\bmod 13$） | 窗口指纹 | 与目标指纹 `3` 对比及处理 |
| --- | --- | --- | --- | --- |
| `0..2` | `314` | 初始直接计算 $314 \bmod 13$ | `2` | 不等，跳过 |
| `1..3` | `141` | $((2 - 3 \times 9) \times 10 + 1) \bmod 13 = (-249) \bmod 13$ | `11` | 不等，跳过 |
| `2..4` | `415` | $((11 - 1 \times 9) \times 10 + 5) \bmod 13 = 25 \bmod 13$ | `12` | 不等，跳过 |
| `3..5` | `159` | $((12 - 4 \times 9) \times 10 + 9) \bmod 13 = (-231) \bmod 13$ | `3` | 相等！逐字核验 `159 === 159`，确认真命中 |
| `4..6` | `592` | $((3 - 1 \times 9) \times 10 + 2) \bmod 13 = (-58) \bmod 13$ | `7` | 不等，跳过 |
| `5..7` | `926` | $((7 - 5 \times 9) \times 10 + 6) \bmod 13 = (-374) \bmod 13$ | `3` | 相等！逐字核验 `926 !== 159`，拦截伪命中 |

这张手算表里藏着两个实战必考的细节。

第一个细节看下标 `5` 的 `926`。明明字符长得和 `159` 八竿子打不着，可它对 `13` 取模偏偏也等于 `3`！这种「不同字符串撞出相同指纹」的现象叫做**哈希冲突（Spurious Hit，伪命中）**。正因如此，指纹不等可以百分之百直接淘汰，但指纹相等时必须老老实实逐字核验一次，绝不能盲信哈希值。

第二个细节藏在负数的取模里。像 `-249 % 13`，在 Python 里会自动折成正余数 `11`，但在 JavaScript、Java、C++ 和 Go 里直接算 `-249 % 13` 会吐出负数 `-2`！一旦忘了用 `((val % M) + M) % M` 把余数拉回正区间，后续所有窗口指纹都会全盘错乱。

## 单模数的隐患与双哈希加固

平时把模数选成 `1000000007`（$10^9 + 7$），碰上随机业务数据时冲突概率已经低到十亿分之一。可如果你写的是公开在线评测题解或者对外查重接口，面对刻意卡单一固定模数的对抗数据，或者利用生日悖论在十万级子串里两两判重，单模数其实很容易撞车。

![单模数易撞车 vs 双模数联合指纹 (H1, H2) 将碰撞率压至 10⁻¹⁸ 以下](../../../../assets/whiteboard/rabinKarp-double-hash-zh.jpg)

一旦每个窗口都撞出伪命中，每次都要被迫花 $O(m)$ 逐字核验，Rabin-Karp 的最坏时间复杂度就会退化成 $O(nm)$。

工程界与算法竞赛的通行解法非常干脆，叫做**双模数哈希（Double Hashing）**。同时用两套互质的基数和模数（例如 `B1 = 131, M1 = 1000000007` 和 `B2 = 137, M2 = 1000000009`）各滚一个指纹，把二元组 `(h1, h2)` 拼成联合指纹。两套模数同时撞车的概率骤降到 $10^{-18}$ 以下，实际工程里基本可以视为零碰撞，同时再加上逐字核验兜底就做到了万无一失。

| 评估维度 | 单模 Rabin-Karp | 双模 Rabin-Karp | 关键说明 |
| --- | --- | --- | --- |
| 单模式平均时间 | $O(n + m)$ | $O(n + m)$ | 滚动更新均为常数时间 |
| 多模式匹配（$k$ 个等长串） | $O(n + km)$ | $O(n + km)$ | 一次滑窗查 `HashSet` 秒配全部模式 |
| 最坏时间复杂度 | $O(nm)$ | 几乎恒定 $O(n + m)$ | 双模令冲突概率降至 $10^{-18}$ 级 |
| 额外空间复杂度 | $O(1)$（单模式） | $O(1)$（单模式） | 多模式时存 `HashSet` 占 $O(k)$ |

## 真实工程里滚动哈希都在干什么

相比单模式搜索，Rabin-Karp 真正的舞台在于它把「子串」压缩成了「可以丢进 [哈希表](https://algo.codefather.cn/data/hash/chainedHash?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 查重和索引的整数」。

第一个经典场景是**论文查重与题库原创性检测**。像高校查重引擎或者 [面试鸭](https://www.mianshiya.com) 防止恶意搬运题解的系统，会把历史文档全部按定长 $k$（比如连续 15 个汉字）滚出一批指纹放进集合，审核新投稿时只需单趟滚动扫描，几毫秒就能揪出所有抄袭片段。

第二个大名鼎鼎的落地项目是 **rsync 远程文件增量同步与备份去重**。假设你往一个 1GB 大文件的最开头只插了 5 个字节，固定切块校验会让后面全部数据块错位失效。而 rsync 与现代备份工具 Restic 借助滚动校验和（Adler-32 / Rabin Fingerprint），逐字节滑动找到后面内容完全未变的对齐点，只传输真正改动的几 KB 差异。

第三个高频应用是**多特征码扫描与基因重复片段挖掘**。生物数据里找所有长度固定为 10 且重复出现过的 DNA 序列（LeetCode 187），或者安全引擎一次扫描几百条等长恶意十六进制签名，用滚动哈希配合 `HashSet` 只需遍历主串一遍就能一网打尽。

第四个巧妙用途是**二维图像与矩阵模板匹配**。把目标小矩阵先按每一行滚出一个行指纹，再把行指纹按列滚成一个总指纹，就能在线性时间内快速扫过大图里哪些小块可能和目标图标重合。

## Rabin-Karp 和 KMP 到底怎么选

很多同学学完这两大线性算法后都会纠结选型，其实它们俩根本谈不上谁取代谁，各自守着不同的甜区。

单模式搜索且必须保证最坏绝不退化、或者遇到流式字节输入时，[KMP 字符串匹配](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 是更稳的选择，完全没有哈希碰撞和整数溢出的烦恼。

一旦题目或需求出现**多模式批量匹配**、**查找最长重复子串**、**快速判断两个任意区间的子串是否相等**，KMP 就会显得束手束脚，这时候就是 Rabin-Karp 滚动哈希的主场！更细致的面试对比表格和代码选型建议，可以顺手阅读 [KMP vs Rabin-Karp 深度对比](https://algo.codefather.cn/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

顺带一提，滚动哈希的窗口推进框架和 [滑动窗口](https://algo.codefather.cn/algorithms/patterns/slidingWindow?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 一脉相承，本质上都是维护定长区间 `[i, i + m - 1]` 的增量状态，只不过窗口内维护的统计量从字符频次换成了多项式哈希值。

## 动手实现单模基础版与双模多模式版

写滚动哈希最容易栽的两个跟头是**中间乘法溢出**和**负数取模**。下面我们分两步敲出来，第一步先实现清晰易懂的单模基础版并打印伪命中核验日志，第二步直接升级成用大整数防溢出、支持一次搜多词的双模工程版。

### 1、先写带碰撞核验的单模滚动哈希

下面这份代码完整保留了「算最高位权重 → 算首窗口指纹 → 滚动更新并修正负余数 → 指纹命中时逐字核验」四步骨架。切到 JavaScript 标签页点击「运行代码」，顺便看看它如何精准识别 `31415926` 里 `159` 的真命中并拦住 `926` 的哈希冲突。

#### 💻 单模数滚动哈希（含伪命中二次核验）

<details open>
<summary><b>Python</b></summary>

```python
def rabin_karp_search(
    text: str, pattern: str, base: int = 256, mod: int = 1_000_000_007
) -> list[int]:
    n, m = len(text), len(pattern)
    if m == 0:
        return [0]
    if m > n:
        return []

    high_pow = pow(base, m - 1, mod)
    pat_hash = 0
    win_hash = 0
    for i in range(m):
        pat_hash = (pat_hash * base + ord(pattern[i])) % mod
        win_hash = (win_hash * base + ord(text[i])) % mod

    hits: list[int] = []
    for i in range(n - m + 1):
        if win_hash == pat_hash and text[i : i + m] == pattern:
            hits.append(i)
        if i < n - m:
            win_hash = (
                (win_hash - ord(text[i]) * high_pow) * base + ord(text[i + m])
            ) % mod
    return hits


if __name__ == "__main__":
    assert rabin_karp_search("abracadabra", "abra") == [0, 7]
    assert rabin_karp_search("31415926", "159", base=10, mod=13) == [3]
    print("✅ Python Rabin-Karp verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 单模数多项式滚动哈希搜索，同时统计伪命中次数便于观察原理
function rabinKarpSearch(text, pattern, base = 256, mod = 1000000007) {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return { matches: [0], spuriousHits: 0 };
  if (m > n) return { matches: [], spuriousHits: 0 };

  let highPow = 1; // base^(m - 1) % mod
  for (let i = 0; i < m - 1; i++) {
    highPow = (highPow * base) % mod;
  }

  let patHash = 0;
  let winHash = 0;
  for (let i = 0; i < m; i++) {
    patHash = (patHash * base + pattern.charCodeAt(i)) % mod;
    winHash = (winHash * base + text.charCodeAt(i)) % mod;
  }

  const matches = [];
  let spuriousHits = 0;

  for (let i = 0; i <= n - m; i++) {
    if (winHash === patHash) {
      // 指纹命中后必须二次逐字核验，拦截哈希冲突
      if (text.slice(i, i + m) === pattern) {
        matches.push(i);
      } else {
        spuriousHits++;
      }
    }
    if (i < n - m) {
      const outCode = text.charCodeAt(i);
      const inCode = text.charCodeAt(i + m);
      winHash = ((winHash - (outCode * highPow) % mod + mod) * base + inCode) % mod;
    }
  }
  return { matches, spuriousHits };
}

// 1. 复现正文中的数字手算示例（使用小模数 13 观察拦截 926 伪命中）
function digitDemo() {
  const text = "31415926";
  const pattern = "159";
  const base = 10, mod = 13, m = 3;
  const highPow = 100 % mod; // 9
  let pH = 0, wH = 0;
  for (let i = 0; i < m; i++) {
    pH = (pH * base + Number(pattern[i])) % mod;
    wH = (wH * base + Number(text[i])) % mod;
  }
  let hits = [], fake = 0;
  for (let i = 0; i <= text.length - m; i++) {
    if (wH === pH) {
      if (text.slice(i, i + m) === pattern) hits.push(i);
      else fake++;
    }
    if (i < text.length - m) {
      wH = (((wH - Number(text[i]) * highPow) % mod + mod) * base + Number(text[i + m])) % mod;
    }
  }
  return { hits, fake };
}

const demo = digitDemo();
const res = rabinKarpSearch("abracadabra", "abra");
console.log("数字手算示例 31415926 查 159 -> 命中:", demo.hits, "拦截伪命中:", demo.fake);
console.log("abracadabra 查 abra ->", JSON.stringify(res));
const ok =
  JSON.stringify(demo.hits) === "[3]" &&
  demo.fake === 1 &&
  JSON.stringify(res.matches) === "[0,7]";
console.log(ok ? "✅ 单模滚动哈希与伪命中核验通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface RabinKarpResult {
  matches: number[];
  spuriousHits: number;
}

export function rabinKarpSearch(
  text: string,
  pattern: string,
  base = 256,
  mod = 1_000_000_007
): RabinKarpResult {
  const n = text.length;
  const m = pattern.length;
  if (m === 0) return { matches: [0], spuriousHits: 0 };
  if (m > n) return { matches: [], spuriousHits: 0 };

  let highPow = 1;
  for (let i = 0; i < m - 1; i++) {
    highPow = (highPow * base) % mod;
  }

  let patHash = 0;
  let winHash = 0;
  for (let i = 0; i < m; i++) {
    patHash = (patHash * base + pattern.charCodeAt(i)) % mod;
    winHash = (winHash * base + text.charCodeAt(i)) % mod;
  }

  const matches: number[] = [];
  let spuriousHits = 0;

  for (let i = 0; i <= n - m; i++) {
    if (winHash === patHash) {
      if (text.slice(i, i + m) === pattern) matches.push(i);
      else spuriousHits++;
    }
    if (i < n - m) {
      const outCode = text.charCodeAt(i);
      const inCode = text.charCodeAt(i + m);
      winHash = ((winHash - (outCode * highPow) % mod + mod) * base + inCode) % mod;
    }
  }
  return { matches, spuriousHits };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class RabinKarp {
    public static List<Integer> search(String text, String pattern) {
        List<Integer> res = new ArrayList<>();
        int n = text.length(), m = pattern.length();
        if (m == 0) { res.add(0); return res; }
        if (m > n) return res;

        long base = 256L, mod = 1_000_000_007L;
        long highPow = 1L;
        for (int i = 0; i < m - 1; i++) highPow = (highPow * base) % mod;

        long patHash = 0L, winHash = 0L;
        for (int i = 0; i < m; i++) {
            patHash = (patHash * base + pattern.charAt(i)) % mod;
            winHash = (winHash * base + text.charAt(i)) % mod;
        }

        for (int i = 0; i <= n - m; i++) {
            if (winHash == patHash && text.regionMatches(i, pattern, 0, m)) {
                res.add(i);
            }
            if (i < n - m) {
                long removed = (winHash - (text.charAt(i) * highPow) % mod + mod) % mod;
                winHash = (removed * base + text.charAt(i + m)) % mod;
            }
        }
        return res;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

std::vector<int> rabinKarpSearch(const std::string& text, const std::string& pattern) {
    std::vector<int> hits;
    int n = static_cast<int>(text.size()), m = static_cast<int>(pattern.size());
    if (m == 0) return {0};
    if (m > n) return hits;

    const long long base = 256, mod = 1000000007;
    long long highPow = 1;
    for (int i = 0; i < m - 1; ++i) highPow = (highPow * base) % mod;

    long long patHash = 0, winHash = 0;
    for (int i = 0; i < m; ++i) {
        patHash = (patHash * base + static_cast<unsigned char>(pattern[i])) % mod;
        winHash = (winHash * base + static_cast<unsigned char>(text[i])) % mod;
    }

    for (int i = 0; i <= n - m; ++i) {
        if (winHash == patHash && text.compare(i, m, pattern) == 0) {
            hits.push_back(i);
        }
        if (i < n - m) {
            long long outCh = static_cast<unsigned char>(text[i]);
            long long inCh = static_cast<unsigned char>(text[i + m]);
            winHash = ((winHash - (outCh * highPow) % mod + mod) * base + inCh) % mod;
        }
    }
    return hits;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package rabinkarp

func Search(text, pattern string) []int {
	n, m := len(text), len(pattern)
	if m == 0 {
		return []int{0}
	}
	if m > n {
		return nil
	}
	const base int64 = 256
	const mod int64 = 1_000_000_007

	highPow := int64(1)
	for i := 0; i < m-1; i++ {
		highPow = (highPow * base) % mod
	}

	var patHash, winHash int64
	for i := 0; i < m; i++ {
		patHash = (patHash*base + int64(pattern[i])) % mod
		winHash = (winHash*base + int64(text[i])) % mod
	}

	var hits []int
	for i := 0; i <= n-m; i++ {
		if winHash == patHash && text[i:i+m] == pattern {
			hits = append(hits, i)
		}
		if i < n-m {
			removed := (winHash - (int64(text[i])*highPow)%mod + mod) % mod
			winHash = (removed*base + int64(text[i+m])) % mod
		}
	}
	return hits
}
```

</details>


单模基础版逻辑很清爽，不过细心的你可能已经察觉，如果只用一个模数且要同时搜多个关键词，碰撞次数会拖慢校验速度。

### 2、再升级成双模防碰撞多模式搜索

在工程进阶版里，我们同时维护两组互质参数 `(B1 = 131, M1 = 1000000007)` 与 `(B2 = 137, M2 = 1000000009)`，把双指纹拼成一个唯一键存入哈希表。一趟扫描主串就能同时找出多个等长模式串的全部落点，并且在指纹命中后再做一次精确子串核验，做到速度与准确度双保险。

#### 💻 双模防碰撞滚动哈希（一趟搜多模式）

<details open>
<summary><b>Python</b></summary>

```python
def rabin_karp_multi_search(text: str, patterns: list[str]) -> dict[str, list[int]]:
    result = {p: [] for p in patterns}
    if not patterns:
        return result
    m = len(patterns[0])
    n = len(text)
    if any(len(p) != m for p in patterns):
        raise ValueError("All patterns must share the same length")
    if m == 0 or m > n:
        return result

    B1, M1 = 131, 1_000_000_007
    B2, M2 = 137, 1_000_000_009
    pow1 = pow(B1, m - 1, M1)
    pow2 = pow(B2, m - 1, M2)

    def hash_of(s: str) -> tuple[int, int]:
        h1 = h2 = 0
        for i in range(m):
            c = ord(s[i])
            h1 = (h1 * B1 + c) % M1
            h2 = (h2 * B2 + c) % M2
        return h1, h2

    bucket: dict[tuple[int, int], list[str]] = {}
    for p in patterns:
        bucket.setdefault(hash_of(p), []).append(p)

    w1, w2 = hash_of(text)
    for i in range(n - m + 1):
        cands = bucket.get((w1, w2))
        if cands:
            sub = text[i : i + m]
            for p in cands:
                if sub == p:
                    result[p].append(i)
        if i < n - m:
            out_c, in_c = ord(text[i]), ord(text[i + m])
            w1 = ((w1 - out_c * pow1) * B1 + in_c) % M1
            w2 = ((w2 - out_c * pow2) * B2 + in_c) % M2
    return result


if __name__ == "__main__":
    out = rabin_karp_multi_search("yupi_loves_algo_and_code_with_yupi_algo", ["algo", "code", "yupi"])
    assert out == {"algo": [11, 35], "code": [20], "yupi": [0, 30]}
    print("✅ Python double-hash Rabin-Karp verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 双模数滚动哈希：一趟扫描同时定位多个等长模式串
function rabinKarpMultiSearch(text, patterns) {
  if (!patterns.length) return {};
  const m = patterns[0].length;
  const n = text.length;
  const result = {};
  for (const p of patterns) {
    if (p.length !== m) throw new Error("所有模式串必须等长");
    result[p] = [];
  }
  if (m === 0 || m > n) return result;

  const B1 = 131, M1 = 1000000007;
  const B2 = 137, M2 = 1000000009;
  let pow1 = 1, pow2 = 1;
  for (let i = 0; i < m - 1; i++) {
    pow1 = (pow1 * B1) % M1;
    pow2 = (pow2 * B2) % M2;
  }

  const hashOf = (s) => {
    let h1 = 0, h2 = 0;
    for (let i = 0; i < m; i++) {
      const c = s.charCodeAt(i);
      h1 = (h1 * B1 + c) % M1;
      h2 = (h2 * B2 + c) % M2;
    }
    return [h1, h2];
  };

  // 建立双指纹 -> 候选模式列表映射
  const bucket = new Map();
  for (const p of patterns) {
    const [h1, h2] = hashOf(p);
    const key = h1 + ":" + h2;
    if (!bucket.has(key)) bucket.set(key, []);
    bucket.get(key).push(p);
  }

  let [w1, w2] = hashOf(text);
  for (let i = 0; i <= n - m; i++) {
    const candidates = bucket.get(w1 + ":" + w2);
    if (candidates) {
      const slice = text.slice(i, i + m);
      for (const p of candidates) {
        if (slice === p) result[p].push(i);
      }
    }
    if (i < n - m) {
      const outC = text.charCodeAt(i);
      const inC = text.charCodeAt(i + m);
      w1 = ((w1 - (outC * pow1) % M1 + M1) * B1 + inC) % M1;
      w2 = ((w2 - (outC * pow2) % M2 + M2) * B2 + inC) % M2;
    }
  }
  return result;
}

// 运行演示与自测
const text = "yupi_loves_algo_and_code_with_yupi_algo";
const hits = rabinKarpMultiSearch(text, ["algo", "code", "yupi"]);
console.log("一趟多模式搜索结果:", JSON.stringify(hits));
const ok =
  JSON.stringify(hits.algo) === "[11,35]" &&
  JSON.stringify(hits.code) === "[20]" &&
  JSON.stringify(hits.yupi) === "[0,30]";
console.log(ok ? "✅ 双模多模式滚动哈希测试通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function rabinKarpMultiSearch(
  text: string,
  patterns: string[]
): Record<string, number[]> {
  const result: Record<string, number[]> = {};
  if (!patterns.length) return result;
  const m = patterns[0].length;
  const n = text.length;
  for (const p of patterns) {
    if (p.length !== m) throw new Error("All patterns must have equal length");
    result[p] = [];
  }
  if (m === 0 || m > n) return result;

  const B1 = 131, M1 = 1_000_000_007;
  const B2 = 137, M2 = 1_000_000_009;
  let pow1 = 1, pow2 = 1;
  for (let i = 0; i < m - 1; i++) {
    pow1 = (pow1 * B1) % M1;
    pow2 = (pow2 * B2) % M2;
  }

  const hashOf = (s: string): [number, number] => {
    let h1 = 0, h2 = 0;
    for (let i = 0; i < m; i++) {
      const c = s.charCodeAt(i);
      h1 = (h1 * B1 + c) % M1;
      h2 = (h2 * B2 + c) % M2;
    }
    return [h1, h2];
  };

  const bucket = new Map<string, string[]>();
  for (const p of patterns) {
    const [h1, h2] = hashOf(p);
    const key = h1 + ":" + h2;
    const list = bucket.get(key) ?? [];
    list.push(p);
    bucket.set(key, list);
  }

  let [w1, w2] = hashOf(text);
  for (let i = 0; i <= n - m; i++) {
    const candidates = bucket.get(w1 + ":" + w2);
    if (candidates) {
      const slice = text.slice(i, i + m);
      for (const p of candidates) {
        if (slice === p) result[p].push(i);
      }
    }
    if (i < n - m) {
      const outC = text.charCodeAt(i);
      const inC = text.charCodeAt(i + m);
      w1 = ((w1 - (outC * pow1) % M1 + M1) * B1 + inC) % M1;
      w2 = ((w2 - (outC * pow2) % M2 + M2) * B2 + inC) % M2;
    }
  }
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class DoubleHashRabinKarp {
    private static final long B1 = 131L, M1 = 1_000_000_007L;
    private static final long B2 = 137L, M2 = 1_000_000_009L;

    public static Map<String, List<Integer>> multiSearch(String text, List<String> patterns) {
        Map<String, List<Integer>> result = new LinkedHashMap<>();
        if (patterns.isEmpty()) return result;
        int m = patterns.get(0).length(), n = text.length();
        for (String p : patterns) result.put(p, new ArrayList<>());
        if (m == 0 || m > n) return result;

        long pow1 = 1L, pow2 = 1L;
        for (int i = 0; i < m - 1; i++) {
            pow1 = (pow1 * B1) % M1;
            pow2 = (pow2 * B2) % M2;
        }

        Map<Long, List<String>> bucket = new HashMap<>();
        for (String p : patterns) {
            long h1 = 0L, h2 = 0L;
            for (int i = 0; i < m; i++) {
                h1 = (h1 * B1 + p.charAt(i)) % M1;
                h2 = (h2 * B2 + p.charAt(i)) % M2;
            }
            long key = (h1 << 32) | h2;
            bucket.computeIfAbsent(key, k -> new ArrayList<>()).add(p);
        }

        long w1 = 0L, w2 = 0L;
        for (int i = 0; i < m; i++) {
            w1 = (w1 * B1 + text.charAt(i)) % M1;
            w2 = (w2 * B2 + text.charAt(i)) % M2;
        }

        for (int i = 0; i <= n - m; i++) {
            List<String> cands = bucket.get((w1 << 32) | w2);
            if (cands != null) {
                for (String p : cands) {
                    if (text.regionMatches(i, p, 0, m)) result.get(p).add(i);
                }
            }
            if (i < n - m) {
                long outC = text.charAt(i), inC = text.charAt(i + m);
                w1 = (((w1 - (outC * pow1) % M1 + M1) % M1) * B1 + inC) % M1;
                w2 = (((w2 - (outC * pow2) % M2 + M2) % M2) * B2 + inC) % M2;
            }
        }
        return result;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdint>
#include <string>
#include <unordered_map>
#include <vector>

std::unordered_map<std::string, std::vector<int>> rabinKarpMultiSearch(
    const std::string& text, const std::vector<std::string>& patterns) {
    std::unordered_map<std::string, std::vector<int>> res;
    if (patterns.empty()) return res;
    int m = static_cast<int>(patterns[0].size());
    int n = static_cast<int>(text.size());
    for (const auto& p : patterns) res[p] = {};
    if (m == 0 || m > n) return res;

    const uint64_t B1 = 131, M1 = 1000000007;
    const uint64_t B2 = 137, M2 = 1000000009;
    uint64_t pow1 = 1, pow2 = 1;
    for (int i = 0; i < m - 1; ++i) {
        pow1 = (pow1 * B1) % M1;
        pow2 = (pow2 * B2) % M2;
    }

    auto pack = [](uint64_t a, uint64_t b) { return (a << 32) | b; };
    std::unordered_map<uint64_t, std::vector<std::string>> bucket;
    for (const auto& p : patterns) {
        uint64_t h1 = 0, h2 = 0;
        for (int i = 0; i < m; ++i) {
            uint64_t c = static_cast<unsigned char>(p[i]);
            h1 = (h1 * B1 + c) % M1;
            h2 = (h2 * B2 + c) % M2;
        }
        bucket[pack(h1, h2)].push_back(p);
    }

    uint64_t w1 = 0, w2 = 0;
    for (int i = 0; i < m; ++i) {
        uint64_t c = static_cast<unsigned char>(text[i]);
        w1 = (w1 * B1 + c) % M1;
        w2 = (w2 * B2 + c) % M2;
    }

    for (int i = 0; i <= n - m; ++i) {
        auto it = bucket.find(pack(w1, w2));
        if (it != bucket.end()) {
            for (const auto& p : it->second) {
                if (text.compare(i, m, p) == 0) res[p].push_back(i);
            }
        }
        if (i < n - m) {
            uint64_t outC = static_cast<unsigned char>(text[i]);
            uint64_t inC = static_cast<unsigned char>(text[i + m]);
            w1 = ((w1 + M1 - (outC * pow1) % M1) * B1 + inC) % M1;
            w2 = ((w2 + M2 - (outC * pow2) % M2) * B2 + inC) % M2;
        }
    }
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package rabinkarp

func MultiSearch(text string, patterns []string) map[string][]int {
	res := make(map[string][]int, len(patterns))
	if len(patterns) == 0 {
		return res
	}
	m, n := len(patterns[0]), len(text)
	for _, p := range patterns {
		res[p] = []int{}
	}
	if m == 0 || m > n {
		return res
	}

	const B1, M1 int64 = 131, 1_000_000_007
	const B2, M2 int64 = 137, 1_000_000_009
	pow1, pow2 := int64(1), int64(1)
	for i := 0; i < m-1; i++ {
		pow1 = (pow1 * B1) % M1
		pow2 = (pow2 * B2) % M2
	}

	type pair struct{ a, b int64 }
	bucket := make(map[pair][]string)
	for _, p := range patterns {
		var h1, h2 int64
		for i := 0; i < m; i++ {
			c := int64(p[i])
			h1 = (h1*B1 + c) % M1
			h2 = (h2*B2 + c) % M2
		}
		bucket[pair{h1, h2}] = append(bucket[pair{h1, h2}], p)
	}

	var w1, w2 int64
	for i := 0; i < m; i++ {
		c := int64(text[i])
		w1 = (w1*B1 + c) % M1
		w2 = (w2*B2 + c) % M2
	}

	for i := 0; i <= n-m; i++ {
		if cands, ok := bucket[pair{w1, w2}]; ok {
			sub := text[i : i+m]
			for _, p := range cands {
				if sub == p {
					res[p] = append(res[p], i)
				}
			}
		}
		if i < n-m {
			outC, inC := int64(text[i]), int64(text[i+m])
			w1 = ((w1-(outC*pow1)%M1+M1)%M1*B1 + inC) % M1
			w2 = ((w2-(outC*pow2)%M2+M2)%M2*B2 + inC) % M2
		}
	}
	return res
}
```

</details>


运行代码后会看到，面对 `["algo", "code", "yupi"]` 三个目标关键词，程序只顺着主串滑了一遍就把全部位置精准拎了出来，完全不需要跑三次独立搜索。

## 滚动哈希的四大高频进阶变种

掌握了定长滑窗滚动之后，再往前多跨一小步，你就能解锁算法竞赛与大厂面试里四类极其好用的高阶套路。

第一种是**前缀字符串哈希（Prefix String Hash）**。模仿 [前缀和](https://algo.codefather.cn/algorithms/patterns/prefixSum?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的思路，花 $O(n)$ 预处理出所有前缀的哈希数组 `H[0..n]` 和幂次数组 `P[0..n]`，之后任意截取区间 `s[L..R]` 的哈希值只需 $O(1)$ 套公式 `(H[R + 1] - H[L] * P[R - L + 1]) % M` 瞬间算出！

第二种是**二分答案配合滚动哈希**。遇到「求字符串中最长重复子串」（LC 1044）这类 Hard 难题，直接借助 [二分答案模板](https://algo.codefather.cn/algorithms/patterns/binarySearchAnswer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 去猜重复子串长度 `mid`，每次用滚动哈希 $O(n)$ 验证有没有出现重复指纹，总复杂度稳稳压在 $O(n \log n)$。

第三种是**内容定义分块（Content-Defined Chunking）**。云存储与增量备份系统在滚动哈希时并不找固定模式串，而是盯着「当前指纹低 13 位全为 0」就切一刀。切点完全由文件内容决定，头部插入删除字符绝不会引发雪崩式重传。

第四种是**二维滚动哈希**。先把每一行水平滑出长度为 $W$ 的行哈希，再把同一列的行哈希垂直滑出高度为 $H$ 的块哈希，就能把二维子矩阵精确匹配从 $O(R C W H)$ 一举降到 $O(R C)$。

## 学完 Rabin-Karp 后推荐继续学什么

趁着滚动指纹的手感还在，按这条顺滑路径继续拓展字符串与哈希知识网。

第一步立刻对比复习 [KMP 字符串匹配](https://algo.codefather.cn/algorithms/string-matching/kmp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [KMP vs Rabin-Karp 深度对比](https://algo.codefather.cn/compare/kmp-vs-rabin-karp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，彻底吃透确定性状态机和概率指纹两条技术路线。

第二步探索实战里单模式最快的 [Boyer-Moore 算法](https://algo.codefather.cn/algorithms/string-matching/boyerMoore?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体会从右往左比对跳步的精妙设计。

第三步到站内刷两道紧密衔接的真题练手，先做 [找到字符串中所有字母异位词](https://algo.codefather.cn/problems/438-find-all-anagrams-in-a-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 巩固定长窗口增量维护，再做 [最小覆盖子串](https://algo.codefather.cn/problems/76-minimum-window-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，随后挑战下方关联的 LC 187 重复 DNA 序列和 LC 1044 最长重复子串，把滚动哈希彻底焊进肌肉记忆里。

## 配套 LeetCode 真题

- [#187 重复的 DNA 序列](https://leetcode.cn/problems/repeated-dna-sequences/) (Medium)
- [#1044 最长重复子串](https://leetcode.cn/problems/longest-duplicate-substring/) (Hard)
- [#28 找出字符串中第一个匹配项的下标](https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/) (Easy)
- [#686 重复叠加字符串匹配](https://leetcode.cn/problems/repeated-string-match/) (Medium)

## 常见问题 (FAQ)

**Q: 滚动哈希的基数 B 和模数 M 随便挑行不行，有什么推荐经验值？**

基数 B 要选大于字符集大小且最好为质数的整数，处理 ASCII 字符常用 131、137 或 257，处理纯小写字母常用 31 或 131。模数 M 要选大质数，常见组合是 1000000007 和 1000000009，并且要保证 B × M 不超过所用语言的精确整数上限（或用 64 位整型 / BigInt 运算）。

**Q: 既然双模数哈希碰撞概率低于 10⁻¹⁸，代码里还要不要写逐字校验？**

要看场景。如果只是单模式或多模式文本查找，命中次数本来就很少，顺手做一次 slice 逐字核验几乎不花时间却能提供 100% 绝对正确保证，强烈建议保留。如果是在竞赛里做二分答案查最长重复子串且需要 O(1) 判重集合，双模数（甚至随机基数）已经足够安全，直接比对二元组指纹即可。

**Q: 为什么说 Rabin-Karp 最坏时间复杂度还是 O(nm)？**

理论上只要模数固定，总能人为构造出大量内容不同但模数相同的字符串，或者遇到主串全是 a、模式串也全是 a 的极端输入，导致几乎每一个窗口都触发指纹相等并执行 O(m) 逐字核验，累计耗时就变成 O(nm)。换用随机基数与双模数能极大避免恶意碰撞，但面对全等重复命中仍需逐一输出。

**Q: 如果要同时搜索长度各不相同的多个关键词，Rabin-Karp 还能用吗？**

原版定长滚动窗口一次只能维护一个固定长度 m，如果关键词长度不同，常见变通有两种：一是按最短关键词长度截取前缀做粗筛，命中后再核对完整词；二是按不同长度分组分别跑滑窗。但如果不等长关键词数量成百上千，直接改用 AC 自动机通常更省心高效。

**Q: 前缀字符串哈希和标准 Rabin-Karp 滚动哈希有什么区别？**

标准 Rabin-Karp 只维护一个当前滑窗变量，空间 O(1)，适合边扫边找定长模式串；前缀字符串哈希则会额外花 O(n) 空间把每个前缀的哈希值存进数组，换来之后任意指定区间 [L, R] 都能在 O(1) 时间内立刻算出子串指纹，特别适合回文判断、二分最长公共前缀等高频随机区间比对题。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
