// title: Maximum Subarray
// category: arrays & hashing

fun maxSubArray(nums: IntArray): Int {
    var best = nums[0]
    var curr = nums[0]
    for (i in 1 until nums.size) {
        curr = maxOf(nums[i], curr + nums[i])
        best = maxOf(best, curr)
    }
    return best
}
