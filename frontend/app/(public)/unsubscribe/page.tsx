import { LinkGoneCard, UnsubscribeCard } from '@/components/status/SubscriptionCards'

export const metadata = {
  title: 'Stop email updates',
  robots: { index: false },
}

interface Found {
  email: string | null
  failed: boolean
}

async function lookup(token: string): Promise<Found> {
  try {
    const res = await fetch(process.env.API_URL + '/api/unsubscribe/' + encodeURIComponent(token), { cache: 'no-store' })
    if (!res.ok) {
      return { email: null, failed: res.status >= 500 || res.status === 429 }
    }
    const body = await res.json()
    return { email: body.email, failed: false }
  } catch {
    return { email: null, failed: true }
  }
}

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams
  let found: Found = { email: null, failed: false }
  if (token) {
    found = await lookup(token)
  }
  if (found.failed) {
    return <LinkGoneCard title="That didn't work" message="Your updates are still on. Open the link from the email again in a few minutes." />
  }
  if (!token || !found.email) {
    return <LinkGoneCard title="Updates already stopped" message="You get no more updates at this address." />
  }
  return <UnsubscribeCard token={token} email={found.email} />
}
