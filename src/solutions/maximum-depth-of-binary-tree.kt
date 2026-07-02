// title: Maximum Depth of Binary Tree
// category: trees

fun maxDepth(root: TreeNode?): Int {
    root ?: return 0
    return 1 + maxOf(maxDepth(root.left), maxDepth(root.right))
}
