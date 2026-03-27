import type { Vertex } from "./Vertex";

export class Edge {
    private source: Vertex;
    private destination;
    private weight;
    constructor(source: Vertex, destination: Vertex, weight: number = 1) {
        this.source = source;
        this.destination = destination;
        this.weight = weight;
    }
    public getWeight() {
        return this.weight;
    }
}