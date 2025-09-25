/**
 * LeetCode 207. Course Schedule
 *
 * Problem:
 * we are given an integer numCourses and an array prerequisites where
 * prerequisites[i] = [a, b] indicates that to take course a you must first take course b.
 * Return true if you can finish all courses; otherwise, return false.
 *
 * Approach (using Topological Sort - Kahn's Algorithm):
 * - Model courses as a directed graph: edges b -> a (b must precede a).
 * - Compute indegree for each node (how many prerequisites each course has).
 * - Initialize a queue with all nodes of indegree 0 (no prerequisites).
 * - Repeatedly pop from the queue, "take" the course, and reduce indegree of adjacents.
 * - Count how many courses are processed; if count == numCourses, the graph is acyclic => true.
 * - Otherwise, a cycle exists => false.
 *
 * Complexity:
 * Time:  O(V + E) where V = numCourses and E = prerequisites.length
 * Space: O(V + E) for adjacency list and indegree array
 */

/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
function canFinish(numCourses, prerequisites) {
    // Build adjacency list and indegree array
    const adj = Array.from({ length: numCourses }, () => []);
    const indeg = new Array(numCourses).fill(0);

    for (const [a, b] of prerequisites) {
        adj[b].push(a);
        indeg[a]++;
    }

    // Queue for courses with no prerequisites
    const q = [];
    for (let c = 0; c < numCourses; c++) {
        if (indeg[c] === 0) q.push(c);
    }

    let taken = 0;

    // Process courses with indegree 0
    while (q.length) {
        const course = q.shift();
        taken++;

        for (const nxt of adj[course]) {
            indeg[nxt]--;
            if (indeg[nxt] === 0) q.push(nxt);
        }
    }

    return taken === numCourses;
}

/* Sample Tests and Output  */
if (require.main === module) {
    const tests = [
        { numCourses: 2, prereq: [[1, 0]], expect: true },
        { numCourses: 2, prereq: [[1, 0], [0, 1]], expect: false },
        { numCourses: 4, prereq: [[1, 0], [2, 1], [3, 2]], expect: true },
        { numCourses: 5, prereq: [], expect: true },
        { numCourses: 3, prereq: [[0, 1], [0, 2], [1, 2]], expect: true },
        { numCourses: 2, prereq: [[1,0],[0,1]], expect: false }
    ];

    for (const { numCourses, prereq, expect } of tests) {
        const got = canFinish(numCourses, prereq);
        console.log(
            `canFinish(${numCourses}, ${JSON.stringify(prereq)}) -> ${got} ` +
            `(expected: ${expect})`
        );
    }
}

module.exports = { canFinish };