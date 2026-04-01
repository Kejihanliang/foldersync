/**
 * FolderSync - Directory Sync Tool
 */

const fs = require('fs');
const path = require('path');

class FolderSync {
  sync(source, target, options = {}) {
    if (!fs.existsSync(target)) {
      fs.mkdirSync(target, { recursive: true });
    }
    
    const files = fs.readdirSync(source);
    
    for (const file of files) {
      const srcPath = path.join(source, file);
      const tgtPath = path.join(target, file);
      
      if (fs.statSync(srcPath).isDirectory()) {
        this.sync(srcPath, tgtPath, options);
      } else {
        fs.copyFileSync(srcPath, tgtPath);
        console.log(`Copied: ${file}`);
      }
    }
  }
}

module.exports = { FolderSync };
