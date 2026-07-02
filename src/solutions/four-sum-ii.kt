// title: 4Sum II
// category: hash table

fun fourSumCount(nums1: IntArray, nums2: IntArray, nums3: IntArray, nums4: IntArray): Int {
    val sums = HashMap<Int, Int>()
    for (a in nums1) {
        for (b in nums2) {
            sums[a + b] = sums.getOrDefault(a + b, 0) + 1
        }
    }
    var count = 0
    for (c in nums3) {
        for (d in nums4) {
            count += sums.getOrDefault(-(c + d), 0)
        }
    }
    return count
}
