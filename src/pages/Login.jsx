import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    const handleLogin = (e) => {
        e.preventDefault()
        // Por enquanto, apenas redireciona para o dashboard
        // Futuramente, aqui será feita a autenticação com o backend
        navigate('/dashboard')
    }

    return (
        <div className="login">
            <div className="login__left">
                <div className="login__left-content">
                    <h1 className="login__brand">Bora Lá, Pessoal</h1>
                    <div className="login__hero">
                        <h2 className="login__hero-title">Acessar</h2>
                        <h3 className="login__hero-subtitle">Bora Lá, Pessoal</h3>
                        <p className="login__hero-text">
                            Lorem ipsum is simply dummy text of the printing and typesetting industry.
                            Lorem ipsum has been the industry's standard dummy text ever since the 1500s.
                        </p>
                    </div>
                    <div className="login__illustration">
                        <div className="login__rocket">🚀</div>
                    </div>
                </div>
            </div>

            <div className="login__right">
                <div className="login__card">
                    <div className="login__card-header">
                        <h2 className="login__welcome">Bem vindo ao</h2>
                        <h1 className="login__card-title">Bora Lá, Pessoal</h1>
                    </div>

                    <div className="login__social">
                        <button className="login__social-btn login__social-btn--google">
                            <span className="login__social-icon">G</span>
                            Sign in with Google
                        </button>
                        <button className="login__social-btn">
                            <span className="login__social-icon">f</span>
                        </button>
                        <button className="login__social-btn">
                            <span className="login__social-icon">@</span>
                        </button>
                    </div>

                    <form onSubmit={handleLogin} className="login__form">
                        <div className="login__form-group">
                            <label className="login__label">Entre com seu usuário ou email</label>
                            <input
                                type="text"
                                className="login__input"
                                placeholder="Username ou email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="login__form-group">
                            <label className="login__label">Entre com sua senha</label>
                            <input
                                type="password"
                                className="login__input"
                                placeholder="Senha"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                            />
                        </div>

                        <a href="#" className="login__forgot">Esqueci senha</a>

                        <button type="submit" className="login__submit">
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login

