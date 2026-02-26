const fs = require("fs");
const path = require("path");

function scanAndRename(directory) {
  // Read all files and directories in the current directory
  const items = fs.readdirSync(directory);

  for (const item of items) {
    const fullPath = path.join(directory, item);
    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
      // Recursively scan subdirectories
      scanAndRename(fullPath);
    } else if (stats.isFile() && item.endsWith(".tsx")) {
      // Create new filename with .jsx extension
      const newPath = fullPath.replace(".tsx", ".jsx");

      try {
        // Rename the file
        fs.renameSync(fullPath, newPath);
        console.log(`Renamed: ${fullPath} -> ${newPath}`);
      } catch (error) {
        console.error(`Error renaming ${fullPath}:`, error.message);
      }
    }
  }
}

// Start scanning from the current directory
const currentDir = process.cwd();
console.log("Starting scan from:", currentDir);
scanAndRename(currentDir);
console.log("Scan complete!");
