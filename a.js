const fs = require('fs');
const path = require('path');

// 创建 300 个序列号文件
for (let i = 1; i <= 300; i++) {
    const fileName = `${i}.txt`;
    const filePath = path.join(__dirname, fileName);
    
    // 写入文件内容（序列号）
    fs.writeFileSync(filePath, i.toString());
}

console.log('已成功创建 300 个序列号文件');
