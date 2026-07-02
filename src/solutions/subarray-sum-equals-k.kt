// title: Subarray Sum Equals K
// category: arrays · prefix sum

fun subarraySum(nums: IntArray, k: Int): Int {
    val counts = HashMap<Int, Int>()
    counts[0] = 1
    var sum = 0
    var result = 0
    for (num in nums) {
        sum += num
        result += counts.getOrDefault(sum - k, 0)
        counts[sum] = counts.getOrDefault(sum, 0) + 1
    }
    return result
}
