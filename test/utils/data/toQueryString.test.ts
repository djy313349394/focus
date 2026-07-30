import { describe, it, expect } from 'vitest';
import { toQueryString } from '../../../src/utils/data';

describe('toQueryString', () => {
    it('对象转查询字符串', () => {
        expect(toQueryString({ name: 'abc', age: 100 })).toBe('name=abc&age=100');
    });

    it('嵌套对象值序列化为 json', () => {
        expect(toQueryString({ data: { a: 1 } })).toBe('data={"a":1}');
    });

    it('对 value 进行 URL 编码', () => {
        expect(toQueryString({ key: 'hello world' }, true)).toBe('key=hello%20world');
    });

    it('非法输入返回空字符串', () => {
        expect(toQueryString('not json')).toBe('');
    });
});
