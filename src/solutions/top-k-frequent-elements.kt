// title: Top K Frequent Elements
// category: priority queue

import java.util.PriorityQueue

fun topKFrequent(nums: IntArray, k: Int): IntArray {
    val counts = HashMap<Int, Int>()
    for (num in nums) {
        counts[num] = counts.getOrDefault(num, 0) + 1
    }
    val minHeap = PriorityQueue<Int>(compareBy { counts[it] })
    for (num in counts.keys) {
        minHeap.offer(num)
        if (minHeap.size > k) {
            minHeap.poll()
        }
    }
    return IntArray(k) { minHeap.poll() }
}
