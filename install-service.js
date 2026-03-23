var Service = require('node-windows').Service;
var path = require('path');

var svc = new Service({
  name:        'MyIntegrationApp',
  description: 'Node.js API Service - Gmail, Calendar, LinkedIn',
  script:      path.join(__dirname, 'server.js'),
  env: [
    { name: "PORT", value: 3000 },
    { name: "NODE_ENV", value: "production" }
  ]
});

svc.on('install', function() {
  console.log('✅ Service đã được cài đặt!');
  svc.start();
  console.log('✅ Service đã khởi động!');
});

svc.on('alreadyinstalled', function() {
  console.log('⚠️  Service đã tồn tại rồi');
});

svc.on('error', function(err) {
  console.log('❌ Lỗi:', err);
});

svc.install();