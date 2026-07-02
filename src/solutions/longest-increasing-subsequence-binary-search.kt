// title: Longest Increasing Subsequence (Binary Search)
// category: dp · lis

fun lengthOfLIS(nums: IntArray): Int {
    val tails = ArrayList<Int>()
    for (num in nums) {
        var lo = 0
        var hi = tails.size
        while (lo < hi) {
            val mid = (lo + hi) ushr 1
            if (tails[mid] < num) lo = mid + 1 else hi = mid
        }
        if (lo == tails.size) tails.add(num) else tails[lo] = num
    }
    return tails.size
}
