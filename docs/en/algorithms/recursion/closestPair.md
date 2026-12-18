# Closest Pair of Points (平面最近点对)

> **Interactive Visualizer & 6-Language Runnable Code Lab**: [https://algo.codefather.cn/en/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/recursion/closestPair?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

The Closest Pair of Points algorithm finds the two nearest points among n 2D coordinates in strict O(n log n) time using Divide and Conquer—splitting points by X-coordinate, recursing for the smaller half-plane distance d, and scanning only a narrow 2d-wide central strip.

Its celebrated geometric breakthrough uses the pigeonhole principle to prove that once strip points are ordered by Y-coordinate, each point needs to inspect at most 7 following neighbors—and merging Y-order bottom-up eliminates inner sorting to achieve strict O(n log n) time and O(n) space.

Air-traffic collision alerts, LBS store-density checks, broad-phase game physics, and VLSI/PCB spacing verification all draw on spatial divide-and-conquer. Lock in the 8-box pigeonhole proof first: it reveals why a seemingly nested strip loop actually runs in O(1) work per point.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Recursion & Divide-Conquer | `O(n log n)` | `O(n)` | `O(n log n)` |

![Closest Pair of Points Whiteboard Diagram](../../../../assets/whiteboard/closestPair-en.jpg)

## Finding the Two Closest Aircraft on a Radar Screen

Imagine building an air-traffic collision radar or auditing 100,000 retail store locations on a map to flag the two closest coordinates `(x, y)` immediately.

Checking every pair with brute force takes $\frac{n(n - 1)}{2}$ distance calculations—nearly 5 billion pairs for 100,000 points ($O(n^2)$). On a 1D number line, sorting once in $O(n \log n)$ puts the closest pair right next to each other, so a single linear pass solves it. In 2D, however, two points with almost identical `x` coordinates might sit miles apart in `y`, while points separated by dozens of X-ranks can nearly touch in the plane. To conquer 2D efficiently, we turn to one of the crown jewels of [Divide and Conquer](https://algo.codefather.cn/en/algorithms/recursion/divideAndConquer?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Splitting Along X and Filtering the Central Strip

Start by sorting all $n$ points by ascending `x` coordinate. Draw a vertical dividing line $x = x_{\text{mid}}$ splitting the set evenly into a left half $P_L$ and a right half $P_R$.

Just like Maximum Subarray, the global closest pair lies in one of three places: strictly inside $P_L$ (min distance $d_L$), strictly inside $P_R$ (min distance $d_R$), or straddling the vertical midline with one point on each side.

Set $d = \min(d_L, d_R)$. Any crossing pair closer than $d$ **must** have both points horizontally closer than $d$ to the midline: $|x - x_{\text{mid}}| < d$. Everything outside that **$2d$-wide vertical strip** can be discarded outright. Order the remaining strip points by ascending `y` and, for each point $p_i$, check subsequent points $p_j$ until $p_j.y - p_i.y \ge d$, at which point you immediately `break`.

## Why Each Strip Point Checks at Most 7 Neighbors

At first glance, that nested `for` loop inside the strip looks like it could still collapse to $O(n^2)$ if every point falls near the midline. The celebrated **8-box pigeonhole proof** proves otherwise.

![8-box pigeonhole proof tiling the 2d × d search box into (d/2) × (d/2) squares with diagonal 0.707d < d](../../../../assets/whiteboard/closestPair-strip-8box-en.jpg)

Fix any point $p_i = (x_i, y_i)$ in the Y-sorted strip. Any later point $p_j$ ($y_j \ge y_i$) that could lie strictly closer than $d$ must inhabit the **$2d \times d$ rectangle** spanning $[x_{\text{mid}} - d, x_{\text{mid}} + d]$ horizontally and $[y_i, y_i + d)$ vertically.

Split both the left $d \times d$ square and the right $d \times d$ square into four smaller $\frac{d}{2} \times \frac{d}{2}$ squares—8 boxes in total. What is the maximum distance between two points inside the same $\frac{d}{2} \times \frac{d}{2}$ box?

$$\text{Box Diagonal} = \sqrt{\left(\frac{d}{2}\right)^2 + \left(\frac{d}{2}\right)^2} = \frac{\sqrt{2}}{2}\, d \approx 0.707\, d < d$$

Suppose two points fell inside the same box on the left side of the midline. Both belong to $P_L$, so their distance must be at least $d_L \ge d$—contradicting the box's maximum span of $0.707 d$! The exact same contradiction holds on the right side.

Therefore, each of the 8 boxes can hold **at most 1 point**. Subtracting $p_i$ itself leaves **at most 7 other points** inside the search rectangle (a tighter geometric packing even trims it to 6). **Because every point inspects at most a constant number of neighbors, scanning the entire strip always runs in strict $O(n)$ time.**

## Merging Y-Coordinates to Reach Strict O(n log n)

There is one subtle catch that separates $O(n \log^2 n)$ from textbook $O(n \log n)$. Calling `strip.sort(by y)` at every recursion level adds $O(n \log n)$ work per level, giving $O(n \log^2 n)$ overall.

![Bottom-up O(n) two-pointer Y-merge eliminating inner strip.sort() to achieve strict O(n log n)](../../../../assets/whiteboard/closestPair-y-merge-en.jpg)

To shave off that extra $\log n$ factor, weave [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) directly into the recursion! At base cases ($\le 3$ points), brute-force the min distance and sort those few points by `y`. On the way back up, both `[left..mid]` and `[mid+1..right]` are already sorted by `y`, so a single $O(n)$ two-pointer merge sorts `[left..right]` by `y`! Filtering $|x - x_{\text{mid}}| < d$ from that already-sorted range yields a Y-sorted strip in $O(n)$ with zero inner sorting—giving $T(n) = 2T(n/2) + O(n) \Rightarrow O(n \log n)$.

As a clean engineering bonus, track **squared distances** `dx * dx + dy * dy` throughout recursion and take `Math.sqrt` only once at the end.

| Implementation | Time | Space | Strip Ordering Strategy | Best Fit |
| --- | --- | --- | --- | --- |
| Brute Force | $O(n^2)$ | $O(1)$ | None | Tiny inputs ($n \le 2000$) & cross-checking |
| Strip-Sort D&C | $O(n \log^2 n)$ | $O(n)$ | Call `sort` on strip per level | Fast, clean interview whiteboarding |
| Bottom-Up Y-Merge D&C | $O(n \log n)$ | $O(n)$ | $O(n)$ two-pointer merge by `y` | Asymptotically optimal production/contest solution |
| Sweep Line + Balanced BST | $O(n \log n)$ | $O(n)$ | Maintain Y-ordered tree over `[x - d, x]` | Iterative non-recursive alternative |

## Step-by-Step Trace on Six Plane Points

Trace `[(2, 3), (12, 30), (40, 50), (5, 1), (12, 10), (3, 4)]`:

1. **Pre-sort by `x`**: `[(2, 3), (3, 4), (5, 1), (12, 10), (12, 30), (40, 50)]`, midline $x_{\text{mid}} = 5$.
2. **Left half**: `[(2, 3), (3, 4), (5, 1)]` yields $d_L = \sqrt{2} \approx 1.414$ between `(2, 3)` and `(3, 4)`.
3. **Right half**: `[(12, 10), (12, 30), (40, 50)]` yields $d_R = 20$ between `(12, 10)` and `(12, 30)`.
4. **Combine bound**: $d = \min(1.414, 20) = 1.414$ (squared bound = `2`).
5. **Filter strip**: Only points with $|x - 5| < 1.414$ enter—just `(5, 1)` alone—so no crossing pair beats $d$, confirming $\sqrt{2} \approx 1.414$.

Whenever a closer pair straddles the midline—say `(4.8, 5)` on the left and `(5.2, 5.1)` on the right—both land inside the strip and immediately beat $d_L$ and $d_R$.

## Four Production Engineering Use Cases

In **air-traffic control and autonomous-driving radar**, detecting the tightest proximity among thousands of tracked objects per frame requires $O(n \log n)$ spatial splitting instead of quadratic pairwise checks.

In **GIS and ride-hailing / retail LBS analytics**, verifying store franchise spacing constraints or clustering dense driver coordinates across cities uses the same spatial partitioning principles.

In **game physics engines (broad-phase collision detection)**, engines prune distant objects via axis sorting and spatial partitions before running costly narrow-phase geometry tests.

In **VLSI and PCB Design Rule Checking (DRC)**, layout verifiers scan millions of circuit pads for spacing violations that could cause electrical shorts.

## Divide and Conquer vs. Sweep Line and Spatial Grids

For static point sets with uneven clustering, $O(n \log n)$ Divide and Conquer or Sweep Line + Balanced BST guarantees worst-case performance without tuning grid cell sizes. When points arrive and depart dynamically—or when querying K-nearest neighbors repeatedly—switch to a KD-Tree, Quadtree, or spatial grid hashing. Also pair Closest Pair with [Graham Scan Convex Hull](https://algo.codefather.cn/en/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning): spatial D&C finds the **closest** pair, while Convex Hull + Rotating Calipers finds the **farthest** pair in $O(n \log n)$.

## Build Strip-Sort D&C With Brute Check, Then Upgrade to Strict O(n log n)

### 1. Intuitive O(n log² n) Strip-Sort D&C With Brute-Force Cross-Check

This clean first version tracks squared distances and cross-checks against an $O(n^2)$ reference solver across standard, crossing-winner, duplicate-point (distance 0), and vertical-line inputs.

#### 💻 Strip-Sort Closest Pair D&C (O(n log² n) With Brute Cross-Check)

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


### 2. Strict O(n log n) Bottom-Up Y-Merge Divide and Conquer

Watch one critical detail: **capture `const midX = pts[mid].x` BEFORE recursing**, because the two recursive calls reorder their halves in place by `y`. Merging the two Y-sorted halves in $O(n)$ removes `strip.sort` completely and runs in strict $O(n \log n)$.

#### 💻 Strict O(n log n) Bottom-Up Y-Merge Closest Pair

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


## Classic Variants of Closest Pair

The exact same framework extends to **3D Closest Pair** (still $O(n \log n)$ with a 3D bounding-box packing constant), **Manhattan ($L_1$) Closest Pair** (swap only the distance metric), **Sweep Line + Balanced BST** (sliding X-window without recursion), and **Farthest Pair of Points** via [Graham Scan Convex Hull](https://algo.codefather.cn/en/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) + Rotating Calipers.

## What to Learn Next

1. Complete your computational geometry toolkit with [Graham Scan Convex Hull](https://algo.codefather.cn/en/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Line Segment Intersection](https://algo.codefather.cn/en/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
2. Connect the Y-merge trick back to [Merge Sort](https://algo.codefather.cn/en/algorithms/sorting/mergeSort?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Maximum Subarray (D&C)](https://algo.codefather.cn/en/algorithms/recursion/maximumSubarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).
3. Practice crossing-split and 2D spatial reduction on [Maximum Subarray](https://algo.codefather.cn/en/problems/53-maximum-subarray?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning) and [Search a 2D Matrix II](https://algo.codefather.cn/en/problems/240-search-a-2d-matrix-ii?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning).

## Curated LeetCode Practice

- [#973 K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) (Medium)
- [#1584 Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) (Medium)
- [#587 Erect the Fence](https://leetcode.com/problems/erect-the-fence/) (Hard)
- [#149 Max Points on a Line](https://leetcode.com/problems/max-points-on-a-line/) (Hard)

## Frequently Asked Questions

**Q: Why do some textbooks say at most 6 strip neighbors while others say 7?**

Both bounds are valid and depend on how the 2d × d rectangle is tiled. Tiling into eight (d/2) × (d/2) squares gives the clean 8 - 1 = 7 bound, while a tighter geometric packing refines it to 6. In code, simply break as soon as dy * dy >= bestSq—no magic constant needed.

**Q: How does the Closest Pair algorithm behave if two input points have identical coordinates?**

Identical points sit adjacent after X-sorting, yielding squared distance 0 immediately in a base case. Upstream strip filters |x - midX|² < 0 then skip cleanly and return exact distance 0.

**Q: If all points share the exact same x-coordinate (a vertical line), does Divide and Conquer degrade to O(n²)?**

No! Because we split by array index (not distinct x values) and break strictly on dy² >= bestSq, each half still yields its vertical gap d, so every point in the Y-sorted strip breaks after a constant number of checks, keeping O(n log n).

**Q: Why should the algorithm compare squared distances dx² + dy² and defer Math.sqrt until the very end?**

Square root is strictly monotonic for non-negative values (a < b iff a² < b²). Comparing squared distances skips expensive sqrt instructions and avoids intermediate rounding errors—just use 64-bit numbers to prevent overflow.

**Q: Does Divide-and-Conquer Closest Pair generalize to 3D space without losing O(n log n) time?**

Yes—3D Closest Pair still runs in O(n log n)! Splitting along X and filtering the 2d-thick slab for neighbors within d in both Y and Z preserves a constant 3D packing bound per point.

**Q: Can you find the Farthest Pair of Points just by changing min to max in this Closest Pair algorithm?**

No—the strip pruning and pigeonhole bound rely on proximity around the midline. Farthest points always lie on the outer boundary, so the optimal O(n log n) approach computes the Convex Hull (Graham Scan) followed by Rotating Calipers.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
