# 线段相交检测 (Line Segment Intersection)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/geometry/lineIntersection?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

线段相交检测（Line Segment Intersection），通过快速排斥实验 + 矢量叉积跨立实验，O(1) 精准判断两条线段是否相交（含共线边界）。它的典型时间复杂度为 O(1)，空间复杂度为 O(1)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 计算几何 | `O(1)` | `O(1)` | `O(1)` |

## 别急着解直线方程

鱼皮在写一款 2D 动作小游戏，角色挥剑划出一道线段，需要瞬间判断有没有劈中敌人举着的盾牌线段。

不少初学者第一反应是翻出初中数学，把两条线段的斜率算出来，列二元一次方程求出交点坐标，再看看交点落没落在线段范围内。

听起来好像很合理，可一写代码全是麻烦。垂直于 X 轴的线段斜率不存在，分母直接除以 `0` 崩溃；两条线段平行或者部分重叠时要分类讨论一大堆；更头疼的是浮点数除法带出来的精度误差，经常把明明相交的边缘误判成不相交。

其实在计算几何里，判断两条线段有没有相交压根儿不需要算斜率，也不用碰一次除法，纯整数加减乘就能 $O(1)$ 稳稳搞定！

## 两道关卡精准拦截

标准做法分成前后两道关卡，少一关都不行。

第一关叫做「快速排斥实验」。想象给线段 `AB` 画一个紧紧贴住它的水平外接矩形，再给线段 `CD` 也画一个外接矩形。

如果这两个矩形在 X 轴上的投影范围压根儿没碰上，或者在 Y 轴上的投影范围没碰上，那两条线段隔着老远，绝不可能相交，直接返回 `false` 淘汰掉！

第二关叫做「跨立实验」。外接矩形碰上了还不一定真相交，我们得确认两条线段是不是互相「跨在」对方所在直线的两侧。

怎么判断点在直线的左边还是右边？用二维叉积公式 $\text{cross}(P, Q, R) = (x_Q - x_P)(y_R - y_P) - (y_Q - y_P)(x_R - x_P)$。

我们先站在线段 `AB` 上，分别算点 `C` 和点 `D` 相对 `AB` 的叉积。如果一个大于 `0`（在左边）、一个小于 `0`（在右边），说明 `C` 和 `D` 分居直线 `AB` 两侧，线段 `CD` 跨过了直线 `AB`。

紧接着反过来站在线段 `CD` 上，分别算点 `A` 和点 `B` 相对 `CD` 的叉积，如果也是一正一负（或者等于 `0`，代表端点刚好搭在对方身上），说明 `AB` 也跨过了直线 `CD`。

**只要两道关卡全部通过，两条线段百分百相交，整个过程只需几次乘减法，时间和空间复杂度全是 $O(1)$。**

## 手算交叉与共线

先看第一组，线段 `AB` 连接 `A(0, 0)` 和 `B(4, 4)`，线段 `CD` 连接 `C(0, 4)` 和 `D(4, 0)`。

进第一关看外接矩形，`AB` 的 X 范围和 Y 范围都是 `[0, 4]`，`CD` 的 X 范围和 Y 范围也都是 `[0, 4]`，两者完全重叠，顺利放行进入第二关。

进第二关算叉积。相对 `AB` 来看，`cross(A, B, C) = 4 * 4 - 4 * 0 = 16 > 0`，`cross(A, B, D) = 4 * 0 - 4 * 4 = -16 < 0`。一正一负，说明 `C` 和 `D` 分布在直线 `AB` 两侧。

再相对 `CD` 来看，`cross(C, D, A) = 4 * (-4) - (-4) * 0 = -16 < 0`，`cross(C, D, B) = 4 * 0 - (-4) * 4 = 16 > 0`。同样一正一负，说明 `A` 和 `B` 也分布在直线 `CD` 两侧。

两关全过，判定相交！

那为什么非要保留第一关呢？看看这组反例，线段 `AB` 是 `(0, 0)-(1, 0)`，线段 `CD` 是 `(3, 0)-(4, 0)`，它们都在 X 轴上，算出来的 4 个叉积全是 `0`！

要是跳过第一关，光看叉积乘积 `<= 0` 就会把这两条隔开老远的共线线段误判成相交。有了第一关检查 `[0, 1]` 和 `[3, 4]` 没重叠，瞬间就能把它们精准拦下。

## 应用场景与三个隐蔽坑

2D 游戏射线和受击框碰撞检测、地图道路交叉口识别、多边形自相交校验，全都是这套算法的拿手好戏。

写代码时有三个坑特别隐蔽。

第一是很多人喜欢写 `d1 * d2 <= 0` 来判断是否异号，可坐标只要到了 $10^5$，单个叉积就已经达到 $10^{10}$，两个叉积再一相乘就是 $10^{20}$，连 64 位整数 `long long` 都会直接溢出！正确做法是先写一个符号函数 `sign(x)` 把结果转成 `-1`、`0`、`1`，再去判断符号。

第二是端点相接（比如 T 字形碰头）算不算相交，不同题目约定不一样。算相交就用 `<= 0`，要求严格内部交叉就用 `< 0` 并单独处理边界。

第三是如果不仅要判断相交，还要求精确交点坐标，等这两关确认相交之后，再用参数方程算一次交点，既安全又干净。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: 线段相交检测 的时间和空间复杂度分别是多少？**

线段相交检测 的核心时间复杂度为 O(1)，空间复杂度为 O(1)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 线段相交检测？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 线段相交检测？**

通过快速排斥实验 + 矢量叉积跨立实验，O(1) 精准判断两条线段是否相交（含共线边界）。在计算几何相关的刷题或工程研发中，当你遇到与 线段相交检测、Line Segment Intersection、lineIntersection 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，线段相交检测 往往是兼顾代码可读性与执行效率的优选方案。

**Q: 线段相交检测 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: 线段相交检测 在真实后端或前端软件工程中有哪些应用？**

作为计算几何中的基础构建模块，线段相交检测 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 线段相交检测 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「计算几何」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
