'use client'
import { PaymentsPage } from '@/property-management-app'
import { ZelleInboxPanel } from '@/zelle-components'
import { useLandlordPageProps } from '@/components/route-props'

export default function Page() {
  const props = useLandlordPageProps()
  const inboxKey = `${props.user.id}:${props.user.authId}`
  return <PaymentsPage {...props} zelleInbox={<ZelleInboxPanel key={inboxKey} {...props} />} />
}
