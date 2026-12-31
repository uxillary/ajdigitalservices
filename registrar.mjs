// Server only. Never pass credentials or wholesale pricing to the public page.
export async function callDNA(action, body) {
  const { DNA_API_KEY, DNA_RESELLER_ID, DNA_ENV } = process.env;
  if (!DNA_API_KEY || !DNA_RESELLER_ID || !['live', 'test'].includes(DNA_ENV)) {
    throw new Error('Set DNA_ENV, DNA_API_KEY and DNA_RESELLER_ID on the server.');
  }
  const host = DNA_ENV === 'live' ? 'api' : 'ote';
  const response = await fetch('https://' + host + '.domainresellerapi.com/api/v1/domains/' + action, {
    method: 'POST',
    redirect: 'error',
    headers: {
      'Content-Type': 'application/json',
      'X-API-KEY': DNA_API_KEY,
      '__reseller': DNA_RESELLER_ID
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(action === 'register' ? 30000 : 4500)
  });
  if (!response.ok) throw new Error('Registrar returned HTTP ' + response.status);
  const data = await response.json();
  if (data?.success !== true) throw new Error('Registrar did not confirm success.');
  return data;
}

export function availability(info) {
  if (info?.status === 'NOTAVAILABLE') return 'taken';
  if (info?.status !== 'AVAILABLE') return 'unknown';
  if (info.isPremium !== false || info.isDocumentRequired !== false || info.period !== 1) return 'review';
  return 'available';
}

export function validLabel(label) {
  return typeof label === 'string' && !label.startsWith('xn--') &&
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label);
}

export async function searchBoth(label) {
  if (!validLabel(label)) throw new Error('Invalid domain name');
  const names = [label + '.co.uk', label + '.com'];
  const { infos } = await callDNA('bulk-search', names.map(domainName => ({ domainName })));
  if (!Array.isArray(infos)) throw new Error('Missing domain results');
  return Object.fromEntries(names.map(name => {
    const info = infos.find(item => item?.domainName?.toLowerCase() === name);
    return [name, availability(info)];
  }));
}

export async function register(domainName, handle, nameServers, maxUSD) {
  const dot = domainName.indexOf('.');
  if (dot < 1 || !validLabel(domainName.slice(0, dot)) || !['.co.uk', '.com'].includes(domainName.slice(dot))) {
    throw new Error('Expected a .co.uk or .com name.');
  }
  if (!handle || !Number.isFinite(maxUSD) || maxUSD <= 0 || new Set(nameServers).size < 2 ||
      nameServers.some(ns => !ns.includes('.') || !ns.split('.').every(validLabel))) {
    throw new Error('Check the contact handle, maximum USD cost and nameservers.');
  }
  const { info } = await callDNA('search', { domainName });
  if (info?.domainName !== domainName || availability(info) !== 'available' ||
      info.currency !== 'USD' || !Number.isFinite(info.price) || info.price <= 0 || info.price > maxUSD) {
    throw new Error('Availability, requirements or price need review. Registration stopped.');
  }
  // Never retry a registration automatically, even after a timeout.
  const data = await callDNA('register', {
    domainName, period: 1, nameServers,
    handles: ['Registrant', 'Admin', 'Tech', 'Billing'].map(contactType => ({ contactType, handle }))
  });
  return { status: data.status, domainId: data.domainId, expirationDate: data.expirationDate };
}
