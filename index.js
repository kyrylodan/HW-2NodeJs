const fsPromises = require('node:fs/promises');
const path = require('node:path');

const foo = async () => {
 const baseFolder = path.join(__dirname, 'baseFolder');
 await fsPromises.mkdir(baseFolder, { recursive: true });

 for (let i = 1; i <= 5; i++) {
  const folderName = `folder${i}`;
  const folderPath = path.join(baseFolder, folderName);
  await fsPromises.mkdir(folderPath, { recursive: true });
  console.log(`${folderPath} - folder created`);

  for (let j = 1; j <= 5; j++) {
   const filePath = path.join(folderPath, `file${j}.txt`);
   await fsPromises.writeFile(filePath, `${j} ${i}`);
   console.log(`${filePath} - file created`);
  }
 }
};

void foo();
