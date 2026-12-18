# 分割回文串 (Palindrome Partitioning)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/palindromePartitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

分割回文串是把一个字符串按合法切分点拆成若干连续子串，要求切下来的每一段都是正反读起来完全相同的回文串，并枚举所有合法分割方案的经典回溯算法。只要把「字符串里可以下刀的缝隙」建模成回溯树的分支，切割问题就和组合回溯彻底打通了。

它的最大优势是在切出任意非回文前缀时能够立刻剪枝，避免把无效子串继续往下切；如果再提前花 O(n²) 预处理一张二维回文 DP 查询表，回溯过程中每段子串的合法性校验就能从 O(n) 双指针扫描降成 O(1) 直接查表。主要限制在于全相同字符等极端输入存在 2ⁿ⁻¹ 种合法方案，输出规模呈指数级。

自然语言中文分词候选枚举、脱敏数字串复原合法 IPv4 地址、生物基因回文酶切分析以及编译器词法多义切分，背后都在运行同款切割回溯模板。新手最先要记住的核心直觉就是「切割线 start 不断往右推进，每次截取区间 [start, end]，合法就推进到 end + 1，不合法立刻剪枝」。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(n · 2ⁿ)` | `O(n²)` | `O(n · 2ⁿ)` |

![分割回文串 Whiteboard Diagram](../../../../assets/whiteboard/palindromePartitioning-zh.jpg)

## 掰威化饼干认清字符串切割回溯

鱼皮午休买了一根印着字母 `aab` 的长条威化饼干，手里拿着一把小刀，打算沿着字母之间的缝隙把它掰成若干段。规则只有一个，掰下来的**每一段都必须是回文串**（正着念和倒着念一模一样，比如 `a`、`aa`、`aba` 都算回文，而 `ab` 不算）。

试着掰两下就能找到全部答案。你可以每条缝都切一刀，得到 `["a", "a", "b"]`；也可以只切第二条缝，把前面两个 `a` 留在一块，得到 `["aa", "b"]`。要是第一刀切完前两个字母 `aa`，发现后面只剩 `b` 也是回文，那就成了；要是一刀把整根 `aab` 原封不动留下来，它正反念不一样，直接判不合格。

很多零基础同学刚从数组题切到字符串分割题，总觉得「切割」好像是一种全新的神秘算法。其实只要换个视角看，长为 $n$ 的字符串相邻字符之间一共有 $n - 1$ 条缝隙，你在每条缝隙面前做的决定无非是「切」或者「不切」。

**字符串切割问题在骨子里就是一棵带合法性剪枝的组合决策树，只不过组合在挑数组下标，切割在挑下刀位置。**

## 把字符串缝隙画成回溯决策树

我们用一根指针 `start` 记录「当前还没切完的剩余子串起点」，循环变量 `end` 从 `start` 一路往右试探到 `n - 1`，代表本次尝试把子串 `s[start..end]` 切下来当作新的一段。

![切割线 start 与终点 end 沿字符缝隙右移，遇非回文只能 continue 不能 break](../../../../assets/whiteboard/palindromePartitioning-cuts-zh.jpg)

如果这一段 `s[start..end]` 压根不是回文串，千万别再往深处递归浪费时间，直接 `continue` 剪掉整棵子树。只有确认它货真价实是回文串，才把它压进当前路径 `path`，然后把下一层的起点推进到 `end + 1` 继续切剩下的尾巴。等 `start === s.length` 抵达字符串末尾时，说明整根字符串已经被完美切成了全回文片段，立刻拷贝 `path` 存进答案。

拿 `s = "aab"` 完整走一遍慢动作手算，看看切割指针 `start` 和 `end` 是怎么一路推进与剪枝的。

| 步骤 | 起点 `start` | 尝试终点 `end` | 切出子串 `s[start..end]` | 回文校验 | 路径 `path` 与动作 |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `0` | `0` | `"a"` | 通过 | 入栈 `["a"]`，递归 `start = 1` |
| 第 2 步 | `1` | `1` | `"a"` | 通过 | 入栈 `["a", "a"]`，递归 `start = 2` |
| 第 3 步 | `2` | `2` | `"b"` | 通过 | 入栈 `["a", "a", "b"]`，抵达末尾保存答案 1 |
| 第 4 步 | `1` | `2` | `"ab"` | 失败 | 立刻剪枝跳过，撤销回到 `start = 0` |
| 第 5 步 | `0` | `1` | `"aa"` | 通过 | 入栈 `["aa"]`，递归 `start = 2` |
| 第 6 步 | `2` | `2` | `"b"` | 通过 | 入栈 `["aa", "b"]`，抵达末尾保存答案 2 |
| 第 7 步 | `0` | `2` | `"aab"` | 失败 | 立刻剪枝跳过，全部结束 |

看清第 4 步和第 7 步了吗？只要切出来的这一刀不满足回文，后面的尾巴连看都不用看，直接一刀剪掉。

## 预处理二维 DP 表省掉重复扫描

上面这套基础模板逻辑非常清爽，但在性能上藏着一处肉眼可见的浪费。

![字符串 abba 的 4×4 二维回文 DP 表倒序填表依赖关系与 O(1) 查表示意](../../../../assets/whiteboard/palindromePartitioning-dp-table-zh.jpg)

想一想，如果在 `s = "abacaba"` 这种较长字符串里回溯，不同分支在切完前面不同组合后，可能会反反复复走到同一个后缀区间 `[l, r]`。基础版每次遇到 `s[start..end]` 都临时拉出 [双指针技巧](https://algo.codefather.cn/algorithms/patterns/twoPointers?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 从两头往中间扫一遍，单次校验耗费 $O(n)$ 时间，同一个子串被重复检验几百上千次。

怎么把这笔冤枉账彻底省下来？我们可以在正式启动回溯之前，先花 $O(n^2)$ 时间填好一张布尔类型的二维动态规划表 `isPal[l][r]`，专门记录「子串 `s[l..r]` 到底是不是回文」。

状态转移公式只有极其好记的一句话，`s[l..r]` 是回文，当且仅当**左右两端字符相等**，并且**要么长度不超过 3（单字符、双字符或三字符只要两头相等必回文），要么去掉两头后中间夹着的那段 `isPal[l + 1][r - 1]` 也是回文**。

$$\text{isPal}[l][r] = (s[l] = s[r]) \land (r - l \le 2 \lor \text{isPal}[l + 1][r - 1])$$

填表顺序只需要注意一个小细节，因为 `isPal[l][r]` 依赖左下角更短的区间 `isPal[l + 1][r - 1]`，所以外层循环让 `l` 从 `n - 1` **倒着**扫回 `0`，内层让 `r` 从 `l` 正着扫到 `n - 1`，每格依赖项就全都提前算好了！

表一建完，回溯递归里再也不需要跑循环判回文，直接查 `if (!isPal[start][end]) continue;`，每次校验稳稳降到 $O(1)$。

| 方案对比 | 单次回文判断耗时 | 预处理空间 | 最坏时间复杂度（如全相同字符 `"aaaa"`） |
| --- | --- | --- | --- |
| 基础版（双指针实时判回文） | $O(n)$ | $O(n)$ 递归栈 | $O(n \cdot 2^n)$（常数较大，重复校验多） |
| 进阶版（预处理二维 DP 表 + 回溯） | $O(1)$ 直接查表 | $O(n^2)$ 布尔表 | $O(n \cdot 2^n)$（预处理 $O(n^2)$ 远小于 $2^n$，实测快得多） |

## 真实工程里字符串切割回溯都在干什么

别以为只有面试题才爱切回文串，把「判定回文」换成「判定合法词典词」「判定合法网段」或「判定合规语法片段」，这套切割模板瞬间就能直接放进生产系统里跑。

中文自然语言处理里的全切分词典分词器就是最直接的落地案例。英文单词天然靠空格隔开，中文句子（比如用户在编程导航搜索框里敲下的「南京市长江大桥」）却全粘在一起。分词器底层把字符串按候选词边界做切割回溯，用词典哈希表或前缀树替代 `isPal` 表做 $O(1)$ 校验，枚举出全部合法切分路径（如「南京市 / 长江大桥」与「南京 / 市长 / 江大桥」），再交给统计语言模型挑出概率最高的一条。

运维日志清洗与脱敏数字复原 IPv4 地址（LC 93 原型）每天也在跑这套逻辑。给一串去掉点号的数字 `"25525511135"`，要把它们切成恰好 4 段合法 IP 网段。只要在切割回溯里把约束条件换成「总段数严格等于 4、每段长度 1 到 3、数值在 0 到 255 之间且不允许前导零」，几微秒就能筛出全部有效地址。

生物信息学的 DNA 限制性内切酶分析也用得上回文切割模型。许多限制性内切酶在双链基因序列上专门识别特定长度的反向互补回文片段，研究人员通过预处理区间匹配表再结合切割回溯，能够快速列出一段基因序列的所有合法酶切组合。

低代码平台的公式引擎和编译器前端在做模糊词法消歧时，也会使用带缓存表的切割回溯来枚举短表达式的多义词法划分，方便后续类型推导阶段筛选唯一合法语义树。

## 分割回文串、单词拆分和 Manacher 怎么分清

字符串领域跟回文、切割沾边的经典题不少，选错算法轻则代码写长、重则直接超时，三句话帮你分清边界。

如果你需要输出**所有具体的回文切割方案**（LC 131），必须走本章的「预处理 DP 表 + 切割回溯」；如果你只关心**最少切几刀**能把整个字符串切成回文（LC 132），压根不用列举全部方案，直接用一维动态规划 `dp[i]` 在 $O(n^2)$ 时间内算出最小刀数就行。

类似地，面对 [单词拆分](https://algo.codefather.cn/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 这种只问「能不能用词典切完整个字符串」的判定题，一维动态规划同样远胜回溯；而如果题目根本不要求切割整串，只让你找出串里**最长的一段回文子串**，那就该去请出专门的 [最长回文子串](https://algo.codefather.cn/problems/5-longest-palindromic-substring?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 中心扩展法，或者直接上 $O(n)$ 线性的 [Manacher 最长回文子串](https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。

## 动手实现基础双指针切割版与 DP 表加速版

下面我们分两步把代码落到实处。第一份用最直观的双指针校验写通切割回溯骨架；第二份升级成提前建好二维 `isPal` 表的工程加速版，并顺手记录回文判断和字符比对的真实次数差距。

### 1、双指针实时校验基础版（LC 131）

写基础版时盯紧子串切片的半开区间 `s.slice(start, end + 1)`，以及进入下一层时起点推进到 `end + 1`（跳到刚切完字符的紧邻下一位）。切换语言或点运行感受一下切分输出。

#### 💻 双指针实时判回文切割版（LC 131）

<details open>
<summary><b>Python</b></summary>

```python
def partition_basic(s: str) -> list[list[str]]:
    res: list[list[str]] = []
    path: list[str] = []

    def is_pal(l: int, r: int) -> bool:
        while l < r:
            if s[l] != s[r]:
                return False
            l += 1
            r -= 1
        return True

    def backtrack(start: int) -> None:
        if start == len(s):
            res.append(path.copy())
            return
        for end in range(start, len(s)):
            if not is_pal(start, end):
                continue
            path.append(s[start : end + 1])
            backtrack(end + 1)
            path.pop()

    backtrack(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function isPalindrome(s, left, right) {
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }
  return true;
}

function partitionBasic(s) {
  const res = [];
  const path = [];

  function backtrack(start) {
    if (start === s.length) {
      res.push(path.slice());
      return;
    }
    for (let end = start; end < s.length; end++) {
      // 当前切片非回文则跳过（绝不能 break，更长前缀仍可能成回文）
      if (!isPalindrome(s, start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}

const r1 = partitionBasic("aab");
const r2 = partitionBasic("abba");
const r3 = partitionBasic("a");

console.log('"aab" 分割方案:', JSON.stringify(r1));
console.log('"abba" 分割方案:', JSON.stringify(r2));

const ok =
  JSON.stringify(r1) === '[["a","a","b"],["aa","b"]]' &&
  r2.length === 3 &&
  JSON.stringify(r3) === '[["a"]]';
console.log(ok ? "✅ 基础分割回文串自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function isPalindrome(s: string, l: number, r: number): boolean {
  while (l < r) {
    if (s[l++] !== s[r--]) return false;
  }
  return true;
}

export function partitionBasic(s: string): string[][] {
  const res: string[][] = [];
  const path: string[] = [];

  function backtrack(start: number): void {
    if (start === s.length) {
      res.push([...path]);
      return;
    }
    for (let end = start; end < s.length; end++) {
      if (!isPalindrome(s, start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PalindromePartitionBasic {
    public static List<List<String>> partition(String s) {
        List<List<String>> res = new ArrayList<>();
        List<String> path = new ArrayList<>();
        backtrack(s, 0, path, res);
        return res;
    }

    private static void backtrack(String s, int start, List<String> path, List<List<String>> res) {
        if (start == s.length()) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (!isPal(s, start, end)) continue;
            path.add(s.substring(start, end + 1));
            backtrack(s, end + 1, path, res);
            path.remove(path.size() - 1);
        }
    }

    private static boolean isPal(String s, int l, int r) {
        while (l < r) {
            if (s.charAt(l++) != s.charAt(r--)) return false;
        }
        return true;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

class PalindromePartitionBasic {
public:
    std::vector<std::vector<std::string>> partition(const std::string& s) {
        std::vector<std::vector<std::string>> res;
        std::vector<std::string> path;
        backtrack(s, 0, path, res);
        return res;
    }

private:
    static bool isPal(const std::string& s, size_t l, size_t r) {
        while (l < r) {
            if (s[l++] != s[r--]) return false;
        }
        return true;
    }

    void backtrack(const std::string& s, size_t start,
                   std::vector<std::string>& path,
                   std::vector<std::vector<std::string>>& res) {
        if (start == s.size()) {
            res.push_back(path);
            return;
        }
        for (size_t end = start; end < s.size(); ++end) {
            if (!isPal(s, start, end)) continue;
            path.push_back(s.substr(start, end - start + 1));
            backtrack(s, end + 1, path, res);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func PartitionBasic(s string) [][]string {
	var res [][]string
	var path []string

	isPal := func(l, r int) bool {
		for l < r {
			if s[l] != s[r] {
				return false
			}
			l++
			r--
		}
		return true
	}

	var backtrack func(start int)
	backtrack = func(start int) {
		if start == len(s) {
			snap := make([]string, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for end := start; end < len(s); end++ {
			if !isPal(start, end) {
				continue
			}
			path = append(path, s[start:end+1])
			backtrack(end + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return res
}
```

</details>


### 2、预处理二维 DP 表极速版（LC 131 工程优化）

先用倒序外层循环填满 `isPal[l][r]`，再让回溯直接 $O(1)$ 查表剪枝。点击运行可以看到，对于 `"aaaa"` 这种极端全回文输入，程序精准输出全部 $2^3 = 8$ 种方案且无需重复扫描字符。

#### 💻 预处理二维 DP 表极速切割版（LC 131 优化）

<details open>
<summary><b>Python</b></summary>

```python
def partition_with_dp(s: str) -> list[list[str]]:
    n = len(s)
    is_pal = [[False] * n for _ in range(n)]
    # 倒序填充 l，保证依赖项 is_pal[l + 1][r - 1] 已提前算出
    for l in range(n - 1, -1, -1):
        for r in range(l, n):
            if s[l] == s[r] and (r - l <= 2 or is_pal[l + 1][r - 1]):
                is_pal[l][r] = True

    res: list[list[str]] = []
    path: list[str] = []

    def backtrack(start: int) -> None:
        if start == n:
            res.append(path.copy())
            return
        for end in range(start, n):
            if not is_pal[start][end]:
                continue
            path.append(s[start : end + 1])
            backtrack(end + 1)
            path.pop()

    backtrack(0)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function partitionWithDP(s) {
  const n = s.length;
  // 1. O(n²) 预处理二维回文查询表，外层 l 倒序保证 isPal[l+1][r-1] 已就绪
  const isPal = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let l = n - 1; l >= 0; l--) {
    for (let r = l; r < n; r++) {
      if (s[l] === s[r] && (r - l <= 2 || isPal[l + 1][r - 1])) {
        isPal[l][r] = true;
      }
    }
  }

  const res = [];
  const path = [];
  let tableLookups = 0;

  // 2. 回溯过程中 O(1) 查表剪枝
  function backtrack(start) {
    if (start === n) {
      res.push(path.slice());
      return;
    }
    for (let end = start; end < n; end++) {
      tableLookups++;
      if (!isPal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return { res, tableLookups };
}

const r1 = partitionWithDP("aab");
const r2 = partitionWithDP("abba");
const r3 = partitionWithDP("aaaa");

console.log('"abba" 分割方案:', JSON.stringify(r2.res));
console.log('"aaaa" 方案总数:', r3.res.length, "(理论 2^3 = 8), O(1) 查表次数:", r3.tableLookups);

const ok =
  r1.res.length === 2 &&
  r2.res.length === 3 &&
  r3.res.length === 8;
console.log(ok ? "✅ DP 预处理加速版分割回文串自测全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function partitionWithDP(s: string): string[][] {
  const n = s.length;
  const isPal: boolean[][] = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let l = n - 1; l >= 0; l--) {
    for (let r = l; r < n; r++) {
      if (s[l] === s[r] && (r - l <= 2 || isPal[l + 1][r - 1])) {
        isPal[l][r] = true;
      }
    }
  }

  const res: string[][] = [];
  const path: string[] = [];

  function backtrack(start: number): void {
    if (start === n) {
      res.push([...path]);
      return;
    }
    for (let end = start; end < n; end++) {
      if (!isPal[start][end]) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  }

  backtrack(0);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class PalindromePartitionDP {
    public static List<List<String>> partition(String s) {
        int n = s.length();
        boolean[][] isPal = new boolean[n][n];
        for (int l = n - 1; l >= 0; l--) {
            for (int r = l; r < n; r++) {
                if (s.charAt(l) == s.charAt(r) && (r - l <= 2 || isPal[l + 1][r - 1])) {
                    isPal[l][r] = true;
                }
            }
        }
        List<List<String>> res = new ArrayList<>();
        List<String> path = new ArrayList<>();
        backtrack(s, 0, isPal, path, res);
        return res;
    }

    private static void backtrack(String s, int start, boolean[][] isPal,
                                  List<String> path, List<List<String>> res) {
        if (start == s.length()) {
            res.add(new ArrayList<>(path));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (!isPal[start][end]) continue;
            path.add(s.substring(start, end + 1));
            backtrack(s, end + 1, isPal, path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

class PalindromePartitionDP {
public:
    std::vector<std::vector<std::string>> partition(const std::string& s) {
        int n = static_cast<int>(s.size());
        std::vector<std::vector<bool>> isPal(n, std::vector<bool>(n, false));
        for (int l = n - 1; l >= 0; --l) {
            for (int r = l; r < n; ++r) {
                if (s[l] == s[r] && (r - l <= 2 || isPal[l + 1][r - 1])) {
                    isPal[l][r] = true;
                }
            }
        }
        std::vector<std::vector<std::string>> res;
        std::vector<std::string> path;
        backtrack(s, 0, isPal, path, res);
        return res;
    }

private:
    void backtrack(const std::string& s, int start,
                   const std::vector<std::vector<bool>>& isPal,
                   std::vector<std::string>& path,
                   std::vector<std::vector<std::string>>& res) {
        int n = static_cast<int>(s.size());
        if (start == n) {
            res.push_back(path);
            return;
        }
        for (int end = start; end < n; ++end) {
            if (!isPal[start][end]) continue;
            path.push_back(s.substr(start, end - start + 1));
            backtrack(s, end + 1, isPal, path, res);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtracking

func PartitionWithDP(s string) [][]string {
	n := len(s)
	isPal := make([][]bool, n)
	for i := range isPal {
		isPal[i] = make([]bool, n)
	}
	for l := n - 1; l >= 0; l-- {
		for r := l; r < n; r++ {
			if s[l] == s[r] && (r-l <= 2 || isPal[l+1][r-1]) {
				isPal[l][r] = true
			}
		}
	}

	var res [][]string
	var path []string

	var backtrack func(start int)
	backtrack = func(start int) {
		if start == n {
			snap := make([]string, len(path))
			copy(snap, path)
			res = append(res, snap)
			return
		}
		for end := start; end < n; end++ {
			if !isPal[start][end] {
				continue
			}
			path = append(path, s[start:end+1])
			backtrack(end + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return res
}
```

</details>


## 切割回溯的常见变种

把这套切割模板吃透之后，只要微调「段数限制」和「合法性校验函数」，就能一口气拿下三道大厂常客。

第一种是**复原 IP 地址（LC 93）**，增加了「必须刚好切出 4 段」的深度约束，且如果剩余字符数超过 `(4 - path.length) * 3` 或少于 `4 - path.length`，立刻上界剪枝退回，搜索空间极小。

第二种是**单词拆分 II（LC 140）**，要求输出用字典拆分句子的所有方案。在回溯切割里结合记忆化搜索（缓存从下标 `start` 出发的所有合法后缀拆法），即使遇到长字符串带死胡同后缀也能防止退化成指数超时。

第三种是**分割回文串 II（LC 132）**，保留了完全一样的二维 `isPal[l][r]` 预处理表，但把后面的回溯换成了 $O(n^2)$ 一维 DP 状态转移，完美示范了「枚举全方案靠回溯、求最值靠动态规划」的算法选型哲学。

## 学完分割回文串后推荐继续学什么

字符串一维切割回溯通关之后，接下来就可以把回溯舞台从一维序列正式升级到二维矩阵棋盘了。

第一步马上进入 [网格单词搜索](https://algo.codefather.cn/algorithms/backtracking/wordSearch?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体验在二维字母矩阵里朝上下左右四方向试探并原地撤回访问标记的爽感。

第二步顺手了解 [Manacher 最长回文子串](https://algo.codefather.cn/algorithms/string-matching/manacher?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把回文相关的单串极速算法和切割回溯横向打通。

第三步趁热打铁刷两道站内精选真题验收，先拿下 [分割回文串](https://algo.codefather.cn/problems/131-palindrome-partitioning?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把 DP 预处理加回溯写顺手，再去对比做一遍 [单词拆分](https://algo.codefather.cn/problems/139-word-break?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 加深回溯与动态规划的边界直觉。

## 配套 LeetCode 真题

- [#131 分割回文串](https://leetcode.cn/problems/palindrome-partitioning/) (Medium)
- [#132 分割回文串 II](https://leetcode.cn/problems/palindrome-partitioning-ii/) (Hard)
- [#93 复原 IP 地址](https://leetcode.cn/problems/restore-ip-addresses/) (Medium)
- [#140 单词拆分 II](https://leetcode.cn/problems/word-break-ii/) (Hard)

## 常见问题 (FAQ)

**Q: 分割回文串的时间复杂度为什么是 O(n · 2ⁿ)，预处理 O(n²) 不会拖慢它吗？**

长为 n 的字符串最多有 2ⁿ⁻¹ 种合法切分方案，拷贝每种方案的所有子串总共涉及 n 个字符，因此光结果输出下界就是 O(n · 2ⁿ)。O(n²) 预处理远远小于指数级 2ⁿ，反而省掉了回溯里成千上万次重复的双指针扫描，整体实测快出一大截。

**Q: 除了二维回文 DP 表，还有别的方法预处理回文区间吗？**

还可以用「中心扩展法」从每个字符中心和相邻间隙中心向两边扩散，把遇到的回文左右端点标记为 true，同样在 O(n²) 时间内填满 isPal 表；或者在回溯中配合记忆化数组（未算、真、假三种状态）按需缓存已校验过的区间。

**Q: 面试里遇到分割回文串 II（LC 132 求最少切几刀），能直接套这道题的回溯吗？**

不能，LC 132 的字符串长度高达 2000，回溯枚举全部方案一定会严重超时。正确解法是复用同一张 O(n²) 二维回文表 isPal，再用一维数组 dp[i] 表示前缀 s[0..i] 的最少切割刀数，两层循环 O(n²) 就能稳过。

**Q: 复原 IP 地址（LC 93）和分割回文串在代码结构上有多像？**

几乎就是一套模具倒出来的。只需要把「判断回文」替换成「判断 1 到 3 位数字是否在 0 到 255 之间且无前导零」，再在收集条件里加上 path.length === 4 且 start === s.length，并顺手用剩余字符长度做剪枝，不到 30 行代码就能一次写对。

**Q: 为什么回溯树里切出单个字符（end === start）永远能通过校验？**

任何长度为 1 的单个字符正着读和倒着读都完全一样，天然是回文串。这也保证了无论输入什么样的非空字符串，分割回文串至少存在「每个字符各切一段」这 1 种保底合法方案。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
