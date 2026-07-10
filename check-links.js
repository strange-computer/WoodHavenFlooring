const fs = require("fs");
const path = require("path");

const root = __dirname;
const files = [];
const walk = (d) =>
  fs.readdirSync(d).forEach((f) => {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) {
      if (!["node_modules", ".git"].includes(f)) walk(p);
    } else if (f.endsWith(".html")) files.push(p);
  });
walk(root);

let bad = 0;
let total = 0;
for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const re = /href="([^"#]+?\.html)(#[^"]*)?"/g;
  let m;
  while ((m = re.exec(html))) {
    const href = m[1];
    if (href.startsWith("http")) continue;
    total++;
    const target = path.resolve(path.dirname(f), href);
    if (!fs.existsSync(target)) {
      bad++;
      console.log("BROKEN", path.relative(root, f), "->", href);
    }
  }
}
console.log(`checked ${total} internal links across ${files.length} pages; ${bad} broken`);
