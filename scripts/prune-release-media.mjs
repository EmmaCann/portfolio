import { readdir, readFile, unlink } from "node:fs/promises";
import { join } from "node:path";

if (process.env.PORTFOLIO_MODE === "release") {
  const exportDir = "out";
  const mediaDir = join(exportDir, "media");
  const files = await readdir(exportDir, { recursive: true });
  const htmlFiles = files.filter((file) => file.endsWith(".html"));
  const html = await Promise.all(htmlFiles.map((file) => readFile(join(exportDir, file), "utf8")));
  const references = new Set(html.flatMap((page) =>
    Array.from(page.matchAll(/\b(?:src|srcset|href|poster)="(\/media\/[^"]+)"/gi), (match) => match[1]),
  ));

  const media = await readdir(mediaDir, { withFileTypes: true });
  await Promise.all(media.filter((file) =>
    file.isFile() && !references.has(`/media/${encodeURIComponent(file.name)}`),
  ).map((file) => unlink(join(mediaDir, file.name))));
}
