import type { APIRoute } from 'astro';
import { verifyMidtransSignature } from '../../../lib/midtrans';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const notification = await request.json();
    const runtimeEnv = (locals as any)?.runtime?.env || {};
    const serverKey = runtimeEnv.MIDTRANS_SERVER_KEY || import.meta.env.MIDTRANS_SERVER_KEY || '';

    const orderId = notification.order_id;
    const statusCode = notification.status_code;
    const grossAmount = notification.gross_amount;
    const signatureKey = notification.signature_key;
    const transactionStatus = notification.transaction_status;
    const paymentType = notification.payment_type;

    // Verify Signature if serverKey is present
    if (serverKey) {
      const isValid = await verifyMidtransSignature(orderId, statusCode, grossAmount, signatureKey, serverKey);
      if (!isValid) {
        return new Response(JSON.stringify({ error: 'Invalid signature key' }), {
          status: 403,
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }

    // Determine donation status
    let donationStatus = 'pending';
    if (transactionStatus === 'capture' || transactionStatus === 'settlement') {
      donationStatus = 'settlement';
    } else if (transactionStatus === 'deny' || transactionStatus === 'cancel' || transactionStatus === 'expire') {
      donationStatus = transactionStatus;
    }

    // Update status in Cloudflare D1
    const db = runtimeEnv.DB;
    if (db && orderId) {
      await db
        .prepare(`
          UPDATE donations 
          SET status = ?, payment_type = ?, updated_at = CURRENT_TIMESTAMP
          WHERE order_id = ?
        `)
        .bind(donationStatus, paymentType || '', orderId)
        .run();
    }

    return new Response(JSON.stringify({ message: 'Notification received successfully', status: donationStatus }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error: any) {
    console.error('Error handling Midtrans webhook:', error);
    return new Response(JSON.stringify({ error: error.message || 'Webhook processing failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
