#!/usr/bin/env node
import { runCli } from '../src/cli.js';

try {
  const code = runCli(process.argv);
  process.exitCode = code;
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exitCode = 1;
}
