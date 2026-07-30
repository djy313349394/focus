import { describe, it, expect } from 'vitest';
import { toObject } from '../../../src/utils/data';

describe('toObject', () => {
    it('json 字符串转对象', () => {
        expect(toObject('{"a":1}')).toEqual({ a: 1 });
    });

    it('对象深拷贝', () => {
        const original = { a: 1, b: { c: 2 } };
        const result = toObject(original);

        expect(result).toEqual(original);
        expect(result).not.toBe(original);
    });

    it('递归转换嵌套 json 字符串', () => {
        expect(toObject('{"a":"{\\"b\\":1}"}')).toEqual({ a: { b: 1 } });
    });

    it('非法字符串返回 null', () => {
        expect(toObject('not json')).toBeNull();
    });
});
