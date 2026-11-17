import { useEffect, useRef, useState } from 'react'

function CheckIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m7 12.5 3.2 3.2L17.5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function LoginScreen({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const headingRef = useRef(null)
  const previousMode = useRef(mode)

  const isLogin = mode === 'login'
  const isRecovery = mode === 'recovery'
  const heading = isLogin ? 'Entrar na sua conta' : isRecovery ? 'Recuperar senha' : 'Criar sua conta'

  useEffect(() => {
    if (previousMode.current !== mode) headingRef.current?.focus()
    previousMode.current = mode
  }, [mode])

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const email = form.get('email')?.toString().trim()

    if (isRecovery) {
      setMessage(email ? `Se houver uma conta para ${email}, você receberá as instruções de recuperação.` : 'Informe seu e-mail para continuar.')
      return
    }

    if (!isLogin) {
      setMessage('Conta criada para este protótipo. Agora você já pode entrar.')
      setMode('login')
      return
    }

    onLogin()
  }

  function changeMode(nextMode) {
    setMode(nextMode)
    setMessage('')
  }

  return (
    <main className="auth-page">
      <a className="skip-link" href="#auth-heading">Pular para o formulário de acesso</a>
      <section className="brand-panel" aria-label="Task Acessível">
        <a className="brand" href="#inicio" aria-label="Task Acessível, início">
          <span className="brand-mark"><CheckIcon /></span>
          <span className="brand-name">Task <strong>Acessível</strong></span>
        </a>

        <div className="brand-message" id="inicio">
          <p className="eyebrow">ORGANIZE. CONQUISTE. RESPIRE.</p>
          <h1>Seu estudo,<br /><span>do seu jeito.</span></h1>
          <p className="brand-copy">Uma forma simples, acessível e humana de<br className="desktop-break" /> cuidar das suas tarefas acadêmicas.</p>
        </div>

        <div className="brand-footer" aria-label="Recursos de acessibilidade">
          <span><CheckIcon /> Feito para todos os ritmos</span>
          <span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.6"/><path d="M7 9h1m3 0h1m3 0h1M7 13h1m3 0h1m3 0h1M7 16h1m3 0h1m3 0h1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>100% acessível por teclado</span>
        </div>
      </section>

      <section className="form-panel" aria-labelledby="auth-heading">
        <div className="auth-card">
          <p className="eyebrow auth-eyebrow">{isLogin ? 'BEM-VINDA DE VOLTA' : isRecovery ? 'ACESSO À SUA CONTA' : 'COMECE POR AQUI'}</p>
          <h2 ref={headingRef} id="auth-heading" tabIndex="-1">{heading}</h2>
          <p className="auth-subtitle">{isLogin ? 'Continue organizando seus próximos passos.' : isRecovery ? 'Vamos ajudar você a voltar para sua conta.' : 'Organize seus próximos passos com leveza.'}</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="field-group">
              <label htmlFor="email">E-mail</label>
              <input id="email" name="email" type="email" placeholder="voce@exemplo.com" autoComplete="email" required />
            </div>

            {!isRecovery && <div className="field-group">
              <label htmlFor="password">Senha</label>
              <div className="password-wrap">
                <input id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Digite sua senha" autoComplete={isLogin ? 'current-password' : 'new-password'} required minLength={6} />
                <button className="password-toggle" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'} aria-pressed={showPassword}>
                  {showPassword ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.1 0 8.7 4.5 9.5 6-.3.6-1.2 1.8-2.5 2.9M6.2 6.2C3.9 7.7 2.7 9.7 2.5 11c.8 1.5 4.4 6 9.5 6 1 0 2-.2 2.9-.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg> : <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" stroke="currentColor" strokeWidth="1.7"/><circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7"/></svg>}
                </button>
              </div>
            </div>}

            {isLogin && <div className="form-options">
              <label className="remember-option"><input type="checkbox" name="remember" /> <span>Lembrar de mim</span></label>
              <button type="button" className="text-link" onClick={() => changeMode('recovery')}>Esqueci minha senha</button>
            </div>}

            <button className="submit-button" type="submit">
              <span>{isLogin ? 'Entrar' : isRecovery ? 'Enviar instruções' : 'Criar conta'}</span>
              {isLogin && <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            </button>
          </form>

          {message && <p className="form-message" role="status">{message}</p>}

          <p className="auth-switch">
            {isLogin ? <>Ainda não tem uma conta? <button type="button" className="text-link" onClick={() => changeMode('register')}>Criar conta</button></> : <><button type="button" className="text-link" onClick={() => changeMode('login')}>Voltar para entrar</button></>}
          </p>

          <p className="accessibility-note"><span><CheckIcon /></span>Interface pensada para você</p>
        </div>
      </section>
    </main>
  )
}
