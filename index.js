
const osModule = require('./os/index.js');

console.log("Режим работы: " + process.env.MODE);

console.log("\nИнформация об операционной системе:");

osModule.checkAccess();

console.log("\nПроверка свободной памяти:");

osModule.checkMemory();
