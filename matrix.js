class Matrix {
    constructor(data) {
        if (!Array.isArray(data) || data.length === 0 || !Array.isArray(data[0])) {
        throw new Error('Матриці порожні');
    }
    this.rows = data.length;
    this.cols = data[0].length;
    this.data = data.map((row) => {
        if (!Array.isArray(row) || row.length !== this.cols) {
            throw new Error('Довжина рядків не збігається');
        }
        return row.slice();
    });
    }

    toArray() {
        return this.data.map((row) => row.slice());
    }

    assertSameDimensions(other) {
        if (!(other instanceof Matrix) || this.rows !== other.rows || this.cols !== other.cols) {
            throw new Error('Матриці повинні мати однакові розміри');
        }
    }

    add(other) {
        this.assertSameDimensions(other);
    
        const sumData = this.data.map((row, r) =>
            row.map((val, c) => val + other.data[r][c])
        );
        return new Matrix(sumData);

}
}

module.exports = Matrix;