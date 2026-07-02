// title: Longest Consecutive Sequence
// category: hash table

fun longestConsecutive(nums: IntArray): Int {
    val set = nums.toHashSet()
    var longest = 0
    for (num in set) {
        if (num - 1 !in set) {
            var current = num
            var length = 1
            while (current + 1 in set) {
                current++
                length++
            }
            longest = maxOf(longest, length)
        }
    }
    return longest
}
