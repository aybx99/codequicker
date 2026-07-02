// title: Network Delay Time
// category: graph · dijkstra

import java.util.PriorityQueue

fun networkDelayTime(times: Array<IntArray>, n: Int, k: Int): Int {
    val graph = Array(n + 1) { mutableListOf<IntArray>() }
    for ((u, v, w) in times) {
        graph[u].add(intArrayOf(v, w))
    }
    val dist = IntArray(n + 1) { Int.MAX_VALUE }
    dist[k] = 0
    val heap = PriorityQueue<IntArray>(compareBy { it[1] })
    heap.offer(intArrayOf(k, 0))
    while (heap.isNotEmpty()) {
        val (node, d) = heap.poll()
        if (d > dist[node]) continue
        for ((next, w) in graph[node]) {
            val nd = d + w
            if (nd < dist[next]) {
                dist[next] = nd
                heap.offer(intArrayOf(next, nd))
            }
        }
    }
    val ans = (1..n).maxOf { dist[it] }
    return if (ans == Int.MAX_VALUE) -1 else ans
}
