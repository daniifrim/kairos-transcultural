import { NextResponse } from 'next/server'
import { getDb, getEnvVar, nowIso } from '@/lib/db'
import type { TallyFormData } from '@/types/database'

interface TallyField {
  key: string
  label: string
  type: string
  value: string | boolean | string[] | null
}

interface TallyWebhookPayload {
  eventId: string
  eventType: string
  createdAt: string
  data: {
    responseId: string
    submissionId: string
    respondentId: string
    formId: string
    formName: string
    createdAt: string
    fields: TallyField[]
  }
}

async function findBestMatch(tallyName: string, participants: { id: string; name: string }[]) {
  if (participants.length === 0) return null

  const apiKey = await getEnvVar('OPENROUTER_API_KEY')
  if (!apiKey) {
    console.warn('OPENROUTER_API_KEY is not set. Skipping the name match.')
    return null
  }
  const siteUrl = (await getEnvVar('NEXT_PUBLIC_SITE_URL')) || 'https://kairostranscultural.ifrim.tech'

  const prompt = `You are a name matching assistant. Given a name from a form submission and a list of existing participants, find the best match.

Form submission name: "${tallyName}"

Existing participants:
${participants.map((p, i) => `${i + 1}. "${p.name}" (ID: ${p.id})`).join('\n')}

Instructions:
- Compare the names accounting for different orderings (first name/last name swap)
- Account for minor spelling variations, typos, or diacritics differences
- Romanian names may have diacritics (ă, â, î, ș, ț) that might be missing in one version
- Return ONLY the ID of the best matching participant, or "NO_MATCH" if no reasonable match exists
- A match should have at least 70% similarity in the names

Response format: Just the ID or "NO_MATCH", nothing else.`

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': siteUrl,
        'X-Title': 'Kairos Transcultural',
      },
      body: JSON.stringify({
        model: 'z-ai/glm-4.7',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 100,
        temperature: 0,
      }),
    })

    if (!response.ok) {
      console.error('OpenRouter API error:', await response.text())
      return null
    }

    const data = await response.json()
    const matchId = data.choices?.[0]?.message?.content?.trim()

    if (matchId && matchId !== 'NO_MATCH') {
      const participant = participants.find(p => p.id === matchId)
      return participant || null
    }

    return null
  } catch (error) {
    console.error('Error calling OpenRouter:', error)
    return null
  }
}

function extractFieldValue(fields: TallyField[], label: string): string {
  const field = fields.find(f => typeof f.label === 'string' && f.label.toLowerCase().includes(label.toLowerCase()))
  if (!field) return ''
  if (typeof field.value === 'string') return field.value
  if (Array.isArray(field.value)) return field.value.join(', ')
  return String(field.value || '')
}

async function readPayload(request: Request): Promise<TallyWebhookPayload | null> {
  try {
    const payload = await request.json()
    if (!payload?.data || !Array.isArray(payload.data.fields)) {
      return null
    }
    return payload as TallyWebhookPayload
  } catch {
    return null
  }
}

export async function POST(request: Request) {
  const payload = await readPayload(request)
  if (!payload) {
    return NextResponse.json({ error: 'Invalid Tally payload' }, { status: 400 })
  }

  try {
    const { fields } = payload.data

    // Extract form data
    const tallyData: TallyFormData = {
      name: extractFieldValue(fields, 'nume'),
      age: extractFieldValue(fields, 'vârst'),
      gender: extractFieldValue(fields, 'sex'),
      phone: extractFieldValue(fields, 'telefon'),
      email: extractFieldValue(fields, 'email'),
      passport: extractFieldValue(fields, 'pașaport'),
      plane_ticket_url: extractFieldValue(fields, 'bilet'),
      church: extractFieldValue(fields, 'biseric'),
      country: extractFieldValue(fields, 'țar'),
      previous_kairos: extractFieldValue(fields, 'kairos').toLowerCase().includes('da'),
      allergies: extractFieldValue(fields, 'alergii'),
      other_info: extractFieldValue(fields, 'alte informații'),
      submitted_at: payload.data.createdAt,
    }

    const db = await getDb()

    // Get active cohort
    const activeCohort = await db
      .prepare('SELECT id FROM cohorts WHERE is_active = 1 LIMIT 1')
      .first<{ id: string }>()

    if (!activeCohort) {
      console.error('No active cohort found')
      return NextResponse.json({ error: 'No active cohort' }, { status: 400 })
    }

    // Get all participants from active cohort who haven't completed the form
    const { results: participants } = await db
      .prepare('SELECT id, name FROM participants WHERE cohort_id = ? AND form_completed = 0')
      .bind(activeCohort.id)
      .all<{ id: string; name: string }>()

    // Try to find a match using AI
    const match = await findBestMatch(tallyData.name, participants)

    if (match) {
      // Update existing participant
      await db
        .prepare('UPDATE participants SET form_completed = 1, tally_data = ?, updated_at = ? WHERE id = ?')
        .bind(JSON.stringify(tallyData), nowIso(), match.id)
        .run()

      console.log(`Matched Tally submission to participant: ${match.name} (${match.id})`)
      return NextResponse.json({ success: true, matched: true, participantId: match.id })
    }

    // Create new participant record (unmatched submission).
    // added_by stays NULL: no admin added this row, and NULL keeps the admins foreign key valid.
    const participantId = crypto.randomUUID()
    const now = nowIso()
    await db
      .prepare(
        `INSERT INTO participants
           (id, cohort_id, name, contact, status, form_completed, tally_data, added_by, created_at, updated_at)
         VALUES (?, ?, ?, ?, 'expressed_interest', 1, ?, NULL, ?, ?)`
      )
      .bind(
        participantId,
        activeCohort.id,
        tallyData.name,
        tallyData.email || tallyData.phone,
        JSON.stringify(tallyData),
        now,
        now
      )
      .run()

    console.log(`Created new participant from Tally submission: ${tallyData.name}`)
    return NextResponse.json({ success: true, matched: false, participantId })
  } catch (error) {
    console.error('Tally webhook error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
