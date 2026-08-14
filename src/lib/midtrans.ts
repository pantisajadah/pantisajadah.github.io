import midtransClient from 'midtrans-client';

export function getMidtransSnap(env?: Record<string, any>) {
  const serverKey = env?.MIDTRANS_SERVER_KEY || import.meta.env.MIDTRANS_SERVER_KEY || 'SB-Mid-server-YOUR_SERVER_KEY';
  const clientKey = env?.MIDTRANS_CLIENT_KEY || import.meta.env.PUBLIC_MIDTRANS_CLIENT_KEY || 'SB-Mid-client-YOUR_CLIENT_KEY';
  const isProduction = (env?.MIDTRANS_IS_PRODUCTION || import.meta.env.MIDTRANS_IS_PRODUCTION) === 'true';

  return new midtransClient.Snap({
    isProduction,
    serverKey,
    clientKey,
  });
}

/**
 * Verify Midtrans Webhook Signature
 * Signature Key Formula: SHA512(order_id + status_code + gross_amount + ServerKey)
 */
export async function verifyMidtransSignature(
  orderId: string,
  statusCode: string,
  grossAmount: string,
  signatureKey: string,
  serverKey: string
): Promise<boolean> {
  const payload = orderId + statusCode + grossAmount + serverKey;
  const encoder = new TextEncoder();
  const data = encoder.encode(payload);
  
  const hashBuffer = await crypto.subtle.digest('SHA-512', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const expectedSignature = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

  return expectedSignature === signatureKey;
}
