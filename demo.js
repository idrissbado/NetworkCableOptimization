// Demo for Kruskal's MST (Network Cable Optimization)
const kruskalMST = require('./kruskalMST');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}

async function main() {
    console.log('--- Network Cable Optimization (Kruskal) ---');
    let numNodes = parseInt(await ask('Number of computers: '));
    let numEdges = parseInt(await ask('Number of possible connections: '));
    let edges = [];
    for (let i = 0; i < numEdges; i++) {
        let input = await ask(`Edge ${i + 1} (format: u v weight): `);
        let [u, v, w] = input.trim().split(/\s+/).map(Number);
        edges.push([u, v, w]);
    }
    const { mst, totalCost } = kruskalMST(numNodes, edges);
    console.log('\nSelected connections (edges):');
    mst.forEach(([u, v, w]) => console.log(`Computer ${u} <-> Computer ${v} (Cost: ${w})`));
    console.log('Total cost:', totalCost);
    rl.close();
}

if (require.main === module) main();
