import runtimeType from '../../sys/runtimeType';

/**
 * 【同步方法】信息提示弹出框。如果是在PC端使用，那么是创建的dom；如果是在uni使用，那么是调用的官方api
 * @param text 要提示的文字信息
 */
export function showToast(text: string = ''): void {
    
    // 获取当前运行环境
    let runType = runtimeType();
    // 弹框提示内容检测
    if (!text) { text = '(弹框内容为空)'; }
    
    // 如果是"非UNI"环境
    if (runType == 'NOT-UNI')
    {
        // 自动关闭弹框的定时器对象
        let obj_timeout_name = '__focus_obj_network_timeout_showToast';
        // 弹框元素节点id
        let str_dom_id = '__focus_network_toast_domID__';
        
        // 创建一个装载弹框html的div容器
        let dom_toast = document.createElement("div");
        dom_toast.setAttribute('id', str_dom_id);
        dom_toast.setAttribute('style', 'position:fixed; left:0; top:0; right:0; bottom:0; z-index:2100088520; pointer-events:none; display:flex; flex-direction:column; justify-content:center; align-items:center; overflow:hidden;');
        // 弹框DOM的html字符串
        let str_toastDom = `
            <div style="max-width:50vw; padding:10px 20px; border-radius:5px; background-color:rgba(17,17,17,0.7); box-sizing:border-box; text-align:center;">
                <span style="font-size:13px; line-height:18px; color:#FFFFFF; text-align:center; word-break:break-all; white-space:normal;"
                >${text}</span>
            </div>
        `;
        // 将弹框的html放入div容器中
        dom_toast.innerHTML = str_toastDom;
        
        // 根据id搜索弹框的dom对象
        let dom_toast_had = document.getElementById(str_dom_id);
        // 如果存在则删除此dom
        if (dom_toast_had) { dom_toast_had.parentNode!.removeChild(dom_toast_had); }
        // 将弹框的div容器添加到页面中
        document.body.appendChild(dom_toast);
        
        // 定时2500ms自动关闭弹框
        if ((window as any)[obj_timeout_name]) { clearTimeout((window as any)[obj_timeout_name]); }
        (window as any)[obj_timeout_name] = setTimeout(()=>{
            // 根据id搜索loading的dom对象
            let dom_toast_had2 = document.getElementById(str_dom_id);
            // 如果存在则删除此dom
            if (dom_toast_had2) { dom_toast_had2.parentNode!.removeChild(dom_toast_had2); }
        }, 2500);
    }
    
    // 如果是UNI环境
    else {
        // 调用uni的信息弹框api
        (uni as any).showToast({ title: text, icon: 'none', duration: 2500 });
    }
    
}

/**
 * 【同步方法】显示加载中提示框。如果是在PC端使用，那么是创建的dom；如果是在uni使用，那么是调用的官方api
 * @param text 要提示的文字信息
 * @param isWait 是否需要延迟弹出，默认：false
 */
export function showLoading(text: string = '', isWait: boolean = false): void {
    
    // 获取当前运行环境
    let runType = runtimeType();
    // 弹框提示内容检测
    if (!text) { text = '请稍等'; }
    // 加载框延时显示的定时器对象名称
    let obj_timeout_name = '__focus_obj_network_timeout_loading';
    
    // 如果是"非UNI"环境
    if (runType == 'NOT-UNI')
    {
        // 弹框元素节点id
        let str_dom_id = '__focus_network_loading_domID__';
        // 弹框元素显示文本节点id
        let str_dom_span_id = '__focus_network_loading_span_domID__';
        
        // 创建一个装载弹框html的div容器
        let dom_loading = document.createElement("div");
        dom_loading.setAttribute('id', str_dom_id);
        dom_loading.setAttribute('style', 'position:fixed; left:0; top:0; right:0; bottom:0; z-index:2100088520; pointer-events:none; display:flex; flex-direction:column; justify-content:center; align-items:center; overflow:hidden;');
        // 弹框DOM的html字符串
        let str_loadingDom = `
            <div style="width:130px; padding-top:20px; padding-bottom:15px; border-radius:5px; background-color:rgba(17,17,17,0.7); box-sizing:border-box; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                <img style="width:34px; height:34px;" src="data:image/gif;base64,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"/>
                <span id="${str_dom_span_id}" style="width:128px; margin-top:10px; font-size:16px; line-height:20px; color:#FFFFFF; text-align:center; text-overflow:ellipsis; word-break:break-all; white-space:nowrap; overflow:hidden;"
                >${text}</span>
            </div>
        `;
        // 将弹框的html放入div容器中
        dom_loading.innerHTML = str_loadingDom;
        
        // 根据id搜索弹框的dom对象
        let dom_loading_had = document.getElementById(str_dom_id);
        // 如果dom已经存在，那么直接更改显示文本
        if (dom_loading_had) { document.getElementById(str_dom_span_id)!.innerHTML = text; }
        // 否则 将弹框的div容器添加到页面中
        else {
            // 如果开启了延时处理
            if (isWait == true)
            {
                // 如果已经存在，先注销定时器
                if ((window as any)[obj_timeout_name]) { clearTimeout((window as any)[obj_timeout_name]); }
                // 创建定时器，延时弹出
                (window as any)[obj_timeout_name] = setTimeout(()=>{  document.body.appendChild(dom_loading);  }, 2500);
            }
            // 没开那么就立即弹出
            else { document.body.appendChild(dom_loading); }
        }
    }
    
    // 如果是"APP"环境
    else if (runType == 'APP-PLUS' || runType == 'APP-NVUE')
    {
        // 原生plus弹出框对象
        let obj_plus_Tbox = '__focus_obj_network_plus_Tbox';
        
        // 如果原生弹出框已经存在
        if ((uni as any)[obj_plus_Tbox]) { (uni as any)[obj_plus_Tbox].setTitle(text); }
        // 没有则创建原生弹出框
        else {
            // 如果开启了延时处理
            if (isWait == true)
            {
                // 如果已经存在，先注销定时器
                if ((uni as any)[obj_timeout_name]) { clearTimeout((uni as any)[obj_timeout_name]); }
                // 创建定时器，延时弹出
                (uni as any)[obj_timeout_name] = setTimeout(()=>{  (uni as any)[obj_plus_Tbox] = (plus as any).nativeUI.showWaiting(text);  }, 2500);
            }
            // 没开那么就立即弹出
            else { (uni as any)[obj_plus_Tbox] = (plus as any).nativeUI.showWaiting(text); }
        }
    }
    
    // 如果是其它环境
    else {
        // 如果开启了延时处理
        if (isWait == true)
        {
            // 如果已经存在，先注销定时器
            if ((uni as any)[obj_timeout_name]) { clearTimeout((uni as any)[obj_timeout_name]); }
            // 创建定时器
            (uni as any)[obj_timeout_name] = setTimeout(()=>{
                // 调用uni的loading弹框api
                (uni as any).showLoading({ title: text, mask: false });
            }, 2500);
        }
        // 没开那么就立即弹出
        else {
            // 调用uni的loading弹框api
            (uni as any).showLoading({ title: text, mask: false });
        }
    }
    
}

/** 【同步方法】隐藏加载中提示框 */
export function hideLoading(): void {
    
    // 获取当前运行环境
    let runType = runtimeType();
    // 加载框延时显示的定时器对象名称
    let obj_timeout_name = '__focus_obj_network_timeout_loading';
    
    // 如果是"非UNI"环境
    if (runType == 'NOT-UNI')
    {
        // 弹框元素节点id
        let str_dom_id = '__focus_network_loading_domID__';
        // 如果已经存在，先注销定时器
        if ((window as any)[obj_timeout_name]) { clearTimeout((window as any)[obj_timeout_name]); }
        // 根据id搜索loading的dom对象
        let dom_loading_had = document.getElementById(str_dom_id);
        // 如果存在则删除此dom
        if (dom_loading_had) { dom_loading_had.parentNode!.removeChild(dom_loading_had); }
    }
    
    // 如果是"APP"环境
    else if (runType == 'APP-PLUS' || runType == 'APP-NVUE')
    {
        // 原生plus弹出框对象
        let obj_plus_Tbox = '__focus_obj_network_plus_Tbox';
        // 如果已经存在，先注销定时器
        if ((uni as any)[obj_timeout_name]) { clearTimeout((uni as any)[obj_timeout_name]); }
        // 如果存在弹框那么销毁此弹框
        if ((uni as any)[obj_plus_Tbox]) { (plus as any).nativeUI.closeWaiting(); (uni as any)[obj_plus_Tbox] = null; }
    }
    
    // 如果是其它环境
    else {
        // 如果已经存在，先注销定时器
        if ((uni as any)[obj_timeout_name]) { clearTimeout((uni as any)[obj_timeout_name]); }
        // 调用uni的loading隐藏api
        (uni as any).hideLoading();
    }
    
}
