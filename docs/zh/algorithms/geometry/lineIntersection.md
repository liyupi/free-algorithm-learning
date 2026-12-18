# 线段相交检测 (Line Segment Intersection)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

线段相交检测（Line Segment Intersection）是用来在 O(1) 常数时间内精准判断平面上两条线段是否交叉、端点相碰或共线重叠的计算几何基石算法。它彻底避开容易触发除零和浮点漂移的斜率方程 y = kx + b，改用「包围盒快速排斥 + 矢量叉积跨立实验」两段式判断，整数坐标下全程只做加减乘法。

整个判定只需要 O(1) 时间和 O(1) 额外空间，借助符号归一化函数 sgn 就能同时防止大坐标叉积相乘溢出，稳妥覆盖规范 X 形交叉、T 形端点接触、共线重叠以及共线分离等全部棘手边界；若需进一步算出具体交点坐标，则使用向量参数方程无视垂直线斜率无穷大难题。

2D 与 3D 游戏射线碰撞检测、CAD 与 PCB 电路板防走线交叉校验、地图「点在多边形内」电子围栏判定以及自动驾驶轨迹防撞预警，每天都在高频运行这段只有十几行的代码。

新手第一时间必须记住的核心直觉是「两道关卡缺一不可」，先用轴对齐包围盒（AABB）一秒筛掉八竿子打不着以及同线分离的线段，再用双向叉积跨立实验确认两条线段彼此把对方的两端点拦在左右两侧。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 计算几何 | `O(1)` | `O(1)` | `O(1)` |

![线段相交检测 Whiteboard Diagram](../../../../assets/whiteboard/lineIntersection-zh.jpg)

## 别再用 y = kx + b 硬算线段相交了

鱼皮在做一款 2D 赛车小游戏时，需要实时判断车头射出的探测激光线段有没有撞上赛道护栏。

很多同学的第一反应就是翻出初中解析几何，把两条线段各自写成 $y = k_1 x + b_1$ 和 $y = k_2 x + b_2$，联立方程解出交点 $(x, y)$ 再验证它落没落在线段范围内。

真一动手写，各种坑就会排队找上门来。只要赛道护栏恰好是一条竖直墙壁（$x_1 = x_2$），斜率 $k = \frac{\Delta y}{\Delta x}$ 当场除以零报错；两条线平行或者重合还得单独写一堆 `if-else`；更崩溃的是浮点数除法自带 `0.0000000000001` 的精度毛刺，明明刚好擦到端点的子弹常常被误判成穿墙飞过。

计算几何给出的标准答案干净得让人拍案叫绝，**彻底丢掉斜率和除法**，换成「包围盒快速排斥 + 矢量叉积跨立实验」两道关卡，全程只有加减乘和比大小！

## 两道关卡缺一不可的底层直觉

判断线段 `AB` 和线段 `CD` 到底相不相交，只需要顺着这两道关卡依次检查。

### 1、第一关 快速排斥实验（AABB 包围盒）

给线段 `AB` 和 `CD` 各自画一个紧贴四边的轴对齐矩形外框（Bounding Box）。如果这两个矩形连边都没挨着，那两条线段压根不可能相交！

换算成坐标条件就是 X 轴投影有重叠，并且 Y 轴投影也有重叠：

$$\max(A_x, B_x) \ge \min(C_x, D_x) \quad \text{且} \quad \max(C_x, D_x) \ge \min(A_x, B_x)$$

Y 轴方向完全对称。这一关在游戏引擎里立了大功，屏幕上成千上万条无关线段在几纳秒内就能被几条大小比较直接刷掉。更关键的是，它还顺手兜住了后面叉积跨立实验的**共线分离陷阱**！

### 2、第二关 矢量叉积跨立实验（Straddle Test）

如果两个包围盒确实重叠了，接下来就要看两条线段是不是互相「跨立」对方。所谓 `CD` 跨立 `AB`，意思就是端点 `C` 和端点 `D` 分居直线 `AB` 的一左一右（或者恰好有一个踩在直线 `AB` 上）。

![叉积跨立实验几何直觉：双向异侧跨立才真正相交，单向跨立会被另一侧同号拦截](../../../../assets/whiteboard/lineIntersection-straddle-zh.jpg)

怎么判断 `C` 和 `D` 在直线 `AB` 的哪一侧？请出老熟人二维向量叉积：

$$d_1 = \overrightarrow{AB} \times \overrightarrow{AC}, \qquad d_2 = \overrightarrow{AB} \times \overrightarrow{AD}$$

如果 `C` 在 `AB` 左侧（`d1 > 0`）而 `D` 在 `AB` 右侧（`d2 < 0`），或者反过来，或者其中一个为 `0`，那么两者的符号乘积一定满足 `sgn(d1) * sgn(d2) <= 0`！

光测 `CD` 跨立 `AB` 够不够呢？不够！想象一下线段 `CD` 像一把短匕首悬在 `AB` 上方指向 `AB`，`AB` 的两端分居 `CD` 延长线的两侧，可 `C` 和 `D` 却同时待在 `AB` 的同一侧，两条线段压根没碰着。所以必须**双向互测**，同时算出 `AB` 相对 `CD` 的两个叉积：

$$d_3 = \overrightarrow{CD} \times \overrightarrow{CA}, \qquad d_4 = \overrightarrow{CD} \times \overrightarrow{CB}$$

**只有当「包围盒重叠」且「`sgn(d1) * sgn(d2) <= 0`」且「`sgn(d3) * sgn(d4) <= 0`」三条铁律同时成立时，线段 `AB` 与 `CD` 才百分之百相交。**

为什么这里特意强调先套一层符号函数 `sgn(d)`（把正数变成 `+1`、负数变成 `-1`、零保持 `0`）再相乘，而不要直接写 `d1 * d2 <= 0`？原因非常现实！当坐标范围到 `10^9` 时，单个叉积 `d1` 就能达到 `10^{18}`，两个 `10^{18}` 直接相乘瞬间飙到 `10^{36}`，连 64 位整数都会直接爆掉溢出翻正负号，先取符号再乘就彻底消灭了乘法溢出隐患。

## 一张表看透五种经典几何边界

判断一段线段相交代码写得够不够扎实，拿下面这 5 种边界用例挨个过一遍就原形毕露。

![线段相交四大易错边界对照：T 形端点、共线重叠、共线分离被包围盒拦截以及垂直线求交](../../../../assets/whiteboard/lineIntersection-collinear-edge-zh.jpg)

| 几何情形 | 示例线段 `AB` 与 `CD` | 包围盒重叠 | `sgn(d1)·sgn(d2)` | `sgn(d3)·sgn(d4)` | 最终判定与原因 |
| --- | --- | --- | --- | --- | --- |
| 规范 X 形交叉 | `(0,0)-(4,4)` 与 `(0,4)-(4,0)` | 通过 | `(+1)(-1) = -1` | `(-1)(+1) = -1` | 相交（交于 `(2, 2)`） |
| T 形端点接触 | `(0,0)-(4,0)` 与 `(2,0)-(2,3)` | 通过 | `(0)(+1) = 0` | `(+1)(-1) = -1` | 相交（端点踩在边上 `(2, 0)`） |
| 共线部分重叠 | `(0,0)-(3,0)` 与 `(2,0)-(5,0)` | 通过 | `0` | `0` | 相交（重叠段 `(2,0)-(3,0)`） |
| 共线完全分离 | `(0,0)-(2,0)` 与 `(3,0)-(5,0)` | **拒绝**（`2 < 3`） | 全为 `0` | 全为 `0` | 不相交（靠第一关精准拦截！） |
| 包围盒重叠但同侧 | `(0,0)-(4,4)` 与 `(0,3)-(1,4)` | 通过 | `(+1)(+1) = +1` | `(+1)(+1) = +1` | 不相交（第二关跨立实验拦截） |

看到第 4 行「共线完全分离」了吗？如果没有第一关包围盒排斥，四次叉积全是 `0`，`0 * 0 <= 0` 竟然会放行两条离着十万八千里的共线线段！这就是两道关卡天生绝配、缺一不可的数学真相。

## 如果还需要算出精确交点坐标怎么办

很多游戏特效或 CAD 软件不满足于只回答 `true / false`，还要求把确切的交点 `(x, y)`（甚至共线重叠的子线段区间）画到屏幕上。同样拒绝斜率方程，改用优雅的**向量参数方程**！

把两条线段写成参数形式，分别是 $P(t) = A + t \cdot \vec{u}$（其中 $\vec{u} = B - A$，$t \in [0, 1]$）与 $Q(s) = C + s \cdot \vec{v}$（其中 $\vec{v} = D - C$，$s \in [0, 1]$）。令 $P(t) = Q(s)$，两边分别与 $\vec{v}$ 和 $\vec{u}$ 做叉积消元，瞬间解出无任何斜率除法的参数公式：

$$t = \frac{(C - A) \times \vec{v}}{\vec{u} \times \vec{v}}, \qquad s = \frac{(C - A) \times \vec{u}}{\vec{u} \times \vec{v}}$$

只要分母 $\vec{u} \times \vec{v} \ne 0$（两线段不平行），检查 $0 \le t \le 1$ 且 $0 \le s \le 1$ 即可，精确交点直接就是 $A + t \cdot \vec{u}$。哪怕其中一条线段完全竖直，分母也绝不会因为斜率无穷大而报错！而如果分母为 `0`，则再看 $(C - A) \times \vec{u} = 0$ 判断是否共线，共线时把端点按坐标排序求区间交集（思路和 [合并区间](https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 一模一样），就能连「共线重合成一段」还是「端点刚好亲吻一点」都分得明明白白。

## 真实工程里线段相交都在干什么

别小看这短短十几行 $O(1)$ 判定，它是整个图形学与空间计算的原子级地基。

第一个高频战场是**游戏引擎碰撞检测与射线投射（Raycasting）**。不管是横版射击游戏里的子弹弹道撞墙、潜行游戏里的敌人视野遮挡判定，还是赛车游戏的护栏碰撞，都会先把场景墙体放进空间索引（四叉树 / BVH）做包围盒粗筛，再调用跨立实验和参数方程算准火花溅射的精确坐标。

第二个专业领域是 **CAD 制图、PCB 电路板自动布线与矢量设计工具**。像 Figma 的路径布尔运算、电子工程师画多层 PCB 板时实时检测两条铜线有没有意外交叉短路，底层就是高并发调用线段相交与精确求交内核。

第三个日常生活每天都在用的场景是**地图导航与「点在多边形内」电子围栏判定**。外卖骑手进了小区没、共享单车停没停在合规停车区里？经典**射线法**从用户 GPS 坐标水平向右射出一条超长射线，拿它和围栏多边形的每一条边做线段相交检测，统计严格穿过的边数，奇数次就在围栏里面，偶数次就在外面！

第四个硬核场景是**自动驾驶轨迹冲突预测与无人机航线防撞**。把两辆车或两架无人机未来几秒内的预测轨迹投影成空间线段，通过 $O(1)$ 快速排斥加跨立检测能在微秒级完成成百上千条航线的碰撞风险初筛。

## 线段、直线、射线与批量求交怎么分清

几何面试与工程选型时，容易把几个近似问题混在一起。

先分清**线段、直线与射线**。用上面参数方程的视角看，它们仨根本就是同一套公式，唯一差别只在于参数 $t$ 和 $s$ 的合法取值范围。**线段**要求 $t \in [0, 1]$ 且 $s \in [0, 1]$；**射线**要求 $t \ge 0$；**无限长直线**对 $t$ 和 $s$ 毫无限制，只要分母 $\vec{u} \times \vec{v} \ne 0$ 就必定有唯一交点。

再看**两条线段判定 vs $N$ 条线段批量求交**。如果屏幕上有 `10000` 条线段，想找出所有互相交叉的对子，直接套双重循环调用 `segmentsIntersect` 会跑出 $O(n^2)$ 耗时。工业级矢量图形库和 GIS 引擎会换用 **Bentley-Ottmann 扫描线算法**，让一根假想竖线从左到右扫过所有端点事件，只把在平衡树里垂直相邻的线段拿出来做跨立检测，把耗时一举压到输出敏感的 $O((n + k) \log n)$（$k$ 为真实交点数）。

## 动手实现纯整数相交判定与参数方程精确求交

下面我们分两步把这套几何基石彻底敲实。第一步写出零浮点误差、防大数溢出的标准 `segmentsIntersect`；第二步升级成能返回「无交点 / 精确单交点 / 共线重叠段」三种结构化结果的工程级 `getSegmentIntersection`。

### 1、先写纯整数零误差的快速排斥 + 跨立实验

留意 `sgn` 符号函数如何轻松化解 `10^9` 大坐标相乘溢出问题，同时测试表里的 5 种经典几何情形。点击 JavaScript 标签页运行代码看结果。

#### 💻 纯整数快速排斥 + 跨立实验（O(1) 零误差判定）

<details open>
<summary><b>Python</b></summary>

```python
def sgn(v: int) -> int:
    return 1 if v > 0 else (-1 if v < 0 else 0)


def cross(a: tuple[int, int], b: tuple[int, int], c: tuple[int, int]) -> int:
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def segments_intersect(
    a: tuple[int, int], b: tuple[int, int], c: tuple[int, int], d: tuple[int, int]
) -> bool:
    if (
        max(a[0], b[0]) < min(c[0], d[0])
        or max(c[0], d[0]) < min(a[0], b[0])
        or max(a[1], b[1]) < min(c[1], d[1])
        or max(c[1], d[1]) < min(a[1], b[1])
    ):
        return False

    d1, d2 = sgn(cross(a, b, c)), sgn(cross(a, b, d))
    d3, d4 = sgn(cross(c, d, a)), sgn(cross(c, d, b))
    return d1 * d2 <= 0 and d3 * d4 <= 0


if __name__ == "__main__":
    assert segments_intersect((0, 0), (4, 4), (0, 4), (4, 0)) is True
    assert segments_intersect((0, 0), (4, 0), (2, 0), (2, 3)) is True
    assert segments_intersect((0, 0), (3, 0), (2, 0), (5, 0)) is True
    assert segments_intersect((0, 0), (2, 0), (3, 0), (5, 0)) is False
    assert segments_intersect((0, 0), (4, 4), (0, 3), (1, 4)) is False
    print("✅ Python segment intersection check verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function sgn(v) {
  return v > 0 ? 1 : v < 0 ? -1 : 0;
}

// 二维向量叉积：(B - A) x (C - A)
function cross(a, b, c) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

// O(1) 纯整数判定线段 AB 与 CD 是否相交（含端点接触与共线重叠）
function segmentsIntersect(a, b, c, d) {
  // 第一关：AABB 包围盒快速排斥（同时拦截共线分离陷阱）
  const boxOverlap =
    Math.max(a[0], b[0]) >= Math.min(c[0], d[0]) &&
    Math.max(c[0], d[0]) >= Math.min(a[0], b[0]) &&
    Math.max(a[1], b[1]) >= Math.min(c[1], d[1]) &&
    Math.max(c[1], d[1]) >= Math.min(a[1], b[1]);
  if (!boxOverlap) return false;

  // 第二关：双向矢量叉积跨立实验（先 sgn 归一化防止大数乘法溢出）
  const d1 = sgn(cross(a, b, c));
  const d2 = sgn(cross(a, b, d));
  const d3 = sgn(cross(c, d, a));
  const d4 = sgn(cross(c, d, b));
  return d1 * d2 <= 0 && d3 * d4 <= 0;
}

// 运行演示与 5 种经典边界自测
const c1 = segmentsIntersect([0, 0], [4, 4], [0, 4], [4, 0]); // X 形交叉 -> true
const c2 = segmentsIntersect([0, 0], [4, 0], [2, 0], [2, 3]); // T 形端点 -> true
const c3 = segmentsIntersect([0, 0], [3, 0], [2, 0], [5, 0]); // 共线重叠 -> true
const c4 = segmentsIntersect([0, 0], [2, 0], [3, 0], [5, 0]); // 共线分离 -> false
const c5 = segmentsIntersect([0, 0], [4, 4], [0, 3], [1, 4]); // 盒重叠同侧 -> false
console.log("X交叉:", c1, "| T端点:", c2, "| 共线重叠:", c3, "| 共线分离:", c4, "| 同侧:", c5);
const ok = c1 && c2 && c3 && !c4 && !c5;
console.log(ok ? "✅ 快速排斥与叉积跨立 5 类边界测试全通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type Point = [number, number];

function sgn(v: number): -1 | 0 | 1 {
  return v > 0 ? 1 : v < 0 ? -1 : 0;
}

function cross(a: Point, b: Point, c: Point): number {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

export function segmentsIntersect(a: Point, b: Point, c: Point, d: Point): boolean {
  const boxOverlap =
    Math.max(a[0], b[0]) >= Math.min(c[0], d[0]) &&
    Math.max(c[0], d[0]) >= Math.min(a[0], b[0]) &&
    Math.max(a[1], b[1]) >= Math.min(c[1], d[1]) &&
    Math.max(c[1], d[1]) >= Math.min(a[1], b[1]);
  if (!boxOverlap) return false;

  const d1 = sgn(cross(a, b, c));
  const d2 = sgn(cross(a, b, d));
  const d3 = sgn(cross(c, d, a));
  const d4 = sgn(cross(c, d, b));
  return d1 * d2 <= 0 && d3 * d4 <= 0;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class SegmentIntersection {
    private static int sgn(long v) {
        return Long.compare(v, 0L);
    }

    private static long cross(long[] a, long[] b, long[] c) {
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    }

    public static boolean intersects(long[] a, long[] b, long[] c, long[] d) {
        boolean box = Math.max(a[0], b[0]) >= Math.min(c[0], d[0])
                && Math.max(c[0], d[0]) >= Math.min(a[0], b[0])
                && Math.max(a[1], b[1]) >= Math.min(c[1], d[1])
                && Math.max(c[1], d[1]) >= Math.min(a[1], b[1]);
        if (!box) return false;

        int d1 = sgn(cross(a, b, c)), d2 = sgn(cross(a, b, d));
        int d3 = sgn(cross(c, d, a)), d4 = sgn(cross(c, d, b));
        return d1 * d2 <= 0 && d3 * d4 <= 0;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>

using Point = std::pair<long long, long long>;

int sgn(long long v) { return (v > 0) - (v < 0); }

long long cross(const Point& a, const Point& b, const Point& c) {
    return (b.first - a.first) * (c.second - a.second)
         - (b.second - a.second) * (c.first - a.first);
}

bool segmentsIntersect(const Point& a, const Point& b, const Point& c, const Point& d) {
    bool box = std::max(a.first, b.first) >= std::min(c.first, d.first)
            && std::max(c.first, d.first) >= std::min(a.first, b.first)
            && std::max(a.second, b.second) >= std::min(c.second, d.second)
            && std::max(c.second, d.second) >= std::min(a.second, b.second);
    if (!box) return false;

    int d1 = sgn(cross(a, b, c)), d2 = sgn(cross(a, b, d));
    int d3 = sgn(cross(c, d, a)), d4 = sgn(cross(c, d, b));
    return d1 * d2 <= 0 && d3 * d4 <= 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package geometry

func sgn(v int64) int {
	if v > 0 {
		return 1
	}
	if v < 0 {
		return -1
	}
	return 0
}

func SegmentsIntersect(a, b, c, d Point) bool {
	if max(a.X, b.X) < min(c.X, d.X) || max(c.X, d.X) < min(a.X, b.X) ||
		max(a.Y, b.Y) < min(c.Y, d.Y) || max(c.Y, d.Y) < min(a.Y, b.Y) {
		return false
	}
	d1, d2 := sgn(cross(a, b, c)), sgn(cross(a, b, d))
	d3, d4 := sgn(cross(c, d, a)), sgn(cross(c, d, b))
	return d1*d2 <= 0 && d3*d4 <= 0
}
```

</details>


纯整数判定用来做高频碰撞检测快如闪电，但只要业务需要把交点画在画布上或者切分多边形，就得请出进阶版参数方程求解器。

### 2、再升级成参数方程求精确交点与重叠区间

这份进阶实现直接用向量叉积解参数 $t$ 和 $s$，彻底摆脱斜率除零噩梦，碰到垂直线、斜线交叉、端点相碰以及共线部分重叠都能给出精准坐标结果。

#### 💻 向量参数方程求解精确交点与共线重叠段

<details open>
<summary><b>Python</b></summary>

```python
EPS = 1e-9


def get_segment_intersection(
    a: tuple[float, float],
    b: tuple[float, float],
    c: tuple[float, float],
    d: tuple[float, float],
) -> dict:
    ux, uy = b[0] - a[0], b[1] - a[1]
    vx, vy = d[0] - c[0], d[1] - c[1]
    wx, wy = c[0] - a[0], c[1] - a[1]
    denom = ux * vy - uy * vx

    if abs(denom) > EPS:
        t = (wx * vy - wy * vx) / denom
        s = (wx * uy - wy * ux) / denom
        if -EPS <= t <= 1 + EPS and -EPS <= s <= 1 + EPS:
            return {"type": "point", "point": (a[0] + t * ux, a[1] + t * uy)}
        return {"type": "none"}

    if abs(wx * uy - wy * ux) > EPS:
        return {"type": "none"}

    a1, a2 = sorted((a, b))
    c1, c2 = sorted((c, d))
    lo, hi = max(a1, c1), min(a2, c2)
    if lo > hi:
        return {"type": "none"}
    if abs(lo[0] - hi[0]) <= EPS and abs(lo[1] - hi[1]) <= EPS:
        return {"type": "point", "point": lo}
    return {"type": "overlap", "start": lo, "end": hi}


if __name__ == "__main__":
    r1 = get_segment_intersection((2, 0), (2, 5), (0, 3), (4, 3))
    r2 = get_segment_intersection((0, 0), (3, 0), (2, 0), (5, 0))
    assert r1["type"] == "point" and r1["point"] == (2.0, 3.0)
    assert r2 == {"type": "overlap", "start": (2, 0), "end": (3, 0)}
    print("✅ Python parametric intersection verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
const EPS = 1e-9;

function cmpPoint(p, q) {
  if (Math.abs(p[0] - q[0]) > EPS) return p[0] - q[0];
  return p[1] - q[1];
}

// 求解线段 AB 与 CD 的精确交集：返回 { type: "none" | "point" | "overlap", ... }
function getSegmentIntersection(a, b, c, d) {
  const ux = b[0] - a[0], uy = b[1] - a[1];
  const vx = d[0] - c[0], vy = d[1] - c[1];
  const wx = c[0] - a[0], wy = c[1] - a[1];

  const denom = ux * vy - uy * vx; // u x v

  // 情况 1：两线段不平行，直接解参数 t 与 s（无视垂直线斜率无穷大！）
  if (Math.abs(denom) > EPS) {
    const t = (wx * vy - wy * vx) / denom;
    const s = (wx * uy - wy * ux) / denom;
    if (t >= -EPS && t <= 1 + EPS && s >= -EPS && s <= 1 + EPS) {
      return { type: "point", point: [a[0] + t * ux, a[1] + t * uy] };
    }
    return { type: "none" };
  }

  // 情况 2：平行但不共线
  if (Math.abs(wx * uy - wy * ux) > EPS) {
    return { type: "none" };
  }

  // 情况 3：共线，按坐标排序后求闭区间交集
  const [a1, a2] = cmpPoint(a, b) <= 0 ? [a, b] : [b, a];
  const [c1, c2] = cmpPoint(c, d) <= 0 ? [c, d] : [d, c];
  const lo = cmpPoint(a1, c1) >= 0 ? a1 : c1;
  const hi = cmpPoint(a2, c2) <= 0 ? a2 : c2;
  const diff = cmpPoint(lo, hi);

  if (diff > 0) return { type: "none" };
  if (Math.abs(lo[0] - hi[0]) <= EPS && Math.abs(lo[1] - hi[1]) <= EPS) {
    return { type: "point", point: lo };
  }
  return { type: "overlap", start: lo, end: hi };
}

// 运行演示与自测（包含垂直线、普通交叉、共线重叠与平行不相交）
const r1 = getSegmentIntersection([2, 0], [2, 5], [0, 3], [4, 3]); // 垂直线与水平线交于 (2, 3)
const r2 = getSegmentIntersection([0, 0], [4, 4], [0, 4], [4, 0]); // X 交叉于 (2, 2)
const r3 = getSegmentIntersection([0, 0], [3, 0], [2, 0], [5, 0]); // 共线重叠 (2,0)-(3,0)
const r4 = getSegmentIntersection([0, 0], [4, 0], [0, 2], [4, 2]); // 平行分离
console.log("垂直线求交:", JSON.stringify(r1));
console.log("斜线交叉:", JSON.stringify(r2));
console.log("共线重叠:", JSON.stringify(r3), "| 平行:", JSON.stringify(r4));
const ok =
  r1.type === "point" && Math.abs(r1.point[0] - 2) < EPS && Math.abs(r1.point[1] - 3) < EPS &&
  r2.type === "point" && Math.abs(r2.point[0] - 2) < EPS && Math.abs(r2.point[1] - 2) < EPS &&
  r3.type === "overlap" && r3.start[0] === 2 && r3.end[0] === 3 &&
  r4.type === "none";
console.log(ok ? "✅ 参数方程精确求交与重叠区间测试通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type Point2D = [number, number];

export type IntersectionResult =
  | { type: "none" }
  | { type: "point"; point: Point2D }
  | { type: "overlap"; start: Point2D; end: Point2D };

const EPS = 1e-9;

function cmpPoint(p: Point2D, q: Point2D): number {
  if (Math.abs(p[0] - q[0]) > EPS) return p[0] - q[0];
  return p[1] - q[1];
}

export function getSegmentIntersection(
  a: Point2D,
  b: Point2D,
  c: Point2D,
  d: Point2D
): IntersectionResult {
  const ux = b[0] - a[0], uy = b[1] - a[1];
  const vx = d[0] - c[0], vy = d[1] - c[1];
  const wx = c[0] - a[0], wy = c[1] - a[1];
  const denom = ux * vy - uy * vx;

  if (Math.abs(denom) > EPS) {
    const t = (wx * vy - wy * vx) / denom;
    const s = (wx * uy - wy * ux) / denom;
    if (t >= -EPS && t <= 1 + EPS && s >= -EPS && s <= 1 + EPS) {
      return { type: "point", point: [a[0] + t * ux, a[1] + t * uy] };
    }
    return { type: "none" };
  }

  if (Math.abs(wx * uy - wy * ux) > EPS) return { type: "none" };

  const [a1, a2] = cmpPoint(a, b) <= 0 ? [a, b] : [b, a];
  const [c1, c2] = cmpPoint(c, d) <= 0 ? [c, d] : [d, c];
  const lo = cmpPoint(a1, c1) >= 0 ? a1 : c1;
  const hi = cmpPoint(a2, c2) <= 0 ? a2 : c2;
  if (cmpPoint(lo, hi) > 0) return { type: "none" };
  if (Math.abs(lo[0] - hi[0]) <= EPS && Math.abs(lo[1] - hi[1]) <= EPS) {
    return { type: "point", point: lo };
  }
  return { type: "overlap", start: lo, end: hi };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
public class ParametricIntersection {
    private static final double EPS = 1e-9;

    // 非平行相交返回 {x, y}，共线重叠返回重叠起点 {x, y}，不相交返回 null
    public static double[] intersectionPoint(double[] a, double[] b, double[] c, double[] d) {
        double ux = b[0] - a[0], uy = b[1] - a[1];
        double vx = d[0] - c[0], vy = d[1] - c[1];
        double wx = c[0] - a[0], wy = c[1] - a[1];
        double denom = ux * vy - uy * vx;

        if (Math.abs(denom) > EPS) {
            double t = (wx * vy - wy * vx) / denom;
            double s = (wx * uy - wy * ux) / denom;
            if (t >= -EPS && t <= 1 + EPS && s >= -EPS && s <= 1 + EPS) {
                return new double[]{a[0] + t * ux, a[1] + t * uy};
            }
            return null;
        }
        if (Math.abs(wx * uy - wy * ux) > EPS) return null;

        double[] a1 = cmp(a, b) <= 0 ? a : b, a2 = cmp(a, b) <= 0 ? b : a;
        double[] c1 = cmp(c, d) <= 0 ? c : d, c2 = cmp(c, d) <= 0 ? d : c;
        double[] lo = cmp(a1, c1) >= 0 ? a1 : c1;
        double[] hi = cmp(a2, c2) <= 0 ? a2 : c2;
        return cmp(lo, hi) <= 0 ? lo : null;
    }

    private static int cmp(double[] p, double[] q) {
        return Math.abs(p[0] - q[0]) > EPS ? Double.compare(p[0], q[0]) : Double.compare(p[1], q[1]);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <cmath>
#include <optional>
#include <utility>

using Pt = std::pair<double, double>;
constexpr double EPS = 1e-9;

std::optional<Pt> segmentIntersectionPoint(Pt a, Pt b, Pt c, Pt d) {
    double ux = b.first - a.first, uy = b.second - a.second;
    double vx = d.first - c.first, vy = d.second - c.second;
    double wx = c.first - a.first, wy = c.second - a.second;
    double denom = ux * vy - uy * vx;

    if (std::fabs(denom) > EPS) {
        double t = (wx * vy - wy * vx) / denom;
        double s = (wx * uy - wy * ux) / denom;
        if (t >= -EPS && t <= 1.0 + EPS && s >= -EPS && s <= 1.0 + EPS) {
            return Pt{a.first + t * ux, a.second + t * uy};
        }
        return std::nullopt;
    }
    if (std::fabs(wx * uy - wy * ux) > EPS) return std::nullopt;

    if (b < a) std::swap(a, b);
    if (d < c) std::swap(c, d);
    Pt lo = std::max(a, c), hi = std::min(b, d);
    return (lo <= hi) ? std::optional<Pt>(lo) : std::nullopt;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package geometry

import "math"

type Pt struct{ X, Y float64 }

const eps = 1e-9

func lessPt(a, b Pt) bool {
	if math.Abs(a.X-b.X) > eps {
		return a.X < b.X
	}
	return a.Y < b.Y
}

// 返回首个交点及是否相交（支持垂直线与共线重叠）
func SegmentIntersectionPoint(a, b, c, d Pt) (Pt, bool) {
	ux, uy := b.X-a.X, b.Y-a.Y
	vx, vy := d.X-c.X, d.Y-c.Y
	wx, wy := c.X-a.X, c.Y-a.Y
	denom := ux*vy - uy*vx

	if math.Abs(denom) > eps {
		t := (wx*vy - wy*vx) / denom
		s := (wx*uy - wy*ux) / denom
		if t >= -eps && t <= 1+eps && s >= -eps && s <= 1+eps {
			return Pt{a.X + t*ux, a.Y + t*uy}, true
		}
		return Pt{}, false
	}
	if math.Abs(wx*uy-wy*ux) > eps {
		return Pt{}, false
	}
	if lessPt(b, a) {
		a, b = b, a
	}
	if lessPt(d, c) {
		c, d = d, c
	}
	lo := a
	if lessPt(lo, c) {
		lo = c
	}
	hi := b
	if lessPt(d, hi) {
		hi = d
	}
	if lessPt(hi, lo) {
		return Pt{}, false
	}
	return lo, true
}
```

</details>


点一下「运行代码」，亲眼确认垂直线 `(2, 0)-(2, 5)` 与水平线 `(0, 3)-(4, 3)` 毫无压力直接输出精确交点 `(2, 3)`，共线重叠准确切出子段 `(2, 0)-(3, 0)`，这套代码拿去写小游戏或做计算几何面试题都稳如泰山。

## 常见几何变种与下一步学习路线

吃透二维线段相交之后，同一套叉积和包围盒思维还能顺滑衍生出三类高频实用工具。

第一种是**点在多边形内判定（Ray Casting / Winding Number）**，把线段相交和奇偶穿越计数结合起来，几行代码就能判断任意点击坐标落没落进不规则地图区域里。

第二种是**凸多边形分离轴定理（SAT）**，把一维包围盒投影重叠的思想推广到任意旋转矩形与凸多边形的法向量轴上，是 2D 游戏物理碰撞的绝对主力。

第三种是 **Bentley-Ottmann 扫描线求交**，结合红黑树或 [平衡二叉搜索树](https://algo.codefather.cn/data/tree/red-black-tree?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 在大规模地图路网中高效找出所有十字路口。

学完这一节后，推荐沿着下面路线把整个计算几何与区间知识网串联收官：

第一步马上联动学习同为叉积驱动的 [Graham Scan 凸包算法](https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，体验如何用同一个叉积公式围出平面点集的最小外框。

第二步复习 [平面最近点对](https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 与 [合并区间](https://algo.codefather.cn/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，巩固二维空间分治与一维区间重叠处理。

第三步刷一道站内高频基础题 [合并区间](https://algo.codefather.cn/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 强化区间投影直觉，再挑下方关联的 LC 836 矩形重叠与 LC 1232 缀点成线把几何手感彻底打热。

## 配套 LeetCode 真题

- [#836 矩形重叠](https://leetcode.cn/problems/rectangle-overlap/) (Easy)
- [#1232 缀点成线](https://leetcode.cn/problems/check-if-it-is-a-straight-line/) (Easy)
- [#335 路径交叉](https://leetcode.cn/problems/self-crossing/) (Hard)
- [#149 直线上最多的点数](https://leetcode.cn/problems/max-points-on-a-line/) (Hard)

## 常见问题 (FAQ)

**Q: 如果业务要求「只在端点处接触不算相交（严格内部规范相交）」，代码怎么改？**

非常简单，把跨立实验里的 <= 0 改成严格 < 0 即可，也就是要求 sgn(d1) * sgn(d2) < 0 且 sgn(d3) * sgn(d4) < 0。只要两条线段严格异侧交叉，必然不可能共线也不可能只擦着端点，连包围盒排斥都顺便自动满足了。

**Q: 怎么判断一条线段和一个轴对齐矩形（如游戏角色碰撞箱）有没有相交？**

两种常见做法。一是直接看线段是否任意端点落在矩形内部，或者线段是否与矩形的四条边之一相交（调用 4 次 segmentsIntersect）；二是图形学里更快的 Liang-Barsky（梁友栋-Barsky）参数裁剪算法，直接把线段参数区间 [0, 1] 对矩形四条边界做四次投影求交，只要剩余区间非空即相交。

**Q: 坐标是浮点数时，跨立实验和参数方程该怎么处理精度误差？**

引入一个小容差阈值 eps（如 1e-9）。判断符号时把绝对值小于 eps 的叉积视为 0，参数范围判断写成 t >= -eps && t <= 1 + eps，包围盒比较加上容差 max(Ax, Bx) + eps >= min(Cx, Dx)。如果源数据是固定小数位（比如经纬度保留 6 位），把所有坐标先乘 10⁶ 转成整数计算会更精准省心。

**Q: 有 10 万条线段要找出所有交叉点，两两调用 O(1) 检测超时了怎么办？**

标准解法是 Bentley-Ottmann 扫描线算法：把所有线段的左右端点按 X 坐标排序放进优先队列，扫描线从左到右推进时用平衡二叉搜索树（如红黑树）维护当前穿过的有序线段，每次只检测新加入或交换后变成垂直相邻的两条线段，总复杂度降至 O((n + k) log n)。游戏引擎也常用 BVH 或四叉树做空间分区剪枝。

**Q: 射线法判断「点在多边形内」遇到射线正好穿过顶点怎么防止重复计数？**

经典工程技巧是采用「半开区间约定」，只统计射线穿过线段较矮端点（含）到较高端点（不含）的那一半（即 (y1 > py) !== (y2 > py)），这样共享同一个顶点的上下两条边只有一条会算一次穿越，水平边也会被自然跳过，几行代码就能杜绝所有顶点重复计数 Bug。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
