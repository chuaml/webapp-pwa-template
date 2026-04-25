import { expect, test } from 'vitest';
import { areaOfCircle } from '/src/lib/lib.mjs';

test('adds 1 + 2 to equal 3', function () {
    const radius = areaOfCircle(21);

    expect(radius).greaterThan(1385);
    expect(radius).lessThan(1386);
    expect(radius).toBe(1385.4423586500002);
});