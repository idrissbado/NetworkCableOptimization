# Network Cable Optimization (MST)

[![Node](https://img.shields.io/badge/Node-18%2B-43853d?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Algorithm](https://img.shields.io/badge/Algorithm-Kruskal's%20MST-blue)](#)

## What You're Aiming For
Efficiently connect all computers in an office with the minimum total cable cost using Kruskal’s Minimum Spanning Tree algorithm.

---

## Features
- **Kruskal’s Algorithm:** Finds the MST for the network.
- **Disjoint Set (Union-Find):** Efficient cycle detection.
- **Dynamic Input:** Add computers and cable costs interactively.
- **Clear Output:** Shows selected connections and total cost.

## Usage
```bash
node demo.js
```

You will be prompted to enter:
- Number of computers (nodes)
- Number of possible connections (edges)
- Each connection as: u v weight (e.g., 0 1 10)

## Example
```
Number of computers: 4
Number of possible connections: 5
Edge 1 (format: u v weight): 0 1 10
Edge 2 (format: u v weight): 0 2 6
Edge 3 (format: u v weight): 0 3 5
Edge 4 (format: u v weight): 1 3 15
Edge 5 (format: u v weight): 2 3 4

Selected connections (edges):
Computer 2 <-> Computer 3 (Cost: 4)
Computer 0 <-> Computer 3 (Cost: 5)
Computer 0 <-> Computer 1 (Cost: 10)
Total cost: 19
```

## Files
- `kruskalMST.js`: Kruskal’s MST implementation
- `demo.js`: Interactive demo

---

*Run demo.js and follow the prompts to optimize your network!*