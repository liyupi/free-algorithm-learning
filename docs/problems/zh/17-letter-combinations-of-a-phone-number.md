# #17 电话号码的字母组合 (Letter Combinations of a Phone Number)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/letter-combinations-of-a-phone-number/](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/)

电话号码的字母组合通过按键字母映射表与按位递归回溯实现多集合笛卡尔积，注意提前拦截空字符串返回空数组，时间复杂度为 O(n * 4^n)，辅助空间为 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n * 4^n)` | `O(n)` |

## 题目核心要求

老式九宫格手机按键上，数字 2 到 9 分别对应 3 到 4 个英文字母。现在给你一串由数字 2 到 9 组成的按键字符串，请你列出按顺序从每个按键各挑一个字母所能拼出的所有字符串组合。

这道题其实是把「多层笛卡尔积」包装成了一个大家都很熟悉的九宫格按键场景。如果输入固定只有两个数字，比如 "38"，你只要写两层嵌套循环，外层遍历 '3' 对应的 "def"，内层遍历 '8' 对应的 "tuv"，瞬间就能拼出 9 个字符串。但按键串长度可能是 0 到 4 甚至任意长度，因此我们需要用回溯来代替固定层数的嵌套循环。

先准备一张从数字字符到候选字母串的查表映射：2 对应 "abc"，3 对应 "def"，一直到 9 对应 "wxyz"。接着我们定义递归函数 `backtrack(index)`，其中 `index` 表示当前正在为输入字符串的第几个数字挑选字母。

函数内部的逻辑比全排列和子集还要清爽：因为不同位置来自不同的候选字母组，我们根本不需要 `used` 数组，也不需要考虑去重。当 `index === digits.length` 时，说明每一个按键都已经挑好了字母，我们把当前拼接好的字符缓冲区连成一个字符串放进结果列表并返回。否则，我们取出 `digits[index]` 对应的那一小组字母，依次把每个字母追加到字符缓冲区 `path` 中，递归调用 `backtrack(index + 1)` 去决定下一位，返回后再把末尾字母弹出，换同组的下一个字母继续试。

唯一容易翻车的边界情况是空输入：如果传入的 `digits` 是空字符串 `""`，题目要求返回空数组 `[]`，而不是包含一个空字符串的 `[""]`。因此在启动回溯之前，我们一定要先判断字符串长度是否为 0 并直接返回空数组。

## 手算推演示例

我们用按键字符串 "38" 来走一遍完整过程。查表可知数字 '3' 对应 "def"，数字 '8' 对应 "tuv"，预期一共产生 3 × 3 = 9 种组合。

入口判断 "38" 非空，启动 backtrack(0)，当前 path 为 []。第一层取出 '3' 对应的 "def"，先选第一个字母 'd'，path 变成 ['d']，随后进入 backtrack(1)。

在 backtrack(1) 里取出 '8' 对应的 "tuv"。先选 't'，path 变成 ['d', 't']，进入 backtrack(2) 触发终止条件，拼出 "dt" 存入结果，弹出 't'；接着选 'u'，拼出 "du" 存入结果，弹出 'u'；再选 'v'，拼出 "dv" 存入结果，弹出 'v'。此时 backtrack(1) 结束，回到第一层弹出 'd'。

第一层继续选 'e'，对称地生成 "et"、"eu"、"ev"；最后选 'f'，对称地生成 "ft"、"fu"、"fv"。全部 9 个结果 ["dt", "du", "dv", "et", "eu", "ev", "ft", "fu", "fv"] 按字典序整整齐齐地收集完成。

**复杂度分析**: `O(n * 4^n)` / `O(n)` — 设输入字符串长度为 n，每个按键最多对应 4 个字母（按键 7 和 9），因此最多产出 4^n 个组合；每次在叶子节点把长度为 n 的字符缓冲区拼接成字符串耗时 O(n)，总时间复杂度为 O(n * 4^n)。递归栈深度和字符缓冲区长度都严格等于 n，不计输出结果的辅助空间复杂度为 O(n)。

## 六大语言参考实现（已编译验证）

<details open>
<summary><b>Python</b></summary>

```python
def letter_combinations(digits: str) -> list[str]:
    if not digits:
        return []
    phone_map = {
        "2": "abc",
        "3": "def",
        "4": "ghi",
        "5": "jkl",
        "6": "mno",
        "7": "pqrs",
        "8": "tuv",
        "9": "wxyz",
    }

    result: list[str] = []
    path: list[str] = []

    def backtrack(index: int) -> None:
        if index == len(digits):
            result.append("".join(path))
            return
        for ch in phone_map[digits[index]]:
            path.append(ch)
            backtrack(index + 1)
            path.pop()

    backtrack(0)
    return result
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function letterCombinations(digits) {
  if (!digits.length) return [];
  const phoneMap = {
    "2": "abc",
    "3": "def",
    "4": "ghi",
    "5": "jkl",
    "6": "mno",
    "7": "pqrs",
    "8": "tuv",
    "9": "wxyz",
  };

  const result = [];
  const path = [];

  function backtrack(index) {
    if (index === digits.length) {
      result.push(path.join(""));
      return;
    }
    const letters = phoneMap[digits[index]];
    for (let i = 0; i < letters.length; i++) {
      path.push(letters[i]);
      backtrack(index + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
function letterCombinations(digits: string): string[] {
  if (digits.length === 0) return [];
  const phoneMap: Record<string, string> = {
    "2": "abc",
    "3": "def",
    "4": "ghi",
    "5": "jkl",
    "6": "mno",
    "7": "pqrs",
    "8": "tuv",
    "9": "wxyz",
  };

  const result: string[] = [];
  const path: string[] = [];

  function backtrack(index: number): void {
    if (index === digits.length) {
      result.push(path.join(""));
      return;
    }
    const letters = phoneMap[digits[index]];
    for (let i = 0; i < letters.length; i++) {
      path.push(letters[i]);
      backtrack(index + 1);
      path.pop();
    }
  }

  backtrack(0);
  return result;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

class Solution {
    private static final String[] PHONE_MAP = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };

    public List<String> letterCombinations(String digits) {
        List<String> result = new ArrayList<>();
        if (digits == null || digits.isEmpty()) return result;

        StringBuilder path = new StringBuilder();
        backtrack(digits, 0, path, result);
        return result;
    }

    private void backtrack(
        String digits,
        int index,
        StringBuilder path,
        List<String> result
    ) {
        if (index == digits.length()) {
            result.add(path.toString());
            return;
        }
        String letters = PHONE_MAP[digits.charAt(index) - '0'];
        for (int i = 0; i < letters.length(); i++) {
            path.append(letters.charAt(i));
            backtrack(digits, index + 1, path, result);
            path.deleteCharAt(path.length() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <array>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<string> letterCombinations(const string& digits) {
        vector<string> result;
        if (digits.empty()) return result;

        string path;
        path.reserve(digits.size());
        backtrack(digits, 0, path, result);
        return result;
    }

private:
    static constexpr array<const char*, 10> PHONE_MAP = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };

    void backtrack(const string& digits, size_t index,
                   string& path, vector<string>& result) {
        if (index == digits.size()) {
            result.push_back(path);
            return;
        }
        const char* letters = PHONE_MAP[digits[index] - '0'];
        for (int i = 0; letters[i] != '\0'; ++i) {
            path.push_back(letters[i]);
            backtrack(digits, index + 1, path, result);
            path.pop_back();
        }
    }
};
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package solution

var phoneMap = [10]string{
	"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz",
}

func letterCombinations(digits string) []string {
	if len(digits) == 0 {
		return []string{}
	}
	result := []string{}
	path := make([]byte, 0, len(digits))

	var backtrack func(index int)
	backtrack = func(index int) {
		if index == len(digits) {
			result = append(result, string(path))
			return
		}
		letters := phoneMap[digits[index]-'0']
		for i := 0; i < len(letters); i++ {
			path = append(path, letters[i])
			backtrack(index + 1)
			path = path[:len(path)-1]
		}
	}

	backtrack(0)
	return result
}
```

</details>

## 面试追问与常见疑惑 (FAQ)

**Q: 为什么在 Java 或 JS 里要用 `StringBuilder` / 字符数组做回溯，而不是直接传 `path + ch` 字符串拼接？**

在绝大多数语言里字符串都是不可变对象，每次写 `curr + ch` 都会在堆上重新分配并拷贝整段前缀，给垃圾回收带来额外负担。维护一个可复用的字符缓冲区并配合 push/pop 回溯，只在真正到达叶子节点时才生成最终字符串，性能更干净。

**Q: 这道题也可以用队列做广度优先逐层拼接吗？**

可以。队列初始化为 `[""]`，每读入一个新数字，就把当前队列里已有的所有前缀逐个取出，分别拼上这个数字对应的每个字母再放回队尾，处理完所有数字后队列里剩下的就是全部组合。不过深度优先回溯只需要 O(n) 的辅助空间，而 BFS 中间队列要同时存下上一层的全部字符串。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
