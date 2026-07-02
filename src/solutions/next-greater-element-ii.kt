// title: Next Greater Element II
// category: monotonic stack

fun nextGreaterElements(nums: IntArray): IntArray {
    val n = nums.size
    val result = IntArray(n) { -1 }
    val stack = ArrayDeque<Int>()
    for (i in 0 until 2 * n) {
        val num = nums[i % n]
        while (stack.isNotEmpty() && nums[stack.last()] < num) {
            result[stack.removeLast()] = num
        }
        if (i < n) {
            stack.addLast(i)
        }
    }
    return result
}
