// Local operator only, after verifying payment, consent and the customer's contact handle.
import { register } from './registrar.mjs';
import { createInterface } from 'node:readline/promises';

const [domain, handle, limit, ns1, ns2] = process.argv.slice(2);
if (!ns2 || !['live', 'test'].includes(process.env.DNA_ENV)) {
  console.error('Set DNA_ENV=test or live. Usage: node register.mjs DOMAIN CONTACT_HANDLE MAX_USD NS1 NS2');
  process.exitCode = 1;
} else {
  const input = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const mode = process.env.DNA_ENV === 'live' ? 'LIVE purchase' : 'Sandbox only';
    console.log(mode, domain, 'for one year, quoted cost limit USD', limit, 'contact', handle, ns1, ns2);
    const confirm = await input.question('Type the exact domain to confirm registration or press Enter to cancel: ');
    if (confirm === domain && domain) {
      const result = await register(domain, handle, [ns1, ns2], Number(limit));
      console.log(result);
      if (result.status !== 'Active') console.log('Check the pending status in the reseller panel before confirming to the customer.');
    } else console.log('Cancelled.');
  } catch (error) {
    console.error(error.message, 'Check the reseller panel before retrying.');
    process.exitCode = 1;
  } finally {
    input.close();
  }
}
