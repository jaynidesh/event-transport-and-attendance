export class PullRefresh {
    constructor() {
        this.threshold = 80;
        this.distance = 0;
        this.origin = null;
    }
    // Resist the drag visually while keeping the release threshold predictable.
    get offset() { return this.distance <= this.threshold ? this.distance * 0.75 : 60 + (this.distance - this.threshold) * 0.25; }
    get ready() { return this.distance >= this.threshold; }
    start(x, y, allowed) {
        this.cancel();
        if (allowed)
            this.origin = { x, y };
    }
    move(x, y) {
        if (!this.origin)
            return false;
        const dx = Math.abs(x - this.origin.x), dy = y - this.origin.y;
        if (dy < 0 || dx >= Math.max(10, dy)) {
            this.cancel();
            return false;
        }
        this.distance = Math.min(120, dy);
        return dy > 8;
    }
    release() {
        const ready = this.distance >= this.threshold;
        this.cancel();
        return ready;
    }
    cancel() { this.origin = null; this.distance = 0; }
}
//# sourceMappingURL=pull-refresh.js.map