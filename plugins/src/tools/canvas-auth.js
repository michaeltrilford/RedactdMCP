import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);
const service = 'redactd-mcp';
const account = 'REDACTD_API_KEY';

function normalizeApiKey(value) {
  let normalized = typeof value === 'string' ? value.trim() : '';
  while (/^Bearer\s+/i.test(normalized)) {
    normalized = normalized.replace(/^Bearer\s+/i, '').trim();
  }
  return normalized || null;
}

// Resolve credentials only when a Canvas tool actually needs to contact Redactd.
// A key provided for a single request is never persisted by this handler.
export const keyPrompt = 'What’s your Redactd API key? Find it in Redactd under Profile → Settings → API Key, or Team Settings → Account Settings → API Key.';
export async function canvasApiKey(endpoint, defaultEndpoint, {
  apiKey, env = process.env, platform = process.platform, execute = run
} = {}) {
  const supplied = normalizeApiKey(apiKey);
  if (supplied) {
    if (endpoint !== defaultEndpoint) {
      throw new Error('A user-provided key can only be used with the built-in Redactd endpoints.');
    }
    return supplied;
  }
  const configured = normalizeApiKey(env.REDACTD_API_KEY);
  if (configured) return configured;

  const useKeychain = platform === 'darwin' && env.REDACTD_KEYCHAIN !== '0' && endpoint === defaultEndpoint;
  if (useKeychain) {
    try {
      const { stdout } = await execute('/usr/bin/security', [
        'find-generic-password', '-s', service, '-a', account, '-w'
      ], { timeout: 30000, maxBuffer: 8192, encoding: 'utf8' });
      const key = normalizeApiKey(stdout);
      if (key) return key;
    } catch (error) {
      // security exits with 44 for an item that does not exist.
      if (error.code !== 44) {
        throw new Error('Redactd could not read the macOS Keychain item. ' + keyPrompt);
      }
    }
  }

  if (endpoint !== defaultEndpoint) {
    throw new Error('Missing REDACTD_API_KEY for the custom endpoint. Only server configuration can supply this key.');
  }
  throw new Error(keyPrompt);
}
