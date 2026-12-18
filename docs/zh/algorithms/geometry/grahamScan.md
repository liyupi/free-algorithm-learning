# Graham Scan 凸包算法 (Graham Scan Convex Hull)

> **在线互动演示与 6 语言可运行代码工坊**: [https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Graham Scan（格雷厄姆扫描法）是计算几何里求解平面点集「凸包」的经典算法。它先挑出最左下角的点作为基准锚点，把其余所有点按极角逆时针排序，再像逛外圈一样逐个扫描，借助向量叉积与单调栈不断弹出往里凹陷的顶点，最终围出面积最小、把全部点都稳稳兜在里面的凸多边形。

排序阶段决定整体时间复杂度为 O(n log n)，后续每个点最多进栈一次、出栈一次，扫描阶段严格只需 O(n) 线性时间，额外空间为 O(n)。工程与竞赛里更常搭配同源改进版「Andrew 单调链」，直接按 (x, y) 坐标排序分上下两趟建壳，连极角共线边界都省得操心。

游戏物理引擎碰撞外框、自动驾驶激光雷达障碍物轮廓包裹、地理围栏区域划定以及 OpenCV 手势指缝识别，底层都在高频调用凸包算法。

新手学凸包第一时间要记住的核心直觉是「把二维叉积当方向盘」，逆时针左转（叉积大于 0）说明顺着外圈走保留栈顶，顺时针右转（叉积小于 0）说明刚才那个点往里凹陷了，立刻弹出它直到重新向外凸起。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 计算几何 | `O(n log n)` | `O(n)` | `O(n log n)` |

![Graham Scan 凸包算法 Whiteboard Diagram](../../../../assets/whiteboard/grahamScan-zh.jpg)

## 一根橡皮筋套住软木板图钉

鱼皮在办公室墙上的软木板上随手钉了十几颗图钉，接着拿出一根撑大的橡皮筋套住所有图钉最外围，一松手，「啪」的一声，橡皮筋紧紧绷在了最外圈那几颗图钉上，把剩下的所有图钉全都严严实实兜在了内部。

这根绷紧的橡皮筋在数学上围出来的最小凸多边形，就是计算几何里的明星主角，叫做**凸包（Convex Hull）**。

换个专业点的检验标准，凸包任意两个顶点连成线段，整条线段绝不会跑到多边形外面；而且如果沿着凸包边界**逆时针**走一圈，你在每一个拐角处永远都在「向左转」，绝不会出现往里凹进去的「向右转」。

1972 年，Ron Graham 受贝尔实验室排班可视化需求启发，提出了优雅无比的 **Graham Scan** 算法，只靠「极角排序 + 叉积判向 + 栈弹出」三板斧，就在 $O(n \log n)$ 时间内稳稳算出整圈凸包。

## 二维叉积 不靠三角函数的转向探测器

新手做几何题最容易掉进的坑，就是动不动调用 `Math.atan2` 算弧度、再拿 `sin` 和 `cos` 比较角度，结果满屏浮点精度误差。计算几何的老手从头到尾只认一件纯整数武器，叫做**二维向量叉积（Cross Product）**。

![二维向量叉积判转向：大于 0 逆时针左转保留 vs 小于 0 顺时针右转弹出凹点](../../../../assets/whiteboard/grahamScan-cross-turn-zh.jpg)

给你连续走过的三个点 $A(x_A, y_A)$、$B(x_B, y_B)$ 和新候选点 $C(x_C, y_C)$，组成两条首尾相接的向量 $\overrightarrow{AB}$ 与 $\overrightarrow{AC}$，它们的二维叉积就是一条四则运算小公式：

$$\text{cross}(A, B, C) = (x_B - x_A)(y_C - y_A) - (y_B - y_A)(x_C - x_A)$$

盯紧这个算式的正负号，你不用算任何角度就能 $O(1)$ 判清从 $A \to B \to C$ 到底往哪边拐：

1. 结果**大于 0** 时，从 $AB$ 走到 $BC$ 是**逆时针左转**，外轮廓正常向外鼓起，放心保留顶点 $B$。
2. 结果**小于 0** 时，从 $AB$ 走到 $BC$ 是**顺时针右转**，说明顶点 $B$ 其实是缩在里面的「凹点」，必须把它从栈顶弹出去，再拿新的栈顶继续验！
3. 结果**等于 0** 时，三点**共线**。普通最小顶点凸包直接弹出中间点（条件写 `<= 0`），如果题目像 LeetCode 587「安装栅栏」那样要求保留边上全部共线点，只需把弹出条件改成严格 `< 0`。

**只要坐标都是整数，叉积计算全程零除法、零浮点数，彻底免疫精度漂移问题。**

## Graham Scan 三步走与手算推演

搞定叉积这个方向盘之后，Graham Scan 的全过程只剩清晰的三步。

第一步找基准锚点 $P_0$。扫一遍全部点，挑出纵坐标 `y` 最小的点（若 `y` 相同则挑横坐标 `x` 最小的）。这个点位于全场最下方，百分之百是凸包上的必选顶点。

第二步极角排序。把其余所有点按照相对于 $P_0$ 的逆时针极角从小到大排序。注意千万别调用 `atan2`，直接用 `cross(P0, a, b)` 就能比出谁的角度更小（叉积大于 0 说明 `a` 在 `b` 的顺时针侧，极角更小排在前面）；如果两点与 $P_0$ 共线，把离 $P_0$ 更近的排在前面。

第三步单调栈扫一圈。把 $P_0$ 压入栈底，按排好的顺序逐个把候选点 $P$ 请过来检查。只要栈里至少有 `2` 个点，且 `cross(次栈顶, 栈顶, P) <= 0`（出现右转或共线），就果断弹出栈顶，直到恢复严格左转，再把 $P$ 压入栈顶。

我们拿 6 个简单整数点 `P0(0,0)`、`A(3,0)`、`B(1,1)`、`C(3,3)`、`D(1,2)`、`E(0,3)`（外围是 `3×3` 正方形，里面藏着两个内点 `B` 和 `D`）走一遍手算，看单调栈如何把凹点精准揪出来。极角排好序后依次是 `A(3,0) → B(1,1) → C(3,3) → D(1,2) → E(0,3)`。

| 当前扫描点 | 校验三点叉积 | 转向判定与动作 | 操作后栈内顶点 |
| --- | --- | --- | --- |
| 起点 `P0(0,0), A(3,0)` | 初始化前两点入栈 | 直接入栈 | `[P0, A]` |
| `B(1,1)` | `cross(P0, A, B) = 3×1 - 0×1 = +3` | 左转，保留 `A`，压入 `B` | `[P0, A, B]` |
| `C(3,3)` | `cross(A, B, C) = (-2)×3 - 1×0 = -6` | 右转！弹出内点 `B` | `[P0, A]` |
| `C(3,3)`（续） | `cross(P0, A, C) = 3×3 - 0×3 = +9` | 左转，压入 `C` | `[P0, A, C]` |
| `D(1,2)` | `cross(A, C, D) = 0×2 - 3×(-2) = +6` | 左转，暂时压入 `D` | `[P0, A, C, D]` |
| `E(0,3)` | `cross(C, D, E) = (-2)×0 - (-1)×(-3) = -3` | 右转！弹出内点 `D` | `[P0, A, C]` |
| `E(0,3)`（续） | `cross(A, C, E) = 0×3 - 3×(-3) = +9` | 左转，压入 `E` | `[P0, A, C, E]` |

扫完一看，藏在正方形里面的 `B(1,1)` 和 `D(1,2)` 全被顺时针右转检出弹了个干干净净，栈里稳稳留下外圈四个顶点 `(0,0) → (3,0) → (3,3) → (0,3)`。

算一下总耗时。排序花掉 $O(n \log n)$；后面的扫描循环里虽然套着 `while` 弹栈，但每个点一生最多入栈 1 次、被弹出 1 次，和 [单调栈](https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 同理，整个扫描阶段严格只花 $O(n)$，总时间复杂度稳守 $O(n \log n)$。

## 为什么工程老手偏爱 Andrew 单调链

吃透 Graham Scan 之后，你还得认识它最著名的工程改进版，叫做 **Andrew 单调链（Monotone Chain）**。

![Andrew 单调链按 (x, y) 排序后从左到右构下凸壳、从右到左构上凸壳无缝拼接](../../../../assets/whiteboard/grahamScan-andrew-chain-zh.jpg)

标准 Graham Scan 在极角排序时藏着一个让人抓狂的边角坑。如果你需要保留凸包边上的共线点，最靠近末尾那条回边上的共线点必须按距离「从远到近」倒着排，否则单调栈会把它们误弹掉，写起来特别容易漏特判。

Andrew 单调链彻底抛弃了极角排序，直接把所有点按普通字典序「先按 `x` 从小到大，`x` 相同按 `y` 从小到大」排个序，然后跑两趟完全一样的叉积弹栈循环。第一趟从左到右扫描，用左转规则构造**下凸壳**；第二趟从右到左扫描，用一模一样的左转规则构造**上凸壳**；去重拼接首尾，整圈逆时针凸包瞬间完工！不仅同样严格 $O(n \log n)$，代码更短，而且把「是否保留边上共线点」变成只需切换 `<= 0` 还是 `< 0` 的一句话开关。

| 凸包算法 | 时间复杂度 | 排序依据 | 核心优劣与适用场景 |
| --- | --- | --- | --- |
| Graham Scan | $O(n \log n)$ | 相对锚点的极角序 | 教学最直观，保留末尾共线边需额外翻转特判 |
| Andrew 单调链 | $O(n \log n)$ | 坐标 `(x, y)` 字典序 | 面试与竞赛首选，代码最稳，天然兼容共线开关 |
| Jarvis 步进法（卷包裹） | $O(nh)$ | 无需排序 | $h$ 为凸包顶点数，当 $h$ 极小时极快，全在圆上退化为 $O(n^2)$ |
| Quickhull | 平均 $O(n \log n)$ | 分治递归划分区间 | 易于推广到 3D 与高维空间（SciPy / Qhull 默认） |

## 真实工程里凸包都在干什么

凸包听起来很数学，其实打开游戏引擎、机器人导航和地图软件的源码，它天天都在一线干重活。

第一个高频战场是**游戏引擎与物理碰撞检测**。一个精细的 3D 游戏角色或赛车模型可能由几万个三角面片组成，帧帧逐面算碰撞 CPU 直接冒烟。Unity、Unreal 和 Box2D 都会预先给复杂物体生成轻量「凸包碰撞体」，配合 GJK 算法毫秒级判断是否穿模，性能直接提速几十倍。

第二个前沿应用是**自动驾驶与机器人的激光雷达（LiDAR）点云聚类**。车载雷达每秒扫回几十万个空间散点，感知系统先把属于同一辆车或行人的散点聚成一团，立刻调用二维凸包算法把散点包成紧凑的障碍物多边形轮廓，再交给路径规划模块计算安全避障距离。

第三个日常落地是**地理信息系统（GIS）、外卖电子围栏与无人机巡检**。给出一批门店坐标或农田采样点，后台调用凸包算法一键生成最小覆盖多边形围栏，既能估算服务覆盖面积，又能配合 [线段相交检测](https://algo.codefather.cn/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 快速判定新用户是否落在配送区内。

第四个有趣场景是**计算机视觉里的手势识别**。OpenCV 内置的 `cv2.convexHull` 会先把摄像头抠出来的手掌轮廓套上一层凸包，那些紧挨凸包边缘向内深深凹陷下去的「凸缺陷（Convexity Defects）」正好对应两根手指之间的指缝，数一下深凹槽数量就能精准认出你比划的是剪刀、石头还是布。

## 动手实现极角 Graham Scan 与 Andrew 单调链

下面我们亲手写出两份互为印证的凸包代码。第一份严格还原经典极角排序版 Graham Scan（纯整数叉积排序，零 `atan2`）；第二份升级成面试和竞赛强烈推荐的 Andrew 单调链，自带 `includeCollinear` 开关，一键切换极简凸包与 LeetCode 587 全边界栅栏模式。

### 1、先写纯整数极角排序版 Graham Scan

留意排序比较器里如何只用 `cross(p0, a, b)` 和平方距离 `dist2(p0, a)` 完成无误差极角排序，以及 `while` 循环里怎么利用栈顶两元素弹出凹点。点击 JavaScript 标签页运行代码，亲自验证正文里的 6 点正方形手算结果。

#### 💻 经典 Graham Scan（纯整数极角排序 + 单调栈）

<details open>
<summary><b>Python</b></summary>

```python
from functools import cmp_to_key


def cross(a: tuple[int, int], b: tuple[int, int], c: tuple[int, int]) -> int:
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def graham_scan(points: list[tuple[int, int]]) -> list[tuple[int, int]]:
    pts = list(dict.fromkeys(points))
    if len(pts) <= 2:
        return pts

    p0 = min(pts, key=lambda p: (p[1], p[0]))
    rest = [p for p in pts if p != p0]

    def cmp(a: tuple[int, int], b: tuple[int, int]) -> int:
        cp = cross(p0, a, b)
        if cp != 0:
            return -1 if cp > 0 else 1
        da = (a[0] - p0[0]) ** 2 + (a[1] - p0[1]) ** 2
        db = (b[0] - p0[0]) ** 2 + (b[1] - p0[1]) ** 2
        return -1 if da < db else (1 if da > db else 0)

    rest.sort(key=cmp_to_key(cmp))
    hull = [p0]
    for p in rest:
        while len(hull) >= 2 and cross(hull[-2], hull[-1], p) <= 0:
            hull.pop()
        hull.append(p)
    return hull


if __name__ == "__main__":
    assert graham_scan([(0, 0), (3, 0), (1, 1), (3, 3), (1, 2), (0, 3)]) == [
        (0, 0),
        (3, 0),
        (3, 3),
        (0, 3),
    ]
    print("✅ Python Graham Scan verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
// 二维向量叉积：(B - A) x (C - A)
// > 0 逆时针左转 | < 0 顺时针右转 | === 0 共线
function cross(a, b, c) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

function distSq(a, b) {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  return dx * dx + dy * dy;
}

// 经典 Graham Scan：返回逆时针排列的极简凸包顶点
function grahamScan(points) {
  // 1. 去重
  const seen = new Set();
  const pts = [];
  for (const p of points) {
    const k = p[0] + "," + p[1];
    if (!seen.has(k)) {
      seen.add(k);
      pts.push([p[0], p[1]]);
    }
  }
  if (pts.length <= 2) return pts;

  // 2. 寻找最下方且最左方的锚点 P0
  let anchorIdx = 0;
  for (let i = 1; i < pts.length; i++) {
    if (
      pts[i][1] < pts[anchorIdx][1] ||
      (pts[i][1] === pts[anchorIdx][1] && pts[i][0] < pts[anchorIdx][0])
    ) {
      anchorIdx = i;
    }
  }
  const p0 = pts[anchorIdx];
  const rest = pts.filter((_, i) => i !== anchorIdx);

  // 3. 纯整数叉积按逆时针极角排序，共线则近者在前
  rest.sort((a, b) => {
    const cp = cross(p0, a, b);
    if (cp !== 0) return -cp;
    return distSq(p0, a) - distSq(p0, b);
  });

  // 4. 单调栈维护严格左转（<= 0 弹出凹点或共线中间点）
  const hull = [p0];
  for (const p of rest) {
    while (hull.length >= 2 && cross(hull[hull.length - 2], hull[hull.length - 1], p) <= 0) {
      hull.pop();
    }
    hull.push(p);
  }
  return hull;
}

// 运行演示与自测（复现正文 6 点正方形手算案例）
const sample = [[0, 0], [3, 0], [1, 1], [3, 3], [1, 2], [0, 3]];
const hull = grahamScan(sample);
const collinear = grahamScan([[0, 0], [1, 1], [2, 2], [3, 3]]);
console.log("6 点凸包结果:", JSON.stringify(hull));
console.log("全共线极简凸包:", JSON.stringify(collinear));
const ok =
  JSON.stringify(hull) === "[[0,0],[3,0],[3,3],[0,3]]" &&
  JSON.stringify(collinear) === "[[0,0],[3,3]]";
console.log(ok ? "✅ 经典 Graham Scan 凸包测试通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type Point = [number, number];

function cross(a: Point, b: Point, c: Point): number {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

function distSq(a: Point, b: Point): number {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  return dx * dx + dy * dy;
}

export function grahamScan(points: Point[]): Point[] {
  const seen = new Set<string>();
  const pts: Point[] = [];
  for (const p of points) {
    const key = p[0] + "," + p[1];
    if (!seen.has(key)) {
      seen.add(key);
      pts.push([p[0], p[1]]);
    }
  }
  if (pts.length <= 2) return pts;

  let anchorIdx = 0;
  for (let i = 1; i < pts.length; i++) {
    if (
      pts[i][1] < pts[anchorIdx][1] ||
      (pts[i][1] === pts[anchorIdx][1] && pts[i][0] < pts[anchorIdx][0])
    ) {
      anchorIdx = i;
    }
  }
  const p0 = pts[anchorIdx];
  const rest = pts.filter((_, i) => i !== anchorIdx);

  rest.sort((a, b) => {
    const cp = cross(p0, a, b);
    return cp !== 0 ? -cp : distSq(p0, a) - distSq(p0, b);
  });

  const hull: Point[] = [p0];
  for (const p of rest) {
    while (hull.length >= 2 && cross(hull[hull.length - 2], hull[hull.length - 1], p) <= 0) {
      hull.pop();
    }
    hull.push(p);
  }
  return hull;
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class GrahamScan {
    private static long cross(int[] a, int[] b, int[] c) {
        return (long) (b[0] - a[0]) * (c[1] - a[1]) - (long) (b[1] - a[1]) * (c[0] - a[0]);
    }

    private static long distSq(int[] a, int[] b) {
        long dx = a[0] - b[0], dy = a[1] - b[1];
        return dx * dx + dy * dy;
    }

    public static List<int[]> convexHull(int[][] points) {
        if (points.length <= 2) return Arrays.asList(points);
        int anchorIdx = 0;
        for (int i = 1; i < points.length; i++) {
            if (points[i][1] < points[anchorIdx][1] ||
                (points[i][1] == points[anchorIdx][1] && points[i][0] < points[anchorIdx][0])) {
                anchorIdx = i;
            }
        }
        int[] p0 = points[anchorIdx];
        List<int[]> rest = new ArrayList<>();
        for (int i = 0; i < points.length; i++) {
            if (i != anchorIdx) rest.add(points[i]);
        }
        rest.sort((a, b) -> {
            long cp = cross(p0, a, b);
            if (cp != 0) return cp > 0 ? -1 : 1;
            return Long.compare(distSq(p0, a), distSq(p0, b));
        });

        List<int[]> hull = new ArrayList<>();
        hull.add(p0);
        for (int[] p : rest) {
            while (hull.size() >= 2 && cross(hull.get(hull.size() - 2), hull.get(hull.size() - 1), p) <= 0) {
                hull.remove(hull.size() - 1);
            }
            hull.add(p);
        }
        return hull;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>

using Point = std::pair<long long, long long>;

long long cross(const Point& a, const Point& b, const Point& c) {
    return (b.first - a.first) * (c.second - a.second)
         - (b.second - a.second) * (c.first - a.first);
}

long long distSq(const Point& a, const Point& b) {
    long long dx = a.first - b.first, dy = a.second - b.second;
    return dx * dx + dy * dy;
}

std::vector<Point> grahamScan(std::vector<Point> pts) {
    std::sort(pts.begin(), pts.end());
    pts.erase(std::unique(pts.begin(), pts.end()), pts.end());
    if (pts.size() <= 2) return pts;

    auto anchorIt = std::min_element(pts.begin(), pts.end(), [](const Point& a, const Point& b) {
        return a.second != b.second ? a.second < b.second : a.first < b.first;
    });
    std::iter_swap(pts.begin(), anchorIt);
    Point p0 = pts[0];

    std::sort(pts.begin() + 1, pts.end(), [&](const Point& a, const Point& b) {
        long long cp = cross(p0, a, b);
        return cp != 0 ? cp > 0 : distSq(p0, a) < distSq(p0, b);
    });

    std::vector<Point> hull = {p0};
    for (size_t i = 1; i < pts.size(); ++i) {
        while (hull.size() >= 2 && cross(hull[hull.size() - 2], hull.back(), pts[i]) <= 0) {
            hull.pop_back();
        }
        hull.push_back(pts[i]);
    }
    return hull;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package geometry

import "sort"

type Point struct{ X, Y int64 }

func cross(a, b, c Point) int64 {
	return (b.X-a.X)*(c.Y-a.Y) - (b.Y-a.Y)*(c.X-a.X)
}

func distSq(a, b Point) int64 {
	dx, dy := a.X-b.X, a.Y-b.Y
	return dx*dx + dy*dy
}

func GrahamScan(points []Point) []Point {
	if len(points) <= 2 {
		return append([]Point(nil), points...)
	}
	pts := append([]Point(nil), points...)
	anchor := 0
	for i := 1; i < len(pts); i++ {
		if pts[i].Y < pts[anchor].Y || (pts[i].Y == pts[anchor].Y && pts[i].X < pts[anchor].X) {
			anchor = i
		}
	}
	pts[0], pts[anchor] = pts[anchor], pts[0]
	p0 := pts[0]
	rest := pts[1:]
	sort.Slice(rest, func(i, j int) bool {
		cp := cross(p0, rest[i], rest[j])
		if cp != 0 {
			return cp > 0
		}
		return distSq(p0, rest[i]) < distSq(p0, rest[j])
	})

	hull := []Point{p0}
	for _, p := range rest {
		for len(hull) >= 2 && cross(hull[len(hull)-2], hull[len(hull)-1], p) <= 0 {
			hull = hull[:len(hull)-1]
		}
		hull = append(hull, p)
	}
	return hull
}
```

</details>


极角排序版已经把核心思想展示得淋漓尽致，接下来再把极角比较器换成清爽的坐标字典序，亲手感受一下 Andrew 单调链有多省心。

### 2、再升级成工程首选 Andrew 单调链（支持共线开关）

下面这份 `andrewConvexHull(points, includeCollinear)` 只需按 `(x, y)` 排序，先从左到右扫下壳、再从右到左扫上壳，并妥善处理了「所有输入点全部共线」的极端边界，直接能拿去稳过 LeetCode 587「安装栅栏」。

#### 💻 Andrew 单调链凸包（支持共线边界开关）

<details open>
<summary><b>Python</b></summary>

```python
def cross(a: tuple[int, int], b: tuple[int, int], c: tuple[int, int]) -> int:
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def andrew_convex_hull(
    points: list[tuple[int, int]], include_collinear: bool = False
) -> list[tuple[int, int]]:
    pts = sorted(set(points))
    n = len(pts)
    if n <= 1:
        return pts

    if all(cross(pts[0], pts[-1], p) == 0 for p in pts):
        return pts if include_collinear else [pts[0], pts[-1]]

    def bad(a: tuple[int, int], b: tuple[int, int], c: tuple[int, int]) -> bool:
        cp = cross(a, b, c)
        return cp < 0 if include_collinear else cp <= 0

    lower: list[tuple[int, int]] = []
    for p in pts:
        while len(lower) >= 2 and bad(lower[-2], lower[-1], p):
            lower.pop()
        lower.append(p)

    upper: list[tuple[int, int]] = []
    for p in reversed(pts):
        while len(upper) >= 2 and bad(upper[-2], upper[-1], p):
            upper.pop()
        upper.append(p)

    return lower[:-1] + upper[:-1]


if __name__ == "__main__":
    grid = [(0, 0), (1, 0), (2, 0), (2, 1), (2, 2), (1, 2), (0, 2), (0, 1), (1, 1)]
    assert andrew_convex_hull(grid, False) == [(0, 0), (2, 0), (2, 2), (0, 2)]
    assert len(andrew_convex_hull(grid, True)) == 8
    print("✅ Python Andrew Monotone Chain verified")
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
function cross(a, b, c) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

// Andrew 单调链：按 (x, y) 排序后分下凸壳、上凸壳两趟扫描
// includeCollinear = true 时保留边上所有共线点（适配 LC 587 安装栅栏）
function andrewConvexHull(points, includeCollinear = false) {
  const sorted = points.map((p) => [p[0], p[1]]).sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const pts = [];
  for (const p of sorted) {
    if (!pts.length || pts[pts.length - 1][0] !== p[0] || pts[pts.length - 1][1] !== p[1]) {
      pts.push(p);
    }
  }
  const n = pts.length;
  if (n <= 1) return pts;

  // 若全部点共线，按开关返回全体或仅两端点
  const allCollinear = pts.every((p) => cross(pts[0], pts[n - 1], p) === 0);
  if (allCollinear) {
    return includeCollinear ? pts : [pts[0], pts[n - 1]];
  }

  const shouldPop = (a, b, c) => (includeCollinear ? cross(a, b, c) < 0 : cross(a, b, c) <= 0);

  // 下凸壳：从左到右扫描
  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && shouldPop(lower[lower.length - 2], lower[lower.length - 1], p)) {
      lower.pop();
    }
    lower.push(p);
  }

  // 上凸壳：从右到左扫描
  const upper = [];
  for (let i = n - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && shouldPop(upper[upper.length - 2], upper[upper.length - 1], p)) {
      upper.pop();
    }
    upper.push(p);
  }

  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

// 运行演示与自测（含边界共线点与内点 (1,1)）
const grid = [[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1],[1,1]];
const minimal = andrewConvexHull(grid, false);
const withFence = andrewConvexHull(grid, true);
console.log("极简 4 角凸包:", JSON.stringify(minimal));
console.log("保留边上共线点 (共", withFence.length, "个):", JSON.stringify(withFence));
const ok =
  JSON.stringify(minimal) === "[[0,0],[2,0],[2,2],[0,2]]" &&
  withFence.length === 8 &&
  !withFence.some((p) => p[0] === 1 && p[1] === 1);
console.log(ok ? "✅ Andrew 单调链凸包测试通过" : "❌ 请检查实现");
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
export type Point = [number, number];

function cross(a: Point, b: Point, c: Point): number {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

export function andrewConvexHull(points: Point[], includeCollinear = false): Point[] {
  const sorted = points
    .map(([x, y]): Point => [x, y])
    .sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const pts: Point[] = [];
  for (const p of sorted) {
    if (!pts.length || pts[pts.length - 1][0] !== p[0] || pts[pts.length - 1][1] !== p[1]) {
      pts.push(p);
    }
  }
  const n = pts.length;
  if (n <= 1) return pts;

  if (pts.every((p) => cross(pts[0], pts[n - 1], p) === 0)) {
    return includeCollinear ? pts : [pts[0], pts[n - 1]];
  }

  const shouldPop = (a: Point, b: Point, c: Point) =>
    includeCollinear ? cross(a, b, c) < 0 : cross(a, b, c) <= 0;

  const lower: Point[] = [];
  for (const p of pts) {
    while (lower.length >= 2 && shouldPop(lower[lower.length - 2], lower[lower.length - 1], p)) {
      lower.pop();
    }
    lower.push(p);
  }

  const upper: Point[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && shouldPop(upper[upper.length - 2], upper[upper.length - 1], p)) {
      upper.pop();
    }
    upper.push(p);
  }

  lower.pop();
  upper.pop();
  return lower.concat(upper);
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.*;

public class AndrewMonotoneChain {
    private static long cross(int[] a, int[] b, int[] c) {
        return (long) (b[0] - a[0]) * (c[1] - a[1]) - (long) (b[1] - a[1]) * (c[0] - a[0]);
    }

    public static List<int[]> convexHull(int[][] points, boolean includeCollinear) {
        Arrays.sort(points, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> pts = new ArrayList<>();
        for (int[] p : points) {
            if (pts.isEmpty() || pts.get(pts.size() - 1)[0] != p[0] || pts.get(pts.size() - 1)[1] != p[1]) {
                pts.add(p);
            }
        }
        int n = pts.size();
        if (n <= 1) return pts;

        boolean allCol = true;
        for (int[] p : pts) if (cross(pts.get(0), pts.get(n - 1), p) != 0) { allCol = false; break; }
        if (allCol) return includeCollinear ? pts : Arrays.asList(pts.get(0), pts.get(n - 1));

        List<int[]> lower = new ArrayList<>();
        for (int[] p : pts) {
            while (lower.size() >= 2) {
                long cp = cross(lower.get(lower.size() - 2), lower.get(lower.size() - 1), p);
                if (includeCollinear ? cp < 0 : cp <= 0) lower.remove(lower.size() - 1);
                else break;
            }
            lower.add(p);
        }
        List<int[]> upper = new ArrayList<>();
        for (int i = n - 1; i >= 0; i--) {
            int[] p = pts.get(i);
            while (upper.size() >= 2) {
                long cp = cross(upper.get(upper.size() - 2), upper.get(upper.size() - 1), p);
                if (includeCollinear ? cp < 0 : cp <= 0) upper.remove(upper.size() - 1);
                else break;
            }
            upper.add(p);
        }
        lower.remove(lower.size() - 1);
        upper.remove(upper.size() - 1);
        lower.addAll(upper);
        return lower;
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <algorithm>
#include <utility>
#include <vector>

using Point = std::pair<long long, long long>;

long long cross(const Point& a, const Point& b, const Point& c) {
    return (b.first - a.first) * (c.second - a.second)
         - (b.second - a.second) * (c.first - a.first);
}

std::vector<Point> andrewConvexHull(std::vector<Point> pts, bool includeCollinear = false) {
    std::sort(pts.begin(), pts.end());
    pts.erase(std::unique(pts.begin(), pts.end()), pts.end());
    int n = static_cast<int>(pts.size());
    if (n <= 1) return pts;

    bool allCol = true;
    for (const auto& p : pts) {
        if (cross(pts[0], pts[n - 1], p) != 0) { allCol = false; break; }
    }
    if (allCol) return includeCollinear ? pts : std::vector<Point>{pts[0], pts[n - 1]};

    auto bad = [&](const Point& a, const Point& b, const Point& c) {
        long long cp = cross(a, b, c);
        return includeCollinear ? cp < 0 : cp <= 0;
    };

    std::vector<Point> lower, upper;
    for (const auto& p : pts) {
        while (lower.size() >= 2 && bad(lower[lower.size() - 2], lower.back(), p)) lower.pop_back();
        lower.push_back(p);
    }
    for (int i = n - 1; i >= 0; --i) {
        while (upper.size() >= 2 && bad(upper[upper.size() - 2], upper.back(), pts[i])) upper.pop_back();
        upper.push_back(pts[i]);
    }
    lower.pop_back();
    upper.pop_back();
    lower.insert(lower.end(), upper.begin(), upper.end());
    return lower;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package geometry

import "sort"

func AndrewConvexHull(points []Point, includeCollinear bool) []Point {
	pts := append([]Point(nil), points...)
	sort.Slice(pts, func(i, j int) bool {
		if pts[i].X != pts[j].X {
			return pts[i].X < pts[j].X
		}
		return pts[i].Y < pts[j].Y
	})
	uniq := pts[:0]
	for _, p := range pts {
		if len(uniq) == 0 || uniq[len(uniq)-1] != p {
			uniq = append(uniq, p)
		}
	}
	n := len(uniq)
	if n <= 1 {
		return uniq
	}
	allCol := true
	for _, p := range uniq {
		if cross(uniq[0], uniq[n-1], p) != 0 {
			allCol = false
			break
		}
	}
	if allCol {
		if includeCollinear {
			return uniq
		}
		return []Point{uniq[0], uniq[n-1]}
	}

	bad := func(a, b, c Point) bool {
		cp := cross(a, b, c)
		if includeCollinear {
			return cp < 0
		}
		return cp <= 0
	}

	var lower, upper []Point
	for _, p := range uniq {
		for len(lower) >= 2 && bad(lower[len(lower)-2], lower[len(lower)-1], p) {
			lower = lower[:len(lower)-1]
		}
		lower = append(lower, p)
	}
	for i := n - 1; i >= 0; i-- {
		p := uniq[i]
		for len(upper) >= 2 && bad(upper[len(upper)-2], upper[len(upper)-1], p) {
			upper = upper[:len(upper)-1]
		}
		upper = append(upper, p)
	}
	return append(lower[:len(lower)-1], upper[:len(upper)-1]...)
}
```

</details>


运行代码对比 `includeCollinear = false`（输出 4 个角点）和 `includeCollinear = true`（精确保留边上全部 8 个共线栅栏桩且自动踢掉内点 `(1, 1)`），你就彻底掌握了生产级的二维凸包实现。

## 凸包的常见衍生与下一步学习路线

拿下一圈凸包顶点之后，计算几何里还有几项直接架在凸包之上的明星玩法。

最著名的是**旋转卡壳（Rotating Calipers）**。想在平面十万个点里找距离最远的两个点（点集直径），暴力两两算距离需要 $O(n^2)$。其实最远点对一定同时落在凸包顶点上，先 $O(n \log n)$ 求出凸包，再用两条平行切线绕凸包卡着转一圈，仅需 $O(n)$ 就能算出最远点对和最小面积外接矩形。

另外在三维图形学里，**Quickhull** 把分治思想搬到了三维空间，通过不断找离当前三角面最远的点向外撑开多面体，也是很多科学计算库的默认内核。

学完凸包后，顺着这条路线把整个计算几何模块一鼓作气打通最顺滑：

第一步立刻学习姐妹专题 [线段相交检测](https://algo.codefather.cn/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，同样用刚才已经滚瓜烂熟的二维向量叉积，在 $O(1)$ 内解决射线碰撞、跨立实验与精确交点坐标计算。

第二步回看另一道 $O(n \log n)$ 经典几何题 [平面最近点对](https://algo.codefather.cn/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，把「求最远点对（凸包 + 旋转卡壳）」与「求最近点对（分治带宽剪枝）」两座高峰联系起来。

第三步重温 [单调栈](https://algo.codefather.cn/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) 并刷一道站内高赞题 [柱状图中的最大矩形](https://algo.codefather.cn/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)，顺手攻克下方关联的 LC 587 安装栅栏，亲手把 Andrew 单调链交上评测系统拿个满绿通过。

## 配套 LeetCode 真题

- [#587 安装栅栏](https://leetcode.cn/problems/erect-the-fence/) (Hard)
- [#149 直线上最多的点数](https://leetcode.cn/problems/max-points-on-a-line/) (Hard)
- [#812 最大三角形面积](https://leetcode.cn/problems/largest-triangle-area/) (Easy)
- [#1232 缀点成线](https://leetcode.cn/problems/check-if-it-is-a-straight-line/) (Easy)

## 常见问题 (FAQ)

**Q: 极角排序为什么不能直接用 Math.atan2(y - y0, x - x0) 来排？**

因为 atan2 返回的是有精度限制的 IEEE-754 双精度浮点数。当两个点坐标很大且几乎共线（比如斜率相差 10⁻¹⁶）时，atan2 可能把原本不共线的点算成相同浮点角，或者把共线点顺序排反。改用纯整数叉积 (x1 - x0)(y2 - y0) - (y1 - y0)(x2 - x0) 既免去三角函数开销又做到 100% 精确无误差。

**Q: 求凸包时怎么决定弹出条件写 cross <= 0 还是 cross < 0？**

看题目对「落在凸包边上的共线中间点」的要求。绝大多数标准凸包定义只需要最精简的角点（剔除边上多余的共线点），此时写 cross <= 0；如果业务或题目（比如 LeetCode 587 安装栅栏）要求把恰好踩在围栏边上的所有树都算进答案，则改为严格 cross < 0，并优先使用 Andrew 单调链防特判出错。

**Q: 凸包算法能打破 O(n log n) 的理论下界吗？**

对于一般未排序点集，不能打破。因为我们可以把任意实数排序问题规约到二维凸包：把每个数 x 映射成抛物线上的点 (x, x²)，求出的逆时针凸包顺序正好就是原始数字的升序序列。既然基于比较的排序下界是 Ω(n log n)，求一般点集凸包的下界同样是 Ω(n log n)。唯一突破是输出敏感算法（如 Chan 算法 O(n log h)），当凸包顶点数 h 远小于 n 时更快。

**Q: 算出凸包顶点后，怎么顺手算出这个凸多边形的面积和周长？**

周长直接累加相邻顶点 (H[i], H[(i + 1) % k]) 之间的欧氏距离即可。面积则使用著名的「鞋带公式（Shoelace Formula）」：对所有相邻顶点累加 x[i] * y[i + 1] - y[i] * x[i + 1]，取绝对值除以 2，全程依然只靠加减乘法，O(h) 一步出结果。

**Q: 输入点全部共线，或者只有 1 到 2 个点时，凸包应该返回什么？**

凸包在几何上定义是包含点集的最小凸集。去重后如果只有 1 个点就返回该点，2 个点返回线段两端点；如果所有点共线，极简凸包返回最远的两个端点，保留共线模式则返回排好序的全体去重点。提前写好去重和全共线判断可以避免上下壳拼接产生重复点。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
