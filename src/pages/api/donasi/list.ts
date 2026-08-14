import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async ({ locals }) => {
  try {
    const runtimeEnv = (locals as any)?.runtime?.env || {};
    const db = runtimeEnv.DB;

    if (!db) {
      return new Response(JSON.stringify({ donations: [], total_amount: 0, total_count: 0 }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const { results } = await db
      .prepare(`
        SELECT donor_name, amount, created_at, campaign_id, donor_is_anonymous
        FROM donations
        WHERE status = 'settlement'
        ORDER BY created_at DESC
        LIMIT 20
      `)
      .all();

    const stats = await db
      .prepare(`
        SELECT SUM(amount) as total_amount, COUNT(id) as total_count
        FROM donations
        WHERE status = 'settlement'
      `)
      .first();

    return new Response(
      JSON.stringify({
        donations: results || [],
        total_amount: stats?.total_amount || 0,
        total_count: stats?.total_count || 0,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error: any) {
    console.error('Error fetching donations list:', error);
    return new Response(JSON.stringify({ error: error.message || 'Failed to fetch donations list' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
