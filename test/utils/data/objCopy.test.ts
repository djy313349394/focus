import { describe, it, expect } from 'vitest';
import { objCopy } from '../../../src/utils/data';

describe('objCopy', () => {
    it('深拷贝普通对象', () => {
        const original = { a: 1, b: { c: 2 } };
        const copy = objCopy(original);

        expect(copy).toEqual(original);
        expect(copy).not.toBe(original);
        expect(copy.b).not.toBe(original.b);
    });

    it('深拷贝数组', () => {
        const original = [1, { a: 2 }];
        const copy = objCopy(original);

        expect(copy).toEqual(original);
        expect(copy).not.toBe(original);
        expect((copy as typeof original)[1]).not.toBe(original[1]);
    });

    it('null 返回 null', () => {
        expect(objCopy(null)).toBeNull();
    });

    it('基本类型直接返回', () => {
        expect(objCopy(1)).toBe(1);
        expect(objCopy('hello')).toBe('hello');
    });

    it('拷贝 Date 对象', () => {
        const date = new Date();
        const copy = objCopy(date);

        expect(copy).toEqual(date);
        expect(copy).not.toBe(date);
    });
});
