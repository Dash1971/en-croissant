import { positionFromFen } from "@/utils/chessops";
import { resolveMateScore } from "@/utils/score";
import type { TreeNode } from "@/utils/treeReducer";

export function getChartEvaluation(
    node: Pick<TreeNode, "score" | "fen" | "children">,
): number | undefined {
    if (node.score) {
        const score = resolveMateScore(node.score.value, node.fen);
        // An unresolved zero is not evidence of a winner. Let a terminal board
        // supply its result below, including stalemate despite a bad annotation.
        if (score.type !== "mate" || score.value !== 0) {
            let cp = score.value;
            if (score.type === "mate") {
                cp = score.value > 0 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
            }
            return 2 / (1 + Math.exp(-0.004 * cp)) - 1;
        }
    }
    if (node.children.length === 0) {
        const [pos] = positionFromFen(node.fen);
        if (pos?.isCheckmate()) return pos.turn === "white" ? -1 : 1;
        if (pos?.isStalemate()) return 0;
    }
}
