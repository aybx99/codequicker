// title: Container With Most Water
// category: arrays · two pointers

fun maxArea(height: IntArray): Int {
    var left = 0
    var right = height.size - 1
    var max = 0
    while (left < right) {
        val area = minOf(height[left], height[right]) * (right - left)
        max = maxOf(max, area)
        if (height[left] < height[right]) {
            left++
        } else {
            right--
        }
    }
    return max
}
