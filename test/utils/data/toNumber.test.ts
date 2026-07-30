import { describe, it, expect } from 'vitest';
import { toNumber } from '../../../src/utils/data';

describe('toNumber', () => {
    it('字符串整数转数字', () => {
        expect(toNumber('100')).toBe(100);
    });

    it('字符串浮点数转数字', () => {
        expect(toNumber('3.14159')).toBe(3.14159);
    });

    it('按指定小数位保留', () => {
        expect(toNumber('3.14159', 2)).toBe(3.14);
    });

    it('数字类型直接处理', () => {
        expect(toNumber(200)).toBe(200);
    });

    it('非法输入返回 null', () => {
        expect(toNumber(null as unknown as string)).toBeNull();
    });
});
