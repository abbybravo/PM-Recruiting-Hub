
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { LockKeyhole, LogOut, ShieldCheck } from 'lucide-react'

function AdminGate({ children }) {
  const [user, setUser] = useState(null)
  const [isModerator, setIsModerator] = useState(false)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function checkModerator(session) {
    if (!session?.user) {
      setUser(null)
      setIsModerator(false)
      setLoading(false)
      return
    }

    setUser(session.user)

    const { data, error } = await supabase.rpc('is_moderator')

    if (error) {
      console.error('Moderator check failed:', error)
      setIsModerator(false)
    } else {
      setIsModerator(data === true)
    }

    setLoading(false)
  }

  useEffect(() => {
    let mounted = true

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession()

      if (!mounted) return

      if (error) {
        console.error('Could not load session:', error)
        setError('Could not verify your session. Please refresh.')
        setLoading(false)
        return
      }

      await checkModerator(data.session)
    }

    loadSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        checkModerator(session)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function handleLogin(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setSubmitting(false)
      return
    }

    await checkModerator(data.session)

    const { data: moderatorCheck, error: moderatorError } =
      await supabase.rpc('is_moderator')

    if (moderatorError || moderatorCheck !== true) {
      await supabase.auth.signOut()
      setUser(null)
      setIsModerator(false)
      setError('This account does not have PMRH moderator access.')
    }

    setSubmitting(false)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    setUser(null)
    setIsModerator(false)
    setPassword('')
  }

  if (loading) {
    return (
      <div style={styles.center}>
        <p>Verifying administrator access...</p>
      </div>
    )
  }

  if (!user || !isModerator) {
    return (
      <div style={styles.page}>
        <form onSubmit={handleLogin} style={styles.card}>
          <div style={styles.icon}>
            <LockKeyhole size={24} />
          </div>

          <span style={styles.eyebrow}>PM RECRUITING HUB</span>
          <h1 style={styles.title}>Admin sign in</h1>
          <p style={styles.description}>
            Sign in with your authorized PMRH moderator account to access
            contribution reviews.
          </p>

          <label style={styles.label} htmlFor="admin-email">
            Email address
          </label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            style={styles.input}
          />

          <label style={styles.label} htmlFor="admin-password">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            style={styles.input}
          />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" disabled={submitting} style={styles.button}>
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    )
  }

  return (
    <>
      <div style={styles.topbar}>
        <div style={styles.account}>
          <ShieldCheck size={17} />
          <span>Signed in as {user.email}</span>
        </div>

        <button type="button" onClick={handleLogout} style={styles.logout}>
          <LogOut size={15} />
          Sign out
        </button>
      </div>

      {children}
    </>
  )
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    background: '#f4f6f7',
    fontFamily: 'Arial, sans-serif',
  },
  center: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    color: '#526977',
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    padding: '36px',
    border: '1px solid #dce4e8',
    borderRadius: '10px',
    background: '#fff',
    boxSizing: 'border-box',
  },
  icon: {
    width: '46px',
    height: '46px',
    display: 'grid',
    placeItems: 'center',
    marginBottom: '22px',
    borderRadius: '8px',
    background: '#eaf1f4',
    color: '#23465f',
  },
  eyebrow: {
    color: '#66808e',
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '1.5px',
  },
  title: {
    margin: '10px 0',
    color: '#172c3b',
    fontSize: '28px',
  },
  description: {
    marginBottom: '26px',
    color: '#647987',
    fontSize: '13px',
    lineHeight: 1.7,
  },
  label: {
    display: 'block',
    margin: '16px 0 7px',
    color: '#23465f',
    fontSize: '12px',
    fontWeight: 700,
  },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '12px',
    border: '1px solid #cbd9e0',
    borderRadius: '5px',
    fontSize: '14px',
  },
  error: {
    marginTop: '14px',
    color: '#b42318',
    fontSize: '12px',
    lineHeight: 1.5,
  },
  button: {
    width: '100%',
    marginTop: '22px',
    padding: '13px',
    border: 0,
    borderRadius: '5px',
    background: '#23465f',
    color: '#fff',
    fontSize: '13px',
    fontWeight: 700,
    cursor: 'pointer',
  },
  topbar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    padding: '13px 24px',
    borderBottom: '1px solid #dce4e8',
    background: '#fff',
  },
  account: {
    display: 'flex',
    alignItems: 'center',
    gap: '9px',
    color: '#23465f',
    fontSize: '12px',
  },
  logout: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    padding: '8px 12px',
    border: '1px solid #dce4e8',
    borderRadius: '5px',
    background: '#fff',
    color: '#23465f',
    fontSize: '12px',
    cursor: 'pointer',
  },
}

export default AdminGate
