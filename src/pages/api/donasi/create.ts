import type { APIRoute } from 'astro';
import { getMidtransSnap } from '../../../lib/midtrans';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = await request.json();
    const { donor_name, donor_email, donor_phone, is_anonymous, amount, message, campaign_id } = body;

    if (!amount || Number(amount) < 10000) {
      return new Response(JSON.stringify({ error: 'Nominal donasi minimal Rp 10.000' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const orderId = `DON-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const runtimeEnv = (locals as any)?.runtime?.env || {};
    const db = runtimeEnv.DB;
    const numericAmount = Number(amount);

    // Save pending donation to Cloudflare D1
    if (db) {
      const donationId = crypto.randomUUID();
      await db
        .prepare(`
          INSERT INTO donations (id, order_id, donor_name, donor_email, donor_phone, donor_is_anonymous, amount, message, campaign_id, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
        `)
        .bind(
          donationId,
          orderId,
          is_anonymous ? 'Hamba Allah' : (donor_name || 'Hamba Allah'),
          donor_email || '',
          donor_phone || '',
          is_anonymous ? 1 : 0,
          numericAmount,
          message || '',
          campaign_id || 'general'
        )
        .run();
    }

    // Call Midtrans Snap API
    const snap = getMidtransSnap(runtimeEnv);
    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: numericAmount,
      },
      customer_details: {
        first_name: is_anonymous ? 'Hamba Allah' : (donor_name || 'Hamba Allah'),
        email: donor_email || 'donatur@sajadah.or.id',
        phone: donor_phone || '083146452122',
      },
      item_details: [
        {
          id: campaign_id || 'general',
          price: numericAmount,
          quantity: 1,
          name: `Donasi Panti Sajadah (${campaign_id || 'General'})`,
        },
      ],
    };

    const transaction = await snap.createTransaction(parameter);

    // Update snap_token in D1
    if (db) {
      await db
        .prepare(`
          UPDATE donations SET snap_token = ?, snap_redirect_url = ? WHERE order_id = ?
        `)
        .bind(transaction.token, transaction.redirect_url, orderId)
        .run();
    }

    return new Response(
      JSON.stringify({
        order_id: orderId,
        snap_token: transaction.token,
        redirect_url: transaction.redirect_url,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error: any) {
    console.error('Error creating donation transaction:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Gagal memproses transaksi donasi' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
