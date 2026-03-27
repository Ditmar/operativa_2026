import { Edge } from "./Edges";

export class Vertex {
    private label: string;
    private neighbor: Array<Vertex>;
    private edgesMap: Map<string, Edge>;
    private isVisited: boolean = false;
    public constructor(label: string) {
        this.label = label;
        this.neighbor = [];
        this.edgesMap = new Map();
    }
    public connectVertex(destination: Vertex, weight: number): Edge {
        this.neighbor.push(destination);
        const edge = new Edge(this, destination, weight);
        this.edgesMap.set(`${this.label}_${destination.getLabel()}`, edge);
        return  edge
    }
    public getEdgeByKey(key: string): Edge | undefined {
        return this.edgesMap.get(key);
    }
    public getLabel(): string {
        return this.label;
    }
    public print(): void {
        console.log(`[${this.label}]`);
    }
    public setIsVisited(visited: boolean) {
        this.isVisited = visited;
    }
    public getIsVisited() {
        return this.isVisited;
    }
    public getNeighbor() {
        return this.neighbor;
    }
}