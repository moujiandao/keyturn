import { createClient } from '@/lib/supabase/server'
import { requireLandlord, rejectMismatchedLandlord } from '@/lib/auth/authorize'
import { deleteZelleEvent, DELETABLE_ZELLE_STATUSES } from '@/lib/zelle/core'

export async function DELETE(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const auth = await requireLandlord()
  if (auth.response) return auth.response
  const mismatch = rejectMismatchedLandlord(body?.landlordId, auth.landlordId)
  if (mismatch) return mismatch

  const supabase = await createClient()
  try {
    const result = await deleteZelleEvent(
      {
        async getEvent(id) {
          const { data, error } = await supabase
            .from('zelle_events')
            .select('id, landlord_id, status, posted_payment_ids')
            .eq('id', id)
            .maybeSingle()
          if (error) throw new Error(error.message)
          return data || null
        },
        async deleteEvent(landlordId, eventId) {
          const { data, error } = await supabase
            .from('zelle_events')
            .delete()
            .eq('id', eventId)
            .eq('landlord_id', landlordId)
            .in('status', DELETABLE_ZELLE_STATUSES)
            .select('id')
          if (error) throw new Error(error.message)
          return (data || []).length
        },
      },
      { landlordId: auth.landlordId, eventId: body?.eventId }
    )
    return Response.json(result)
  } catch (err) {
    return Response.json({ error: err.message || 'Failed to delete Zelle event.' }, { status: err.status || 400 })
  }
}
