import { NextResponse } from 'next/server';

const limits = {
  name: 200,
  email: 200,
  favoriteColor: 200,
  message: 5000,
  sticker: 200,
  address: 500,
  city: 200,
  state: 2,
  zip: 10,
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const clean = (value: unknown, max: number) =>
    typeof value === 'string' ? value.trim().slice(0, max) : '';

  const name = clean(body.name, limits.name);
  const email = clean(body.email, limits.email);
  const isPrizeClaim = body.kind === 'prize';
  let favoriteColor = clean(body.favoriteColor, limits.favoriteColor);
  let message = clean(body.message, limits.message);

  if (isPrizeClaim) {
    const sticker = clean(body.sticker, limits.sticker);
    const address = clean(body.address, limits.address);
    const city = clean(body.city, limits.city);
    const state = clean(body.state, limits.state).toUpperCase();
    const zip = clean(body.zip, limits.zip);
    if (
      !sticker ||
      !address ||
      !city ||
      !/^[A-Z]{2}$/.test(state) ||
      !/^\d{5}(-\d{4})?$/.test(zip)
    ) {
      return NextResponse.json(
        { error: 'Missing or invalid fields' },
        { status: 400 },
      );
    }

    favoriteColor = `Prize sticker: ${sticker}`;
    message = [
      'Prize claim from the Turf Surf pong game.',
      '',
      `Selected sticker: ${sticker}`,
      '',
      'Mailing address:',
      address,
      `${city}, ${state} ${zip}`,
    ].join('\n');
  }

  if (!name || !message || !emailPattern.test(email)) {
    return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 400 });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error('CONTACT_WEBHOOK_URL is not set');
    return NextResponse.json({ error: 'Not configured' }, { status: 500 });
  }

  try {
    // Apps Script web apps respond via a redirect, so follow it (default)
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ name, email, favoriteColor, message }),
    });
    const result = await res.json().catch(() => null);
    if (!res.ok || !result?.ok) throw new Error(`Webhook failed (${res.status})`);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to send' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
