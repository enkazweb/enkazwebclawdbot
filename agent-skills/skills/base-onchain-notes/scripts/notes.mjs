#!/usr/bin/env node
/**
 * Base Onchain Notes — read/write via Net Protocol (stub; wire to Net Protocol API).
 * Usage: node notes.mjs read --address 0x... | node notes.mjs write --address 0x... --message "..."
 */
const cmd = process.argv[2];
const address = process.argv.find((a, i) => process.argv[i - 1] === '--address');
const message = process.argv.find((a, i) => process.argv[i - 1] === '--message');

if (!address) {
  console.error('Usage: node notes.mjs read --address 0x... | node notes.mjs write --address 0x... --message "..."');
  process.exit(1);
}

if (cmd === 'read') {
  console.log('Net Protocol read for', address, '— integrate with https://netprotocol.app API');
  process.exit(0);
}
if (cmd === 'write') {
  if (!message) {
    console.error('write requires --message');
    process.exit(1);
  }
  console.log('Net Protocol write for', address, '— integrate with Net Protocol write API + signer');
  process.exit(0);
}
console.error('Unknown command. Use read or write.');
process.exit(1);
