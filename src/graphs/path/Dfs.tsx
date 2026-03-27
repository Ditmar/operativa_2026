import type { Vertex } from "../Vertex";

const Dfs = (root: Vertex) => {
    root.setIsVisited(true);
    root.print();
    for(const vertex of root.getNeighbor()) {
        if (!vertex.getIsVisited()) {
            Dfs(vertex);
        }     
    }
}
export { Dfs };