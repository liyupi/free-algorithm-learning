# Graham Scan Convex Hull (Graham Scan 凸包算法)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Graham Scan Convex Hull — Sort points by polar angle and maintain a stack via cross-product turns to wrap the convex hull in O(n log n). It runs in O(n log n) time and O(n) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Computational Geometry | `O(n log n)` | `O(n)` | `O(n log n)` |

## Wrapping Nails With a Rubber Band

Picture Yupi hammering nails into a wooden board and stretching a rubber band around all of them. When released, the band snaps tightly onto the outermost nails, forming the **Convex Hull**, the smallest convex polygon enclosing every point.

Brute force tests every pair of points as a candidate edge and checks whether all remaining points lie on one side, taking $O(n^3)$ time.

## Walking Counter-Clockwise With Only Left Turns

Graham Scan observes that walking counter-clockwise around a convex polygon never turns right. Any right turn means the previous corner bends inward and belongs inside the hull, not on its boundary.

The algorithm runs in three crisp stages:
1. Pick the lowest point `P0` (breaking ties by smallest `x`), which is guaranteed to be on the hull.
2. Sort all remaining points by increasing counter-clockwise polar angle around `P0` (closer points first on ties).
3. Push points onto a stack one by one. Before pushing a new point `C`, inspect the top two points `A` and `B`. While `A -> B -> C` does not make a left turn, pop `B`.

Direction is determined using the 2D cross product $(x_B - x_A)(y_C - y_A) - (y_B - y_A)(x_C - x_A)$: positive means left turn, negative means right turn, and zero means collinear.

**Each point enters and leaves the stack at most once**, so the scan itself is $O(n)$ and sorting dominates at $O(n \log n)$ time and $O(n)$ space.

## Tracing 5 Points

Consider `P0(0, 0)`, `P1(3, 0)`, `P2(1, 1)`, `P3(2, 3)`, and `P4(0, 2)`, already sorted by polar angle around `P0(0, 0)`:
1. Push `(0, 0)`, `(3, 0)`, `(1, 1)`. `P0 -> P1 -> P2` has cross product `3 > 0` (left turn).
2. Next is `P3(2, 3)`. Check `(3, 0) -> (1, 1) -> (2, 3)`: cross product is $(-2)(3) - (1)(-1) = -5 < 0$ (right turn!). Pop `(1, 1)`.
3. Recheck `(0, 0) -> (3, 0) -> (2, 3)`: cross product is `9 > 0` (left turn). Push `(2, 3)`.
4. Next is `P4(0, 2)`. Check `(3, 0) -> (2, 3) -> (0, 2)`: cross product is `7 > 0` (left turn). Push `(0, 2)`.

Final convex hull: `(0, 0) -> (3, 0) -> (2, 3) -> (0, 2)`, with interior point `(1, 1)` cleanly removed.

## Applications and Common Pitfalls

Convex hulls power bounding volumes in game physics, GIS territory fences, and robotics obstacle envelopes.

Watch three pitfalls: compare angles with integer cross products inside the comparator instead of floating-point `atan2`, verify whether collinear boundary points should be kept or dropped (`< 0` vs `<= 0`), and handle edge cases with fewer than 3 points or all-collinear inputs.

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def graham_scan(points):
    """
    Graham Scan 凸包算法
    
    Args:
        points (list): 平面上的点集，每个点为(x,y)坐标对
    
    Returns:
        list: 构成凸包的点集，按逆时针顺序排列
    """
    # 如果点数小于3，无法形成凸包
    if len(points) < 3:
        return points.copy()
    
    # 找到Y坐标最小的点，如果有多个，则取X坐标最小的那个
    lowest_point = min(points, key=lambda p: (p[1], p[0]))
    
    # 按照相对于最低点的极角排序
    def polar_angle(p):
        # 使用叉积计算极角，避免使用atan2
        return cross_product(lowest_point, p, (lowest_point[0] + 1, lowest_point[1]))
    
    # 计算从p1到p2再到p3的叉积
    def cross_product(p1, p2, p3):
        return (p2[0] - p1[0]) * (p3[1] - p1[1]) - (p2[1] - p1[1]) * (p3[0] - p1[0])
    
    # 计算两点之间的欧氏距离
    def distance(p1, p2):
        return ((p2[0] - p1[0]) ** 2 + (p2[1] - p1[1]) ** 2) ** 0.5
    
    # 按照极角排序，相同极角按距离排序
    sorted_points = sorted(
        [p for p in points if p != lowest_point],
        key=lambda p: (-polar_angle(p), distance(lowest_point, p))
    )
    
    # 将最低点插入到排序后的数组头部
    sorted_points.insert(0, lowest_point)
    
    # 初始化凸包栈
    convex_hull = [sorted_points[0], sorted_points[1]]
    
    # Graham扫描主循环
    for i in range(2, len(sorted_points)):
        # 当凸包栈中至少有两个点，且栈顶的三个点（栈顶两点和当前点）不满足"左转"时，弹出栈顶点
        while (
            len(convex_hull) >= 2 and
            cross_product(
                convex_hull[-2],
                convex_hull[-1],
                sorted_points[i]
            ) <= 0
        ):
            convex_hull.pop()
        
        # 将当前点加入凸包栈
        convex_hull.append(sorted_points[i])
    
    return convex_hull
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * Graham Scan 凸包算法
 * @param {Array} points - 平面上的点集，每个点格式为{x, y}
 * @return {Array} - 构成凸包的点集，按逆时针顺序排列
 */
function grahamScan(points) {
  // 如果点数小于3，无法形成凸包
  if (points.length < 3) {
    return [...points];
  }

  // 找到Y坐标最小的点，如果有多个，则取X坐标最小的那个
  let lowestPoint = points[0];
  for (let i = 1; i < points.length; i++) {
    if (points[i].y < lowestPoint.y || (points[i].y === lowestPoint.y && points[i].x < lowestPoint.x)) {
      lowestPoint = points[i];
    }
  }

  // 按照相对于最低点的极角排序
  const sortedPoints = [...points];
  
  // 移除最低点，并在排序后重新插入
  const lowestIndex = sortedPoints.findIndex(p => p.x === lowestPoint.x && p.y === lowestPoint.y);
  sortedPoints.splice(lowestIndex, 1);
  
  // 按照极角排序
  sortedPoints.sort((a, b) => {
    const cross = crossProduct(lowestPoint, a, b);
    if (cross === 0) {
      // 如果三点共线，则按距离排序
      return distance(lowestPoint, a) - distance(lowestPoint, b);
    }
    return cross > 0 ? -1 : 1;
  });
  
  // 将最低点插入到排序后的数组头部
  sortedPoints.unshift(lowestPoint);
  
  // 初始化凸包栈
  const convexHull = [sortedPoints[0], sortedPoints[1]];
  
  // Graham扫描主循环
  for (let i = 2; i < sortedPoints.length; i++) {
    // 当凸包栈中至少有两个点
    // 且栈顶的三个点（栈顶两点和当前点）不满足"左转"时
    // 弹出栈顶点
    while (
      convexHull.length >= 2 &&
      crossProduct(
        convexHull[convexHull.length - 2],
        convexHull[convexHull.length - 1],
        sortedPoints[i]
      ) <= 0
    ) {
      convexHull.pop();
    }
    
    // 将当前点加入凸包栈
    convexHull.push(sortedPoints[i]);
  }
  
  return convexHull;
}

// 计算从p1到p2再到p3的叉积
// 返回值 > 0 表示p1-p2-p3是逆时针转向
// 返回值 < 0 表示p1-p2-p3是顺时针转向
// 返回值 = 0 表示p1-p2-p3在一条直线上
function crossProduct(p1, p2, p3) {
  return (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
}

// 计算两点之间的欧氏距离
function distance(p1, p2) {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Graham Scan Convex Hull
/**
 * Graham Scan 凸包算法
 * @param {Array} points - 平面上的点集，每个点格式为{x, y}
 * @return {Array} - 构成凸包的点集，按逆时针顺序排列
 */
function grahamScan(points) {
  // 如果点数小于3，无法形成凸包
  if (points.length < 3) {
    return [...points];
  }

  // 找到Y坐标最小的点，如果有多个，则取X坐标最小的那个
  let lowestPoint = points[0];
  for (let i = 1; i < points.length; i++) {
    if (points[i].y < lowestPoint.y || (points[i].y === lowestPoint.y && points[i].x < lowestPoint.x)) {
      lowestPoint = points[i];
    }
  }

  // 按照相对于最低点的极角排序
  const sortedPoints = [...points];
  
  // 移除最低点，并在排序后重新插入
  const lowestIndex = sortedPoints.findIndex(p => p.x === lowestPoint.x && p.y === lowestPoint.y);
  sortedPoints.splice(lowestIndex, 1);
  
  // 按照极角排序
  sortedPoints.sort((a, b) => {
    const cross = crossProduct(lowestPoint, a, b);
    if (cross === 0) {
      // 如果三点共线，则按距离排序
      return distance(lowestPoint, a) - distance(lowestPoint, b);
    }
    return cross > 0 ? -1 : 1;
  });
  
  // 将最低点插入到排序后的数组头部
  sortedPoints.unshift(lowestPoint);
  
  // 初始化凸包栈
  const convexHull = [sortedPoints[0], sortedPoints[1]];
  
  // Graham扫描主循环
  for (let i = 2; i < sortedPoints.length; i++) {
    // 当凸包栈中至少有两个点
    // 且栈顶的三个点（栈顶两点和当前点）不满足"左转"时
    // 弹出栈顶点
    while (
      convexHull.length >= 2 &&
      crossProduct(
        convexHull[convexHull.length - 2],
        convexHull[convexHull.length - 1],
        sortedPoints[i]
      ) <= 0
    ) {
      convexHull.pop();
    }
    
    // 将当前点加入凸包栈
    convexHull.push(sortedPoints[i]);
  }
  
  return convexHull;
}

// 计算从p1到p2再到p3的叉积
// 返回值 > 0 表示p1-p2-p3是逆时针转向
// 返回值 < 0 表示p1-p2-p3是顺时针转向
// 返回值 = 0 表示p1-p2-p3在一条直线上
function crossProduct(p1, p2, p3) {
  return (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
}

// 计算两点之间的欧氏距离
function distance(p1, p2) {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

/**
 * Graham Scan 凸包算法
 */
public class GrahamScan {
    
    /**
     * 表示二维平面上的点
     */
    static class Point {
        double x, y;
        
        public Point(double x, double y) {
            this.x = x;
            this.y = y;
        }
    }
    
    /**
     * 计算凸包
     * 
     * @param points 平面上的点集
     * @return 构成凸包的点集，按逆时针顺序排列
     */
    public static List<Point> computeConvexHull(List<Point> points) {
        if (points.size() < 3) {
            return new ArrayList<>(points);
        }
        
        // 找到Y坐标最小的点，如果有多个，则取X坐标最小的那个
        Point lowestPoint = Collections.min(points, Comparator
                .comparing((Point p) -> p.y)
                .thenComparing(p -> p.x));
        
        // 按照相对于最低点的极角排序
        List<Point> sortedPoints = new ArrayList<>(points);
        final Point basePoint = lowestPoint;
        
        // 从列表中移除最低点
        sortedPoints.remove(lowestPoint);
        
        // 按照极角排序
        Collections.sort(sortedPoints, (a, b) -> {
            double cross = crossProduct(basePoint, a, b);
            if (cross == 0) {
                // 如果三点共线，则按距离排序
                return Double.compare(distance(basePoint, a), distance(basePoint, b));
            }
            return cross > 0 ? -1 : 1;
        });
        
        // 将最低点插入到排序后的数组头部
        sortedPoints.add(0, lowestPoint);
        
        // 初始化凸包栈
        List<Point> convexHull = new ArrayList<>();
        convexHull.add(sortedPoints.get(0));
        convexHull.add(sortedPoints.get(1));
        
        // Graham扫描主循环
        for (int i = 2; i < sortedPoints.size(); i++) {
            // 当凸包栈中至少有两个点，且栈顶的三个点（栈顶两点和当前点）不满足"左转"时，弹出栈顶点
            while (
                convexHull.size() >= 2 &&
                crossProduct(
                    convexHull.get(convexHull.size() - 2),
                    convexHull.get(convexHull.size() - 1),
                    sortedPoints.get(i)
                ) <= 0
            ) {
                convexHull.remove(convexHull.size() - 1);
            }
            
            // 将当前点加入凸包栈
            convexHull.add(sortedPoints.get(i));
        }
        
        return convexHull;
    }
    
    /**
     * 计算从p1到p2再到p3的叉积
     * 返回值 > 0 表示p1-p2-p3是逆时针转向
     * 返回值 < 0 表示p1-p2-p3是顺时针转向
     * 返回值 = 0 表示p1-p2-p3在一条直线上
     */
    private static double crossProduct(Point p1, Point p2, Point p3) {
        return (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
    }
    
    /**
     * 计算两点之间的欧氏距离
     */
    private static double distance(Point p1, Point p2) {
        return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
    }
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Graham Scan Convex Hull?**

Graham Scan Convex Hull operates in O(n log n) time and O(n) space.

**Q: What is the fastest way for beginners to master Graham Scan Convex Hull?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Graham Scan Convex Hull over alternatives?**

Sort points by polar angle and maintain a stack via cross-product turns to wrap the convex hull in O(n log n). Inside Computational Geometry workflows, reach for Graham Scan Convex Hull whenever you see Graham Scan 凸包算法, Graham Scan Convex Hull, grahamScan requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Graham Scan Convex Hull?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Graham Scan Convex Hull actually used in real-world software engineering?**

As a core building block of Computational Geometry, Graham Scan Convex Hull powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Graham Scan Convex Hull?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Computational Geometry, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
