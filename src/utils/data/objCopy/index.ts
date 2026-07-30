/**
 * 【同步方法】深拷贝对象
 *
 * 支持普通对象、数组、Date 实例的深度克隆，同时兼容循环引用的基本类型和 null。
 * 对于函数类型不做特殊处理，保持原引用（浅拷贝行为）。
 *
 * @param obj - 待拷贝的对象数据
 * @returns 拷贝后的新对象，保持与入参相同的类型结构
 *
 * @example
 * const copy = objCopy({ a: 1, b: { c: 2 } });
 * copy.b.c = 3;
 * // 原对象 b.c 仍为 2
 */
function objCopy<T>(obj: T): T {
    // null 直接透传
    if (obj === null) {
        return null as unknown as T;
    }

    // 基本类型（string / number / boolean / undefined / symbol / bigint）直接返回
    if (typeof obj !== 'object') {
        return obj;
    }

    // Date 实例：使用时间戳构造新实例
    if ((obj as unknown as object).constructor === Date) {
        return new Date(obj as unknown as Date) as unknown as T;
    }

    // 初始化克隆容器：数组用 []，对象用 {}
    const isArray = Array.isArray(obj);
    const cloneObj = (isArray ? [] : {}) as Record<string | number, unknown>;

    // 遍历所有可枚举属性（含原型链属性，保留原有行为）
    for (const key in obj as unknown as Record<string | number, unknown>) {
        const eleRow = (obj as unknown as Record<string | number, unknown>)[key];
        let transfer: unknown;

        // 对象或函数递归拷贝，基本类型直接赋值
        if ((typeof eleRow === 'object' || typeof eleRow === 'function') && eleRow !== null) {
            transfer = objCopy(eleRow);
        } else {
            transfer = eleRow;
        }

        cloneObj[key] = transfer;
    }

    return cloneObj as T;
}

export default objCopy;
