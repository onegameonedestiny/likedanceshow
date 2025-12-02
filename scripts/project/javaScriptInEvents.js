

const scriptsInEvents = {

	async 事件表1_Event2(runtime, localVars)
	{
		// 初始化 Firebase（只會執行一次）
		await window.InitFirebase();
		// 啟動監聽 RTDB
		window._rt_unsub = await window.RT_ListenValueWithDiff("controllers/main", (info) => {
		    const data = info.fullData;
		
		    runtime.globalVars.stage = data.stage;
		    runtime.globalVars.chose = data.chose;
		    runtime.globalVars.minu   = data.minu;
		    runtime.globalVars.hour  = data.hour;
		});
		
	},

	async 事件表1_Event4(runtime, localVars)
	{

	},

	async 事件表1_Event5(runtime, localVars)
	{

	},

	async 事件表1_Event8(runtime, localVars)
	{
		if (window._rt_unsub) {
		    window._rt_unsub();
		    window._rt_unsub = null;
		}
		
	}
};

globalThis.C3.JavaScriptInEvents = scriptsInEvents;
