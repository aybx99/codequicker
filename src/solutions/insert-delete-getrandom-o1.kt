// title: Insert Delete GetRandom O(1)
// category: hash table

class RandomizedSet() {
    private val indices = HashMap<Int, Int>()
    private val values = ArrayList<Int>()

    fun insert(value: Int): Boolean {
        if (value in indices) return false
        indices[value] = values.size
        values.add(value)
        return true
    }

    fun remove(value: Int): Boolean {
        val index = indices[value] ?: return false
        val last = values[values.size - 1]
        values[index] = last
        indices[last] = index
        values.removeAt(values.size - 1)
        indices.remove(value)
        return true
    }

    fun getRandom(): Int {
        return values.random()
    }
}
