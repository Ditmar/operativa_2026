import { Vertex } from "../Vertex"

const isEmpty = (lineVertex: Array<Vertex>) => {
    return !(lineVertex.length > 0);
}
const Bfs = (root: Vertex) => {
    root.setIsVisited(true);
    const lineVertex = [];
    lineVertex.push(root);
    while(!isEmpty(lineVertex)) {
        const source = lineVertex.shift();
        if (source) {
            source.print();
            for (const vertex of source.getNeighbor()) {
                if (vertex.getIsVisited() === false) {
                    vertex.setIsVisited(true);
                    lineVertex.push(vertex);
                }
            }
        }
    }
}
export { Bfs }