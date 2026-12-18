# Line Segment Intersection (线段相交检测)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Line Segment Intersection determines in O(1) time and O(1) space whether two 2D line segments cross, touch at an endpoint, or overlap collinearly. Rather than solving slope-intercept equations (y = kx + b) that break on vertical lines and suffer floating-point drift, it pairs an Axis-Aligned Bounding Box (AABB) fast-rejection check with a Cross-Product Straddle Test using pure additions, subtractions, and multiplications.

Normalizing cross-product signs prevents 64-bit multiplication overflow on large coordinates and cleanly handles every edge case—proper X-crossings, T-junction endpoint touches, collinear overlaps, and disjoint collinear segments. When exact intersection coordinates are needed, vector parametric equations compute them without dividing by slope.

Game raycasting and collision detection, CAD/PCB routing checks, GIS point-in-polygon geofencing, and trajectory collision prediction all build directly on this primitive.

The #1 intuition to remember is that both stages are essential: bounding-box rejection eliminates far-away and disjoint collinear segments in nanoseconds, while mutual cross-product straddling confirms each segment's endpoints lie on opposite sides of the other.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Computational Geometry | `O(1)` | `O(1)` | `O(1)` |

![Line Segment Intersection Whiteboard Diagram](../../../../assets/whiteboard/lineIntersection-en.jpg)

## Stop Solving Segment Intersections With y = kx + b

When checking whether a laser beam hits a 2D wall, solving high-school equations $y = k_1 x + b_1$ and $y = k_2 x + b_2$ quickly turns brittle: vertical walls trigger division-by-zero on infinite slope, parallel overlaps demand tangled special cases, and floating-point division introduces subtle boundary glitches.

Computational geometry replaces slope equations completely with a two-stage pipeline—**Bounding-Box Fast Rejection** plus a **Cross-Product Straddle Test**—using zero divisions and zero floating-point errors on integer coordinates.

## Why Both Stages Are Strictly Necessary

### 1. Stage 1 Axis-Aligned Bounding Box (AABB) Fast Rejection

Segments `AB` and `CD` can intersect only if both their X-axis projections and Y-axis projections overlap:

$$\max(A_x, B_x) \ge \min(C_x, D_x) \quad \text{and} \quad \max(C_x, D_x) \ge \min(A_x, B_x)$$

(and identically for Y). Beyond discarding most distant pairs in nanoseconds, AABB rejection is what catches **disjoint collinear segments** that slip past raw cross-product zeros.

### 2. Stage 2 Mutual Cross-Product Straddle Test

Compute four signed orientations using the 2D cross product:
- $d_1 = \overrightarrow{AB} \times \overrightarrow{AC}$ and $d_2 = \overrightarrow{AB} \times \overrightarrow{AD}$ test whether `C` and `D` lie on opposite sides of line `AB`.
- $d_3 = \overrightarrow{CD} \times \overrightarrow{CA}$ and $d_4 = \overrightarrow{CD} \times \overrightarrow{CB}$ test whether `A` and `B` lie on opposite sides of line `CD`.

![Straddle test intuition: mutual opposite-side signs confirm intersection, while one-sided straddling is rejected](../../../../assets/whiteboard/lineIntersection-straddle-en.jpg)

Both checks must pass: `sgn(d1) * sgn(d2) <= 0` **and** `sgn(d3) * sgn(d4) <= 0`. Always reduce each cross product to its sign `{-1, 0, +1}` before multiplying so large coordinates (up to $10^9$) never overflow 64-bit integers.

## Five Boundary Cases Verified Side by Side

![Four tricky segment edge cases: T-endpoint touch, collinear overlap, disjoint collinear caught by AABB, and vertical line](../../../../assets/whiteboard/lineIntersection-collinear-edge-en.jpg)

| Case | Segments `AB` & `CD` | AABB Check | `sgn(d1)·sgn(d2)` | `sgn(d3)·sgn(d4)` | Verdict |
| --- | --- | --- | --- | --- | --- |
| Proper X-Crossing | `(0,0)-(4,4)` & `(0,4)-(4,0)` | Pass | `-1` | `-1` | Intersect at `(2, 2)` |
| T-Junction Endpoint | `(0,0)-(4,0)` & `(2,0)-(2,3)` | Pass | `0` | `-1` | Intersect at `(2, 0)` |
| Collinear Overlap | `(0,0)-(3,0)` & `(2,0)-(5,0)` | Pass | `0` | `0` | Overlap `(2,0)-(3,0)` |
| Collinear Disjoint | `(0,0)-(2,0)` & `(3,0)-(5,0)` | **Reject** (`2 < 3`) | `0` | `0` | Disjoint (caught by Stage 1!) |
| Overlapping AABB, Same Side | `(0,0)-(4,4)` & `(0,3)-(1,4)` | Pass | `+1` | `+1` | Disjoint (caught by Stage 2!) |

## Computing Exact Coordinates via Parametric Vectors

Represent $P(t) = A + t \vec{u}$ ($\vec{u} = B - A$) and $Q(s) = C + s \vec{v}$ ($\vec{v} = D - C$). Crossing both sides removes slopes entirely:

$$t = \frac{(C - A) \times \vec{v}}{\vec{u} \times \vec{v}}, \qquad s = \frac{(C - A) \times \vec{u}}{\vec{u} \times \vec{v}}$$

When $\vec{u} \times \vec{v} \ne 0$, the segments meet iff $t \in [0, 1]$ and $s \in [0, 1]$, giving exact coordinates $A + t \vec{u}$ even for perfectly vertical lines. When $\vec{u} \times \vec{v} = 0$ and $(C - A) \times \vec{u} = 0$, intersecting the sorted collinear intervals mirrors [Merge Intervals](https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Where Segment Intersection Powers Real-World Engineering

**Game raycasting and collision physics** filter scene edges by bounding boxes before running straddle and parametric hits for bullets and line-of-sight rays.

**CAD, PCB layout, and vector design tools (Figma / Illustrator)** validate non-crossing traces and compute polygon Boolean splits in real time.

**GIS geofencing (Point-in-Polygon)** casts a horizontal ray from a GPS pin and counts segment intersections against polygon edges—odd means inside, even means outside.

**Autonomous trajectory and drone deconfliction** screens predicted linear paths for near-term crossings in microseconds.

## Segments vs. Rays vs. Lines and Sweep-Line Scaling

Parametric equations unify all three primitives: **segments** require $t, s \in [0, 1]$, **rays** require $t \ge 0$, and **infinite lines** require only $\vec{u} \times \vec{v} \ne 0$. To find all $k$ intersections among $n$ segments without an $O(n^2)$ loop, production GIS engines use the **Bentley-Ottmann Sweep-Line Algorithm** backed by a balanced BST in $O((n + k) \log n)$.

## Build Integer Straddle Check, Then Exact Parametric Intersection

### 1. Exact Integer AABB + Signed Straddle Test

Run the JavaScript tab below to verify all five boundary scenarios with zero floating-point math.

#### 💻 Exact Integer AABB + Signed Cross-Product Straddle Test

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


### 2. Vector Parametric Exact Coordinates & Collinear Overlap

This upgraded solver handles vertical lines, endpoint touches, and overlapping collinear sub-segments cleanly.

#### 💻 Parametric Vector Exact Intersection Point & Overlap Segment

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


## Variants and What to Learn Next

1. Pair this cross-product mastery with [Graham Scan Convex Hull](https://algo.codefather.cn/en/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Revisit [Closest Pair of Points](https://algo.codefather.cn/en/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Merge Intervals](https://algo.codefather.cn/en/algorithms/greedy/mergeIntervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice interval overlap thinking on [Merge Intervals](https://algo.codefather.cn/en/problems/56-merge-intervals?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and the curated geometry problems below.

## Curated LeetCode Practice

- [#836 Rectangle Overlap](https://leetcode.com/problems/rectangle-overlap/) (Easy)
- [#1232 Check If It Is a Straight Line](https://leetcode.com/problems/check-if-it-is-a-straight-line/) (Easy)
- [#335 Self Crossing](https://leetcode.com/problems/self-crossing/) (Hard)
- [#149 Max Points on a Line](https://leetcode.com/problems/max-points-on-a-line/) (Hard)

## Frequently Asked Questions

**Q: How do I modify the test for STRICT interior crossing (excluding endpoint touches and collinear overlaps)?**

Simply tighten both checks from <= 0 to strict < 0: sgn(d1) * sgn(d2) < 0 && sgn(d3) * sgn(d4) < 0. Strict opposite sides automatically rule out endpoint touches and all collinear cases.

**Q: How do I test whether a line segment intersects an axis-aligned rectangle (AABB)?**

Either test whether an endpoint lies inside the box or the segment crosses any of its 4 edges, or use the fast Liang-Barsky slab clipping algorithm to clip parameter t in [0, 1] against the X and Y bounds.

**Q: How should I handle floating-point precision errors when coordinates are doubles?**

Introduce an epsilon tolerance (e.g., 1e-9): treat |val| <= eps as 0, accept t in [-eps, 1 + eps], and pad AABB bounds by eps. When inputs have fixed decimals (like GPS coordinates), scaling to integers gives exact arithmetic.

**Q: Checking 100,000 segments pairwise takes O(n²) and times out—what should I use instead?**

Use the Bentley-Ottmann Sweep-Line algorithm: sweep a vertical line across sorted endpoint events while maintaining active segments in a balanced BST, testing only vertically adjacent pairs in O((n + k) log n) total time (or use a BVH / quadtree in games).

**Q: In Ray Casting point-in-polygon tests, how do you avoid double-counting when the ray hits a polygon vertex?**

Use a half-open vertical rule—(y1 > py) !== (y2 > py)—so a shared vertex is counted by only one of its two incident edges and horizontal edges are skipped automatically.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
