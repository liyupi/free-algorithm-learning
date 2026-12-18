# Graham Scan Convex Hull (Graham Scan 凸包算法)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Graham Scan is a classic computational geometry algorithm that wraps a set of 2D points in their smallest enclosing convex polygon—the Convex Hull. It selects the lowest-leftmost point as an anchor, sorts all remaining points counter-clockwise by polar angle, and sweeps through them with a stack that pops any interior vertex causing a clockwise turn.

Sorting dominates runtime at O(n log n), while the stack sweep itself runs in strict O(n) because every point is pushed and popped at most once, using O(n) space. Its modern sibling, Andrew's Monotone Chain, replaces polar-angle sorting with simple lexicographical (x, y) sorting to eliminate angle edge cases.

Game physics bounding hulls, autonomous-driving LiDAR obstacle clustering, GIS geofencing, and OpenCV hand-gesture recognition all rely on convex hulls every day.

The #1 intuition to lock in first is using the 2D cross product as a steering gauge: a positive cross product means a counter-clockwise left turn (keep), while a negative cross product exposes an inward dent—pop the previous vertex until the hull curves outward again.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Computational Geometry | `O(n log n)` | `O(n)` | `O(n log n)` |

![Graham Scan Convex Hull Whiteboard Diagram](../../../../assets/whiteboard/grahamScan-en.jpg)

## Wrapping Nails With a Rubber Band

Imagine hammering nails randomly into a wooden board, stretching a rubber band wide around all of them, and letting go. The band snaps tightly around the outermost nails, enclosing every single nail inside the smallest possible convex polygon—the **Convex Hull**.

Walk counter-clockwise around a convex hull and every corner bends strictly to the **left**; you never turn inward (right). In 1972, Ron Graham published **Graham Scan**, combining polar-angle sorting, cross-product turn tests, and a monotonic stack to compute the convex hull in $O(n \log n)$.

## The 2D Cross Product Exact Steering Without Trigonometry

Avoid `atan2` and floating-point trigonometry whenever possible. Given three consecutive points $A, B, C$, the 2D cross product tests orientation using pure integer arithmetic:

![2D cross-product turn gauge: > 0 counter-clockwise left turn (keep) vs. < 0 clockwise right turn (pop dent)](../../../../assets/whiteboard/grahamScan-cross-turn-en.jpg)

$$\text{cross}(A, B, C) = (x_B - x_A)(y_C - y_A) - (y_B - y_A)(x_C - x_A)$$

- **`> 0`**: Counter-clockwise **left turn**—keep $B$ on the hull.
- **`< 0`**: Clockwise **right turn**—$B$ forms an inward dent; pop $B$ off the stack!
- **`=== 0`**: **Collinear**—pop $B$ for minimal vertices (`<= 0`), or keep $B$ (`< 0`) when boundary collinear points are required (such as LC 587).

## Graham Scan Trace on Six Points

Take anchor `P0(0,0)` and remaining points sorted counter-clockwise by polar angle: `A(3,0), B(1,1), C(3,3), D(1,2), E(0,3)` (a `3×3` square with two interior points `B` and `D`):

| Scanned Point | Cross-Product Check | Turn & Action | Stack State |
| --- | --- | --- | --- |
| Init `P0, A` | Seed base edge | Push both | `[P0, A]` |
| `B(1,1)` | `cross(P0, A, B) = +3` | Left turn -> push `B` | `[P0, A, B]` |
| `C(3,3)` | `cross(A, B, C) = -6` | Right turn! Pop `B` | `[P0, A]` |
| `C(3,3)` (cont.) | `cross(P0, A, C) = +9` | Left turn -> push `C` | `[P0, A, C]` |
| `D(1,2)` | `cross(A, C, D) = +6` | Left turn -> push `D` | `[P0, A, C, D]` |
| `E(0,3)` | `cross(C, D, E) = -3` | Right turn! Pop `D` | `[P0, A, C]` |
| `E(0,3)` (cont.) | `cross(A, C, E) = +9` | Left turn -> push `E` | `[P0, A, C, E]` |

Sorting takes $O(n \log n)$, and because each point enters and exits the stack at most once (identical to [Monotonic Stack](https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)), the sweep takes $O(n)$, giving $O(n \log n)$ total time and $O(n)$ space.

## Why Production Engineers Prefer Andrew's Monotone Chain

Graham Scan's polar-angle sort has one notorious corner case: if collinear points on the closing hull edge must be kept, you have to reverse the final collinear suffix after sorting.

![Andrew's Monotone Chain sorts by (x, y), sweeps left-to-right for lower hull and right-to-left for upper hull](../../../../assets/whiteboard/grahamScan-andrew-chain-en.jpg)

**Andrew's Monotone Chain** skips polar angles altogether. Sort points lexicographically by `(x, y)`, sweep left-to-right with the exact same left-turn stack to build the **lower hull**, then sweep right-to-left to build the **upper hull**, and concatenate them. It stays $O(n \log n)$, avoids angle comparator pitfalls, and toggles collinear boundary retention cleanly.

| Hull Algorithm | Time | Sort Criterion | Trade-Offs |
| --- | --- | --- | --- |
| Graham Scan | $O(n \log n)$ | Polar angle around anchor | Great intuition; collinear closing-edge quirk |
| Andrew's Monotone Chain | $O(n \log n)$ | Lexicographical `(x, y)` | Simplest & safest for production and contests |
| Jarvis March (Gift Wrapping) | $O(nh)$ | None | Output-sensitive; fast when hull size $h$ is tiny, $O(n^2)$ worst case |
| Quickhull | Avg $O(n \log n)$ | Divide & conquer | Generalizes cleanly to 3D and higher dimensions |

## Where Convex Hulls Power Real-World Engineering

**Game physics and collision engines (Unity, Box2D)** wrap complex meshes in tight convex hulls so broad-phase and GJK collision checks run orders of magnitude faster.

**Autonomous driving LiDAR perception** clusters raw 3D point clouds into compact 2D obstacle hulls for real-time path planning.

**GIS geofencing and delivery zones** compute minimal service polygons from store coordinates and pair them with [Line Segment Intersection](https://algo.codefather.cn/en/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) for point-in-polygon tests.

**Computer vision gesture recognition** uses OpenCV's `convexHull` to measure convexity defects between raised fingers.

## Build Polar Graham Scan, Then Upgrade to Andrew's Monotone Chain

### 1. Integer Cross-Product Polar Graham Scan

Run the JavaScript tab below to verify the exact 6-point trace using zero floating-point trigonometry.

#### 💻 Classic Graham Scan (Exact Integer Polar Sort + Stack)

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


### 2. Andrew's Monotone Chain With Collinear Boundary Support

Toggle `includeCollinear` cleanly to handle both strict minimal hulls and LC 587 Erect the Fence boundary posts.

#### 💻 Andrew's Monotone Chain (With Collinear Toggle)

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


## Variants and What to Learn Next

Once you hold the hull vertices, **Rotating Calipers** finds the farthest pair of points (diameter) and minimum-area bounding box in linear $O(n)$ time.

1. Continue immediately to [Line Segment Intersection](https://algo.codefather.cn/en/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) to master cross-product straddle tests.
2. Contrast farthest-pair hulls with [Closest Pair of Points](https://algo.codefather.cn/en/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Review [Monotonic Stack](https://algo.codefather.cn/en/algorithms/patterns/monotonicStack?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), solve [Largest Rectangle in Histogram](https://algo.codefather.cn/en/problems/84-largest-rectangle-in-histogram?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning), and test Andrew's chain on LC 587 below.

## Curated LeetCode Practice

- [#587 Erect the Fence](https://leetcode.com/problems/erect-the-fence/) (Hard)
- [#149 Max Points on a Line](https://leetcode.com/problems/max-points-on-a-line/) (Hard)
- [#812 Largest Triangle Area](https://leetcode.com/problems/largest-triangle-area/) (Easy)
- [#1232 Check If It Is a Straight Line](https://leetcode.com/problems/check-if-it-is-a-straight-line/) (Easy)

## Frequently Asked Questions

**Q: Why shouldn't I sort polar angles with Math.atan2(y - y0, x - x0)?**

atan2 returns floating-point approximations that lose precision on large or nearly collinear integer coordinates, potentially violating comparator transitivity. Integer cross products are both faster and mathematically exact.

**Q: When should the stack pop condition be cross <= 0 versus cross < 0?**

Use cross <= 0 for minimal extreme vertices (dropping redundant collinear points along edges). Use strict cross < 0 with Andrew's Monotone Chain when boundary collinear points must be preserved (as in LC 587).

**Q: Can any general 2D convex hull algorithm beat the O(n log n) lower bound?**

Not in general: mapping any real numbers x to parabola points (x, x^2) makes the convex hull recover their sorted order, proving an Omega(n log n) lower bound. Output-sensitive algorithms like Chan's algorithm achieve O(n log h), beating O(n log n) only when hull size h is small.

**Q: Once I have the counter-clockwise convex hull vertices, how do I compute its area and perimeter?**

Sum Euclidean distances between consecutive hull edges for perimeter, and use the Shoelace Formula—0.5 * |sum(x_i * y_{i+1} - y_i * x_{i+1})|—to compute exact area in O(h).

**Q: What should convex hull return when all input points are collinear or fewer than 3 points exist?**

After deduplicating, 1 or 2 points return themselves. For 3+ fully collinear points, minimal convex hull returns the two extreme endpoints, while collinear-inclusive mode returns all unique points along the segment.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
