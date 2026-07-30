import { describe, it, expect } from 'vitest';
import { numRandom } from '../../../src/utils/data';

describe('numRandom', () => {
    it('默认生成 0 到 9 的整数', () => {
        const result = numRandom();
        expect(Number.isInteger(result)).toBe(true);
        expect(result).toBeGreaterThanOrEqual(0);
        expect(result).toBeLessThanOrEqual(9);
    });

    it('在指定范围内生成整数', () => {
        const result = numRandom(10, 20);
        expect(Number.isInteger(result)).toBe(true);
        expect(result).toBeGreaterThanOrEqual(10);
        expect(result).toBeLessThanOrEqual(20);
    });

    it('参数颠倒时自动取大小值', () => {
        const result = numRandom(5, 1);
        expect(result).toBeGreaterThanOrEqual(1);
        expect(result).toBeLessThanOrEqual(5);
    });

    it('生成指定位数的小数', () => {
        const result = numRandom(1, 2, 2);
        expect(result).toBeGreaterThanOrEqual(1);
        expect(result).toBeLessThanOrEqual(2);
        expect(result.toString()).toMatch(/^\d+\.?\d{0,2}$/);
    });
});
