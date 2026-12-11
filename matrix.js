class Matrix {
    constructor(data) {
        if (!Array.isArray(data) || data.length === 0 || !Array.isArray(data[0])) {
        throw new Error('Matrix data must be a non-empty 2D array');
    }
    this.rows = data.length;
    this.cols = data[0].length;
    this.data = data.map((row) => {
        if (!Array.isArray(row) || row.length !== this.cols) {
            throw new Error('All rows must have the same length');
        }
        return row.slice();
    });
    }

    toArray() {
        return this.data.map((row) => row.slice());
    }

    add(other) {
        if (!(other instanceof Matrix) || this.rows !== other.rows || this.cols !== other.cols) {
        throw new Error('Matrices must have identical dimensions for addition');
    }

    const sumData = this.data.map((row, r) =>
        row.map((val, c) => val + other.data[r][c])
);
return new Matrix(sumData);
    }
}

module.exports = Matrix;