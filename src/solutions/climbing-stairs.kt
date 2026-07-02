// title: Climbing Stairs
// category: dynamic programming

fun climbStairs(n: Int): Int {
    var a = 1
    var b = 1
    repeat(n - 1) {
        val next = a + b
        a = b
        b = next
    }
    return b
}
