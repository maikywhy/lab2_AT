const { assert, expect } = require('chai');
const Matrix = require('../src/matrix');

describe('TDD: Matrix', function () {
  describe('add()', function () {
    it('додаємо дві матриці однакової розмірності', function () {
      const a = new Matrix([
        [1, 2],
        [3, 4],
      ]);
      const b = new Matrix([
        [5, 6],
        [7, 8],
      ]);

      const result = a.add(b);
      assert.deepEqual(result.toArray(), [
        [6, 8],
        [10, 12],
      ]);
    });

    it('помилка, розмірності матриць не збігаються', function () {
      const a = new Matrix([[1, 2]]);
      const b = new Matrix([[1], [2]]);

      expect(() => a.add(b)).to.throw();
    });
  });
});