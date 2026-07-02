// title: Invert Binary Tree
// category: trees

fun invertTree(root: TreeNode?): TreeNode? {
    root ?: return null
    val left = invertTree(root.left)
    root.left = invertTree(root.right)
    root.right = left
    return root
}
