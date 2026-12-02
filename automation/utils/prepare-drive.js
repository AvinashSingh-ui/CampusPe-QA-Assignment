const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const OUT_DIR = path.join(ROOT, 'Avinash_Singh_CampusPe_QA_Assignment');

function copyFile(src, dest) {
  if (!fs.existsSync(src)) {
    console.warn(`Skipping missing file: ${src}`);
    return;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function copyDirFiltered(srcDir, destDir, excludeNames = new Set()) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (excludeNames.has(entry.name)) continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirFiltered(srcPath, destPath, excludeNames);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  if (fs.existsSync(OUT_DIR)) {
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Root README
  copyFile(path.join(ROOT, 'README.md'), path.join(OUT_DIR, 'README.md'));

  // 01_Test_Plan
  copyFile(
    path.join(ROOT, 'Documentation', 'Test-Plan.md'),
    path.join(OUT_DIR, '01_Test_Plan', 'Test-Plan.md')
  );
  copyFile(
    path.join(ROOT, 'Documentation', 'Application-Inventory.md'),
    path.join(OUT_DIR, '01_Test_Plan', 'Application-Inventory.md')
  );

  // 02_Test_Cases
  copyFile(
    path.join(ROOT, 'Documentation', 'Test-Cases.xlsx'),
    path.join(OUT_DIR, '02_Test_Cases', 'Test-Cases.xlsx')
  );
  copyFile(
    path.join(ROOT, 'Documentation', 'Test-Cases.csv'),
    path.join(OUT_DIR, '02_Test_Cases', 'Test-Cases.csv')
  );

  // 03_Test_Execution_Report
  copyFile(
    path.join(ROOT, 'Documentation', 'Test-Execution-Report.xlsx'),
    path.join(OUT_DIR, '03_Test_Execution_Report', 'Test-Execution-Report.xlsx')
  );
  copyFile(
    path.join(ROOT, 'Documentation', 'Test-Execution-Report.md'),
    path.join(OUT_DIR, '03_Test_Execution_Report', 'Test-Execution-Report.md')
  );

  // 04_Bug_Report
  copyFile(
    path.join(ROOT, 'Documentation', 'Bug-Report.xlsx'),
    path.join(OUT_DIR, '04_Bug_Report', 'Bug-Report.xlsx')
  );
  copyFile(
    path.join(ROOT, 'Documentation', 'Bug-Report.md'),
    path.join(OUT_DIR, '04_Bug_Report', 'Bug-Report.md')
  );
  copyFile(
    path.join(ROOT, 'Documentation', 'Bug-Report.csv'),
    path.join(OUT_DIR, '04_Bug_Report', 'Bug-Report.csv')
  );

  // 05_Playwright_Automation (excludes node_modules, .auth, test-results)
  copyDirFiltered(
    path.join(ROOT, 'automation'),
    path.join(OUT_DIR, '05_Playwright_Automation'),
    new Set(['node_modules', '.auth', 'test-results'])
  );

  // 06_API_Testing
  copyFile(
    path.join(ROOT, 'Documentation', 'API-Testing-Report.md'),
    path.join(OUT_DIR, '06_API_Testing', 'API-Testing-Report.md')
  );
  copyFile(
    path.join(ROOT, 'API-Testing', 'CampusPe-API-Collection.json'),
    path.join(OUT_DIR, '06_API_Testing', 'CampusPe-API-Collection.json')
  );

  // 07_UI_UX_Findings
  copyFile(
    path.join(ROOT, 'Documentation', 'UI-UX-Report.md'),
    path.join(OUT_DIR, '07_UI_UX_Findings', 'UI-UX-Report.md')
  );

  // 08_Final_QA_Summary
  copyFile(
    path.join(ROOT, 'Documentation', 'Final-QA-Summary.pdf'),
    path.join(OUT_DIR, '08_Final_QA_Summary', 'Final-QA-Summary.pdf')
  );
  copyFile(
    path.join(ROOT, 'Documentation', 'Final-QA-Summary.md'),
    path.join(OUT_DIR, '08_Final_QA_Summary', 'Final-QA-Summary.md')
  );

  // 09_Evidence
  copyDirFiltered(
    path.join(ROOT, 'Evidence'),
    path.join(OUT_DIR, '09_Evidence')
  );

  console.log(`Prepared clean Google Drive upload folder at: ${OUT_DIR}`);
}

main();
