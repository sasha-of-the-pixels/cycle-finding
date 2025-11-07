const R = 20;

function draw_vertex(x, y, lbl) {
    circle(x, y, R);
    text(lbl, x-5, y+5);
}


function draw_edge(v1, v2) {
    line(v1.x, v1.y, v2.x, v2.y);
}

class Graph {
    constructor (vs, es) {
        this.vs = vs;
        this.es = es;
    }
    vtx_xy(off, n, i) {
        const gr = 100;
        return [off+cos(i/n*TAU)*gr, off+sin(i/n*TAU)*gr];
    }
    draw_graph(max_index) {
        const n = this.vs.length;

        const verts_to_draw = this.vs.slice(0, max_index);
        const edges_to_draw = this.es.filter(([f, t], i) => f < max_index && t < max_index);

        verts_to_draw.forEach((v, i) => {
            draw_vertex(...this.vtx_xy(200, n, i), v);
        });
        edges_to_draw.forEach(([f, t], i) => {  
            line(...this.vtx_xy(200, n, f), ...this.vtx_xy(200, n, t));
        })
    }
}

class Iteration {
    constructor (f, x0) {
        this.f = f;
        this.x0 = x0;
    }
  
    make_graph() {
        const seen = {};
        const seq = [];
        seen[this.x0] = 0;
        var x = this.x0;
        var i = 0;
        var loop_start;
        while (true) {
            seq.push(x);
            x = this.f(x);
            if (x in seen) {
                loop_start = seen[x];
                break;
            }
            ++i;
            seen[x] = i;
        }
        //seq.push(x);
    
        console.log(seq)
        var c = seq.map(function(e, i) {
            return [i, (i+1) % seq.length];
        }).slice(0, -1);
        if (c.length) {
            c.push([c[c.length-1][1], loop_start]);
        } else if (seq.length) {
            c.push([0,0]);
        }
        //console.log(c)
        return new Graph(seq, c)
    }
}

const seq = new Iteration((x) => (x+65539) % 64, 0);
var graph;

function setup() {
    createCanvas(400, 400);
    background(220);
    graph = seq.make_graph();
}

function draw() {
    graph.draw_graph(frameCount / 30);
}
