# 平面最近点对 (Closest Pair of Points)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

平面最近点对（Closest Pair of Points）是计算几何里用分治法找出二维平面 n 个点中欧氏距离最小一对点的经典算法。它先把点集按横坐标一分为二分别求解左右最小距离 d，再只检查跨越中线、宽度为 2d 的竖直窄带。

它最惊艳的几何洞察在于鸽巢原理证明，按纵坐标排好序的窄带里每个点最多只需向后比较 7 个邻居，配合自底向上归并纵坐标就能把 O(n²) 暴力枚举稳稳压到严格 O(n log n) 时间与 O(n) 空间。

航空雷达防撞预警、外卖打车 LBS 过密网点排查、游戏物理引擎宽阶段碰撞检测以及芯片 PCB 布线安全间距校验都在借鉴这套空间分治思路。新手学习这一节务必记住「中线窄带 8 格鸽巢上界」这把钥匙，它能让你彻底明白内层看似双重的循环为什么实际只有常数开销。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 递归与分治 | `O(n log n)` | `O(n)` | `O(n log n)` |

![平面最近点对 Whiteboard Diagram](../../../../assets/whiteboard/closestPair-zh.jpg)

## 从雷达防撞看懂二维最近点对

想象鱼皮正在开发一套空管雷达防撞预警面板，或者在地图上标出了全城 10 万家合作门店的二维坐标 `(x, y)`，系统需要毫秒级找出距离最近的一对点，第一时间发出碰撞预警或过密提醒。

如果用最直观的双重循环把任意两点都拉尺子算一遍欧氏距离，10 万个点要做将近 50 亿次距离计算（$O(n^2)$），等算完一帧，飞机早就擦肩而过了。

也许你会立刻联想到一维数轴的做法。如果所有点都躺在同一条直线上，只要花 $O(n \log n)$ 按坐标排个序，最近的两个点必然紧挨着成为邻居，扫一趟就收工了。

可惜一升到二维平面，这招就失灵了。两个点横坐标 `x` 挨得极近，纵坐标 `y` 可能隔着十万八千里；反过来，横坐标中间隔着好几十个点的两个坐标，在二维平面上却可能贴得最近。要攻破二维空间，必须祭出 [分治算法思想](https://algo.codefather.cn/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 最漂亮的几何范例。

## 按横坐标切分与中线窄带过滤

我们把全部 $n$ 个点预先按横坐标 `x` 从小到大排好序，然后像切蛋糕一样沿着中位数横坐标 $x_{\text{mid}}$ 画一条竖直中线，把平面劈成点数相等的左半平面 $P_L$ 和右半平面 $P_R$。

跟上一节最大子数组如出一辙，全局最近点对只可能落在三个地方。

1. 两个点全都落在左半平面 $P_L$ 内，递归求出最小距离 $d_L$。
2. 两个点全都落在右半平面 $P_R$ 内，递归求出最小距离 $d_R$。
3. 一个点在左边、另一个点在右边，恰好跨越了中线 $x = x_{\text{mid}}$。

令当前左右两半里更近的距离为 $d = \min(d_L, d_R)$。现在重点来了，我们只关心跨中线有没有比 $d$ **更近**的点对！

凡是距离严格小于 $d$ 的跨线点对，两个点到中线 $x = x_{\text{mid}}$ 的水平距离都绝不可能超过 $d$，必然双双满足 $|x - x_{\text{mid}}| < d$。也就是说，离中线太远的绝大多数点可以直接扔掉不看，我们只需把落在这条**总宽 $2d$ 的竖直窄带（Strip）**里的候选点挑出来。

接下来把窄带里的点按纵坐标 `y` 从小到大排好序，依次枚举每个点 $p_i$，向后检查纵坐标更靠上的点 $p_j$，一旦发现垂直高度差 $p_j.y - p_i.y \ge d$，后面的点只会更高更远，直接 `break` 停手！

## 为什么窄带里每个点最多只需查 7 个邻居

看到上面那个两层 `for` 循环，几乎每个同学心里都会咯噔一下。万一所有点全都挤在这条窄带里，内层循环岂不是又退化成 $O(n^2)$ 了吗？

![宽 2d 高 d 矩形切为 8 个边长 d/2 小方格的鸽巢原理证明](../../../../assets/whiteboard/closestPair-strip-8box-zh.jpg)

接下来就是算法史上最令人拍案叫绝的**八格鸽巢证明**！

盯紧窄带里按纵坐标升序排好后的任意一个基准点 $p_i = (x_i, y_i)$。哪些在它后面（$y_j \ge y_i$）的点有可能让距离小于 $d$？它们的纵坐标必须落在 $[y_i, y_i + d)$，横坐标必须落在 $[x_{\text{mid}} - d, x_{\text{mid}} + d]$。

把这片候选区域画出来，正好是一块**宽 $2d$、高 $d$ 的矩形**，中间被竖直中线 $x = x_{\text{mid}}$ 劈成左右两块 $d \times d$ 的正方形。现在我们把左右两块正方形各自横竖对半分，整块矩形被整齐切成了 **8 个边长为 $\frac{d}{2} \times \frac{d}{2}$ 的小方格**。

掏出勾股定理算一下任意一个小方格内部最远两点的距离（也就是小方格的对角线长度）。

$$\text{小方格对角线} = \sqrt{\left(\frac{d}{2}\right)^2 + \left(\frac{d}{2}\right)^2} = \frac{\sqrt{2}}{2}\, d \approx 0.707\, d < d$$

奇迹就在这一秒诞生！

假设左半边的某一个小方格里同时落进了 2 个点，既然它们都在左半平面里，那它们俩的距离就必须至少为 $d_L \ge d$；可它们却挤在一条对角线只有 $0.707 d$ 的小方格里，距离绝不可能达到 $d$，直接引发矛盾！右半边的 4 个小方格完全同理。

因此这 8 个小方格里**每一个最多只能塞进 1 个点**！整个 $2d \times d$ 矩形内总共最多只能容纳 8 个点，扣掉基准点 $p_i$ 自己，后面纵坐标落在 $[y_i, y_i + d)$ 内的候选邻居**严格不超过 7 个**（采用更紧致的 6 格剖分甚至能证明最多只需查 6 个，哪怕存在边界重合点，常数上界依然死死锁在 7 以内）。

**正因为每个点最多只往后看常数个邻居，整条窄带的合并扫描无论装进多少点，总耗时永远是严格线性的 $O(n)$！**

## 用归并纵坐标把复杂度再砍一层对数

别急着收工，这里藏着一道把 $O(n \log^2 n)$ 和真正 $O(n \log n)$ 区分开的经典面试追问。

![递归回溯时原地双指针按 y 归并消除内层排序实现严格 O(n log n)](../../../../assets/whiteboard/closestPair-y-merge-zh.jpg)

如果在每一层递归合并窄带时，你顺手调用一次语言内置排序 `strip.sort((a, b) => a.y - b.y)`，那么单层合并耗时就变成了 $O(n \log n)$，整棵递归树跑完总时间是 $O(n \log^2 n)$。虽然日常几万点已经飞快，但离理论最优还差了一层 $\log n$。

怎么干掉这多余的一层排序？把 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 直接揉进分治递归里！

我们在递归触底（区间点数 $\le 3$）暴力算完最小距离后，顺手把这三四个点按 `y` 坐标排好序。往回弹栈合并时，左半段 `[left..mid]` 和右半段 `[mid+1..right]` 各自已经按 `y` 排得整整齐齐，我们只需花 $O(n)$ 做一趟双指针拉链归并，就能让整个区间 `[left..right]` 保持按 `y` 升序！再从中线性挑出满足 $|x - x_{\text{mid}}| < d$ 的点放进窄带，窄带天然就是按 `y` 有序的，彻底省掉了 `strip.sort`！

此时递推式精准落回 $T(n) = 2T(n / 2) + O(n)$，按主定理锁定严格 $O(n \log n)$！

还有一个极其省时的数值小技巧。循环内部比较距离时全程比较**距离的平方** `dx * dx + dy * dy`，彻底跳过昂贵的开平方 `sqrt` 运算，等到整个算法结束准备返回最终答案前再做唯一一次开方。

| 实现方案 | 时间复杂度 | 空间复杂度 | 窄带处理方式 | 适用场合 |
| --- | --- | --- | --- | --- |
| 暴力两两枚举 | $O(n^2)$ | $O(1)$ | 无 | 点数 $n \le 2000$ 或用于分治对拍校验 |
| 窄带局部排序分治 | $O(n \log^2 n)$ | $O(n)$ | 每层对窄带调 `sort` | 面试快速手写，代码极短不易出错 |
| 归并纵坐标分治 | $O(n \log n)$ | $O(n)$ | 递归返回时 $O(n)$ 双指针归并 `y` | 理论最优，大点集与竞赛标准解法 |
| 扫描线 + 平衡树 | $O(n \log n)$ | $O(n)$ | 按 `x` 滑动窗维持 `y` 有序集合 | 适合流式坐标或擅长使用 `std::set` 的开发者 |

## 手算六点平面分治完整过程

我们拿 6 个坐标点 `[(2, 3), (12, 30), (40, 50), (5, 1), (12, 10), (3, 4)]` 完整走一遍分治流程，看看左右求极值与窄带过滤是怎么配合的。

1. **按 `x` 坐标预排序**，得到 `[(2, 3), (3, 4), (5, 1), (12, 10), (12, 30), (40, 50)]`，中点落在下标 `2`，中线为 $x_{\text{mid}} = 5$。
2. **求解左半平面 3 点**，检查 `[(2, 3), (3, 4), (5, 1)]` 里的 3 对距离，`(2, 3)` 与 `(3, 4)` 距离平方为 $1^2 + 1^2 = 2$，因此 $d_L = \sqrt{2} \approx 1.414$。
3. **求解右半平面 3 点**，检查 `[(12, 10), (12, 30), (40, 50)]`，其中 `(12, 10)` 与 `(12, 30)` 距离最小，得 $d_R = 20$。
4. **合成当前上界**，取 $d = \min(1.414, 20) = 1.414$，距离平方上界为 `2`。
5. **过滤中线窄带**，检查每个点是否满足 $|x - 5| < 1.414$（横坐标需落在 `3.586` 到 `6.414` 之间）。整个平面里只有 `(5, 1)` 这 1 个点掉进窄带，配不成跨线点对，安全保住全局最小距离 $\sqrt{2} \approx 1.414$！

再设想一组更具戏剧性的跨线反超样例，左半有 `(0, 0)` 与 `(4.8, 5)`（$d_L \approx 6.93$），右半有 `(5.2, 5.1)` 与 `(10, 0)`（$d_R \approx 7.01$）。左右单看都很远，可中线 $x = 5$ 窄带立刻把 `(4.8, 5)` 和 `(5.2, 5.1)` 同时收入囊中，瞬间捕捉到跨线最短距离 $\sqrt{0.4^2 + 0.1^2} \approx 0.412$！

## 真实工程里的四个最近点对战场

这套二维空间分治并不只待在算法书的几何章节里，它在四个硬核工程领域都有直接身影。

第一个战场是**航空管制雷达与自动驾驶障碍物碰撞预警**。雷达或激光雷达每一帧都会扫出成千上万个移动目标坐标，系统必须第一时间发现间距低于安全红线的目标对。把 $O(n^2)$ 压到 $O(n \log n)$ 让高刷新率下的实时碰撞预警成为可能。

第二个战场是**地理信息系统（GIS）与外卖打车 LBS 选址冲突检测**。比如连锁品牌在地图上导入十万家加盟店经纬度，需要快速排查是否存在违反「区域保护距离」的过密重叠门店；或者网约车平台在高密区域做近邻聚类分析，空间切分与窄带过滤思路都在底层发光发热。

第三个战场是**游戏物理引擎的宽阶段碰撞检测（Broad-phase）**。同屏几千颗子弹和角色单位如果两两算包围盒碰撞，帧率立刻掉成个位数。引擎在精确几何求交之前，会先按坐标轴排序、空间划分或扫描线快速排除绝大部分远距对象，只对极少数紧邻候选做精细计算。

第四个战场是**芯片设计与 PCB 电路板电气间距检查（DRC）**。一块现代集成电路上布满上百万个焊盘与引脚坐标，设计规则校验工具必须在几秒内扫描出任意两个违背最小安全铜箔间距的焊盘，防止流片后发生短路击穿。

## 分治法、扫描线和空间网格怎么选

工程里拿到一个「找最近点对或近邻查询」的需求时，容易在三种方案之间犹豫。

如果数据是**一次性静态给定且分布高度不均匀**（可能既有稀疏郊区又有极度密集市中心），$O(n \log n)$ 分治法和按 `x` 轴推进的扫描线平衡树法表现最稳健，完全不需要人工猜网格尺寸，最坏复杂度也有严格数学保证。

如果业务要求**频繁动态插入、删除点或实时查某个点的最近 K 个邻居**，静态分治每次重算就不划算了，这时通常会转向 KD-Tree、四叉树或者基于已知最小距离哈希的随机空间网格（Rabin 随机网格算法在期望意义下甚至可以达到线性 $O(n)$）。

另外计算几何里经常把「平面最近点对」和 [Graham Scan 凸包算法](https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 放在一起考，记住这对互补搭档就行，找**最近点对**靠空间分治，找**最远点对**则先求凸包再用旋转卡壳扫描凸包顶点。

## 动手实现暴力对拍分治版与严格对数线性归并版

下面两份代码工坊带你先易后难彻底吃透实现细节。第一版写出结构最直观的窄带排序分治版，并自带 $O(n^2)$ 暴力参照实现做交叉验证；第二版彻底拿掉每层 `sort`，用自底向上归并 `y` 坐标实现教科书级严格 $O(n \log n)$。

### 1、先写清晰直观的窄带排序分治版与暴力对拍

下面这份实现采用距离平方避免内层重复开方，同时专门测试了普通点集、跨中线反超点集、完全重合点（距离为 `0`）以及垂直共线点集四种边界情况。

#### 💻 清晰分治版平面最近点对（O(n log² n) 与暴力对拍）

<details open>
<summary><b>Python</b></summary>

```python
import math

def closest_pair_dc(points: list[tuple[float, float]]) -> float:
    pts = sorted(points, key=lambda p: (p[0], p[1]))

    def dist_sq(a: tuple[float, float], b: tuple[float, float]) -> float:
        return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

    def solve(left: int, right: int) -> float:
        if right - left <= 2:
            best = float("inf")
            for i in range(left, right + 1):
                for j in range(i + 1, right + 1):
                    best = min(best, dist_sq(pts[i], pts[j]))
            return best

        mid = (left + right) // 2
        mid_x = pts[mid][0]
        best = min(solve(left, mid), solve(mid + 1, right))

        strip = [pts[i] for i in range(left, right + 1) if (pts[i][0] - mid_x) ** 2 < best]
        strip.sort(key=lambda p: p[1])

        for i in range(len(strip)):
            for j in range(i + 1, len(strip)):
                dy = strip[j][1] - strip[i][1]
                if dy * dy >= best:
                    break
                best = min(best, dist_sq(strip[i], strip[j]))
        return best

    return math.sqrt(solve(0, len(pts) - 1))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function distSq(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

// 暴力 O(n^2) 实现：用于基例求解与分治交叉对拍
function closestPairBrute(pts, left = 0, right = pts.length - 1) {
  let bestSq = Infinity;
  let pair = null;
  for (let i = left; i <= right; i++) {
    for (let j = i + 1; j <= right; j++) {
      const d2 = distSq(pts[i], pts[j]);
      if (d2 < bestSq) {
        bestSq = d2;
        pair = [pts[i], pts[j]];
      }
    }
  }
  return { distSq: bestSq, pair };
}

// 清晰易懂的窄带排序分治版：时间 O(n log^2 n)，空间 O(n)
function closestPairDC(points) {
  if (points.length < 2) throw new Error("至少需要 2 个点");
  const pts = points.slice().sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));

  function solve(left, right) {
    if (right - left <= 2) {
      return closestPairBrute(pts, left, right);
    }
    const mid = left + Math.floor((right - left) / 2);
    const midX = pts[mid].x;

    const leftRes = solve(left, mid);
    const rightRes = solve(mid + 1, right);
    let best = leftRes.distSq <= rightRes.distSq ? leftRes : rightRes;

    // 收集落在中线宽 2d 窄带内的候选点并按 y 排序
    const strip = [];
    for (let i = left; i <= right; i++) {
      const dx = pts[i].x - midX;
      if (dx * dx < best.distSq) strip.push(pts[i]);
    }
    strip.sort((a, b) => a.y - b.y);

    // 鸽巢原理保证每个点最多向后检查 7 个邻居即触发 break
    for (let i = 0; i < strip.length; i++) {
      for (let j = i + 1; j < strip.length; j++) {
        const dy = strip[j].y - strip[i].y;
        if (dy * dy >= best.distSq) break;
        const d2 = distSq(strip[i], strip[j]);
        if (d2 < best.distSq) {
          best = { distSq: d2, pair: [strip[i], strip[j]] };
        }
      }
    }
    return best;
  }

  const ans = solve(0, pts.length - 1);
  return { distance: Math.sqrt(ans.distSq), pair: ans.pair };
}

const sample1 = [{ x: 2, y: 3 }, { x: 12, y: 30 }, { x: 40, y: 50 }, { x: 5, y: 1 }, { x: 12, y: 10 }, { x: 3, y: 4 }];
const sampleCross = [{ x: 0, y: 0 }, { x: 4.8, y: 5 }, { x: 5.2, y: 5.1 }, { x: 10, y: 0 }];
const sampleDup = [{ x: 1, y: 2 }, { x: 5, y: 5 }, { x: 1, y: 2 }];
const sampleCollinear = [{ x: 5, y: 10 }, { x: 5, y: 2 }, { x: 5, y: 3.5 }, { x: 5, y: 20 }];

const r1 = closestPairDC(sample1);
const rCross = closestPairDC(sampleCross);
const rDup = closestPairDC(sampleDup);
const rCol = closestPairDC(sampleCollinear);

console.log("经典 6 点距离:", r1.distance.toFixed(4));
console.log("跨中线反超距离:", rCross.distance.toFixed(4));
console.log("重合点距离:", rDup.distance, "| 垂直共线距离:", rCol.distance);

const b1 = Math.sqrt(closestPairBrute(sample1).distSq);
const bCross = Math.sqrt(closestPairBrute(sampleCross).distSq);
const ok =
  Math.abs(r1.distance - b1) < 1e-9 &&
  Math.abs(rCross.distance - bCross) < 1e-9 &&
  rDup.distance === 0 &&
  Math.abs(rCol.distance - 1.5) < 1e-9;
console.log(ok ? "✅ 分治最近点对与暴力对拍全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface Point {
  x: number;
  y: number;
}

function distSq(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

export function closestPairDC(points: Point[]): number {
  const pts = points.slice().sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));

  const solve = (left: number, right: number): number => {
    if (right - left <= 2) {
      let best = Infinity;
      for (let i = left; i <= right; i++) {
        for (let j = i + 1; j <= right; j++) {
          best = Math.min(best, distSq(pts[i], pts[j]));
        }
      }
      return best;
    }
    const mid = left + Math.floor((right - left) / 2);
    const midX = pts[mid].x;
    let best = Math.min(solve(left, mid), solve(mid + 1, right));
    const strip: Point[] = [];
    for (let i = left; i <= right; i++) {
      const dx = pts[i].x - midX;
      if (dx * dx < best) strip.push(pts[i]);
    }
    strip.sort((a, b) => a.y - b.y);
    for (let i = 0; i < strip.length; i++) {
      for (let j = i + 1; j < strip.length; j++) {
        const dy = strip[j].y - strip[i].y;
        if (dy * dy >= best) break;
        best = Math.min(best, distSq(strip[i], strip[j]));
      }
    }
    return best;
  };

  return Math.sqrt(solve(0, pts.length - 1));
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

public class ClosestPairDC {
    static class Point {
        double x, y;
        Point(double x, double y) { this.x = x; this.y = y; }
    }

    private static double distSq(Point a, Point b) {
        double dx = a.x - b.x, dy = a.y - b.y;
        return dx * dx + dy * dy;
    }

    public static double closestDistance(Point[] input) {
        Point[] pts = input.clone();
        Arrays.sort(pts, Comparator.comparingDouble((Point p) -> p.x).thenComparingDouble(p -> p.y));
        return Math.sqrt(solve(pts, 0, pts.length - 1));
    }

    private static double solve(Point[] pts, int left, int right) {
        if (right - left <= 2) {
            double best = Double.POSITIVE_INFINITY;
            for (int i = left; i <= right; i++) {
                for (int j = i + 1; j <= right; j++) {
                    best = Math.min(best, distSq(pts[i], pts[j]));
                }
            }
            return best;
        }
        int mid = left + (right - left) / 2;
        double midX = pts[mid].x;
        double best = Math.min(solve(pts, left, mid), solve(pts, mid + 1, right));

        List<Point> strip = new ArrayList<>();
        for (int i = left; i <= right; i++) {
            double dx = pts[i].x - midX;
            if (dx * dx < best) strip.add(pts[i]);
        }
        strip.sort(Comparator.comparingDouble(p -> p.y));

        for (int i = 0; i < strip.size(); i++) {
            for (int j = i + 1; j < strip.size(); j++) {
                double dy = strip.get(j).y - strip.get(i).y;
                if (dy * dy >= best) break;
                best = Math.min(best, distSq(strip.get(i), strip.get(j)));
            }
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <limits>
#include <vector>

struct Point { double x, y; };

double distSq(const Point& a, const Point& b) {
    double dx = a.x - b.x, dy = a.y - b.y;
    return dx * dx + dy * dy;
}

double solveClosestDC(const std::vector<Point>& pts, int left, int right) {
    if (right - left <= 2) {
        double best = std::numeric_limits<double>::infinity();
        for (int i = left; i <= right; ++i)
            for (int j = i + 1; j <= right; ++j)
                best = std::min(best, distSq(pts[i], pts[j]));
        return best;
    }
    int mid = left + (right - left) / 2;
    double midX = pts[mid].x;
    double best = std::min(solveClosestDC(pts, left, mid), solveClosestDC(pts, mid + 1, right));

    std::vector<Point> strip;
    for (int i = left; i <= right; ++i) {
        double dx = pts[i].x - midX;
        if (dx * dx < best) strip.push_back(pts[i]);
    }
    std::sort(strip.begin(), strip.end(), [](const Point& a, const Point& b) { return a.y < b.y; });

    for (size_t i = 0; i < strip.size(); ++i) {
        for (size_t j = i + 1; j < strip.size(); ++j) {
            double dy = strip[j].y - strip[i].y;
            if (dy * dy >= best) break;
            best = std::min(best, distSq(strip[i], strip[j]));
        }
    }
    return best;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

import (
	"math"
	"sort"
)

type Point struct{ X, Y float64 }

func distSq(a, b Point) float64 {
	dx, dy := a.X-b.X, a.Y-b.Y
	return dx*dx + dy*dy
}

func ClosestPairDC(input []Point) float64 {
	pts := append([]Point(nil), input...)
	sort.Slice(pts, func(i, j int) bool {
		if pts[i].X != pts[j].X {
			return pts[i].X < pts[j].X
		}
		return pts[i].Y < pts[j].Y
	})

	var solve func(int, int) float64
	solve = func(left, right int) float64 {
		if right-left <= 2 {
			best := math.Inf(1)
			for i := left; i <= right; i++ {
				for j := i + 1; j <= right; j++ {
					if d2 := distSq(pts[i], pts[j]); d2 < best {
						best = d2
					}
				}
			}
			return best
		}
		mid := left + (right-left)/2
		midX := pts[mid].X
		best := math.Min(solve(left, mid), solve(mid+1, right))

		var strip []Point
		for i := left; i <= right; i++ {
			dx := pts[i].X - midX
			if dx*dx < best {
				strip = append(strip, pts[i])
			}
		}
		sort.Slice(strip, func(i, j int) bool { return strip[i].Y < strip[j].Y })

		for i := 0; i < len(strip); i++ {
			for j := i + 1; j < len(strip); j++ {
				dy := strip[j].Y - strip[i].Y
				if dy*dy >= best {
					break
				}
				if d2 := distSq(strip[i], strip[j]); d2 < best {
					best = d2
				}
			}
		}
		return best
	}

	return math.Sqrt(solve(0, len(pts)-1))
}
```

</details>


### 2、再升级成归并纵坐标的严格对数线性优化版

进阶版只比基础版多了一个极其关键的细节，**递归调用之前必须先把 `midX = pts[mid].x` 提前存下来**！因为左右子区间递归返回后会原地按 `y` 坐标重新排布，如果等到递归回来再去读 `pts[mid].x`，拿到的早就不是原来的分界线横坐标了。牢记这一行，就能写出零缺陷的严格 $O(n \log n)$ 分治几何代码。

#### 💻 严格 O(n log n) 归并纵坐标优化版（无内层排序）

<details open>
<summary><b>Python</b></summary>

```python
import math

def closest_pair_optimal(points: list[tuple[float, float]]) -> float:
    pts = sorted(points, key=lambda p: (p[0], p[1]))
    buf: list[tuple[float, float]] = [(0.0, 0.0)] * len(pts)

    def dist_sq(a: tuple[float, float], b: tuple[float, float]) -> float:
        return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

    def solve(left: int, right: int) -> float:
        if right - left <= 3:
            best = float("inf")
            for i in range(left, right + 1):
                for j in range(i + 1, right + 1):
                    best = min(best, dist_sq(pts[i], pts[j]))
            pts[left : right + 1] = sorted(pts[left : right + 1], key=lambda p: p[1])
            return best

        mid = (left + right) // 2
        # 必须在递归前保存 mid_x，递归返回后子区间会原地按 y 排序
        mid_x = pts[mid][0]
        best = min(solve(left, mid), solve(mid + 1, right))

        i, j, k = left, mid + 1, left
        while i <= mid and j <= right:
            if pts[i][1] <= pts[j][1]:
                buf[k] = pts[i]
                i += 1
            else:
                buf[k] = pts[j]
                j += 1
            k += 1
        while i <= mid:
            buf[k] = pts[i]
            i += 1
            k += 1
        while j <= right:
            buf[k] = pts[j]
            j += 1
            k += 1
        pts[left : right + 1] = buf[left : right + 1]

        strip = [pts[p] for p in range(left, right + 1) if (pts[p][0] - mid_x) ** 2 < best]
        for a in range(len(strip)):
            for b in range(a + 1, len(strip)):
                dy = strip[b][1] - strip[a][1]
                if dy * dy >= best:
                    break
                best = min(best, dist_sq(strip[a], strip[b]))
        return best

    return math.sqrt(solve(0, len(pts) - 1))
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 严格 O(n log n) 平面最近点对：递归返回时 O(n) 归并 y 坐标，彻底消除内层排序
function closestPairOptimal(points) {
  if (points.length < 2) throw new Error("至少需要 2 个点");
  const pts = points.slice().sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));
  const buf = new Array(pts.length);

  function distSq(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return dx * dx + dy * dy;
  }

  function solve(left, right) {
    // 小区间直接暴力求解，并原地按 y 排序后返回
    if (right - left <= 3) {
      let bestSq = Infinity;
      for (let i = left; i <= right; i++) {
        for (let j = i + 1; j <= right; j++) {
          const d2 = distSq(pts[i], pts[j]);
          if (d2 < bestSq) bestSq = d2;
        }
      }
      // 小区间插入排序按 y 升序
      for (let i = left + 1; i <= right; i++) {
        const cur = pts[i];
        let j = i - 1;
        while (j >= left && pts[j].y > cur.y) {
          pts[j + 1] = pts[j];
          j--;
        }
        pts[j + 1] = cur;
      }
      return bestSq;
    }

    const mid = left + Math.floor((right - left) / 2);
    // 关键：必须在递归前保存 midX，因为递归会原地把左右区间按 y 重排
    const midX = pts[mid].x;

    let bestSq = Math.min(solve(left, mid), solve(mid + 1, right));

    // O(n) 双指针归并左右两个按 y 有序的子区间
    let i = left;
    let j = mid + 1;
    let k = left;
    while (i <= mid && j <= right) {
      if (pts[i].y <= pts[j].y) buf[k++] = pts[i++];
      else buf[k++] = pts[j++];
    }
    while (i <= mid) buf[k++] = pts[i++];
    while (j <= right) buf[k++] = pts[j++];
    for (let p = left; p <= right; p++) pts[p] = buf[p];

    // 顺着已按 y 有序的 pts[left..right] 过滤窄带，无需再 sort
    const strip = [];
    for (let p = left; p <= right; p++) {
      const dx = pts[p].x - midX;
      if (dx * dx < bestSq) strip.push(pts[p]);
    }

    for (let a = 0; a < strip.length; a++) {
      for (let b = a + 1; b < strip.length; b++) {
        const dy = strip[b].y - strip[a].y;
        if (dy * dy >= bestSq) break;
        const d2 = distSq(strip[a], strip[b]);
        if (d2 < bestSq) bestSq = d2;
      }
    }
    return bestSq;
  }

  return Math.sqrt(solve(0, pts.length - 1));
}

// 构造 150 个确定性伪随机点与 O(n^2) 暴力对拍验证
function bruteDistance(points) {
  let best = Infinity;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const d2 = dx * dx + dy * dy;
      if (d2 < best) best = d2;
    }
  }
  return Math.sqrt(best);
}

const randomPts = [];
let seed = 20261218;
for (let idx = 0; idx < 150; idx++) {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  const x = (seed % 10000) / 100;
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  const y = (seed % 10000) / 100;
  randomPts.push({ x, y });
}

const optAns = closestPairOptimal(randomPts);
const bruteAns = bruteDistance(randomPts);
const dupAns = closestPairOptimal([{ x: 3, y: 7 }, { x: 9, y: 2 }, { x: 3, y: 7 }]);

console.log("150 点严格 O(n log n) 结果:", optAns.toFixed(6), "| 暴力参照:", bruteAns.toFixed(6));
console.log("重合点边界测试结果:", dupAns);

const ok = Math.abs(optAns - bruteAns) < 1e-9 && dupAns === 0;
console.log(ok ? "✅ 严格 O(n log n) 归并纵坐标版 150 点对拍全部通过" : "❌ 校验失败");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export interface Point2D {
  x: number;
  y: number;
}

export function closestPairOptimal(points: Point2D[]): number {
  const pts = points.slice().sort((a, b) => (a.x !== b.x ? a.x - b.x : a.y - b.y));
  const buf = new Array<Point2D>(pts.length);
  const distSq = (a: Point2D, b: Point2D) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

  const solve = (left: number, right: number): number => {
    if (right - left <= 3) {
      let bestSq = Infinity;
      for (let i = left; i <= right; i++) {
        for (let j = i + 1; j <= right; j++) {
          bestSq = Math.min(bestSq, distSq(pts[i], pts[j]));
        }
      }
      for (let i = left + 1; i <= right; i++) {
        const cur = pts[i];
        let j = i - 1;
        while (j >= left && pts[j].y > cur.y) {
          pts[j + 1] = pts[j];
          j--;
        }
        pts[j + 1] = cur;
      }
      return bestSq;
    }

    const mid = left + Math.floor((right - left) / 2);
    const midX = pts[mid].x;
    let bestSq = Math.min(solve(left, mid), solve(mid + 1, right));

    let i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) buf[k++] = pts[i].y <= pts[j].y ? pts[i++] : pts[j++];
    while (i <= mid) buf[k++] = pts[i++];
    while (j <= right) buf[k++] = pts[j++];
    for (let p = left; p <= right; p++) pts[p] = buf[p];

    const strip: Point2D[] = [];
    for (let p = left; p <= right; p++) {
      if ((pts[p].x - midX) ** 2 < bestSq) strip.push(pts[p]);
    }
    for (let a = 0; a < strip.length; a++) {
      for (let b = a + 1; b < strip.length; b++) {
        const dy = strip[b].y - strip[a].y;
        if (dy * dy >= bestSq) break;
        bestSq = Math.min(bestSq, distSq(strip[a], strip[b]));
      }
    }
    return bestSq;
  };

  return Math.sqrt(solve(0, pts.length - 1));
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

public class ClosestPairOptimal {
    static class Point {
        double x, y;
        Point(double x, double y) { this.x = x; this.y = y; }
    }

    private static double distSq(Point a, Point b) {
        double dx = a.x - b.x, dy = a.y - b.y;
        return dx * dx + dy * dy;
    }

    public static double closestDistance(Point[] input) {
        Point[] pts = input.clone();
        Arrays.sort(pts, Comparator.comparingDouble((Point p) -> p.x).thenComparingDouble(p -> p.y));
        Point[] buf = new Point[pts.length];
        return Math.sqrt(solve(pts, buf, 0, pts.length - 1));
    }

    private static double solve(Point[] pts, Point[] buf, int left, int right) {
        if (right - left <= 3) {
            double best = Double.POSITIVE_INFINITY;
            for (int i = left; i <= right; i++)
                for (int j = i + 1; j <= right; j++)
                    best = Math.min(best, distSq(pts[i], pts[j]));
            Arrays.sort(pts, left, right + 1, Comparator.comparingDouble(p -> p.y));
            return best;
        }
        int mid = left + (right - left) / 2;
        double midX = pts[mid].x;
        double best = Math.min(solve(pts, buf, left, mid), solve(pts, buf, mid + 1, right));

        int i = left, j = mid + 1, k = left;
        while (i <= mid && j <= right) buf[k++] = (pts[i].y <= pts[j].y) ? pts[i++] : pts[j++];
        while (i <= mid) buf[k++] = pts[i++];
        while (j <= right) buf[k++] = pts[j++];
        System.arraycopy(buf, left, pts, left, right - left + 1);

        List<Point> strip = new ArrayList<>();
        for (int p = left; p <= right; p++) {
            double dx = pts[p].x - midX;
            if (dx * dx < best) strip.add(pts[p]);
        }
        for (int a = 0; a < strip.size(); a++) {
            for (int b = a + 1; b < strip.size(); b++) {
                double dy = strip.get(b).y - strip.get(a).y;
                if (dy * dy >= best) break;
                best = Math.min(best, distSq(strip.get(a), strip.get(b)));
            }
        }
        return best;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <limits>
#include <vector>

struct Point { double x, y; };

static double distSq(const Point& a, const Point& b) {
    double dx = a.x - b.x, dy = a.y - b.y;
    return dx * dx + dy * dy;
}

static double solveOpt(std::vector<Point>& pts, std::vector<Point>& buf, int left, int right) {
    if (right - left <= 3) {
        double best = std::numeric_limits<double>::infinity();
        for (int i = left; i <= right; ++i)
            for (int j = i + 1; j <= right; ++j)
                best = std::min(best, distSq(pts[i], pts[j]));
        std::sort(pts.begin() + left, pts.begin() + right + 1,
                  [](const Point& a, const Point& b) { return a.y < b.y; });
        return best;
    }
    int mid = left + (right - left) / 2;
    double midX = pts[mid].x;
    double best = std::min(solveOpt(pts, buf, left, mid), solveOpt(pts, buf, mid + 1, right));

    int i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) buf[k++] = (pts[i].y <= pts[j].y) ? pts[i++] : pts[j++];
    while (i <= mid) buf[k++] = pts[i++];
    while (j <= right) buf[k++] = pts[j++];
    for (int p = left; p <= right; ++p) pts[p] = buf[p];

    std::vector<Point> strip;
    for (int p = left; p <= right; ++p) {
        double dx = pts[p].x - midX;
        if (dx * dx < best) strip.push_back(pts[p]);
    }
    for (size_t a = 0; a < strip.size(); ++a) {
        for (size_t b = a + 1; b < strip.size(); ++b) {
            double dy = strip[b].y - strip[a].y;
            if (dy * dy >= best) break;
            best = std::min(best, distSq(strip[a], strip[b]));
        }
    }
    return best;
}

double closestPairOptimal(std::vector<Point> pts) {
    std::sort(pts.begin(), pts.end(), [](const Point& a, const Point& b) {
        return a.x != b.x ? a.x < b.x : a.y < b.y;
    });
    std::vector<Point> buf(pts.size());
    return std::sqrt(solveOpt(pts, buf, 0, static_cast<int>(pts.size()) - 1));
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package divideconquer

import (
	"math"
	"sort"
)

func ClosestPairOptimal(input []Point) float64 {
	pts := append([]Point(nil), input...)
	sort.Slice(pts, func(i, j int) bool {
		if pts[i].X != pts[j].X {
			return pts[i].X < pts[j].X
		}
		return pts[i].Y < pts[j].Y
	})
	buf := make([]Point, len(pts))

	var solve func(int, int) float64
	solve = func(left, right int) float64 {
		if right-left <= 3 {
			best := math.Inf(1)
			for i := left; i <= right; i++ {
				for j := i + 1; j <= right; j++ {
					if d2 := distSq(pts[i], pts[j]); d2 < best {
						best = d2
					}
				}
			}
			sort.Slice(pts[left:right+1], func(i, j int) bool {
				return pts[left+i].Y < pts[left+j].Y
			})
			return best
		}
		mid := left + (right-left)/2
		midX := pts[mid].X
		best := math.Min(solve(left, mid), solve(mid+1, right))

		i, j, k := left, mid+1, left
		for i <= mid && j <= right {
			if pts[i].Y <= pts[j].Y {
				buf[k] = pts[i]
				i++
			} else {
				buf[k] = pts[j]
				j++
			}
			k++
		}
		for i <= mid {
			buf[k] = pts[i]
			i++
			k++
		}
		for j <= right {
			buf[k] = pts[j]
			j++
			k++
		}
		copy(pts[left:right+1], buf[left:right+1])

		var strip []Point
		for p := left; p <= right; p++ {
			dx := pts[p].X - midX
			if dx*dx < best {
				strip = append(strip, pts[p])
			}
		}
		for a := 0; a < len(strip); a++ {
			for b := a + 1; b < len(strip); b++ {
				dy := strip[b].Y - strip[a].Y
				if dy*dy >= best {
					break
				}
				if d2 := distSq(strip[a], strip[b]); d2 < best {
					best = d2
				}
			}
		}
		return best
	}

	return math.Sqrt(solve(0, len(pts)-1))
}
```

</details>


点击运行体验一下，自测会自动生成包含 150 个随机坐标的大样例并和暴力双重循环逐位比对结果，误差小于 $10^{-9}$ 全绿通过。

## 平面最近点对的高阶变种

掌握二维欧氏距离分治后，这套几何框架还能平滑延伸到四个进阶方向。

第一种是**三维空间最近点对**。在三维坐标系下先按 $x$ 切平面，再在厚 $2d$ 的竖直平板内按 $y$ 排序、筛选出 $|z_j - z_i| < d$ 的点。三维鸽巢盒子把 $2d \times d \times d$ 切分后常数上界依然受限，总复杂度神奇地依然保持在 $O(n \log n)$！

第二种是**曼哈顿距离（$L_1$ 距离）最近点对**。把距离公式从 $\sqrt{\Delta x^2 + \Delta y^2}$ 换成 $|\Delta x| + |\Delta y|$ 后，窄带过滤与纵坐标提前截断条件照样完全成立，改动一行距离函数即可直接复用。

第三种是**扫描线 + 平衡二叉搜索树（Sweep Line）**。把点按 `x` 从左向右扫，用一个按 `y` 排序的平衡树维护滑动窗口 `[x - d, x]` 内的活跃点，只需查询纵坐标在 `[y - d, y + d]` 范围内的几个邻居，代码不需要递归也能稳稳跑出 $O(n \log n)$。

第四种是**平面最远点对（点集直径）**。很多人第一反应想照搬分治求最远点对，其实最远的两个点必然是点集外围凸包上的顶点，先跑一遍 [Graham Scan 凸包算法](https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 再用对踵点旋转卡壳扫描，同样只需 $O(n \log n)$。

## 学完平面最近点对后推荐继续学什么

攻克了计算几何里最具代表性的分治难题之后，你的递归与分治知识拼图已经相当完整，推荐顺势往这两个方向拓展。

第一步马上联动学习同属计算几何板块的 [Graham Scan 凸包算法](https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 和 [线段相交检测](https://algo.codefather.cn/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把叉积方向判断、凸包构造和空间分治连成一套完整的几何武器库。

第二步回过头串联复习 [归并排序](https://algo.codefather.cn/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [最大子数组（分治法）](https://algo.codefather.cn/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，感受「归并顺手带走逆序对」「四元组 $O(1)$ 合并」「归并纵坐标砍掉一层对数」背后完全一脉相承的分治灵魂。

第三步去站内刷两道二维坐标与分治相关的高频真题巩固实战手感，先用 [最大子数组和](https://algo.codefather.cn/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 复盘跨中点合并，再刷 [搜索二维矩阵 II](https://algo.codefather.cn/problems/240-search-a-2d-matrix-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 体验二维平面减治切分的优雅思路。

## 配套 LeetCode 真题

- [#973 最接近原点的 K 个点](https://leetcode.cn/problems/k-closest-points-to-origin/) (Medium)
- [#1584 连接所有点的最小费用](https://leetcode.cn/problems/min-cost-to-connect-all-points/) (Medium)
- [#587 安装栅栏](https://leetcode.cn/problems/erect-the-fence/) (Hard)
- [#149 直线上最多的点数](https://leetcode.cn/problems/max-points-on-a-line/) (Hard)

## 常见问题 (FAQ)

**Q: 平面最近点对的窄带里为什么有人说最多检查 6 个点，有人说 7 个点？**

两者都是正确的严谨上界，区别只在于矩形切分和边界点计数方式。把宽 2d、高 d 的矩形切成 8 个 d/2 × d/2 小方格最直观，每格最多 1 点、除去基准点自己得出「最多 7 个」；如果在同侧与异侧采用更精细的 6 格剖分（考虑中线重合点极限）可以进一步收紧到 6 个。实际写代码时只需写 dy * dy >= bestSq 就立刻 break，不需要硬编码 6 或 7。

**Q: 如果输入的二维平面里存在两个完全重合的点，算法会怎么处理？**

两个重合点按 x 排序后一定紧挨在一起，会在极小基层直接算出距离平方 d² = 0，接着向回合并时 |x - midX|² < 0 永远为假，窄带直接为空，整套算法流畅返回精确距离 0，不会出现死循环或除零异常。

**Q: 所有点的横坐标 x 都完全相同（全落在一条竖直线上）时，分治法会不会退化回 O(n²)？**

不会！只要窄带过滤和内层中断严格使用 <（即 dy² >= bestSq 立即 break），因为我们按下标平分左右子集，两半内部依然算出了各自的纵坐标最小间距 d，窄带按 y 排序后任意点向后检查到第 1 个纵坐标差 >= d 的邻居就会立刻停止，复杂度依然稳稳保持在 O(n log n)。

**Q: 为什么代码里推荐全程比较距离平方 dx² + dy²，只在返回前做一次开方？**

因为开平方是严格单调递增函数，对于非负数而言 a < b 当且仅当 a² < b²。去掉循环内成千上万次耗时的浮点开方运算既能明显提升运行速度，又能避免不必要的浮点舍入误差（处理大整数坐标时记得先升到 64 位整数或 double 防止平方溢出）。

**Q: 平面最近点对的分治思路能推广到三维空间吗，复杂度会变差吗？**

可以平滑推广，而且渐进时间复杂度神奇地依然是 O(n log n)！三维版本先按 x 轴切平面求出最小距离 d，再把 |x - midX| < d 窄板里的点按 y 排序，只检查满足 |y_j - y_i| < d 且 |z_j - z_i| < d 的邻居。依据三维鸽巢体划分，每个点需要检查的邻居数依然受限于一个固定常数（不超过 23 个左右）。

**Q: 找「平面最远点对」也能直接把最近点对分治代码里的 min 改成 max 吗？**

绝对不行！最近点对之所以能只检查窄带里的常数个邻居，依赖的是「更近的点必须挤在离中线距离小于 d 的极窄区域内」这一局部性；而最远点对恰恰相反，往往出现在点集最外缘的两端。求平面最远点对的标准 O(n log n) 解法是先用 Graham Scan 求出凸包，再用旋转卡壳扫描凸包对踵点。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
