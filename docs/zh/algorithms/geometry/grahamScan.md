# Graham Scan 凸包算法 (Graham Scan Convex Hull)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Graham Scan 凸包算法（Graham Scan Convex Hull），按极角排序后配合单调栈判断叉积左转/右转，像撑开橡皮筋一样包住平面所有点。它的典型时间复杂度为 O(n log n)，空间复杂度为 O(n)，吃透核心不变量和边界处理后就能稳稳应对对应的高频面试与工程实战。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 计算几何 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 像橡皮筋包住钉子

想象鱼皮在一块木板上随机钉了一堆钉子，然后拿一根大橡皮筋撑开套在最外面，一松手，橡皮筋紧紧绷在最外圈的几颗钉子上，围出一个凸多边形。

这个紧紧包住所有点、而且周长最短的凸多边形，在计算几何里就叫做「凸包（Convex Hull）」。

如果硬用暴力法去挑边界，每任选两个点连成一条直线，再检查剩下的 `n - 2` 个点是不是全落在直线的同一侧，时间复杂度会冲到 $O(n^3)$，稍微多几个点就卡死。

## 逆时针走只许左拐

Graham Scan 算法把这件事想得特别通透。既然我们要找最外圈的凸多边形，那沿着边界逆时针走一圈的时候，每走到下一个顶点，方向永远应该往**左拐**。

如果在某一步突然往右拐，说明刚才经过的那个拐角往里凹进去了，肯定不是最外圈的凸包顶点，直接踢掉就行！

整套算法拆成三步就能跑通。

第一步是找起点。挑出纵坐标 `y` 最小的点（如果一样小就选横坐标 `x` 最小的）作为基准点 `P0`，它处在最下方，百分百落在凸包边界上。

第二步是极角排序。以 `P0` 为原点，把剩下的所有点按照逆时针方向的角度从小到大排好队。如果好几个点和 `P0` 共线，按离 `P0` 从近到远排。

第三步是用栈一路扫描。依次尝试把排好队的点压入栈里，每次准备放进新点 `C` 之前，盯住栈顶的两个点 `A` 和 `B`，看看路线 `A -> B -> C` 是左拐还是右拐。只要出现右拐或者凹陷，就把栈顶的 `B` 弹出来，循环检查，直到重新变成左拐，再把 `C` 压进去。

怎么用代码判断左拐还是右拐呢？靠二维向量叉积公式 $(x_B - x_A)(y_C - y_A) - (y_B - y_A)(x_C - x_A)$。结果大于 `0` 就是逆时针左拐，小于 `0` 就是顺时针右拐，等于 `0` 就是三点共线。

**因为每个点最多进栈一次、出栈一次，栈扫描阶段只花 $O(n)$，整体时间由排序决定，稳稳控制在 $O(n \log n)$，空间复杂度是 $O(n)$。**

## 拿 5 个点手算一遍

假设平面上有 5 个点，分别是 `P0(0, 0)`、`P1(3, 0)`、`P2(1, 1)`、`P3(2, 3)` 和 `P4(0, 2)`。

最靠下且最靠左的起点显然是 `P0(0, 0)`。

接着以 `P0` 为原点，计算剩下 4 个点的逆时针角度，排好队刚好是 `P1(3, 0)`（0 度）、`P2(1, 1)`（45 度）、`P3(2, 3)`（约 56 度）、`P4(0, 2)`（90 度）。

我们先把 `P0(0, 0)`、`P1(3, 0)`、`P2(1, 1)` 依次放进栈里。检查一下 `P0 -> P1 -> P2`，叉积是 $(3 - 0)(1 - 0) - (0 - 0)(1 - 0) = 3 > 0$，确实是左拐，栈里现在有 `[(0, 0), (3, 0), (1, 1)]`。

轮到新点 `P3(2, 3)` 入场。拿栈顶两个点 `P1(3, 0)`、`P2(1, 1)` 和 `P3(2, 3)` 算叉积，向量 `P1 -> P2` 是 `(-2, 1)`，向量 `P1 -> P3` 是 `(-1, 3)`，叉积等于 $(-2) \times 3 - 1 \times (-1) = -5 < 0$！

叉积小于 `0`，说明发生了右拐，点 `P2(1, 1)` 凹在里面了，立刻把 `(1, 1)` 弹出栈！

继续检查新的栈顶 `P0(0, 0)`、`P1(3, 0)` 和 `P3(2, 3)`，叉积是 $3 \times 3 - 0 \times 2 = 9 > 0$，恢复左拐，停止弹出，把 `P3(2, 3)` 压入栈。此时栈里变成 `[(0, 0), (3, 0), (2, 3)]`。

轮到最后一个点 `P4(0, 2)`，检查 `P1(3, 0) -> P3(2, 3) -> P4(0, 2)`，叉积是 $(-1) \times 2 - 3 \times (-3) = 7 > 0$，顺畅左拐，把 `P4(0, 2)` 压入栈。

扫描结束，栈里剩下的 4 个顶点 `(0, 0) -> (3, 0) -> (2, 3) -> (0, 2)` 就是完整的凸包边界，藏在内部的 `(1, 1)` 被干净利落地剔除了。

## 真实用途与三个高频坑

地图围栏圈选、2D 游戏物理引擎制作外包围盒、机器人避障路径规划，全都会用到凸包。

写代码时要防住三个坑。

第一个是别用 `atan2` 算浮点角度去排序，点坐标很大时浮点精度误差会把顺序排乱。更稳妥的做法是在比较器里直接用纯整数叉积比较极角大小。

第二个是要看清题目是否要求保留边界上共线的点。如果要踢掉共线点，叉积 `<= 0` 就弹栈；如果要保留边界共线点，叉积 `< 0` 才弹栈，而且要注意最后一条共线边如果按近到远排序，可能会把中间点误删除。

第三个是少于 3 个点或者所有点全在一条直线上的极端输入，写完代码后务必专门测一下，防止数组越界。

## 多语言参考实现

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

## 常见问题 (FAQ)

**Q: Graham Scan 凸包算法 的时间和空间复杂度分别是多少？**

Graham Scan 凸包算法 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。这一复杂度表现让它在处理中大规模数据时能够兼顾响应速度与内存占用。

**Q: 完全零基础的新手怎么最快学会 Graham Scan 凸包算法？**

零基础同学不要一上来就死记代码语法，建议先通过页面上方的白板图建立整体直觉，再去互动演示工坊里单步观察状态和变量变化，接着在浏览器自带的 JavaScript 沙盒里修改测试数据亲自运行两遍，最后顺手刷两道下方关联的 LeetCode 真题就能彻底巩固。

**Q: 在什么业务或刷题场景下，应该优先选用 Graham Scan 凸包算法？**

按极角排序后配合单调栈判断叉积左转/右转，像撑开橡皮筋一样包住平面所有点。在计算几何相关的刷题或工程研发中，当你遇到与 Graham Scan 凸包算法、Graham Scan Convex Hull、grahamScan 高度契合的需求，或者朴素暴力方案在十万级数据量下出现性能瓶颈时，Graham Scan 凸包算法 往往是兼顾代码可读性与执行效率的优选方案。

**Q: Graham Scan 凸包算法 在技术面试手写代码时最容易踩哪些坑？**

面试手写时最常见的丢分点包括漏判空输入和单元素边界、循环结束条件多加或少写等号导致下标越界、以及在递归或切片拷贝中引入了隐性空间开销。建议动笔前先用三十秒口述思路与复杂度，写完后主动拿极小样例逐行走查一遍。

**Q: Graham Scan 凸包算法 在真实后端或前端软件工程中有哪些应用？**

作为计算几何中的基础构建模块，Graham Scan 凸包算法 的核心思想广泛隐藏在数据库索引与查询优化器、分布式缓存淘汰策略、前端渲染调度以及高并发服务端中间件里，深入理解它能帮你看懂许多开源框架底层的性能设计取舍。

**Q: 学完 Graham Scan 凸包算法 之后，下一步建议关联学习哪些知识点？**

你可以直接浏览本页底部推荐的关联算法卡片，把同属「计算几何」的姊妹知识点横向对比着学，再前往「算法对比」和「Hot 100 精讲」检验自己在不同约束条件下的选型能力。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
