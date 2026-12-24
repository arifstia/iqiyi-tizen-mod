
// 创建日志消息端口，将service日志发送到主应用
var logMessagePort = null;
var timer = null;
function sendLogToMainApp(logMessage) {
    try {
        if (!logMessagePort) {
            // 使用不同的端口名发送日志
            logMessagePort = tizen.messageport.requestRemoteMessagePort('IqiyaCln26.iQiya', 'SERVICE_LOG_PORT');
        }
        logMessagePort.sendMessage([{
            key: 'SERVICE_LOG',
            value: '[SERVICE] ' + new Date().toISOString() + ': ' + logMessage
        }]);
    } catch(e) {
        console.error('Failed to send log to main app:', e.message);
    }
}

// 发送启动日志
// sendLogToMainApp('Service script loaded and starting');
var performHttpsRequest = require("./request");

var messagePortName = 'FOREGROUND_APP_PORT';
var localPort = '';
// console.log('==============service.js==============')
// sendLogToMainApp('==============service.js==============');
// Mandatory Callbacks for Service application
// onStart Callback
module.exports.onStart = function() {
	// console.log('==============Start Callback==============')
	initMessagePort();
	// sendLogToMainApp('Service onStart callback called successfully!');
}

// onRequest Callback
module.exports.onRequest = function() {
	// console.log('==============Start onRequest==============')
	// sendLogToMainApp('==============Start onRequest==============');
}

// onExit Callback
module.exports.onExit = function() {
	// console.log('==============Start onExit==============')
	// sendLogToMainApp('==============Start onExit==============');
	clearInterval(timer);
}
var tagItem = null
var time = 0
// get Metadata from foreground Application
function getMetadataCallback(previewData) {
	var reqAppControl = tizen.application.getCurrentApplication().getRequestedAppControl(); 
	// sendLogToMainApp('setPreviewData reqAppControl' + JSON.stringify(reqAppControl));
  if (reqAppControl && reqAppControl.appControl.operation == "http://tizen.org/appcontrol/operation/pick") { 
    var data = reqAppControl.appControl.data; 
		// sendLogToMainApp('setPreviewData data' + JSON.stringify(data));
    if (data[0].value[0] == 'ForegroundApp') { 
		// sendLogToMainApp('setPreviewData webapis.preview.setPreviewData' + JSON.stringify(webapis.preview.setPreviewData));
      webapis.preview.setPreviewData(
        JSON.stringify(previewData),
        function() {
          tizen.application.getCurrentApplication().exit(); 
        }, 
        function(e) { 
          console.log('setPreviewData failed:' + e.message); 
        } 
      ); 
    } 
  }
}
function errorCallback(errorMessage) {
	// sendLogToMainApp('errorCallback function called');
	// sendLogToMainApp(errorMessage);
	// sendLogToMainApp('==============errorCallback==============' + errorMessage);
}

// receive data from foreground application
function initMessagePort() {
	// sendLogToMainApp('initMessagePort function called');
	function onReceived(data, remotePort) {
		// sendLogToMainApp('MessagePort onReceived called with data: ' + JSON.stringify(data));
		try {
			// console.log('onReceived : ' + JSON.stringify(data) + ' remotePort : ' + remotePort)
		} catch (e) {
			// console.log('onReceived stringify error : ' + e.message)
		}

		try {
			data.forEach(function(item) {

				if (item && item.key == 'METADATA' && typeof item.value === 'string') {
					try {
						var urlData = JSON.parse(item.value);
						// 	sendLogToMainApp('foreground app data: ' + urlData);
						if (urlData && urlData.host && urlData.endpoint) {
							// sendLogToMainApp('performing https request with data: ' + urlData);
							performHttpsRequest(urlData.host, urlData.endpoint, getMetadataCallback, errorCallback);
						} else {
							// console.log('invalid urlData : ' + item.value)
						}
					} catch (e) {
						// console.log('parse METADATA error : ' + e.message)
					}
				}
			})
		} catch (e) {
			// console.log('onReceived handler error : ' + e.message)
		}
	}
	
	try {
        // 	console.log('request local message port ' + messagePortName)
        localPort = tizen.messageport.requestLocalMessagePort(messagePortName);
    } catch (e) {
        // console.log('request message port error : ' + e.message)
    }
    
    try {
    	// console.log('addMessagePortListener');
    	localPort.addMessagePortListener(onReceived);
    } catch (e) {
    	// console.log('add message port listener error : ' + e.message);
    }
}
