// var https = require('https');	
var https = null 


// 创建日志消息端口，将service日志发送到主应用
var logMessagePort = null;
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

try {
	https = require('https')
} catch (e) {
	console.log('https module not found', e)
}
// sendLogToMainApp('==============request.js==============', https);
function performHttpsRequest(host, endpoint, successCallback, errorCallback) {
	console.log('host : ' + host + ', endpoint : ' + endpoint);
	// sendLogToMainApp('performHttpsRequest function called');
	// sendLogToMainApp('host : ' + host + ', endpoint : ' + endpoint);

	var options = {
			host: host,
			port : 443,
	        path : endpoint,
	        method : 'GET'			
	};
		
	var req = https.request(options, function(res) {
		
		// console.log('status code: ' + res.statusCode);
       
		res.setEncoding('utf-8');
		
		var responseString = '';
		// sendLogToMainApp('performHttpsRequest res.statusCode: ' + responseString);
		res.on('data', function(data) {
			responseString += data;
		});
		
		res.on('end', function() {
			// sendLogToMainApp('performHttpsRequest res.on end', JSON.parse(responseString));
			var responseObject = JSON.parse(responseString);
			successCallback(responseObject);
		});
	});

	req.end();
	req.on('error', function(e){
		// sendLogToMainApp('performHttpsRequest req.on error: ' + e.message);
		console.log('Error: ' + e.message);
		errorCallback(e.message);
    });
}

module.exports = performHttpsRequest;