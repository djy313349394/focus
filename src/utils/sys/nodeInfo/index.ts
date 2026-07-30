import config from '../config';
import cacheMemory from '../../storage/cacheMemory';
import type { face_nodeInfo, type_way_pageJump, function_callback_nodeInfo } from '../type';

/**
 * 【同步方法】页面节点信息操作
 * @description 主要读取/操作与页面相关的节点信息。操作页面json配置对象
 * @param type 处理方式，值域解释：get-获取、set-设置、del-删除单独节点、clear-清除全部节点
 * @param data 要处理的数据
 * @return 执行结果（boolean类型），或者读取到的数据（object类型）
 */
function nodeInfo(
    type: type_way_pageJump = 'get',
    data: face_nodeInfo | function_callback_nodeInfo | string = {}
): unknown {
    
    // 初始化返回数据
    let data_return: unknown = null;
    // 临时变量名
    let str_name = '$focus_sys_nodeData_bridge';
    
    // 获取运行框架信息
    let obj_config = (config('get') as any).focus;
    // 如果运行框架存储“页面与页面之间的节点信息”方式为 内存缓存
    if (obj_config.nodeInfo == 'memory')
    {
        // 获取临时内存数据
        if (type == 'get')
        {
            // 读取内存 临时缓存数据
            let save_short = cacheMemory('get') as any;
            // 获取缓存节点
            let node_object = save_short[str_name];
            // 如果缓存节点存在
            if (node_object)
            {
                // 传入了指定key名，读取此key的值
                if (typeof(data)=='string' && data.length>0) { data_return = node_object[data]; }
                // 否则返回全部缓存节点
                else { data_return = node_object; }
            }
        }
        // 设置临时内存数据
        else if (type == 'set')
        {
            // 读取临时数据
            let save_short = cacheMemory('get') as any;
            // 获取当前缓存数据
            let node_object: Record<string, any> = (save_short && save_short[str_name]) ? save_short[str_name] : {};
            // 赋值新节点数据
            node_object = Object.assign({}, node_object, data);
            // 存入内存
            let obj_newsave: Record<string, any> = {}; obj_newsave[str_name] = node_object;
            cacheMemory('set', obj_newsave);
            // 标记赋值成功
            data_return = true;
        }
        // 删除单独的节点
        else if (type == 'del')
        {
            // 读取临时数据
            let save_short = cacheMemory('get') as any;
            // 获取当前缓存数据
            let node_object: Record<string, any> = (save_short && save_short[str_name]) ? save_short[str_name] : {};
            // 删除对应节点
            if (node_object && typeof(data)=='string' && data.length>0) { delete node_object[data]; }
            // 重新缓存
            let obj_newsave: Record<string, any> = {}; obj_newsave[str_name] = node_object;
            cacheMemory('set', obj_newsave);
            // 标记赋值成功
            data_return = true;
        }
        // 删除全部的节点
        else if (type == 'clear')
        {
            // 删除对应节点
            let obj_newsave: Record<string, any> = {}; obj_newsave[str_name] = null;
            cacheMemory('set', obj_newsave);
            // 标记赋值成功
            data_return = true;
        }
    }
    // 如果运行框架存储方式为 地址链接
    else if (obj_config.nodeInfo == 'url')
    {
        // 获取链接数据
        if (type == 'get')
        {
            // 获取地址栏url
            let str_url: string = '';
            // 如果是uni环境
            if ((uni as any) && (uni as any).getEnterOptionsSync) {
                // 获取uni获取进入页面的信息
                let op_page = (uni as any).getEnterOptionsSync();
                // 获取其中页面链接完整地址
                str_url = op_page.path;
            }
            else {
                // 获取页面链接完整地址
                str_url = window.location.href;
            }
            
            // 获取链接中?号后面的部分
            let arr_query = str_url.split("?data=");
            // 如果有参数、并且长度大于2的
            if (arr_query.length > 1 && arr_query[1].length > 2)
            {
                // 将值转换为对象
                let obj_countAll: Record<string, any> = {};
                try { obj_countAll = JSON.parse(arr_query[1]); } catch (e) {}
                // 查找出链接上面的的节点信息对象
                let node_object = obj_countAll['__FOCUSUI__'];
                // 如果缓存节点存在
                if (node_object)
                {
                    // 传入了指定key名，读取此key的值
                    if (typeof(data)=='string' && data.length>0) { data_return = node_object[data]; }
                    // 否则返回全部缓存节点
                    else { data_return = node_object; }
                }
            }
        }
        // 设置链接数据
        else if (type == 'set')
        {
            // 获取地址栏url
            let str_url: string = '';
            // 如果是uni环境
            if ((uni as any) && (uni as any).getEnterOptionsSync) {
                // 获取uni获取进入页面的信息
                let op_page = (uni as any).getEnterOptionsSync();
                // 获取其中页面链接完整地址
                str_url = op_page.path;
            }
            else {
                // 获取页面链接完整地址
                str_url = window.location.href;
            }
            
            // 获取链接中?号前面的部分
            let str_urlFront = str_url.split("?").shift()!;
            // 获取链接中?号后面的部分
            let arr_query = str_url.split("?");
            // 如果有参数、并且长度大于2的
            let obj_countAll: Record<string, any> = {};
            if (arr_query.length > 1 && arr_query[1].length > 2)
            {
                // 将值转换为对象
                try { obj_countAll = JSON.parse(arr_query[1]); } catch (e) {}
                // 删除里面的节点信息
                delete obj_countAll['__FOCUSUI__'];
            }
            // 合并：页面其它参数 + 节点信息参数
            obj_countAll['__FOCUSUI__'] = Object.assign({}, obj_countAll['__FOCUSUI__'], data);
            // 重组链接
            let str_newUrl = str_urlFront + '?' + JSON.stringify(obj_countAll);
            // 如果是uni环境
            if ((uni as any) && (uni as any).navigateTo) {
                // 如果页面链接不等于新链接
                if (str_url != str_newUrl) { (uni as any).navigateTo({ url: str_newUrl }); }
            }
            else {
                // 更新浏览器链接地址
                if (str_url != str_newUrl) { window.location.href = str_newUrl; }
            }
        }
        // 删除链接上单独的节点
        else if (type == 'del')
        {
            // 获取地址栏url
            let str_url: string = '';
            // 如果是uni环境
            if ((uni as any) && (uni as any).getEnterOptionsSync) {
                let op_page = (uni as any).getEnterOptionsSync();
                str_url = op_page.path;
            }
            else { str_url = window.location.href; }
            
            let str_urlFront = str_url.split("?").shift()!;
            let arr_query = str_url.split("?");
            let obj_countAll: Record<string, any> = {};
            if (arr_query.length > 1 && arr_query[1].length > 2)
            {
                try { obj_countAll = JSON.parse(arr_query[1]); } catch (e) {}
                if (obj_countAll['__FOCUSUI__'] && typeof(data)=='string') { delete obj_countAll['__FOCUSUI__'][data]; }
            }
            let str_newUrl = str_urlFront + '?' + JSON.stringify(obj_countAll);
            if ((uni as any) && (uni as any).navigateTo) {
                if (str_url != str_newUrl) { (uni as any).navigateTo({ url: str_newUrl }); }
            }
            else {
                if (str_url != str_newUrl) { window.location.href = str_newUrl; }
            }
        }
        // 删除链接上全部的节点
        else if (type == 'clear')
        {
            let str_url: string = '';
            if ((uni as any) && (uni as any).getEnterOptionsSync) {
                let op_page = (uni as any).getEnterOptionsSync();
                str_url = op_page.path;
            }
            else { str_url = window.location.href; }
            
            let str_urlFront = str_url.split("?").shift()!;
            let arr_query = str_url.split("?");
            let obj_countAll: Record<string, any> = {};
            if (arr_query.length > 1 && arr_query[1].length > 2)
            {
                try { obj_countAll = JSON.parse(arr_query[1]); } catch (e) {}
                delete obj_countAll['__FOCUSUI__'];
            }
            let str_newUrl = str_urlFront + '?' + JSON.stringify(obj_countAll);
            if ((uni as any) && (uni as any).navigateTo) {
                if (str_url != str_newUrl) { (uni as any).navigateTo({ url: str_newUrl }); }
            }
            else {
                if (str_url != str_newUrl) { window.location.href = str_newUrl; }
            }
        }
    }
    
    // 返回结果数据
    return data_return;
}

export default nodeInfo;
