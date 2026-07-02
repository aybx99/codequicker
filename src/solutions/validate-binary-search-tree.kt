// title: Validate Binary Search Tree
// category: binary tree

fun isValidBST(root: TreeNode?): Boolean {
    return validate(root, Long.MIN_VALUE, Long.MAX_VALUE)
}

private fun validate(node: TreeNode?, low: Long, high: Long): Boolean {
    if (node == null) return true
    if (node.value <= low || node.value >= high) return false
    return validate(node.left, low, node.value.toLong()) &&
        validate(node.right, node.value.toLong(), high)
}
