// Cloudflare Pages Function: receives the contact and quote-request forms
// (POST /api/contact) and emails each submission via the Resend API.
//
// Required environment variables (set in the Cloudflare Pages project):
//   RESEND_API_KEY  Resend API key (secret)
//   CONTACT_TO      Inbox that receives enquiries
//   MAIL_FROM       Verified sender, e.g. "IamStellaAmoo <website@iamstellaamoo.com>"

const MAX_FILE_BYTES = 5 * 1024 * 1024
const ALLOWED_FILE = /\.(pdf|docx?|pptx?|xlsx?|txt|png|jpe?g|webp)$/i
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const KNOWN_FORMS = new Set(['contact', 'quote-request'])
// Fields that are plumbing, not part of the message Stella reads.
const SKIP_FIELDS = new Set(['form-name', 'subject', 'bot-field', 'attachment'])

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function field(form, name) {
  const value = form.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

async function toBase64(file) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary)
}

export async function onRequestPost(context) {
  const { request, env } = context

  let form
  try {
    form = await request.formData()
  } catch {
    return json({ error: 'Expected form data.' }, 400)
  }

  // Honeypot: real visitors never fill this in. Pretend success, send nothing.
  if (field(form, 'bot-field')) return json({ ok: true })

  const formName = field(form, 'form-name')
  if (!KNOWN_FORMS.has(formName)) return json({ error: 'Unknown form.' }, 400)

  const email = field(form, 'email')
  if (!EMAIL.test(email))
    return json({ error: 'Please enter a valid email address.' }, 400)

  const name = field(form, 'full_name') || field(form, 'name')
  if (name.length < 2) return json({ error: 'Please enter your name.' }, 400)

  const message = field(form, 'message') || field(form, 'problem')
  if (message.length < 10)
    return json({ error: 'Please write a short message.' }, 400)

  if (!field(form, 'privacy_consent')) {
    return json(
      { error: 'Please confirm you agree so I can reply to you.' },
      400,
    )
  }

  const attachment = form.get('attachment')
  const hasAttachment =
    attachment && typeof attachment !== 'string' && attachment.size > 0
  if (hasAttachment) {
    if (attachment.size > MAX_FILE_BYTES) {
      return json({ error: 'Please choose a file smaller than 5 MB.' }, 400)
    }
    if (!ALLOWED_FILE.test(attachment.name || '')) {
      return json(
        {
          error:
            'Please upload a PDF, Word, PowerPoint, Excel, text or image file.',
        },
        400,
      )
    }
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.MAIL_FROM) {
    return json(
      { error: 'Form email is not configured yet. Please try again later.' },
      503,
    )
  }

  const subject =
    field(form, 'subject')
      .replace(/[\r\n]+/g, ' ')
      .slice(0, 200) ||
    (formName === 'quote-request'
      ? 'New quote request from IamStellaAmoo.com'
      : 'New message from IamStellaAmoo.com')

  const lines = []
  for (const [key, value] of form.entries()) {
    if (SKIP_FIELDS.has(key) || typeof value !== 'string') continue
    const text = value.trim()
    if (text) lines.push(`${key}: ${text.slice(0, 10000)}`)
  }
  if (hasAttachment) lines.push(`attachment: ${attachment.name} (attached)`)

  const payload = {
    from: env.MAIL_FROM,
    to: [env.CONTACT_TO],
    reply_to: email,
    subject,
    text: lines.join('\n'),
  }
  if (hasAttachment) {
    payload.attachments = [
      { filename: attachment.name, content: await toBase64(attachment) },
    ]
  }

  let resendResponse
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })
  } catch {
    return json(
      { error: 'Your message could not be sent just now. Please try again.' },
      502,
    )
  }
  if (!resendResponse.ok) {
    return json(
      { error: 'Your message could not be sent just now. Please try again.' },
      502,
    )
  }

  return json({ ok: true })
}
