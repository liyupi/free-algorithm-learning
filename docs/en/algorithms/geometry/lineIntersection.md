# Line Segment Intersection (线段相交检测)

> **Interactive Visualizer & Live JS Sandbox**: [https://algo.codefather.cn/en/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/en/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Line Segment Intersection — Use bounding-box rejection plus cross-product orientation tests to check segment intersection in O(1). It runs in O(1) time and O(1) space, making it a staple technique for coding interviews and production systems.

| Category | Time | Space | Worst |
| --- | --- | --- | --- |
| Computational Geometry | `O(1)` | `O(1)` | `O(1)` |

## Skip Slopes and Division Completely

Suppose Yupi is building a 2D action game and needs to check whether a sword-slash segment hits an enemy's shield segment. Solving two linear equations for an intersection point looks tempting at first, yet vertical lines have undefined slope (division by zero), collinear overlaps require messy branches, and floating-point division causes precision bugs.

Computational geometry solves segment intersection in $O(1)$ time using pure integer arithmetic through two quick gates.

## Two Gates That Catch Every Case

**Gate 1 is the Bounding-Box Rejection Test.** Project both segments onto the X-axis and Y-axis. If their X intervals or Y intervals do not overlap at all, the segments cannot possibly meet, so return `false` immediately.

**Gate 2 is the Straddle Test using 2D cross products.** Using $\text{cross}(P, Q, R) = (x_Q - x_P)(y_R - y_P) - (y_Q - y_P)(x_R - x_P)$, check whether `C` and `D` lie on opposite sides of line `AB` (or on it), and whether `A` and `B` also lie on opposite sides of line `CD` (or on it).

**Passing both gates guarantees an intersection in $O(1)$ time and $O(1)$ space without a single division.**

## Hand Trace on Intersecting and Collinear Pairs

Test `A(0, 0), B(4, 4)` against `C(0, 4), D(4, 0)`:
1. Gate 1: both bounding boxes span `[0, 4]` in X and Y, so they overlap.
2. Gate 2 against `AB`: `cross(A, B, C) = 16 > 0` and `cross(A, B, D) = -16 < 0` (opposite signs).
3. Gate 2 against `CD`: `cross(C, D, A) = -16 < 0` and `cross(C, D, B) = 16 > 0` (opposite signs).
4. Both gates pass, confirming an intersection.

Why is Gate 1 essential? Consider collinear separated segments `(0, 0)-(1, 0)` and `(3, 0)-(4, 0)`. All four cross products equal `0`, which would fool Gate 2 alone; Gate 1 immediately rejects them because `[0, 1]` and `[3, 4]` do not overlap.

## Uses and Pitfalls

This check drives 2D hitboxes, CAD tools, and road-crossing detection.

Watch one sneaky overflow bug: never multiply two raw cross products (`d1 * d2 <= 0`), because coordinates around $10^5$ yield cross products of $10^{10}$ whose product overflows even 64-bit integers. Convert each cross product to its sign (`-1, 0, +1`) first. Also clarify whether touching at an endpoint counts as intersecting (`<= 0` vs `< 0`).

## Multi-Language Implementations

<details open>
<summary><b>Python</b></summary>

```python
def line_intersection(segments):
    """
    线段相交检测算法
    
    Args:
        segments (list): 包含两条线段的列表，每条线段由两个点组成，每个点为(x,y)坐标对
    
    Returns:
        dict: 返回检测结果，包含是否相交的标志和相交点
    """
    # 解构两条线段
    segment1, segment2 = segments
    p1, p2 = segment1
    p3, p4 = segment2
    
    # 计算叉积，判断跨立情况
    cross1 = cross_product(p3, p4, p1)
    cross2 = cross_product(p3, p4, p2)
    
    # 如果线段1不跨立线段2，则不相交
    if cross1 * cross2 > 0:
        return {"intersect": False}
    
    cross3 = cross_product(p1, p2, p3)
    cross4 = cross_product(p1, p2, p4)
    
    # 如果线段2不跨立线段1，则不相交
    if cross3 * cross4 > 0:
        return {"intersect": False}
    
    # 处理特殊情况：直线共线
    if cross1 == 0 and cross2 == 0:
        # 两条线段所在直线重合，需要判断是否有重叠部分
        is_overlap = (
            is_point_on_segment(p1, p3, p4) or
            is_point_on_segment(p2, p3, p4) or
            is_point_on_segment(p3, p1, p2) or
            is_point_on_segment(p4, p1, p2)
        )
        
        return {
            "intersect": is_overlap,
            "collinear": True
        }
    
    # 计算交点
    intersection_point = compute_intersection_point(segment1, segment2)
    
    return {
        "intersect": True,
        "intersection_point": intersection_point
    }

def cross_product(p1, p2, p3):
    """
    计算向量的叉积 (p1->p2) × (p1->p3)
    返回值 > 0 表示p3在向量p1->p2的左侧
    返回值 < 0 表示p3在向量p1->p2的右侧
    返回值 = 0 表示p3在向量p1->p2所在的直线上
    """
    return (p2[0] - p1[0]) * (p3[1] - p1[1]) - (p2[1] - p1[1]) * (p3[0] - p1[0])

def is_point_on_segment(p, p1, p2):
    """
    检查点p是否在线段p1-p2上
    要求点p已经和p1-p2共线
    """
    return (
        p[0] >= min(p1[0], p2[0]) and
        p[0] <= max(p1[0], p2[0]) and
        p[1] >= min(p1[1], p2[1]) and
        p[1] <= max(p1[1], p2[1])
    )

def compute_intersection_point(seg1, seg2):
    """
    计算两条线段的交点（已知线段相交）
    """
    p1, p2 = seg1
    p3, p4 = seg2
    
    # 线段所在直线的一般式参数
    # 直线方程 ax + by + c = 0
    a1 = p2[1] - p1[1]
    b1 = p1[0] - p2[0]
    c1 = p2[0] * p1[1] - p1[0] * p2[1]
    
    a2 = p4[1] - p3[1]
    b2 = p3[0] - p4[0]
    c2 = p4[0] * p3[1] - p3[0] * p4[1]
    
    # 计算行列式
    det = a1 * b2 - a2 * b1
    
    # 计算交点坐标
    x = (b1 * c2 - b2 * c1) / det
    y = (a2 * c1 - a1 * c2) / det
    
    return {"x": x, "y": y}
```

</details>

<details open>
<summary><b>JavaScript</b></summary>

```javascript
/**
 * 线段相交检测算法
 * @param {Array} segments - 包含两条线段的数组，每条线段由两个点组成，每个点格式为{x, y}
 * @return {Object} - 返回检测结果，包含是否相交的标志和相交点
 */
function lineIntersection(segments) {
  // 解构两条线段
  if (!segments || segments.length !== 2) {
    return { steps: [], intersect: false };
  }

  const [segment1, segment2] = segments;
  const [p1, p2] = segment1;
  const [p3, p4] = segment2;
  
  // 计算叉积，判断线段1跨立线段2
  const cross1 = crossProduct(p3, p4, p1);
  const cross2 = crossProduct(p3, p4, p2);
  
  // 判断线段1是否跨立线段2
  const straddle1 = cross1 * cross2 <= 0;
  
  // 若线段1不跨立线段2，则两线段不相交
  if (!straddle1) {
    return { steps: [], intersect: false };
  }
  
  // 计算叉积，判断线段2跨立线段1
  const cross3 = crossProduct(p1, p2, p3);
  const cross4 = crossProduct(p1, p2, p4);
  
  // 判断线段2是否跨立线段1
  const straddle2 = cross3 * cross4 <= 0;
  
  // 若线段2不跨立线段1，则两线段不相交
  if (!straddle2) {
    return { steps: [], intersect: false };
  }
  
  // 处理特殊情况：直线共线
  if (cross1 === 0 && cross2 === 0) {
    // 两条线段所在直线重合，需要判断是否有重叠部分
    const isOverlap = (
      isPointOnSegment(p1, p3, p4) ||
      isPointOnSegment(p2, p3, p4) ||
      isPointOnSegment(p3, p1, p2) ||
      isPointOnSegment(p4, p1, p2)
    );
    
    if (isOverlap) {
      return { steps: [], intersect: true, collinear: true };
    } else {
      return { steps: [], intersect: false, collinear: true };
    }
  }
  
  // 计算交点
  const intersectionPoint = computeIntersectionPoint(segment1, segment2);
  
  return { 
    steps: [],
    intersect: true, 
    intersectionPoint
  };
}

// 计算向量的叉积 (p1->p2) × (p1->p3)
// 返回值 > 0 表示p3在向量p1->p2的左侧
// 返回值 < 0 表示p3在向量p1->p2的右侧
// 返回值 = 0 表示p3在向量p1->p2所在的直线上
function crossProduct(p1, p2, p3) {
  return (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
}

// 检查点p是否在线段p1-p2上
// 要求点p已经和p1-p2共线
function isPointOnSegment(p, p1, p2) {
  return (
    p.x >= Math.min(p1.x, p2.x) &&
    p.x <= Math.max(p1.x, p2.x) &&
    p.y >= Math.min(p1.y, p2.y) &&
    p.y <= Math.max(p1.y, p2.y)
  );
}

// 计算两条线段的交点（已知线段相交）
function computeIntersectionPoint(seg1, seg2) {
  const [p1, p2] = seg1;
  const [p3, p4] = seg2;
  
  // 线段所在直线的一般式参数
  // 直线方程 ax + by + c = 0
  const a1 = p2.y - p1.y;
  const b1 = p1.x - p2.x;
  const c1 = p2.x * p1.y - p1.x * p2.y;
  
  const a2 = p4.y - p3.y;
  const b2 = p3.x - p4.x;
  const c2 = p4.x * p3.y - p3.x * p4.y;
  
  // 计算行列式
  const det = a1 * b2 - a2 * b1;
  
  // 计算交点坐标
  const x = (b1 * c2 - b2 * c1) / det;
  const y = (a2 * c1 - a1 * c2) / det;
  
  return { x, y };
}
```

</details>

<details>
<summary><b>TypeScript</b></summary>

```typescript
// TypeScript edition of Line Segment Intersection
/**
 * 线段相交检测算法
 * @param {Array} segments - 包含两条线段的数组，每条线段由两个点组成，每个点格式为{x, y}
 * @return {Object} - 返回检测结果，包含是否相交的标志和相交点
 */
function lineIntersection(segments) {
  // 解构两条线段
  if (!segments || segments.length !== 2) {
    return { steps: [], intersect: false };
  }

  const [segment1, segment2] = segments;
  const [p1, p2] = segment1;
  const [p3, p4] = segment2;
  
  // 计算叉积，判断线段1跨立线段2
  const cross1 = crossProduct(p3, p4, p1);
  const cross2 = crossProduct(p3, p4, p2);
  
  // 判断线段1是否跨立线段2
  const straddle1 = cross1 * cross2 <= 0;
  
  // 若线段1不跨立线段2，则两线段不相交
  if (!straddle1) {
    return { steps: [], intersect: false };
  }
  
  // 计算叉积，判断线段2跨立线段1
  const cross3 = crossProduct(p1, p2, p3);
  const cross4 = crossProduct(p1, p2, p4);
  
  // 判断线段2是否跨立线段1
  const straddle2 = cross3 * cross4 <= 0;
  
  // 若线段2不跨立线段1，则两线段不相交
  if (!straddle2) {
    return { steps: [], intersect: false };
  }
  
  // 处理特殊情况：直线共线
  if (cross1 === 0 && cross2 === 0) {
    // 两条线段所在直线重合，需要判断是否有重叠部分
    const isOverlap = (
      isPointOnSegment(p1, p3, p4) ||
      isPointOnSegment(p2, p3, p4) ||
      isPointOnSegment(p3, p1, p2) ||
      isPointOnSegment(p4, p1, p2)
    );
    
    if (isOverlap) {
      return { steps: [], intersect: true, collinear: true };
    } else {
      return { steps: [], intersect: false, collinear: true };
    }
  }
  
  // 计算交点
  const intersectionPoint = computeIntersectionPoint(segment1, segment2);
  
  return { 
    steps: [],
    intersect: true, 
    intersectionPoint
  };
}

// 计算向量的叉积 (p1->p2) × (p1->p3)
// 返回值 > 0 表示p3在向量p1->p2的左侧
// 返回值 < 0 表示p3在向量p1->p2的右侧
// 返回值 = 0 表示p3在向量p1->p2所在的直线上
function crossProduct(p1, p2, p3) {
  return (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
}

// 检查点p是否在线段p1-p2上
// 要求点p已经和p1-p2共线
function isPointOnSegment(p, p1, p2) {
  return (
    p.x >= Math.min(p1.x, p2.x) &&
    p.x <= Math.max(p1.x, p2.x) &&
    p.y >= Math.min(p1.y, p2.y) &&
    p.y <= Math.max(p1.y, p2.y)
  );
}

// 计算两条线段的交点（已知线段相交）
function computeIntersectionPoint(seg1, seg2) {
  const [p1, p2] = seg1;
  const [p3, p4] = seg2;
  
  // 线段所在直线的一般式参数
  // 直线方程 ax + by + c = 0
  const a1 = p2.y - p1.y;
  const b1 = p1.x - p2.x;
  const c1 = p2.x * p1.y - p1.x * p2.y;
  
  const a2 = p4.y - p3.y;
  const b2 = p3.x - p4.x;
  const c2 = p4.x * p3.y - p3.x * p4.y;
  
  // 计算行列式
  const det = a1 * b2 - a2 * b1;
  
  // 计算交点坐标
  const x = (b1 * c2 - b2 * c1) / det;
  const y = (a2 * c1 - a1 * c2) / det;
  
  return { x, y };
}
```

</details>

<details>
<summary><b>Java</b></summary>

```java
import java.util.Arrays;

/**
 * 线段相交检测算法
 */
public class LineIntersection {
    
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
     * 表示线段相交检测的结果
     */
    static class IntersectionResult {
        boolean intersect;
        boolean collinear;
        Point intersectionPoint;
        
        public IntersectionResult(boolean intersect) {
            this.intersect = intersect;
        }
        
        public IntersectionResult(boolean intersect, boolean collinear) {
            this.intersect = intersect;
            this.collinear = collinear;
        }
        
        public IntersectionResult(boolean intersect, Point intersectionPoint) {
            this.intersect = intersect;
            this.intersectionPoint = intersectionPoint;
        }
    }
    
    /**
     * 检测两条线段是否相交
     * 
     * @param segments 包含两条线段的数组，每条线段由两个点组成
     * @return 相交检测结果
     */
    public static IntersectionResult detectIntersection(Point[][] segments) {
        Point[] segment1 = segments[0];
        Point[] segment2 = segments[1];
        
        Point p1 = segment1[0];
        Point p2 = segment1[1];
        Point p3 = segment2[0];
        Point p4 = segment2[1];
        
        // 计算叉积，判断跨立情况
        double cross1 = crossProduct(p3, p4, p1);
        double cross2 = crossProduct(p3, p4, p2);
        
        // 如果线段1不跨立线段2，则不相交
        if (cross1 * cross2 > 0) {
            return new IntersectionResult(false);
        }
        
        double cross3 = crossProduct(p1, p2, p3);
        double cross4 = crossProduct(p1, p2, p4);
        
        // 如果线段2不跨立线段1，则不相交
        if (cross3 * cross4 > 0) {
            return new IntersectionResult(false);
        }
        
        // 处理特殊情况：直线共线
        if (cross1 == 0 && cross2 == 0) {
            // 两条线段所在直线重合，需要判断是否有重叠部分
            boolean isOverlap = (
                isPointOnSegment(p1, p3, p4) ||
                isPointOnSegment(p2, p3, p4) ||
                isPointOnSegment(p3, p1, p2) ||
                isPointOnSegment(p4, p1, p2)
            );
            
            return new IntersectionResult(isOverlap, true);
        }
        
        // 计算交点
        Point intersectionPoint = computeIntersectionPoint(segment1, segment2);
        
        return new IntersectionResult(true, intersectionPoint);
    }
    
    /**
     * 计算向量的叉积 (p1->p2) × (p1->p3)
     * 返回值 > 0 表示p3在向量p1->p2的左侧
     * 返回值 < 0 表示p3在向量p1->p2的右侧
     * 返回值 = 0 表示p3在向量p1->p2所在的直线上
     */
    private static double crossProduct(Point p1, Point p2, Point p3) {
        return (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
    }
    
    /**
     * 检查点p是否在线段p1-p2上
     * 要求点p已经和p1-p2共线
     */
    private static boolean isPointOnSegment(Point p, Point p1, Point p2) {
        return (
            p.x >= Math.min(p1.x, p2.x) &&
            p.x <= Math.max(p1.x, p2.x) &&
            p.y >= Math.min(p1.y, p2.y) &&
            p.y <= Math.max(p1.y, p2.y)
        );
    }
    
    /**
     * 计算两条线段的交点（已知线段相交）
     */
    private static Point computeIntersectionPoint(Point[] seg1, Point[] seg2) {
        Point p1 = seg1[0];
        Point p2 = seg1[1];
        Point p3 = seg2[0];
        Point p4 = seg2[1];
        
        // 线段所在直线的一般式参数
        // 直线方程 ax + by + c = 0
        double a1 = p2.y - p1.y;
        double b1 = p1.x - p2.x;
        double c1 = p2.x * p1.y - p1.x * p2.y;
        
        double a2 = p4.y - p3.y;
        double b2 = p3.x - p4.x;
        double c2 = p4.x * p3.y - p3.x * p4.y;
        
        // 计算行列式
        double det = a1 * b2 - a2 * b1;
        
        // 计算交点坐标
        double x = (b1 * c2 - b2 * c1) / det;
        double y = (a2 * c1 - a1 * c2) / det;
        
        return new Point(x, y);
    }
}
```

</details>

<details>
<summary><b>C++</b></summary>

```cpp
#include <iostream>
#include <algorithm>
#include <cmath>

struct Point {
    double x, y;
    
    Point(double x = 0, double y = 0) : x(x), y(y) {}
};

// 计算向量叉积 (p1-p0) × (p2-p0)
double crossProduct(const Point& p0, const Point& p1, const Point& p2) {
    return (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x);
}

// 判断点p是否在线段p1p2上（假设三点共线）
bool isPointOnSegment(const Point& p, const Point& p1, const Point& p2) {
    return p.x >= std::min(p1.x, p2.x) && p.x <= std::max(p1.x, p2.x) &&
           p.y >= std::min(p1.y, p2.y) && p.y <= std::max(p1.y, p2.y);
}

// 检测两线段是否相交
bool doIntersect(const Point& p1, const Point& p2, const Point& p3, const Point& p4) {
    // 计算四个叉积
    double d1 = crossProduct(p3, p4, p1);
    double d2 = crossProduct(p3, p4, p2);
    double d3 = crossProduct(p1, p2, p3);
    double d4 = crossProduct(p1, p2, p4);
    
    // 一般情况：两线段相交
    if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && 
        ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
        return true;
    }
    
    // 特殊情况：线段端点在另一线段上
    if (d1 == 0 && isPointOnSegment(p1, p3, p4)) return true;
    if (d2 == 0 && isPointOnSegment(p2, p3, p4)) return true;
    if (d3 == 0 && isPointOnSegment(p3, p1, p2)) return true;
    if (d4 == 0 && isPointOnSegment(p4, p1, p2)) return true;
    
    return false;
}

// 计算两线段交点（假设已知两线段相交）
Point* getIntersectionPoint(const Point& p1, const Point& p2, const Point& p3, const Point& p4) {
    // 线段1参数方程: p1 + t1 * (p2 - p1), t1 ∈ [0,1]
    // 线段2参数方程: p3 + t2 * (p4 - p3), t2 ∈ [0,1]
    
    double denominator = (p4.y - p3.y) * (p2.x - p1.x) - (p4.x - p3.x) * (p2.y - p1.y);
    
    // 处理平行或共线情况
    if (std::abs(denominator) < 1e-10) {
        // 如果共线且重叠，返回其中一个重叠点
        if (isPointOnSegment(p3, p1, p2)) return new Point(p3);
        if (isPointOnSegment(p4, p1, p2)) return new Point(p4);
        if (isPointOnSegment(p1, p3, p4)) return new Point(p1);
        if (isPointOnSegment(p2, p3, p4)) return new Point(p2);
        return nullptr;
    }
    
    double t1 = ((p4.x - p3.x) * (p1.y - p3.y) - (p4.y - p3.y) * (p1.x - p3.x)) / denominator;
    
    // 计算交点
    double x = p1.x + t1 * (p2.x - p1.x);
    double y = p1.y + t1 * (p2.y - p1.y);
    
    return new Point(x, y);
}

int main() {
    Point p1(1, 1), p2(5, 5), p3(1, 5), p4(5, 1);
    
    bool intersect = doIntersect(p1, p2, p3, p4);
    std::cout << "线段是否相交: " << (intersect ? "是" : "否") << std::endl;
    
    if (intersect) {
        Point* intersection = getIntersectionPoint(p1, p2, p3, p4);
        if (intersection) {
            std::cout << "交点坐标: (" << intersection->x << ", " << intersection->y << ")" << std::endl;
            delete intersection;
        }
    }
    
    return 0;
}
```

</details>

<details>
<summary><b>Go</b></summary>

```go
package main

import (
    "fmt"
    "math"
)

type Point struct {
    x, y float64
}

// 计算向量叉积 (p1-p0) × (p2-p0)
func crossProduct(p0, p1, p2 Point) float64 {
    return (p1.x - p0.x) * (p2.y - p0.y) - (p1.y - p0.y) * (p2.x - p0.x)
}

// 判断点p是否在线段p1p2上（假设三点共线）
func isPointOnSegment(p, p1, p2 Point) bool {
    return p.x >= math.Min(p1.x, p2.x) && p.x <= math.Max(p1.x, p2.x) &&
           p.y >= math.Min(p1.y, p2.y) && p.y <= math.Max(p1.y, p2.y)
}

// 检测两线段是否相交
func doIntersect(p1, p2, p3, p4 Point) bool {
    // 计算四个叉积
    d1 := crossProduct(p3, p4, p1)
    d2 := crossProduct(p3, p4, p2)
    d3 := crossProduct(p1, p2, p3)
    d4 := crossProduct(p1, p2, p4)
    
    // 一般情况：两线段相交
    if ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && 
       ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0)) {
        return true
    }
    
    // 特殊情况：线段端点在另一线段上
    if d1 == 0 && isPointOnSegment(p1, p3, p4) { return true }
    if d2 == 0 && isPointOnSegment(p2, p3, p4) { return true }
    if d3 == 0 && isPointOnSegment(p3, p1, p2) { return true }
    if d4 == 0 && isPointOnSegment(p4, p1, p2) { return true }
    
    return false
}

// 计算两线段交点（假设已知两线段相交）
func getIntersectionPoint(p1, p2, p3, p4 Point) (Point, bool) {
    // 线段1参数方程: p1 + t1 * (p2 - p1), t1 ∈ [0,1]
    // 线段2参数方程: p3 + t2 * (p4 - p3), t2 ∈ [0,1]
    
    denominator := (p4.y - p3.y) * (p2.x - p1.x) - (p4.x - p3.x) * (p2.y - p1.y)
    
    // 处理平行或共线情况
    if math.Abs(denominator) < 1e-10 {
        // 如果共线且重叠，返回其中一个重叠点
        if isPointOnSegment(p3, p1, p2) { return p3, true }
        if isPointOnSegment(p4, p1, p2) { return p4, true }
        if isPointOnSegment(p1, p3, p4) { return p1, true }
        if isPointOnSegment(p2, p3, p4) { return p2, true }
        return Point{}, false
    }
    
    t1 := ((p4.x - p3.x) * (p1.y - p3.y) - (p4.y - p3.y) * (p1.x - p3.x)) / denominator
    
    // 计算交点
    x := p1.x + t1 * (p2.x - p1.x)
    y := p1.y + t1 * (p2.y - p1.y)
    
    return Point{x, y}, true
}
```

</details>

## Frequently Asked Questions

**Q: What are the time and space complexities of Line Segment Intersection?**

Line Segment Intersection operates in O(1) time and O(1) space.

**Q: What is the fastest way for beginners to master Line Segment Intersection?**

Skip rote syntax memorization: grasp the mental picture from the whiteboard first, step through the embedded workshop to watch state transitions, modify and execute the browser JS sandbox, and then solve 2 linked practice problems.

**Q: When should I choose Line Segment Intersection over alternatives?**

Use bounding-box rejection plus cross-product orientation tests to check segment intersection in O(1). Inside Computational Geometry workflows, reach for Line Segment Intersection whenever you see 线段相交检测, Line Segment Intersection, lineIntersection requirements or when a brute-force solution hits latency or timeout limits.

**Q: What are the most common interview pitfalls with Line Segment Intersection?**

The top interview pitfalls are skipping empty or single-element edge cases, off-by-one loop boundaries, and hidden memory overhead from recursion stacks or array slices. Always state your invariant and Big-O aloud before coding.

**Q: Where is Line Segment Intersection actually used in real-world software engineering?**

As a core building block of Computational Geometry, Line Segment Intersection powers internals inside database engines, caching layers, UI reconciliation schedulers, and high-throughput backend services.

**Q: What should I learn right after mastering Line Segment Intersection?**

Explore the related topic cards at the bottom of this page to contrast closely related techniques inside Computational Geometry, then test your selection intuition in our Comparisons and Hot 100 sections.

---
👉 Try the live interactive playground & browser JS sandbox on [Algorithm Nav](https://algo.codefather.cn/en).
