// title: Daily Temperatures
// category: monotonic stack

fun dailyTemperatures(temperatures: IntArray): IntArray {
    val answer = IntArray(temperatures.size)
    val stack = ArrayDeque<Int>()
    for (i in temperatures.indices) {
        while (stack.isNotEmpty() && temperatures[i] > temperatures[stack.last()]) {
            val prev = stack.removeLast()
            answer[prev] = i - prev
        }
        stack.addLast(i)
    }
    return answer
}
