/**
 * 递归处理对象中的嵌套 JSON 字符串
 *
 * 遍历对象的每个属性，如果属性值是看起来合法的 JSON 字符串，则将其反序列化并递归处理。
 * 对象类型属性会先做一次深拷贝再递归，避免修改原引用。
 *
 * @param objC - 待递归处理的对象（会被原地修改）
 */
function dealEl(objC: Record<string, unknown>): void {
    for (const k in objC) {
        let eleValue = objC[k];

        // 对象类型：深拷贝后递归处理内部键值
        if (typeof eleValue === 'object') {
            let isConvert = false;
            try {
                eleValue = JSON.parse(JSON.stringify(eleValue));
                isConvert = true;
            } catch (e) {
                isConvert = false;
            }
            if (isConvert) {
                dealEl(eleValue as Record<string, unknown>);
            }
        } else if (typeof eleValue === 'string') {
            // 字符串类型：尝试反序列化为对象，成功后递归处理
            let isConvert = false;
            try {
                const tempObj = JSON.parse(eleValue);
                if (typeof tempObj === 'object') {
                    eleValue = tempObj;
                    isConvert = true;
                }
            } catch (e) {
                isConvert = false;
            }
            if (isConvert) {
                dealEl(eleValue as Record<string, unknown>);
            }
        }

        // 回写处理后的值
        objC[k] = eleValue;
    }
}

/**
 * 【同步方法】将数据转换为 object 类型
 *
 * 支持 JSON 字符串和普通对象两种输入：
 * - JSON 字符串：先 JSON.parse 反序列化
 * - 对象类型：通过 JSON.stringify + JSON.parse 深拷贝一份
 *
 * 转换完成后还会递归遍历对象内部，把值中嵌套的 JSON 字符串也一并反序列化。
 *
 * @param data - 待转换的数据（JSON 字符串或普通对象）
 * @returns 转换后的对象，非法输入返回 null
 *
 * @example
 * toObject('{"a":1}');                    // { a: 1 }
 * toObject('{"a":"{\\"b\\":1}"}');        // { a: { b: 1 } }
 * toObject({ x: 1 });                     // { x: 1 }（深拷贝）
 * toObject('not json');                   // null
 */
function toObject(data: string | object | null): object | null {
    let dataReturn: object | null = null;

    // JSON 字符串分支
    if (typeof data === 'string') {
        try {
            const objCan = JSON.parse(data);
            if (typeof objCan === 'object') {
                dataReturn = objCan;
            }
        } catch (e) {
            dataReturn = null;
        }
    } else if (typeof data === 'object' && data !== null) {
        // 纯对象：做一份深拷贝
        try {
            dataReturn = JSON.parse(JSON.stringify(data));
        } catch (e) {
            dataReturn = null;
        }
    }

    // 递归展开内嵌的 JSON 字符串属性
    if (dataReturn) {
        dealEl(dataReturn as Record<string, unknown>);
    }

    return dataReturn;
}

export default toObject;
