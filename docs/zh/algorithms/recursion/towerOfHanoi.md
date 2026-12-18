# 汉诺塔问题 (Tower of Hanoi)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/towerOfHanoi?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

汉诺塔（Tower of Hanoi）是把 n 个大小递增的圆盘从起始柱借助辅助柱完整搬到目标柱的经典递归难题，全程遵守每次只能搬 1 个盘且大盘绝不能压在小盘上面的铁律。

它最惊艳的特点在于只需三步递归就能把任意层数拆解得干干净净，同时呈现出极具反差的复杂度结构，总步数是指数级 2ⁿ - 1（时间 O(2ⁿ)），但同一时刻调用栈最高只压 n 层（空间仅 O(n)）。

这套思想在磁带与快照轮转备份策略、依赖约束下的状态迁移编排以及 AI 规划推理基准评测里都有真实映射。新手学汉诺塔一定要建立的核心直觉，就是把上方 n - 1 个盘子打包成一个「整体小塔」，彻底摆脱一步步人肉推导的焦虑。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(2ⁿ)` | `O(n)` | `O(2ⁿ)` |

![汉诺塔问题 Whiteboard Diagram](../../../../assets/whiteboard/towerOfHanoi-zh.jpg)

## 三根木桩和甜甜圈的经典难题

鱼皮桌面上并排立着三根细木桩 `A`、`B`、`C`，最左边的 `A` 柱上从底到顶由大到小套着一摞带孔圆盘，最底下的 `n` 号盘最大，最顶上的 `1` 号盘最小。

现在要把这整摞圆盘原封不动搬到 `C` 柱上，全程必须死守两条规矩。第一，每次只能拿起某根柱子最顶上的 1 个圆盘；第二，任何时候大盘绝对不能压在小盘上面。

当你面对 2 个盘子时，闭着眼睛 3 步就能搞定。可一旦加到 4 个、5 个盘子，如果你试图在脑子里一步步推演「第 1 步先放 B 还是先放 C，第 2 步怎么腾位置」，不出 5 秒钟思路就会彻底拧成一团麻花。

## 为什么全天下永远只有三步

用我们在 [递归思维与调用栈](https://algo.codefather.cn/algorithms/recursion/recursiveFunction?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里学过的「信任黑盒」换个视角，整道题瞬间变得简单到离谱。

盯住压在最底下的那块最大盘子（第 `n` 号盘）。不管上面盖了多少个盘子，你都把上面的 `n - 1` 个盘子当成一个绑定在一起的「整体小塔」。要让第 `n` 号大盘挪到目标柱 `C`，全天下永远只有固定的三步动作。

第一步，放心把上面 `n - 1` 个盘子组成的小塔从 `src`（A）借助 `dst`（C）整体挪到辅助柱 `aux`（B）去暂存。具体怎么挪，交给下层递归黑盒去操心！

第二步，此时 `A` 柱上只剩孤零零的第 `n` 号大盘，`C` 柱空空如也，一步直接把第 `n` 号大盘从 `A` 稳稳搬到 `C`，绝对不会违反大盘压小盘的规矩。

第三步，把暂存在 `aux`（B）柱上的那 `n - 1` 个盘子借助空出来的 `src`（A）整体搬回 `dst`（C），顺顺利利压在第 `n` 号大盘正上方，大功告成！

而当 `n === 1` 只剩 1 个盘子时，压根不用腾挪小塔，直接从 `src` 搬到 `dst` 返回即可，这就是滴水不漏的终止条件。

**无论圆盘是 3 个还是 30 个，汉诺塔的递归契约永远只是「腾开前 n - 1、搬动最大盘、移回前 n - 1」这三行逻辑。**

## 三盘七步完整手算轨迹

为了亲眼验证这三行代码真的步步合法，我们拿 `n = 3`（圆盘 `1` 最小、`3` 最大）从 `A` 搬到 `C` 走一遍完整轨迹，柱子状态按从底到顶展示。

| 步号 | 移动动作 | `A` 柱（底→顶） | `B` 柱（底→顶） | `C` 柱（底→顶） | 所属递归阶段 |
| --- | --- | --- | --- | --- | --- |
| 初始 | 尚未开始 | `[3, 2, 1]` | `[]` | `[]` | 准备搬 3 盘 `A → C` |
| 第 1 步 | 盘 `1`：`A → C` | `[3, 2]` | `[]` | `[1]` | 阶段 1：搬 2 盘 `A → B` |
| 第 2 步 | 盘 `2`：`A → B` | `[3]` | `[2]` | `[1]` | 阶段 1：搬 2 盘 `A → B` |
| 第 3 步 | 盘 `1`：`C → B` | `[3]` | `[2, 1]` | `[]` | 阶段 1 完成，`A` 只剩盘 `3` |
| 第 4 步 | 盘 `3`：`A → C` | `[]` | `[2, 1]` | `[3]` | 阶段 2：最大盘一步归位 |
| 第 5 步 | 盘 `1`：`B → A` | `[1]` | `[2]` | `[3]` | 阶段 3：搬 2 盘 `B → C` |
| 第 6 步 | 盘 `2`：`B → C` | `[1]` | `[]` | `[3, 2]` | 阶段 3：搬 2 盘 `B → C` |
| 第 7 步 | 盘 `1`：`A → C` | `[]` | `[]` | `[3, 2, 1]` | 阶段 3 完成，全部归位 |

看一眼第 4 步正中间那道完美对称轴，前 3 步把 `[2, 1]` 整齐堆到了 `B` 柱，第 4 步最大盘 `3` 稳稳坐进 `C` 柱底部，后 3 步再把 `[2, 1]` 完整搬回 `C` 柱，全程没有一步多余，也没有一次违规。

## 算透指数步数与线性空间的反差

算一下搬运 $n$ 个盘子到底需要多少步。令 $T(n)$ 表示最少移动步数，由上面三步直接写出递推式。

![三盘汉诺塔递归树共 7 步但左右串行复用调用栈峰值深度仅 3](../../../../assets/whiteboard/towerOfHanoi-3disk-tree-zh.jpg)

$$T(n) = 2T(n - 1) + 1, \quad T(1) = 1$$

两边同时加 1，式子瞬间变魔术成 $T(n) + 1 = 2(T(n - 1) + 1)$。因为 $T(1) + 1 = 2 = 2^1$，每增 1 盘就乘以 2，一眼得出精确通项公式。

$$T(n) = 2^n - 1$$

更酷的是，我们可以两句话证明**不可能存在比 $2^n - 1$ 更省步数的捷径**。不管你采用什么奇思妙想，想挪动最底下的第 $n$ 号最大盘，在此之前必须把上面 $n - 1$ 个盘子全部合法堆到某根辅助柱上（至少花 $T(n - 1)$ 步），接着至少花 1 步挪动第 $n$ 号盘，挪完之后还必须把那 $n - 1$ 个盘子全部叠回目标柱（又至少花 $T(n - 1)$ 步）。所以 $2^n - 1$ 是不可逾越的数学下界！

这也给初学者上了最震撼的一课，什么是**指数爆炸**。3 个盘子只需 7 步，10 个盘子要 1023 步，20 个盘子超过 104 万步；到了传说中的 64 个金盘，总步数是 $2^{64} - 1 \approx 1.84 \times 10^{19}$，哪怕每秒不停歇地搬 1 步，搬完也要大约 5845 亿年，比宇宙诞生至今的 138 亿年还要漫长四十多倍。

可就在这里，藏着大厂面试最爱挖的一道坑，**汉诺塔的时间复杂度是 $O(2^n)$，那空间复杂度也是 $O(2^n)$ 吗？**

**大错特错！空间复杂度仅仅是 $O(n)$！**

原因其实特别直观。尽管整棵递归调用树一共展开了 $2^n - 1$ 个节点，但计算机并不是把它们同时全塞进内存里的。等左分支 `hanoi(n - 1, A, C, B)` 跑完、所有栈帧弹栈释放干净之后，右分支 `hanoi(n - 1, B, A, C)` 才会复用同一片栈空间往下压栈。因此任意时刻调用栈里最多只同时挂着 `n` 层活跃栈帧，空间占用严格是线性 $O(n)$！

| 评估维度 | 结论 | 核心成因 |
| --- | --- | --- |
| 精确最少步数 | $2^n - 1$ | 每多 1 个盘子，步数翻倍再加 1 |
| 时间复杂度 | $O(2^n)$ | 理论下界不可压缩，输出全部步骤必占 $2^n - 1$ 次操作 |
| 空间复杂度（递归栈） | $O(n)$ | 左右子树串行复用调用栈，峰值深度永远不超过 $n$ |
| 单次搬运校验 | $O(1)$ | 只检查源柱和目标柱的栈顶圆盘大小即可 |

## 二进制与格雷码藏着的神奇规律

如果你再盯着上面那张 3 盘 7 步表里的「移动盘号」看两眼，会发现一个让人起鸡皮疙瘩的数学彩蛋。

![步骤编号二进制最低位 1 精准对应汉诺塔每步移动的圆盘编号](../../../../assets/whiteboard/towerOfHanoi-binary-gray-zh.jpg)

7 步依次移动的盘号是 `1, 2, 1, 3, 1, 2, 1`。现在把步号 `1` 到 `7` 写成 3 位二进制数，依次是 `001, 010, 011, 100, 101, 110, 111`。

数一数每个二进制数从最右边起**最低位 `1` 坐在第几位**（也就是我们在 [位运算技巧](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 里常见的 `lowbit` 位置），竟然依次是第 `1, 2, 1, 3, 1, 2, 1` 位，跟每一步该搬的盘号分毫不差！

背后原因非常美妙。每走一步，把第 $k$ 个盘子的状态看成二进制里的第 $k$ 位翻转，整个汉诺塔移动过程在数学上与**格雷码（Gray Code）**一一对应，相邻状态永远只改变 1 个比特位。而且你还能立刻看出一条极简非递归规律，奇数步永远移动最小盘 `1`（按固定循环方向往前挪 1 根柱子），偶数步在剩下两根柱子之间只存在**唯一合法移动**（谁顶上盘子小就往另一根放）！

## 真实工程里的四个汉诺塔应用场景

别以为汉诺塔只是古董智力玩具，它的数学结构和约束拆解模式在工程世界里有四个经典落点。

第一个经典落地是**企业级多代数据备份轮转方案（Tower of Hanoi Backup Rotation）**。运维给数据库或磁带库做定时备份时，存储卷数量有限，既想保留最近几天的细粒度快照，又想能回溯到几周甚至几个月前。工程师直接借用汉诺塔的盘号序列 `1, 2, 1, 3, 1, 2, 1, 4...` 决定每天覆写哪一套备份盘，盘 1 每 2 天轮换一次、盘 2 每 4 天一次、盘 $k$ 每 $2^k$ 天一次。仅仅准备 5 套备份介质，就能稳定覆盖长达 16 天的多粒度历史时间跨度。

第二个场景是**带强依赖约束的状态迁移编排**。在大型分布式系统做核心组件无损升级或数据库主从集群切换时，往往存在「服务 B 没迁走前不能动底层 A，迁移中需要临时中转节点」这类拓扑依赖。运维编排引擎利用中转槽位做子任务递归腾挪的思路，与汉诺塔约束转移高度一致。

第三个场景是**大语言模型与符号 AI 规划器的长程推理基准**。近几年测试大模型多步逻辑规划能力（如 Planning 评测和 PDDL / STRIPS 自动规划器）时，不同盘数的汉诺塔依然是核心试金石，它能精准暴露模型在长链条里是否会忘记全局状态或违背局部约束。

第四个场景是**编译器与虚拟机里的「递归消去」标准实训**。普通单路递归改成 `while` 循环轻而易举，而像汉诺塔这样包含两次递归调用夹着一条核心动作的双路递归，正是工程师把递归函数机械翻译成堆内存显式 [栈](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 状态机的最佳练手模板。

## 汉诺塔递归和斐波那契怎么分清

不少同学学完汉诺塔之后都会冒出一个超级值钱的疑问，汉诺塔的递归树长成一棵满二叉树、耗时 $O(2^n)$，[斐波那契与 DP 入门](https://algo.codefather.cn/algorithms/dp/fibonacci?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的朴素递归树同样是二叉树、耗时 $O(2^n)$。那为什么斐波那契加个记忆化缓存就能秒降到 $O(n)$，汉诺塔却不行？

对比两件事立刻豁然开朗。斐波那契只需要返回一个孤零零的整数，而且 `fib(3)` 不论在树左边还是树右边算出来的数值完全一样，可以直接复用；但汉诺塔如果要求**按顺序输出全部具体移动步骤**，每一步的柱子组合（`A → B` 和 `B → C`）以及执行先后时机各不相同，输出文本本身的长度就已经高达 $2^n - 1$ 行，哪怕把移动步数算成公式只需 $O(1)$，完整执行所有搬运步骤依然突破不了 $O(2^n)$ 下界。

## 动手实现标准递归版与显式栈迭代版

下面我们分两步亲手实现汉诺塔。第一版写最经典的三步递归，并给三根柱子装上真实的数组栈模拟器，每走一步自动校验「大盘绝不压小盘」；第二版彻底拿掉系统递归，用显式栈把相同步骤一字不差地跑出来。

![显式栈按后进先出逆序压入三个子任务等价复现递归执行顺序](../../../../assets/whiteboard/towerOfHanoi-explicit-stack-zh.jpg)

### 1、先写出带规则校验的标准递归版

写递归版汉诺塔时，最容易写乱的是三个柱子参数 `src`、`aux`、`dst` 的传参顺序。教你一个绝对不会记混的口诀，函数签名固定为 `move(n, src, aux, dst)`（从 `src` 借 `aux` 到 `dst`）。

1. 第一次递归要把前 `n - 1` 盘送到辅助柱，所以把 `aux` 和 `dst` 对调，写成 `move(n - 1, src, dst, aux)`。
2. 中间一步把最大盘直接从 `src` 移到 `dst`。
3. 第二次递归要把 `aux` 上那 `n - 1` 盘送到终点，所以把 `src` 和 `aux` 对调，写成 `move(n - 1, aux, src, dst)`。

#### 💻 标准递归版汉诺塔（附三柱合法性实时模拟器）

<details open>
<summary><b>Python</b></summary>

```python
def solve_hanoi_recursive(n: int) -> list[tuple[int, str, str]]:
    moves: list[tuple[int, str, str]] = []

    def hanoi(count: int, src: str, aux: str, dst: str) -> None:
        if count <= 0:
            return
        if count == 1:
            moves.append((1, src, dst))
            return
        hanoi(count - 1, src, dst, aux)
        moves.append((count, src, dst))
        hanoi(count - 1, aux, src, dst)

    hanoi(n, "A", "B", "C")
    return moves
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function solveHanoiRecursive(n) {
  const pegs = { A: [], B: [], C: [] };
  for (let d = n; d >= 1; d--) pegs.A.push(d);
  const moves = [];

  function moveDisk(from, to) {
    const disk = pegs[from].pop();
    const topTarget = pegs[to][pegs[to].length - 1];
    // 铁律校验：大盘绝不允许压在小盘上面
    if (topTarget !== undefined && topTarget < disk) {
      throw new Error("违规移动：大盘 " + disk + " 不能压在小盘 " + topTarget + " 上");
    }
    pegs[to].push(disk);
    moves.push("盘 " + disk + ": " + from + " -> " + to);
  }

  // 把 n 个盘子从 src 借助 aux 移动到 dst
  function hanoi(count, src, aux, dst) {
    if (count === 0) return;
    if (count === 1) {
      moveDisk(src, dst);
      return;
    }
    hanoi(count - 1, src, dst, aux);
    moveDisk(src, dst);
    hanoi(count - 1, aux, src, dst);
  }

  hanoi(n, "A", "B", "C");
  return { moves, pegs };
}

const r3 = solveHanoiRecursive(3);
const r5 = solveHanoiRecursive(5);
console.log("3 盘完整步骤 (" + r3.moves.length + " 步):");
console.log(r3.moves.join(" | "));
console.log("5 盘总步数:", r5.moves.length, "终点 C 柱:", JSON.stringify(r5.pegs.C));

const ok =
  r3.moves.length === 7 &&
  JSON.stringify(r3.pegs.C) === "[3,2,1]" &&
  r3.pegs.A.length === 0 &&
  r5.moves.length === 31 &&
  JSON.stringify(r5.pegs.C) === "[5,4,3,2,1]";
console.log(ok ? "✅ 递归版汉诺塔与规则模拟校验全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface HanoiMove {
  disk: number;
  from: string;
  to: string;
}

export function solveHanoiRecursive(n: number): HanoiMove[] {
  const moves: HanoiMove[] = [];
  const hanoi = (count: number, src: string, aux: string, dst: string): void => {
    if (count <= 0) return;
    if (count === 1) {
      moves.push({ disk: 1, from: src, to: dst });
      return;
    }
    hanoi(count - 1, src, dst, aux);
    moves.push({ disk: count, from: src, to: dst });
    hanoi(count - 1, aux, src, dst);
  };
  hanoi(n, "A", "B", "C");
  return moves;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.List;

public class TowerOfHanoiRecursive {
    public static List<String> solve(int n) {
        List<String> moves = new ArrayList<>();
        hanoi(n, 'A', 'B', 'C', moves);
        return moves;
    }

    private static void hanoi(int n, char src, char aux, char dst, List<String> moves) {
        if (n <= 0) return;
        if (n == 1) {
            moves.add("1:" + src + "->" + dst);
            return;
        }
        hanoi(n - 1, src, dst, aux, moves);
        moves.add(n + ":" + src + "->" + dst);
        hanoi(n - 1, aux, src, dst, moves);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <string>
#include <vector>

void hanoiRec(int n, char src, char aux, char dst, std::vector<std::string>& moves) {
    if (n <= 0) return;
    if (n == 1) {
        moves.push_back(std::string("1:") + src + "->" + dst);
        return;
    }
    hanoiRec(n - 1, src, dst, aux, moves);
    moves.push_back(std::to_string(n) + ":" + src + "->" + dst);
    hanoiRec(n - 1, aux, src, dst, moves);
}

std::vector<std::string> solveHanoiRecursive(int n) {
    std::vector<std::string> moves;
    hanoiRec(n, 'A', 'B', 'C', moves);
    return moves;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package recursion

import "fmt"

func SolveHanoiRecursive(n int) []string {
	var moves []string
	var hanoi func(int, string, string, string)
	hanoi = func(count int, src, aux, dst string) {
		if count <= 0 {
			return
		}
		if count == 1 {
			moves = append(moves, fmt.Sprintf("1:%s->%s", src, dst))
			return
		}
		hanoi(count-1, src, dst, aux)
		moves = append(moves, fmt.Sprintf("%d:%s->%s", count, src, dst))
		hanoi(count-1, aux, src, dst)
	}
	hanoi(n, "A", "B", "C")
	return moves
}
```

</details>


点击运行，自测程序会拿真实的 3 根柱子模拟 `n = 3` 和 `n = 5` 的每一步压栈弹栈，不仅检查总步数严格等于 $2^n - 1$，还逐帧断言绝没有出现大盘压小盘的违规瞬间。

### 2、再升级成零系统递归栈的显式栈迭代版

假如面试官突然追问「不准写递归，你怎么用手写栈输出完全一样的汉诺塔移动序列？」

其实只要记住系统调用栈是**后进先出（LIFO）**就能秒解！递归版原本顺序执行三件事，分别是任务 1（`n - 1: src → aux`）、任务 2（`1: src → dst`）以及任务 3（`n - 1: aux → dst`）。既然栈是倒着弹出来的，我们在弹出一个多盘任务时，只要把这三件事**严格按逆序（先压任务 3、再压任务 2、再压任务 1）**推进显式栈，循环弹栈就会按一模一样的顺序执行！

#### 💻 显式栈迭代版汉诺塔（零系统递归栈与等价校验）

<details open>
<summary><b>Python</b></summary>

```python
def solve_hanoi_iterative(n: int) -> list[tuple[int, str, str]]:
    if n <= 0:
        return []
    moves: list[tuple[int, str, str]] = []
    # (count, disk, src, aux, dst, is_direct)
    stack: list[tuple[int, int, str, str, str, bool]] = [(n, n, "A", "B", "C", False)]
    while stack:
        count, disk, src, aux, dst, is_direct = stack.pop()
        if is_direct or count == 1:
            moves.append((disk, src, dst))
            continue
        # 按 LIFO 逆序压入三个子任务
        stack.append((count - 1, count - 1, aux, src, dst, False))
        stack.append((1, count, src, aux, dst, True))
        stack.append((count - 1, count - 1, src, dst, aux, False))
    return moves
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 用显式数组栈模拟递归调用帧：按 LIFO 逆序压入三个子任务
function solveHanoiIterative(n) {
  if (n <= 0) return [];
  const moves = [];
  // 每帧记录 { count, disk, src, aux, dst, isDirect }
  const stack = [{ count: n, disk: n, src: "A", aux: "B", dst: "C", isDirect: false }];

  while (stack.length > 0) {
    const task = stack.pop();
    if (task.isDirect || task.count === 1) {
      moves.push(task.disk + ":" + task.src + "->" + task.dst);
      continue;
    }
    // 逆序压栈：先压任务 3，再压任务 2（单盘直移），栈顶压任务 1
    stack.push({
      count: task.count - 1,
      disk: task.count - 1,
      src: task.aux,
      aux: task.src,
      dst: task.dst,
      isDirect: false,
    });
    stack.push({
      count: 1,
      disk: task.count,
      src: task.src,
      aux: task.aux,
      dst: task.dst,
      isDirect: true,
    });
    stack.push({
      count: task.count - 1,
      disk: task.count - 1,
      src: task.src,
      aux: task.dst,
      dst: task.aux,
      isDirect: false,
    });
  }
  return moves;
}

// 递归参照版用于逐项比对等价性
function refRecursive(n, src = "A", aux = "B", dst = "C", out = []) {
  if (n <= 0) return out;
  if (n === 1) {
    out.push("1:" + src + "->" + dst);
    return out;
  }
  refRecursive(n - 1, src, dst, aux, out);
  out.push(n + ":" + src + "->" + dst);
  refRecursive(n - 1, aux, src, dst, out);
  return out;
}

const iter4 = solveHanoiIterative(4);
const rec4 = refRecursive(4);
console.log("4 盘显式栈步数:", iter4.length, "前 5 步:", iter4.slice(0, 5).join(", "));

const ok =
  iter4.length === 15 &&
  JSON.stringify(iter4) === JSON.stringify(rec4) &&
  solveHanoiIterative(1).length === 1;
console.log(ok ? "✅ 显式栈迭代版与递归版逐项完全一致" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
interface HanoiTask {
  count: number;
  disk: number;
  src: string;
  aux: string;
  dst: string;
  isDirect: boolean;
}

export function solveHanoiIterative(n: number): string[] {
  if (n <= 0) return [];
  const moves: string[] = [];
  const stack: HanoiTask[] = [{ count: n, disk: n, src: "A", aux: "B", dst: "C", isDirect: false }];
  while (stack.length > 0) {
    const t = stack.pop()!;
    if (t.isDirect || t.count === 1) {
      moves.push(t.disk + ":" + t.src + "->" + t.dst);
      continue;
    }
    stack.push({ count: t.count - 1, disk: t.count - 1, src: t.aux, aux: t.src, dst: t.dst, isDirect: false });
    stack.push({ count: 1, disk: t.count, src: t.src, aux: t.aux, dst: t.dst, isDirect: true });
    stack.push({ count: t.count - 1, disk: t.count - 1, src: t.src, aux: t.dst, dst: t.aux, isDirect: false });
  }
  return moves;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

public class TowerOfHanoiIterative {
    static class Task {
        int count, disk;
        char src, aux, dst;
        boolean direct;
        Task(int c, int d, char s, char a, char t, boolean dir) {
            count = c; disk = d; src = s; aux = a; dst = t; direct = dir;
        }
    }

    public static List<String> solve(int n) {
        List<String> moves = new ArrayList<>();
        if (n <= 0) return moves;
        Deque<Task> stack = new ArrayDeque<>();
        stack.push(new Task(n, n, 'A', 'B', 'C', false));
        while (!stack.isEmpty()) {
            Task t = stack.pop();
            if (t.direct || t.count == 1) {
                moves.add(t.disk + ":" + t.src + "->" + t.dst);
                continue;
            }
            stack.push(new Task(t.count - 1, t.count - 1, t.aux, t.src, t.dst, false));
            stack.push(new Task(1, t.count, t.src, t.aux, t.dst, true));
            stack.push(new Task(t.count - 1, t.count - 1, t.src, t.dst, t.aux, false));
        }
        return moves;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <stack>
#include <string>
#include <vector>

struct HanoiTask {
    int count;
    int disk;
    char src, aux, dst;
    bool direct;
};

std::vector<std::string> solveHanoiIterative(int n) {
    std::vector<std::string> moves;
    if (n <= 0) return moves;
    std::stack<HanoiTask> st;
    st.push({n, n, 'A', 'B', 'C', false});
    while (!st.empty()) {
        HanoiTask t = st.top();
        st.pop();
        if (t.direct || t.count == 1) {
            moves.push_back(std::to_string(t.disk) + ":" + t.src + "->" + t.dst);
            continue;
        }
        st.push({t.count - 1, t.count - 1, t.aux, t.src, t.dst, false});
        st.push({1, t.count, t.src, t.aux, t.dst, true});
        st.push({t.count - 1, t.count - 1, t.src, t.dst, t.aux, false});
    }
    return moves;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package recursion

import "fmt"

type hanoiTask struct {
	count, disk   int
	src, aux, dst string
	direct        bool
}

func SolveHanoiIterative(n int) []string {
	if n <= 0 {
		return nil
	}
	var moves []string
	stack := []hanoiTask{{count: n, disk: n, src: "A", aux: "B", dst: "C"}}
	for len(stack) > 0 {
		t := stack[len(stack)-1]
		stack = stack[:len(stack)-1]
		if t.direct || t.count == 1 {
			moves = append(moves, fmt.Sprintf("%d:%s->%s", t.disk, t.src, t.dst))
			continue
		}
		stack = append(stack,
			hanoiTask{count: t.count - 1, disk: t.count - 1, src: t.aux, aux: t.src, dst: t.dst},
			hanoiTask{count: 1, disk: t.count, src: t.src, aux: t.aux, dst: t.dst, direct: true},
			hanoiTask{count: t.count - 1, disk: t.count - 1, src: t.src, aux: t.dst, dst: t.aux},
		)
	}
	return moves
}
```

</details>


运行对比输出就能看到，显式栈迭代版生成的每一步移动记录和递归版 100% 逐项吻合，而且内存全部落在充裕的堆空间里。

## 汉诺塔家族的高阶变种

围绕这三根柱子，算法研究者们还衍生出三个非常迷人的进阶变种。

第一种是**四柱汉诺塔（Reve's Puzzle / Frame-Stewart 算法）**。多给你 1 根辅助柱子，情况会发生质变！我们不再把上面 $n - 1$ 个盘当成一整块，而是挑一个最优切分点 $k$，先把顶上 $k$ 个盘借 4 根柱子挪到第 2 柱，再把剩下的 $n - k$ 个盘借剩余 3 根空柱按标准三柱汉诺塔搬到终点，随后把那 $k$ 个盘再借 4 根柱子挪回终点。多出这 1 根柱子后，64 盘的步数从恐怖的 $1.84 \times 10^{19}$ 断崖暴跌到区区 `18433` 步，复杂度降至亚指数级 $O(2^{\sqrt{2n}})$！

第二种是**相邻柱限制汉诺塔**。如果规定圆盘每次只能移动到相邻的柱子，禁止直接从 `A` 一步跨到 `C`（必须经过中间柱 `B`），那么单步搬运最大盘也要拆成两段，递推式变为 $T(n) = 3T(n - 1) + 2$，最少步数暴涨到 $3^n - 1$。

第三种是**位运算直接定位第 $k$ 步**。结合格雷码与二进制规律，哪怕面对 $n = 50$ 个盘子，你想直接查询「第 10 亿步搬的是哪块盘、从哪根柱去哪根柱」，压根不用模拟前十亿步，靠位运算在 $O(1)$ 时间内就能瞬间算出来！

## 学完汉诺塔后推荐继续学什么

吃透汉诺塔的递归拆解、指数下界和显式栈改写之后，趁着手感火热可以顺着下面三条线推进。

第一步回访 [分治算法思想](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [栈](https://algo.codefather.cn/data/linear/stack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把「双分支递归如何用手动栈逆序压栈消去」的技巧迁移到二叉树前中后序非递归遍历中，一通百通。

第二步顺势挑战同属递归分治板块的两道实战硬菜，先看 [最大子数组（分治法）](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体会合并阶段如何构造信息，再看 [平面最近点对](https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 领略几何分治之美。

第三步去站内刷两道跟决策树展开和括号嵌套手感高度契合的高频真题，推荐先做 [括号生成](https://algo.codefather.cn/problems/22-generate-parentheses?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [子集](https://algo.codefather.cn/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，再做 [字符串解码](https://algo.codefather.cn/problems/394-decode-string?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 练习显式栈处理嵌套结构。

## 配套 LeetCode 真题

- [#89 格雷编码](https://leetcode.cn/problems/gray-code/) (Medium)
- [#779 第 K 个语法符号](https://leetcode.cn/problems/k-th-symbol-in-grammar/) (Medium)
- [#22 括号生成](https://leetcode.cn/problems/generate-parentheses/) (Medium)
- [#394 字符串解码](https://leetcode.cn/problems/decode-string/) (Medium)

## 常见问题 (FAQ)

**Q: 汉诺塔移动 n 个盘子最少需要多少步，这个公式是怎么推导出来的？**

最少需要 2^n - 1 步。因为把第 n 号大盘移到目标柱前必须先花 T(n - 1) 步挪开上面 n - 1 个盘，再花 1 步搬大盘，接着花 T(n - 1) 步把 n - 1 个盘叠回大盘上方，得到递推式 T(n) = 2T(n - 1) + 1 且 T(1) = 1，两边加 1 构成等比数列立刻解得 T(n) = 2^n - 1。

**Q: 汉诺塔的时间复杂度是指数级 O(2^n)，为什么空间复杂度只是 O(n)？**

时间复杂度统计的是程序运行期间累加执行的总操作次数，而空间复杂度只看运行过程中「同一时刻占用内存的峰值」。汉诺塔递归树虽然总节点多达 2^n - 1 个，但每次执行完第一支子树递归后栈帧会立刻弹出归还内存，第二支子树复用同一片调用栈，因此最大同时活跃栈深永远不超过 n。

**Q: 如果不允许使用递归，汉诺塔有哪些非递归实现方法？**

主要有两种方法。第一种是通用「显式栈模拟」，在堆内存里建一个栈，每次弹出多盘任务后按逆序压入三个子任务，能 100% 复现递归版步骤；第二种是利用「奇偶步规律」，奇数步按固定方向（n 为奇数时 A→C→B，n 为偶数时 A→B→C）移动最小盘 1，偶数步在另两根柱子间执行唯一合法的较小盘移动。

**Q: 汉诺塔和二进制格雷码（Gray Code）之间有什么关系？**

把第 1 到第 2^n - 1 步对应的步号 k 写成二进制，k 的最低位 1 所在的位号恰好就是这一步必须移动的圆盘编号。把每个盘子的位置变化映射为格雷码里单个比特位的翻转，每走一步刚好只翻转 1 位，走遍全部 2^n 个合法状态且不重复，两者在数学上完全同构。

**Q: 如果把汉诺塔从 3 根柱子增加到 4 根柱子，最少步数会减少多少？**

减少幅度极其惊人！采用四柱 Frame-Stewart 分治策略，先借 4 柱移走顶上最优数量 k 个盘，再用剩余 3 柱移走底下 n - k 个盘，再借 4 柱复原 k 个盘。原本 64 个盘在 3 柱上需要 1.84 × 10^19 步，放到 4 柱上骤降到只需 18433 步，步数从指数级降为亚指数级 O(2^sqrt(2n))。

**Q: 写汉诺塔代码时老是把 src、aux、dst 三个参数传错顺序，有什么防错技巧？**

把函数参数顺序固定读成一句中文句子「把 n 个盘，从 src，借助 aux，搬到 dst」。写第一次递归时问自己「要把 n - 1 盘从 src 搬到哪？搬到 aux！那谁当辅助？dst！」，自然写出 (n - 1, src, dst, aux)；写第二次递归时问「要把 n - 1 盘从 aux 搬到 dst，谁当辅助？src！」，立刻写出 (n - 1, aux, src, dst)，永不出错。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
