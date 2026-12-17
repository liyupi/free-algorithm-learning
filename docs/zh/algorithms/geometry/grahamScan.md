# Graham Scan 凸包算法 (Graham Scan Convex Hull)

> **在线互动演示与沙盒运行**: [https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning](https://algo.codefather.cn/algorithms/geometry/grahamScan?utm_source=github&utm_medium=readme&utm_campaign=free-algorithm-learning)

Graham Scan 凸包算法（Graham Scan Convex Hull）是按极角排序后配合单调栈判断叉积左转/右转，像撑开橡皮筋一样包住平面所有点。时间复杂度为 O(n log n)，空间复杂度为 O(n)。掌握其核心不变量与边界处理，可直接攻克对应高频面试与工程问题。

| 分类 | 时间复杂度 | 空间复杂度 | 最坏情况 |
| --- | --- | --- | --- |
| 计算几何 | `O(n log n)` | `O(n)` | `O(n log n)` |

## 一句话建立直觉

**Graham Scan 凸包算法**属于「计算几何」核心板块。用最通俗的话来说：按极角排序后配合单调栈判断叉积左转/右转，像撑开橡皮筋一样包住平面所有点。

初学阶段不要急着死背代码。先在上面的互动工坊里单步点几下，亲眼看着数据怎么一步步变化，代码自然就写得顺手。

## 核心工作流程拆解

把 **Graham Scan 凸包算法** 拆成 3 个清晰步骤，任何变型题都能照着套：

1. **明确状态与不变量**：先定好需要维护哪些指针、队列、表格或节点关系，确保每一步操作后核心性质不被破坏。
2. **推进核心转移 / 操作**：沿着单步规则更新数据，处理空输入、单元素和极值边界，避免数组越界或死循环。
3. **收尾输出与复盘**：检查空间是否能进一步压缩（例如滚动数组或原地修改），并用小样例手算 2 轮验证正确性。

## 复杂度速查

| 维度 | 复杂度 | 说明 |
| --- | --- | --- |
| 时间复杂度 | `O(n log n)` | 标准输入规模下的核心运行量级 |
| 空间复杂度 | `O(n)` | 辅助数组、哈希表或递归调用栈占用 |


## 什么时候该想到它？

在真实工程或算法面试里，当你看到「Graham Scan 凸包算法、Graham Scan Convex Hull、grahamScan、凸包」这类关键词，或者暴力解法的复杂度卡在超时边缘时，就可以第一时间评估 **Graham Scan 凸包算法** 能否把瓶颈降维打击。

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

Graham Scan 凸包算法 的核心时间复杂度为 O(n log n)，空间复杂度为 O(n)。

**Q: 零基础怎么最快掌握 Graham Scan 凸包算法？**

建议按 3 步走：先看白板示意图建立直觉，再在互动工坊里单步观察状态变化，最后在页面内置的 JS 沙盒里修改输入运行一遍，并刷 2 道配套 LeetCode 题巩固。

**Q: 什么时候应该优先选用 Graham Scan 凸包算法？**

按极角排序后配合单调栈判断叉积左转/右转，像撑开橡皮筋一样包住平面所有点。 遇到 Graham Scan 凸包算法、Graham Scan Convex Hull、grahamScan 等高频需求时，它是兼顾清晰度与效率的优选方案。

**Q: Graham Scan 凸包算法 在面试中最容易踩什么坑？**

最常见失误是边界条件处理遗漏（空数组、单节点、重复元素）以及未提前说清复杂度权衡。手写代码前先口述思路与复杂度会大幅加分。

---
👉 前往 [算法导航](https://algo.codefather.cn) 体验交互式动画与浏览器代码沙盒。
