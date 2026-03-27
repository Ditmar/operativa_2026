import { Vertex } from "./Vertex";
import { Prim } from "./path/Prim";

export const graph = () => {
    console.log('--------------------------');
    const v1 = new Vertex("v1");
    const v2 = new Vertex("v2");
    const v3 = new Vertex("v3");
    const v4 = new Vertex("v4");


    v1.connectVertex(v2, 1);
    v1.connectVertex(v4, 1);
    v2.connectVertex(v1, 1);
    v2.connectVertex(v4, 1);
    v2.connectVertex(v3, 1);
    v4.connectVertex(v1, 3);
    v4.connectVertex(v2, 3);
    v4.connectVertex(v3, 3);
    v3.connectVertex(v2, 3);
    v3.connectVertex(v4, 3);

    const listVertex = [v1, v2, v3, v4];
    Prim(listVertex);
}