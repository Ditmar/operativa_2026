import { Vertex } from "../Vertex";
const remove = (vertex: Vertex, list: Vertex[]) => {
    const auxList: Vertex[] = []
    for (const item of list) {
        if (vertex.getLabel() != item.getLabel()) {
            auxList.push(item);
        }
    }
    return auxList;
}
const threeResult: Vertex[] = [];
const getThreeVertex = (vertex: Vertex): Vertex | undefined => {
    for (const item of threeResult) {
        if (vertex.getLabel() == item.getLabel()) {
            return item;
        }
    }
    return undefined;
}
const searchMinPath = (visitedVertex: Vertex[], unvisitedVertex: Vertex[]): Vertex | undefined => {
    let weight = Infinity;
    let candidate: Vertex | null = null;
    let sourceInit: Vertex | null = null;
    for (let i = 0; i < visitedVertex.length; i++) {
        for (let j = 0; j < unvisitedVertex.length; j++) {
            const source: Vertex = visitedVertex[i];
            const destination: Vertex = unvisitedVertex[j];
            const key = `${source.getLabel()}_${destination.getLabel()}`;
            const edge = source.getEdgeByKey(key);
            if (edge && weight < edge.getWeight()) {
                weight = edge.getWeight();
                sourceInit = source;
                candidate = destination;
            }
        }
    }
    if (sourceInit && candidate) {
        console.log('test');
        let isSourceExits = getThreeVertex(sourceInit);
        let isDestinationExits = getThreeVertex(candidate);
        if (!isSourceExits) {
            isSourceExits = new Vertex(sourceInit.getLabel());
            threeResult.push(isSourceExits);
        }
        if (!isDestinationExits) {
            isDestinationExits = new Vertex(candidate.getLabel());
            threeResult.push(candidate);
        }
        if (isSourceExits.getLabel() != isDestinationExits.getLabel()) {
            isSourceExits.connectVertex(isDestinationExits, weight);
        }
        
        return candidate;
    }
    
}
const Prim = (vertexList: Vertex[]) => {
    // paso 0
    const visitedVertex: Vertex[] = [];
    let unvisitedVertex: Vertex[] = [...vertexList];
    console.log(unvisitedVertex);
    // paso 1
    const candidate = unvisitedVertex[0];
    visitedVertex.push(candidate);
    unvisitedVertex = remove(candidate, unvisitedVertex);
    console.log(unvisitedVertex);
    //paso k
    while (unvisitedVertex.length > 0) {
        console.log(unvisitedVertex.length);
        const candidate: Vertex | undefined = searchMinPath(visitedVertex, unvisitedVertex);
        if (candidate) {
            visitedVertex.push(candidate);
            unvisitedVertex = remove(candidate, unvisitedVertex);
        }
    }
    console.log('works!');
    console.log(threeResult);
}
export { Prim };