/**
 * Kruskal's Algorithm for Minimum Spanning Tree (MST)
 * Office network cable optimization
 */
class DisjointSet {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = Array(n).fill(0);
    }
    find(u) {
        if (this.parent[u] !== u) {
            this.parent[u] = this.find(this.parent[u]);
        }
        return this.parent[u];
    }
    union(u, v) {
        const rootU = this.find(u);
        const rootV = this.find(v);
        if (rootU === rootV) return false;
        if (this.rank[rootU] < this.rank[rootV]) {
            this.parent[rootU] = rootV;
        } else if (this.rank[rootU] > this.rank[rootV]) {
            this.parent[rootV] = rootU;
        } else {
            this.parent[rootV] = rootU;
            this.rank[rootU]++;
        }
        return true;
    }
}

function kruskalMST(numNodes, edges) {
    // edges: [u, v, weight]
    edges.sort((a, b) => a[2] - b[2]);
    const ds = new DisjointSet(numNodes);
    const mst = [];
    let totalCost = 0;
    for (const [u, v, w] of edges) {
        if (ds.union(u, v)) {
            mst.push([u, v, w]);
            totalCost += w;
        }
    }
    return { mst, totalCost };
}

module.exports = kruskalMST;
