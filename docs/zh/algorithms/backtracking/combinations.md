# 组合与组合总和 (Combinations & Combination Sum)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/backtracking/combinations?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

组合与组合总和（Combinations & Combination Sum），靠 startIndex 避免回头选出重复组合，加上排序剪枝高效解决组合总和 I/II/III。它的典型时间复杂度为 O(C(n,k) · k)，空间复杂度为 O(k)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 回溯算法 | `O(C(n,k) · k)` | `O(k)` | `O(C(n,k) · k)` |

## 选礼盒的小烦恼

鱼皮在社区搞福利抽奖，桌上有 4 件不同的周边奖品，编号分别是 `1、2、3、4`。现在要从中挑 2 件装进礼盒寄给粉丝。

仔细想想，这跟刚才的全排列有个大区别。礼盒里装了 `[1, 2]` 和装了 `[2, 1]`，粉丝拆开拿到的是完全一样的两件东西，先后顺序压根不重要。这种「不看顺序、只看选了谁」的挑法，就是「组合」。

如果再给每件商品标上价格，问怎么挑出几件刚好凑满 100 元（甚至允许同款买多件），就自然延伸成了面试特别爱考的「组合总和」。

## 为什么不能照搬全排列

如果你拿全排列的 `used` 数组来写组合，程序一定会老老实实把 `[1, 2]` 和 `[2, 1]` 全都跑出来。

很多同学第一反应是，跑出来之后塞进哈希集合去重不就行了？千万别这么干！不仅浪费大量算力把重复方案全走了一遍，去重本身还得排序、拼字符串，又慢又臃肿。

## 一个下标杜绝回头选

想让 `[2, 1]` 从根源上压根不被生成出来，办法简单得让人拍手，加一个参数 `startIndex` 就够了。

规矩只有一条，**选过当前位置的元素后，下一层只能往它右边挑，绝对不许回头看左边**。

具体来说，如果每个元素最多只能用一次（普通组合），这一层选了下标 `i`，下一层递归就传 `i + 1`。如果题目允许同一个元素无限次重复使用（比如组合总和里用无限个硬币凑金额），下一层递归就传 `i`，意思是可以继续选自己，但依然不许回头选前面下标比 `i` 小的元素。

顺手还能加一招提速绝活，叫做「剪枝」。比如求从 `n` 个数里选 `k` 个，如果剩下的数字全部拿上都不够凑齐 `k` 个，循环就可以提前停掉。在组合总和里，先把数组从小到大排序，一旦发现当前数字已经超过了剩下的目标和，后面的数字肯定更大，直接 `break` 砍掉整片无用分支。

## 拿四个数走一遍

拿 `[1, 2, 3, 4]` 挑 `k = 2` 个数字，看看 `startIndex` 是怎么干活的。

1. 根层 `startIndex = 0`，先选 `1`，下一层从下标 `1`（数字 `2`）往后挑，依次得到 `[1, 2]`、`[1, 3]`、`[1, 4]`。
2. 退回根层改选 `2`，下一层从下标 `2`（数字 `3`）往后挑，天然避开了前面的 `1`，直接得到 `[2, 3]`、`[2, 4]`。
3. 退回根层改选 `3`，下一层只剩 `4`，得到 `[3, 4]`。
4. 轮到选 `4` 时，后面还剩 0 个元素，加上 `4` 自己也凑不够 2 个，剪枝条件直接拦住，压根不用再往下走！

一共正好 6 组答案，一组重复都没有，连多余的试探都被剪得干干净净。

## 哪些题能直接套

面试刷题时，LC 77（组合）、LC 39（组合总和）、LC 40（带重复数字的组合总和 II）用的全都是这套骨架。

在业务开发里，电商凑单满减组合计算、从候选人池子里挑出固定人数拼小队、或者选出几项优惠券叠加测试，也都是标准的组合问题。

## 写代码容易踩的坑

第一个坑是把下一层传 `i` 还是传 `i + 1` 搞混。记住一句口诀就行，同一个数能反复用就传 `i`，每个数只能用一次就传 `i + 1`。

第二个坑是在做数量剪枝时把边界算差了 1。假设还需要选 `need = k - path.length` 个数，循环上限应该停在 `n - need`（1 基编号则是 `n - need + 1`），最好拿 `n = 4, k = 2` 这种极小数据代进去心算验证一下。

第三个坑出现在候选数组本身有重复数字的时候（像 `[1, 1, 2]` 凑目标 3）。必须先给数组排序，并在循环里加一句判断，只要 `i > startIndex` 且 `nums[i] === nums[i - 1]` 就跳过，避免同一层用两个一模一样的 `1` 拼出两份重复方案。

## 多语言参考实现

<details open>
<summary><b>Python</b></summary>

```python
def combine(n: int, k: int) -> list[list[int]]:
    res, path = [], []
    def backtrack(start: int):
        if len(path) == k:
            res.append(path[:])
            return
        for i in range(start, n - (k - len(path)) + 2):
            path.append(i)
            backtrack(i + 1)
            path.pop()
    backtrack(1)
    return res
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function combine(n, k) {
  const res = [];
  const path = [];
  function backtrack(start) {
    if (path.length === k) {
      res.push([...path]);
      return;
    }
    // 剪枝：剩余数字个数必须够凑齐 k 个
    for (let i = start; i <= n - (k - path.length) + 1; i++) {
      path.push(i);
      backtrack(i + 1);
      path.pop();
    }
  }
  backtrack(1);
  return res;
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function combine(n: number, k: number): number[][] {
  const res: number[][] = [];
  const path: number[] = [];
  const dfs = (start: number) => {
    if (path.length === k) { res.push([...path]); return; }
    for (let i = start; i <= n - (k - path.length) + 1; i++) {
      path.push(i);
      dfs(i + 1);
      path.pop();
    }
  };
  dfs(1);
  return res;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class Combinations {
    public static List<List<Integer>> combine(int n, int k) {
        List<List<Integer>> res = new ArrayList<>();
        backtrack(n, k, 1, new ArrayList<>(), res);
        return res;
    }
    private static void backtrack(int n, int k, int start, List<Integer> path, List<List<Integer>> res) {
        if (path.size() == k) { res.add(new ArrayList<>(path)); return; }
        for (int i = start; i <= n - (k - path.size()) + 1; i++) {
            path.add(i);
            backtrack(n, k, i + 1, path, res);
            path.remove(path.size() - 1);
        }
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <vector>

void dfsCombine(int n, int k, int start, std::vector<int>& path, std::vector<std::vector<int>>& res) {
    if ((int)path.size() == k) { res.push_back(path); return; }
    for (int i = start; i <= n - (k - (int)path.size()) + 1; ++i) {
        path.push_back(i);
        dfsCombine(n, k, i + 1, path, res);
        path.pop_back();
    }
}

std::vector<std::vector<int>> combine(int n, int k) {
    std::vector<std::vector<int>> res;
    std::vector<int> path;
    dfsCombine(n, k, 1, path, res);
    return res;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package backtrack

func Combine(n, k int) [][]int {
	var res [][]int
	var path []int
	var dfs func(start int)
	dfs = func(start int) {
		if len(path) == k {
			cp := append([]int(nil), path...)
			res = append(res, cp)
			return
		}
		for i := start; i <= n-(k-len(path))+1; i++ {
			path = append(path, i)
			dfs(i + 1)
			path = path[:len(path)-1]
		}
	}
	dfs(1)
	return res
}
```

</details>

## 配套 LeetCode 真题

- [#77 组合](https://leetcode.cn/problems/combinations/) (Medium)
- [#39 组合总和](https://leetcode.cn/problems/combination-sum/) (Medium)

## 常见问题 (FAQ)

**Q: 组合与组合总和 的时间和空间复杂度分别是多少？**

组合与组合总和 的核心时间复杂度为 O(C(n,k) · k)，空间复杂度为 O(k)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 组合与组合总和？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 组合与组合总和？**

靠 startIndex 避免回头选出重复组合，加上排序剪枝高效解决组合总和 I/II/III。在回溯算法相关的刷题或工程研发中，当你遇到与 组合与组合总和、Combinations & Combination Sum、combinations 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，组合与组合总和 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 组合与组合总和 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 组合与组合总和 在真实后端或前端软件工程中有哪些应用？**

作为回溯算法中的基础构建模块，组合与组合总和 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 组合与组合总和 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「回溯算法」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
