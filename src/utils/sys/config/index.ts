import toObject from '../../data/toObject';
import focusConf from '../../../../focus.config';

// 【全局】配置信息变量
let obj_config: Record<string, any> = {};

/**
 * 【同步方法】获取框架预置配置信息
 * @param type 获取执行类型，值域解释：set-设置配置信息、get-获取配置信息；也可直接传入key名称获取指定配置项
 * @param data 如果在set模式下，会使用到这个传入的配置信息，要求为对象
 * @return 获取到的配置项对象
 */
function config(type: string = 'get', data?: any): unknown {
    
    // 初始化返回数据
    let data_return: unknown = {};
    
    // 如果配置信息对象为空，初始化全局配置缓存
    let bool_empty = Object.keys(obj_config).length <= 0;
    if (bool_empty)
    {
        // 将代码放入try，避免报错
        try {
            // 获取框架配置文件对象
            let obj_configGet = focusConf;
            // 如果值存在有效，赋值
            if (obj_configGet) { obj_config = obj_configGet; }
        }
        catch (e) {}
    }
    
    // 如果传入的type参数是一个有效的配置key（如'color'），直接返回该配置项
    if (!data && obj_config[type] !== undefined)
    {
        // 找出type对应的key，将指定节点传给返回值
        data_return = obj_config[type];
    }
    // 如果是"get"模式
    else if (type == 'get')
    {
        // 如果传入的data有值，说明是要获取指定数据
        if (typeof(data)=='string' && (data as string).length>0)
        {
            data_return = obj_config[data as string] ? obj_config[data as string] : {};
        }
        // 如果不是指定，就返回全部
        else {
            data_return = obj_config;
        }
    }
    
    // 如果是"set"模式
    else if (type == 'set')
    {
        // 转换data参数数据格式为对象
        let obj_dataCan = toObject(data);
        // 如果转换成功
        if (obj_dataCan)
        {
            // 替换原来配置信息对象
            obj_config = obj_dataCan as Record<string, any>;
            // 标记赋值成功
            data_return = true;
        }
    }
    
    // 返回结果数据
    return data_return;
}

export default config;
