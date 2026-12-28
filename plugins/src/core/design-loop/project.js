import path from 'node:path';
import { listFilesRecursive, readJson } from './fs-utils.js';

function normalizeRawTree(filePath, value) {
  if (typeof value.type !== 'string') {
    throw new Error(`Invalid page JSON in ${filePath}: expected component tree with type`);
  }

  return {
    filePath,
    fileName: path.basename(filePath),
    canvasChildren: [value],
    rootNode: value
  };
}

export function validateTree(node) {
  if (!node || typeof node.type !== 'string' || !node.type.trim() || node.type === '_Canvas' ||
      (node.children != null && !Array.isArray(node.children))) {
    throw new Error('Expected a Redactd component or Root with direct children, without _Canvas wrappers.');
  }
  for (const child of node.children ?? []) validateTree(child);
}

function validateRootShape(filePath, value) {
  if (!value || typeof value !== 'object') {
    throw new Error(`Invalid page JSON in ${filePath}: expected object`);
  }

  validateTree(value);

  if (value.type !== 'Root' || !Array.isArray(value.children)) {
    return normalizeRawTree(filePath, value);
  }

  return {
    filePath,
    fileName: path.basename(filePath),
    canvasChildren: value.children,
    rootNode: value
  };
}

function collectNodes(node, acc = []) {
  if (!node || typeof node !== 'object') return acc;
  acc.push(node);
  for (const child of node.children ?? []) {
    collectNodes(child, acc);
  }
  return acc;
}

function summarizePage(page) {
  const nodes = collectNodes(page.rootNode);
  const componentCounts = {};

  for (const node of nodes) {
    componentCounts[node.type] = (componentCounts[node.type] ?? 0) + 1;
  }

  return {
    ...page,
    totalNodes: nodes.length,
    componentCounts
  };
}

export async function loadProject(projectPath) {
  const candidates = await listFilesRecursive(projectPath, name =>
    name !== 'Redactd-Design-Loop' && !/^design-loop-run(?:-\d+)?$/.test(name) &&
    name !== 'node_modules' && !name.startsWith('.'));
  const candidateFiles = candidates.filter(file => file.endsWith('.json'));
  const pages = [];

  for (const filePath of candidateFiles) {
    try {
      const parsed = await readJson(filePath);
      pages.push(summarizePage(validateRootShape(filePath, parsed)));
    } catch {
      // Ignore non-page JSON artifacts.
    }
  }

  if (pages.length === 0) {
    throw new Error(`No valid Redactd page JSON files found in ${projectPath}`);
  }

  return {
    projectPath,
    pages
  };
}
