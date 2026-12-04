import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = resolve(projectRoot, "src");
const sourceExtensions = new Set([
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".css",
  ".scss",
]);
const importExtensions = [
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".json",
  ".css",
  ".scss",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
];
const referencePatterns = [
  /\b(?:from\s*|import\s*)["']([^"']+)["']/g,
  /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g,
  /\brequire\s*\(\s*["']([^"']+)["']\s*\)/g,
  /@import\s+(?:url\(\s*)?["']([^"']+)["']/g,
  /url\(\s*["']?([^"')\s]+)["']?\s*\)/g,
];
const problems = new Set();
const sourceFiles = [];
const lowercasePaths = new Map();

function collectSourceFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolutePath = join(directory, entry.name);
    const relativePath = relative(sourceRoot, absolutePath);

    if (entry.name !== entry.name.toLowerCase()) {
      problems.add(`Path must be lowercase: src/${relativePath}`);
    }

    const normalizedPath = relativePath.toLowerCase();
    const previousPath = lowercasePaths.get(normalizedPath);
    if (previousPath && previousPath !== relativePath) {
      problems.add(
        `Case-insensitive path collision: src/${previousPath} and src/${relativePath}`,
      );
    } else {
      lowercasePaths.set(normalizedPath, relativePath);
    }

    if (entry.isDirectory()) {
      collectSourceFiles(absolutePath);
    } else if (sourceExtensions.has(extname(entry.name).toLowerCase())) {
      sourceFiles.push(absolutePath);
    }
  }
}

function resolveExactPath(absolutePath, caseSensitive) {
  const relativePath = relative(projectRoot, absolutePath);
  if (
    relativePath === ".." ||
    relativePath.startsWith(`..${sep}`) ||
    relativePath.startsWith(`..${"/"}`)
  ) {
    return null;
  }

  let currentPath = projectRoot;
  for (const segment of relativePath.split(sep)) {
    let entries;
    try {
      entries = readdirSync(currentPath);
    } catch {
      return null;
    }

    const matches = entries.filter((entry) =>
      caseSensitive
        ? entry === segment
        : entry.toLowerCase() === segment.toLowerCase(),
    );
    if (matches.length !== 1) {
      return null;
    }

    currentPath = join(currentPath, matches[0]);
  }

  try {
    return statSync(currentPath).isFile() ? currentPath : null;
  } catch {
    return null;
  }
}

function getCandidates(basePath, specifier) {
  const cleanSpecifier = specifier.split(/[?#]/, 1)[0];
  const targetPath = resolve(basePath, cleanSpecifier);
  if (extname(targetPath)) {
    return [targetPath];
  }

  return [
    ...importExtensions.map((extension) => `${targetPath}${extension}`),
    ...importExtensions.map((extension) =>
      join(targetPath, `index${extension}`),
    ),
  ];
}

function checkReference(sourceFile, content, match, specifier) {
  if (!specifier.startsWith("./") && !specifier.startsWith("../")) {
    return;
  }

  const candidates = getCandidates(dirname(sourceFile), specifier);
  if (candidates.some((candidate) => resolveExactPath(candidate, true))) {
    return;
  }

  const actualPath = candidates
    .map((candidate) => resolveExactPath(candidate, false))
    .find(Boolean);
  const relativeSource = relative(projectRoot, sourceFile).split(sep).join("/");
  const line = content.slice(0, match.index).split(/\r?\n/).length;
  if (actualPath) {
    const actualRelative = relative(projectRoot, actualPath)
      .split(sep)
      .join("/");
    problems.add(
      `${relativeSource}:${line} import "${specifier}" has incorrect casing; actual path is "${actualRelative}".`,
    );
  } else {
    problems.add(
      `${relativeSource}:${line} import "${specifier}" does not resolve to a local file.`,
    );
  }
}

collectSourceFiles(sourceRoot);

for (const sourceFile of sourceFiles) {
  const content = readFileSync(sourceFile, "utf8");
  for (const pattern of referencePatterns) {
    for (const match of content.matchAll(pattern)) {
      checkReference(sourceFile, content, match, match[1]);
    }
  }
}

if (problems.size > 0) {
  console.error([...problems].join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Checked ${sourceFiles.length} source files; names and local import paths use exact lowercase casing.`,
  );
}
