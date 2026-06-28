export interface ArcEarnMetadata {
  title: string;
  description: string;
  requirements?: string[];
  category?: string;
  tags?: string[];
  difficulty?: string;
  createdAt: number;
}

const gateway = import.meta.env.NEXT_PUBLIC_IPFS_GATEWAY || 'https://ipfs.io/ipfs/';
const uploadUrl = import.meta.env.NEXT_PUBLIC_IPFS_UPLOAD_URL;
const uploadToken = import.meta.env.NEXT_PUBLIC_IPFS_UPLOAD_TOKEN;

export function toGatewayUrl(uri: string) {
  if (!uri) return '';
  if (uri.startsWith('http')) return uri;
  const cid = uri.replace('ipfs://', '');
  return `${gateway.replace(/\/?$/, '/')}${cid}`;
}

export async function uploadToIPFS<T extends Record<string, unknown>>(payload: T): Promise<string> {
  if (!uploadUrl) {
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    return `data:application/json;base64,${encoded}`;
  }

  const response = await fetch(uploadUrl, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(uploadToken ? { authorization: `Bearer ${uploadToken}` } : {}),
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`IPFS upload failed: ${response.status}`);
  }

  const data = await response.json();
  const cid = data.cid || data.Hash || data.IpfsHash || data.value?.cid;
  if (!cid) throw new Error('IPFS upload response did not include a CID');
  return `ipfs://${cid}`;
}

export async function fetchJsonFromURI<T>(uri: string): Promise<T> {
  const response = await fetch(toGatewayUrl(uri));
  if (!response.ok) throw new Error(`Metadata fetch failed: ${response.status}`);
  return response.json();
}
