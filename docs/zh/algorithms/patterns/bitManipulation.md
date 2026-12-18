# 位运算技巧 (Bit Manipulation)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/patterns/bitManipulation?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

位运算技巧是直接对整数的二进制 0 和 1 比特位执行与、或、异或、取反与移位操作的底层算法方法，能在 $O(1)$ 空间和单时钟周期级开销内解决成对消元、状态压缩与高效位计数问题。

操作系统权限位掩码、分布式雪花 ID 拼装、Redis 位图签到统计以及 HashMap 哈希槽位定位，底层全都重度依赖位运算。

初学者最先要吃透的四把核心钥匙是「异或成对归零」「`n & (n - 1)` 消最低位 1」「`n & (-n)` 提取最低位 1」以及「用单个比特压缩开关状态」，记住这四条就能看穿九成位运算考题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 高频面试模式 | `O(1) / O(n)` | `O(1)` | `O(1) / O(n)` |

![位运算技巧 Whiteboard Diagram](../../../../assets/whiteboard/bitManipulation-zh.jpg)

## 把 8 个开关焊在同一块面板上

鱼皮给 [编程导航](https://www.codefather.cn) 后台设计权限中心，每位用户都需要记录 8 项独立权限开关，比如能不能发帖、能不能删评、能不能置顶、能不能导出报表。

如果按常规思路把 8 项开关存成一个 32 位整型数组，哪怕每项只存 `0` 或 `1`，光记录 8 个状态就要吃掉 `8 × 4 = 32` 个字节。要是网站上有几千万活跃用户，内存和数据库存储瞬间多出几个 GB 的开销。

其实把思路换一换，想象墙上有一块只有 1 个字节（8 个二进制比特位）的微型开关面板，每 1 个比特位对应一项权限，`1` 代表开启、`0` 代表关闭。原本占 32 字节的数组直接压缩成 1 个字节，内存瞬间直降 32 倍！

![位图用单个比特压缩状态与普通数组内存对比](../../../../assets/whiteboard/array-bitset-zh.jpg)

在计算机底层，CPU 里的算术逻辑单元天生就是靠二进制门电路干活的。**位运算（Bit Manipulation）**就是跳过高级容器封装，直接操作这些 `0` 和 `1`，往往一条 CPU 指令、1 个时钟周期就能出结果，速度比乘除法和哈希查找快得多。

## 六大基础操作符与四大面试绝技

在上手解题之前，先把六种最常用的位运算符和它们的日常语义理顺，一眼就能对应上。

![n = 12 (1100) 执行 n & (n - 1) 抹去最低位 1 与 n & (-n) 补码抠出 lowbit 逐位对齐示意](../../../../assets/whiteboard/bitManipulation-kernighan-lowbit-zh.jpg)

| 运算符 | 名称与核心规则 | 常用实战写法 | 常见用途 |
| --- | --- | --- | --- |
| `&` | 按位与（两位全 1 才为 1） | `x & 1` 判奇偶、`mask & (1 << k)` 查权限 | 掩码过滤、清零指定位、高速取模 |
| `\|` | 按位或（有 1 即为 1） | `mask \| (1 << k)` 打开第 `k` 位开关 | 授予权限、合并两个状态集合 |
| `^` | 按位异或（不同为 1，相同为 0） | `a ^ a = 0`、`a ^ 0 = a` | 成对抵消、无进位加法、翻转指定位 |
| `~` | 按位取反（0 变 1，1 变 0） | `mask & ~(1 << k)` 关闭第 `k` 位开关 | 构造反向掩码清除特定位 |
| `<<` | 左移（高位丢弃，低位补 0） | `1 << k` 生成第 `k` 位掩码 | 快速乘以 $2^k$、拼接位段 |
| `>>` / `>>>` | 算术右移（补符号位）/ 逻辑右移（补 0） | `(mask >> k) & 1` 读取第 `k` 位 | 快速除以 $2^k$、无符号逐位扫描 |

真正让位运算在面试里闪闪发光的，是下面四套几乎逢考必出的核心绝技。

第一套绝技是**异或成对抵消**。因为异或同时满足交换律、结合律以及 `a ^ a = 0`、`a ^ 0 = a`，把数组 `[4, 1, 2, 1, 2]` 里的所有数字一口气全异或起来，成对出现的 `1 ^ 1` 和 `2 ^ 2` 会自动抵消归零，只留下孤零零的 `4`。原本需要哈希表 $O(n)$ 空间去重的「只出现一次的数字（LC 136）」，瞬间压到 $O(1)$ 空间！

第二套绝技是 **Brian Kernighan 消最低位 1**，公式只有短短几个字符 `n & (n - 1)`。为什么把 `n` 和 `n - 1` 做按位与，就能精准抹掉二进制里最右边那个 `1` 呢？拿 `n = 12`（二进制 `1100`）手算一遍就彻底明白了。

| 步骤 | 当前十进制 `n` | 二进制 `n` | 二进制 `n - 1` | 执行 `n & (n - 1)` 结果 | 累计消掉的 1 的个数 |
| --- | --- | --- | --- | --- | --- |
| 第 1 步 | `12` | `1100` | `1011` | `1000`（`8`） | `1` |
| 第 2 步 | `8` | `1000` | `0111` | `0000`（`0`） | `2`（结束） |

减 1 的借位会把最右边的 `1` 变成 `0`，并把它右边所有 `0` 全变成 `1`，而左边高位纹丝不动。于是两者一做 `&`，正好把最右边那一位 `1` 连同尾巴清得干干净净！这套绝技一口气能解两道经典题，循环统计 `1` 的个数（汉明重量 LC 191，有几个 1 就只循环几次），以及一行代码 `n > 0 && (n & (n - 1)) === 0` 判断一个数是不是 2 的幂（LC 231，因为 2 的幂二进制里恰好只有 1 个 `1`）。

第三套绝技是 **Lowbit 提取最低位 1**，公式是 `n & (-n)`。计算机用二进制补码表示负数，`-n` 在底层严格等于按位取反再加 1（`~n + 1`）。拿 `n = 12`（`...00001100`）算一下，`~n` 是 `...11110011`，加 1 得到 `-n = ...11110100`，再和 `n` 做按位与，除了最右边那个 `1` 之外全部归零，精准抠出 `00000100`（即 `4`）！这个神奇的 `lowbit` 既是 [树状数组](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 向上跳跃更新的灵魂，也是分组异或解 LC 260 的关键分水岭。

第四套绝技是**位掩码（Bitmask）状态压缩**。当集合里最多只有 15 到 20 个元素时，直接用一个普通整数的二进制位来表示「哪些元素被选中了」，整数从 `0` 遍历到 `(1 << n) - 1` 就能无递归枚举全部 $2^n$ 个子集，更是进阶动态规划 [状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 的基石。

**记牢异或消元、`n & (n - 1)` 消最低位 1、`n & (-n)` 取最低位 1 和 `1 << k` 位掩码，你就握住了位运算世界的四把万能钥匙。**

## 真实工程里位运算都在干什么

别把位运算当成晦涩的炫技魔术，打开任何一套主流操作系统、分布式中间件或数据库源码，里面到处都是它的身影。

![64 位 Snowflake 雪花 ID 通过左移与按位或无锁拼装时间戳、机器号与序列号](../../../../assets/whiteboard/bitManipulation-snowflake-zh.jpg)

最日常的例子就是 Unix/Linux 文件权限与后端 RBAC 位掩码。大家在终端敲过的 `chmod 755`，其实拆成二进制就是读 `4 (100)`、写 `2 (010)`、执行 `1 (001)` 的按位或组合。高并发微服务里的功能灰度开关和用户身份标签也常打包成一个 64 位整数存在 Redis 里，鉴权时只需一条 `(userMask & NEED_PERM) === NEED_PERM`，零对象分配且纳秒级完成。

在分布式高并发系统里，大名鼎鼎的 Twitter Snowflake（雪花算法）全局唯一 ID 生成器就是靠位移和按位或拼出来的。像 [面试鸭](https://www.mianshiya.com) 和大型电商订单系统每天生成海量分布式 ID，雪花算法把 1 位符号位、41 位毫秒时间戳、10 位机器编号和 12 位毫秒内序列号，用 `(timestamp << 22) | (workerId << 12) | seq` 无缝焊进一个 64 位长整数里，既天然按时间递增方便 MySQL B+ 树索引顺序写入，又不需要中心发号器抢锁。

到了海量数据去重与用户统计场景，Redis Bitmap（位图）和 [布隆过滤器](https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 把单个比特的空间压缩发挥到了极致。统计 1 亿名用户今天有没有签到，用普通哈希集合存用户 ID 要耗费好几个 GB，换成位图每人只占 1 bit，整整 1 亿人只要约 `12 MB` 内存，还能直接用 `BITOP AND` 一秒算出连续七天全勤的忠实用户数！网络协议栈计算 IPv4 网段路由（`ip & netmask`）底层同样是按位与。

Java 开发者非常熟悉的 `HashMap` 源码里也藏着两处位运算神技。为了把昂贵的取模运算 `hash % capacity` 替换成单周期的 `hash & (capacity - 1)`，`HashMap` 强制把桶数组容量始终保持为 2 的整数次幂；同时计算扰动哈希时执行 `h ^ (h >>> 16)`，把高 16 位特征混进低 16 位，大幅压低哈希碰撞概率。

## 位运算与常规容器的取舍和跨语言暗坑

实际写项目时千万别为了炫技把简单业务全写成位运算。如果需求只是十几个常规业务状态、并且团队多人频繁增删字段，用清晰的布尔字段或枚举集合可读性更高；只有当系统面临极高并发鉴权、千万级用户位图压缩、底层协议解析或者面试明确要求 $O(1)$ 空间时，位运算的价值才会彻底爆发。

跨语言写位运算时有两处极容易踩中的底层暗坑一定要提前防备。

第一个暗坑是运算符优先级。在几乎所有主流语言（JS、TS、Java、C++、Go、Python）里，按位与 `&`、按位或 `|`、按位异或 `^` 的优先级都低于比较运算符 `===` 和 `!=`！如果你图省事写成 `if (n & 1 === 0)`，编译器会先算 `1 === 0` 得到 `false`，再拿 `n & false`，结果全错！养成习惯，**只要出现位运算表达式，一律老老实实套上圆括号 `(n & 1) === 0`**。

第二个暗坑是算术右移 `>>` 与逻辑右移 `>>>`，以及 JavaScript 的 32 位位运算截断。对负数不断做算术右移 `>>` 时，高位会一直补符号位 `1`，最终卡死在 `-1` 引发死循环，扫描无符号 32 位二进制时记得用 `>>>`。同时 JavaScript 的数字虽然是 64 位浮点，但普通位运算符会先强制截断成 32 位有符号整数，处理超过 31 位的雪花 ID 或大位掩码时必须改用 `BigInt`。

## 动手实现位运算工具箱与分组异或进阶

接下来我们通过两段可运行的六语言实验台，把日常高频基础操作和经典的分组异或难题一网打尽。

### 1、基础位运算高频工具箱

第一份代码汇总了异或找唯一数（LC 136）、`n & (n - 1)` 统计 1 的个数（LC 191）、判断 2 的幂（LC 231）、提取 `lowbit` 以及权限位掩码增删查五项实用方法，在 JavaScript 标签页点击「运行代码」即可逐项验证。

#### 💻 位运算高频工具箱（异或、消 1、lowbit 与权限掩码）

<details open>
<summary><b>Python</b></summary>

```python
def single_number(nums: list[int]) -> int:
    ans = 0
    for x in nums:
        ans ^= x
    return ans

def hamming_weight(n: int) -> int:
    count = 0
    x = n & 0xFFFFFFFF  # 约束为 32 位无符号整数
    while x:
        x &= x - 1
        count += 1
    return count

def is_power_of_two(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0

def lowbit(n: int) -> int:
    return n & -n
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 1. 异或找只出现一次的数字（LC 136）
function singleNumber(nums) {
  let ans = 0;
  for (const x of nums) ans ^= x;
  return ans;
}

// 2. Brian Kernighan n & (n - 1) 统计 1 的个数（LC 191）
function hammingWeight(n) {
  let count = 0;
  let x = n >>> 0; // 转为无符号 32 位，防止负数死循环
  while (x !== 0) {
    x &= x - 1;
    count++;
  }
  return count;
}

// 3. O(1) 判断 2 的幂（LC 231）
function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}

// 4. Lowbit 提取最低位 1 的权值
function lowbit(n) {
  return n & -n;
}

// 5. RBAC 权限位掩码演示（1 << k）
const READ = 1 << 0;  // 001 (1)
const WRITE = 1 << 1; // 010 (2)
const ADMIN = 1 << 2; // 100 (4)
let perm = 0;
perm |= READ | WRITE;            // 授予读 + 写权限
const canWrite = (perm & WRITE) !== 0;
perm &= ~WRITE;                  // 撤销写权限
const canWriteAfter = (perm & WRITE) !== 0;

// 运行全套自测
const ok =
  singleNumber([4, 1, 2, 1, 2]) === 4 &&
  hammingWeight(12) === 2 &&
  hammingWeight(11) === 3 &&
  isPowerOfTwo(16) === true &&
  isPowerOfTwo(0) === false &&
  lowbit(12) === 4 &&
  canWrite === true &&
  canWriteAfter === false;
console.log("唯一数:", singleNumber([4, 1, 2, 1, 2]), "| 12 的 1 位数:", hammingWeight(12), "| lowbit(12):", lowbit(12));
console.log(ok ? "✅ 位运算高频工具箱自测全部通过" : "❌ 请检查位运算掩码逻辑");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function singleNumber(nums: number[]): number {
  let ans = 0;
  for (const x of nums) ans ^= x;
  return ans;
}

export function hammingWeight(n: number): number {
  let count = 0;
  let x = n >>> 0;
  while (x !== 0) {
    x &= x - 1;
    count++;
  }
  return count;
}

export function isPowerOfTwo(n: number): boolean {
  return n > 0 && (n & (n - 1)) === 0;
}

export function lowbit(n: number): number {
  return n & -n;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class BitEssentials {
    public static int singleNumber(int[] nums) {
        int ans = 0;
        for (int x : nums) ans ^= x;
        return ans;
    }

    public static int hammingWeight(int n) {
        int count = 0;
        while (n != 0) {
            n &= (n - 1);
            count++;
        }
        return count;
    }

    public static boolean isPowerOfTwo(int n) {
        return n > 0 && (n & (n - 1)) == 0;
    }

    public static int lowbit(int n) {
        return n & -n;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdint>
#include <vector>

int singleNumber(const std::vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}

int hammingWeight(uint32_t n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1);
        ++count;
    }
    return count;
}

bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

uint32_t lowbit(uint32_t n) {
    return n & (~n + 1);
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SingleNumber(nums []int) int {
	ans := 0
	for _, x := range nums {
		ans ^= x
	}
	return ans
}

func HammingWeight(n uint32) int {
	count := 0
	for n != 0 {
		n &= n - 1
		count++
	}
	return count
}

func IsPowerOfTwo(n int) bool {
	return n > 0 && (n&(n-1)) == 0
}

func Lowbit(n int) int {
	return n & -n
}
```

</details>


### 2、进阶实战分组异或找两个唯一数（LC 260）

如果面试官把 LC 136 升级成「数组里恰好有两个数字只出现一次，其余数字都成对出现，依然要求 $O(n)$ 时间和 $O(1)$ 空间找出来」（LeetCode 260），该怎么破？

把全部数字异或起来，结果是 `xorAll = a ^ b`。因为 `a` 和 `b` 不相等，`xorAll` 至少有一位是 `1`，说明 `a` 和 `b` 在那一位上必定一个为 `0`、一个为 `1`！立刻祭出我们的第三把钥匙 `diffBit = xorAll & -xorAll` 抠出最低位的那个 `1`，按 `(x & diffBit) === 0` 把原数组所有数字分成两组。神奇的事情发生了，成对出现的相同数字必然被分进同一组互相抵消，而 `a` 和 `b` 被精准拆散在两组里，各自异或就能一举揪出两个答案！

#### 💻 进阶分组异或解两唯一数（LC 260）与位掩码子集

<details open>
<summary><b>Python</b></summary>

```python
def single_number_two(nums: list[int]) -> list[int]:
    xor_all = 0
    for x in nums:
        xor_all ^= x

    diff_bit = xor_all & -xor_all
    a, b = 0, 0
    for x in nums:
        if (x & diff_bit) == 0:
            a ^= x
        else:
            b ^= x
    return sorted([a, b])
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function singleNumberTwo(nums) {
  let xorAll = 0;
  for (const x of nums) xorAll ^= x;

  // 提取最低位的不同比特：a 和 b 在该位上必为一 0 一 1
  const diffBit = xorAll & -xorAll;
  let a = 0;
  let b = 0;
  for (const x of nums) {
    if ((x & diffBit) === 0) a ^= x;
    else b ^= x;
  }
  return a < b ? [a, b] : [b, a];
}

// 位掩码无递归枚举全部子集（LC 78 思路）
function subsetsByBitmask(nums) {
  const n = nums.length;
  const res = [];
  for (let mask = 0; mask < (1 << n); mask++) {
    const sub = [];
    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) !== 0) sub.push(nums[i]);
    }
    res.push(sub);
  }
  return res;
}

// 运行自测
const pair = singleNumberTwo([1, 2, 1, 3, 2, 5]);
const subs = subsetsByBitmask([1, 2, 3]);
console.log("两个唯一数:", JSON.stringify(pair), "| 子集总数:", subs.length);
const ok = JSON.stringify(pair) === "[3,5]" && subs.length === 8;
console.log(ok ? "✅ 分组异或与位掩码子集自测通过" : "❌ 请检查分组位与掩码判断");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export function singleNumberTwo(nums: number[]): [number, number] {
  let xorAll = 0;
  for (const x of nums) xorAll ^= x;

  const diffBit = xorAll & -xorAll;
  let a = 0;
  let b = 0;
  for (const x of nums) {
    if ((x & diffBit) === 0) a ^= x;
    else b ^= x;
  }
  return a < b ? [a, b] : [b, a];
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SingleNumberIII {
    public static int[] singleNumber(int[] nums) {
        int xorAll = 0;
        for (int x : nums) xorAll ^= x;

        // 防止 xorAll 为 Integer.MIN_VALUE 时 -xorAll 溢出，用按位与直接取最低位 1
        int diffBit = xorAll == Integer.MIN_VALUE ? xorAll : (xorAll & -xorAll);
        int a = 0, b = 0;
        for (int x : nums) {
            if ((x & diffBit) == 0) a ^= x;
            else b ^= x;
        }
        return a < b ? new int[]{a, b} : new int[]{b, a};
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <cstdint>
#include <vector>

std::vector<int> singleNumber(const std::vector<int>& nums) {
    uint32_t xorAll = 0;
    for (int x : nums) xorAll ^= static_cast<uint32_t>(x);

    uint32_t diffBit = xorAll & (~xorAll + 1);
    int a = 0, b = 0;
    for (int x : nums) {
        if ((static_cast<uint32_t>(x) & diffBit) == 0) a ^= x;
        else b ^= x;
    }
    return a < b ? std::vector<int>{a, b} : std::vector<int>{b, a};
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package patterns

func SingleNumberTwo(nums []int) []int {
	xorAll := 0
	for _, x := range nums {
		xorAll ^= x
	}
	diffBit := xorAll & -xorAll
	a, b := 0, 0
	for _, x := range nums {
		if (x & diffBit) == 0 {
			a ^= x
		} else {
			b ^= x
		}
	}
	if a > b {
		return []int{b, a}
	}
	return []int{a, b}
}
```

</details>


## 常见位运算变种与下一步路线

把基础四把钥匙和分组异或吃透后，还有四块高阶内容直接建立在位运算肩膀上。

第一块是 [快速幂（二进制幂）](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。计算 $x^n$ 时按指数 $n$ 的二进制位拆解，判断 `(n & 1) === 1` 决定是否乘入结果并不断右移 `n >>= 1`，把 $O(n)$ 连乘降成 $O(\log n)$。

第二块是 [树状数组（Fenwick Tree）](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。短短十行代码就能支持 $O(\log n)$ 单点修改与前缀和查询，核心下标跳跃 `i += i & -i` 和 `i -= i & -i` 靠的正是 `lowbit`。

第三块是 [状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。在旅行商问题（TSP）和任务分配里，用一个整数位掩码压缩表示「哪些节点已经访问过」，让集合状态直接充当动态规划数组下标。

第四块是不用加减号实现加法。两数相加拆成「无进位和 `a ^ b`」与「进位 `(a & b) << 1`」，循环迭代直到进位变成 `0`，这正是 CPU 底层全加器电路的软件再现。

接下来建议沿着这条路线向上进阶。去探索位运算在高级结构和动态规划里的真正威力，包括 [树状数组](https://algo.codefather.cn/data/tree/binary-indexed-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[布隆过滤器](https://algo.codefather.cn/data/hash/bloomFilter?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)、[快速幂](https://algo.codefather.cn/algorithms/number-theory/fastPower?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [状态压缩 DP](https://algo.codefather.cn/algorithms/dp/bitmaskDp?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)。刷题方面，立刻打开站内精讲练手 [只出现一次的数字](https://algo.codefather.cn/problems/136-single-number?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和用位掩码同样能轻松枚举的 [子集](https://algo.codefather.cn/problems/78-subsets?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把二进制直觉彻底变成自己的底牌。

## 配套 LeetCode 真题

- [#136 只出现一次的数字](https://leetcode.cn/problems/single-number/) (Easy)
- [#191 位 1 的个数](https://leetcode.cn/problems/number-of-1-bits/) (Easy)
- [#338 比特位计数](https://leetcode.cn/problems/counting-bits/) (Easy)
- [#231 2 的幂](https://leetcode.cn/problems/power-of-two/) (Easy)
- [#260 只出现一次的数字 III](https://leetcode.cn/problems/single-number-iii/) (Medium)

## 常见问题 (FAQ)

**Q: 为什么 n & (-n) 能够精准提取出二进制里最低位那个 1 代表的数值？**

现代计算机采用补码存储有符号整数，数学上 -n 等于把 n 的所有二进制位按位取反再加 1（~n + 1）。假设 n 最右边的 1 在第 k 位、右边全是 0，取反后第 k 位变成 0、右边全变成 1；再加 1 产生连续进位，刚好把右边全变回 0、第 k 位进成 1，而第 k 位往左的高位依然保持取反状态。此时和原数 n 按位与，第 k 位左右全部清零，只留下孤零零的第 k 位 1（即 2^k）。

**Q: 用异或交换两个变量（a ^= b; b ^= a; a ^= b）在面试和工程里推荐写吗？**

懂原理可以，但不推荐在真实工程里盲目炫技。第一，如果 a 和 b 指向同一块内存地址（例如数组原地交换 arr[i] 与 arr[j] 且 i === j），异或交换会把那个数字直接清零酿成严重 Bug；第二，现代编译器对普通临时变量交换早就优化成寄存器指令，性能一样快且可读性好得多。

**Q: 怎么用位运算一步判断两个 32 位整数是不是异号（一正一负）？**

直接判断 (a ^ b) < 0 即可。因为有符号整数的最高位是符号位（正数为 0，负数为 1），两数异号时符号位一 0 一 1 异或必为 1（结果小于 0），同号时符号位相同异或必为 0（结果大于等于 0）。注意 0 的符号位也是 0，如果业务要求严格区分正负和 0 需额外判 0。

**Q: 比特位计数（LC 338）要求 O(n) 算出 0 到 n 每个数字二进制里 1 的个数，怎么用位运算递推？**

配合动态规划有两种极其优雅的一行递推。第一种用消除最低位 1：dp[i] = dp[i & (i - 1)] + 1，因为 i & (i - 1) 严格比 i 小且刚好少了一个 1；第二种用右移一位：dp[i] = dp[i >> 1] + (i & 1)，把最低位单独拿出来算。两种都能在线性 O(n) 时间内填完整张表。

**Q: 为什么 Java 的 HashMap 要求底层数组容量必须是 2 的幂？**

当容量 M 是 2 的幂时，M - 1 的二进制刚好全是一串连续的 1（例如 16 - 1 = 15 = 1111₂）。此时取模运算 hash % M 在数学上严格等价于 hash & (M - 1)，直接把昂贵的整数除法指令替换成单周期按位与指令，在高频哈希读写里能显著压低 CPU 开销。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
