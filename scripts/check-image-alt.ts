import fs from "node:fs";
import path from "node:path";

function walkTsx(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkTsx(full));
    } else if (entry.isFile() && entry.name.endsWith(".tsx")) {
      results.push(full);
    }
  }
  return results;
}

const srcDir = path.join(process.cwd(), "src");
const files = walkTsx(srcDir);

let totalImages = 0;
let failures = 0;

const IMG_TAG_REGEX = /<(Image|img)\b([\s\S]*?)\/?>/g;
const ALT_ATTR_REGEX = /\balt\s*=\s*(?:"([^"]*)"|'([^']*)'|\{[^}]*\})/;
const FILENAME_ALT_REGEX = /\.(jpg|jpeg|png|webp|avif|svg|gif)\b/i;

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  let match: RegExpExecArray | null;
  while ((match = IMG_TAG_REGEX.exec(content)) !== null) {
    totalImages += 1;
    const tagBlock = match[0];
    const altMatch = ALT_ATTR_REGEX.exec(tagBlock);
    const relPath = path.relative(process.cwd(), file);

    if (!altMatch) {
      console.error(`[IMAGE ALT FAILED] Missing alt attribute in ${relPath}`);
      failures += 1;
      continue;
    }

    const altValue = altMatch[1] ?? altMatch[2] ?? "";
    if (FILENAME_ALT_REGEX.test(altValue)) {
      console.error(
        `[IMAGE ALT FAILED] Filename-based alt="${altValue}" in ${relPath}`
      );
      failures += 1;
    }
  }
}

console.log(
  `[IMAGE ALT CHECK] Scanned ${totalImages} <Image>/<img> elements across ${files.length} TSX files.`
);

if (failures > 0) {
  console.error(`[IMAGE ALT CHECK FAILED] ${failures} issue(s) found.`);
  process.exit(1);
}

console.log("[IMAGE ALT CHECK OK] All images have explicit alt decisions.");
