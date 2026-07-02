// title: Clone Graph
// category: graph · dfs

fun cloneGraph(node: Node?): Node? {
    val clones = HashMap<Node, Node>()

    fun dfs(current: Node): Node {
        clones[current]?.let { return it }
        val copy = Node(current.value)
        clones[current] = copy
        for (neighbor in current.neighbors) {
            copy.neighbors.add(neighbor?.let { dfs(it) })
        }
        return copy
    }

    return node?.let { dfs(it) }
}
