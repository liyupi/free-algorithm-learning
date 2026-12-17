# #17 电话号码的字母组合 (Letter Combinations of a Phone Number)

> **在线互动演示与 6 语言沙盒**: [https://algo.codefather.cn/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/problems/17-letter-combinations-of-a-phone-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) · **LeetCode**: [https://leetcode.cn/problems/letter-combinations-of-a-phone-number/](https://leetcode.cn/problems/letter-combinations-of-a-phone-number/)

电话号码的字母组合（LC 17）先建立数字到字母的映射表，再按位执行递归回溯拼出多组字符的笛卡尔积，提前拦截空字符串返回空数组，时间复杂度 O(n * 4^n)，辅助空间 O(n)。

| 难度 | 核心题型 | 时间复杂度 | 空间复杂度 |
| --- | --- | --- | --- |
| Medium | backtracking | `O(n * 4^n)` | `O(n)` |

## 题目核心要求

老式九宫格手机按键上，数字 2 到 9 各自对应 3 到 4 个英文字母。现在给你一串由数字 2 到 9 组成的按键字符串，请你按顺序从每个按键对应的字母里各挑一个，列出能拼出的全部字符串组合。

以前用过诺基亚九宫格键盘发短信的朋友，看到这道题肯定瞬间就亲切了，按键 `2` 对应 `abc`，按键 `3` 对应 `def`，一直排到按键 `9` 对应 `wxyz`。

剥开九宫格这层外壳，它其实就是求多组字母的「多层笛卡尔积」。如果输入固定只有两个数字，比如 `"38"`，你随手写两层嵌套循环，外层遍历 `"def"`、内层遍历 `"tuv"`，眨眼就拼出了全部 `9` 个结果。

可题目给的按键串长度是不固定的，可能是 `0` 位、也可能是 `4` 位甚至更长，这时候就得请出回溯，用递归代替写死层数的嵌套循环。

我们先建一张从数字字符到候选字母串的映射表 `phoneMap`，再定义一个递归函数 `backtrack(index)`，参数 `index` 代表当前正在给第 `index` 个按键挑字母。

写起来你会发现，它比全排列和子集还要清爽！因为每一位都是从各自独立的按键字母组里抽，根本用不到 `used` 数组，也不用操心去重。

当 `index === digits.length` 时，说明所有按键都已经挑完字母，我们把字符缓冲区 `path` 拼成一个字符串放进结果列表然后返回。如果还没到头，我们就取出 `digits[index]` 对应的那一小串字母，依次压入 `path`、递归调用 `backtrack(index + 1)`，返回后再把末尾字母弹出，换同组的下一个字母继续试。

**最后只剩一个容易翻车的边界坑，那就是空输入！** 如果传入的 `digits` 是空字符串 `""`，题目要求返回空数组 `[]`，千万别返回带一个空串的 `[""]`。动手回溯前先判一句长度是不是 `0` 并直接返回 `[]`，这个坑就稳稳绕过去了。

## 手算推演示例

我们拿按键字符串 `"38"` 来手算一遍。查表得知 `'3'` 对应 `"def"`，`'8'` 对应 `"tuv"`，一共会拼出 `3 * 3 = 9` 种组合。

入口先确认 `"38"` 非空，启动 `backtrack(0)`，此时 `path = []`。第 1 层取出 `'3'` 对应的 `"def"`，先选第一个字母 `'d'`，`path` 变成 `['d']`，随后进入 `backtrack(1)`。

在 `backtrack(1)` 里取出 `'8'` 对应的 `"tuv"`。先选 `'t'` 得到 `['d', 't']`，进 `backtrack(2)` 触发终止条件，拼出 `"dt"` 存入结果后弹出 `'t'`；接着选 `'u'` 拼出 `"du"` 后弹出 `'u'`；再选 `'v'` 拼出 `"dv"` 后弹出 `'v'`。这一层跑完退回第 1 层，弹出 `'d'`。

第 1 层接着选 `'e'`，照同样节奏拼出 `"et"`、`"eu"`、`"ev"`；最后选 `'f'`，拼出 `"ft"`、`"fu"`、`"fv"`。全部 `9` 个结果 `["dt", "du", "dv", "et", "eu", "ev", "ft", "fu", "fv"]` 按顺序整整齐齐收齐。

**复杂度分析**: `O(n * 4^n)` / `O(n)` — 设输入按键串长度为 n，每个按键最多对应 4 个字母（比如按键 7 和 9），所以最多产出 4^n 个组合。每到叶子节点把长度为 n 的字符缓冲区拼成字符串要花 O(n) 时间，总时间复杂度是 O(n * 4^n)；递归栈和字符缓冲区各占 O(n) 辅助空间。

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

**Q: 在 Java 或 JavaScript 里写回溯时，为什么推荐用 `StringBuilder` 或字符数组，不直接传 `curr + ch` 拼字符串？**

绝大多数语言里字符串都是不可变对象，每次做 `curr + ch` 都会在堆上重新分配内存并复制整段前缀，平白给垃圾回收添麻烦。用一个可复用的字符缓冲区配 push 和 pop，只在到达叶子节点时才生成最终字符串，内存开销干净得多。

**Q: 这道题能不能不用递归，改用队列按层广度优先拼接？**

当然可以。先把队列初始化成 `[""]`，每读到一个新数字，就把队列里已有的所有前缀逐个拿出来，分别拼上这个数字对应的每个字母再塞回队尾，处理完所有数字就得到全部答案。不过深度优先回溯只要 O(n) 辅助空间，BFS 中间队列得同时存下上一层全部字符串。

---
> 原创学习指南：本页题意概括、思路推演与多语言代码由算法导航团队独立编写，与 LeetCode 无官方隶属关系。
