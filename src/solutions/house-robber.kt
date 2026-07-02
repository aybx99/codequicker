// title: House Robber
// category: dynamic programming

fun rob(nums: IntArray): Int {
    var prev = 0
    var curr = 0
    for (n in nums) {
        val next = maxOf(curr, prev + n)
        prev = curr
        curr = next
    }
    return curr
}
