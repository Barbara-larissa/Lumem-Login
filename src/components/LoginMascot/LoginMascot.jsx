import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, User, Lock, Mail } from 'lucide-react';
import styles from './LoginMascot.module.css';

export default function LoginMascot() {
  const [isLogin, setIsLogin] = useState(true); // true = Login, false = Cadastro
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // 'idle' = apagado, 'success' = aceso, 'password' = digitando senha
  const [formState, setFormState] = useState('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mensagem, setMensagem] = useState('');

  // Função direta para alternar entre as telas limpando os campos e resetando estados
  const alternarTela = (statusLogin) => {
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
    setIsLogin(statusLogin);
  };

  // Quando envia o formulário (Submit)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isLogin && password !== confirmPassword) {
      setMensagem("❌ As senhas não coincidem!");
      setTimeout(() => {
        setMensagem('');
      }, 3000);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      if (isLogin) {
        setMensagem("✨ Login realizado com sucesso!");
      } else {
        setMensagem("✨ Conta criada com sucesso!");
        setTimeout(() => {
          alternarTela(true);
        }, 1800);
      }

      setIsSubmitting(false);

      setTimeout(() => {
        setMensagem('');
      }, 3000);
    }, 1200);
  };

  // Liga e desliga a luz na cordinha
  const handleToggleLuz = () => {
    if (formState === 'success' || formState === 'password') {
      setFormState('idle'); // Apaga tudo
    } else {
      setFormState('success'); // Acende
    }
  };

  const isLuzApagada = formState === 'idle';

  return (
    <div className={`${styles.loginWrapper} ${!isLuzApagada ? styles.backgroundLight : styles.backgroundDark}`}>
      <div className={styles.mainContainer}>

        {/* 💡 A MENSAGEM FOI MOVIDA PARA O TOPO ABSOLUTO, FORA DE QUALQUER ESTRUTURA DO CARD */}
        {mensagem && (
          <div className={styles.alertaSucesso}>
            {mensagem}
          </div>
        )}

        {/* =========================================
            💡 ABAJUR
        ========================================= */}
        <div className={styles.mascotContainer}>
          <div className={styles.avatarArea}>

            <div className={`${styles.mascoteHead} ${!isLuzApagada ? styles.aceso : ''}`}>
              <div className={`${styles.faceContainer} ${isLuzApagada || formState === 'password' ? styles.dormindo : ''}`}>
                <div className={styles.eyesContainer}>
                  <div className={styles.eye}></div>
                  <div className={styles.eye}></div>
                </div>
                <div className={styles.mouth}></div>
                <div className={styles.bochechas}>
                  <div className={styles.blush}></div>
                  <div className={styles.blush}></div>
                </div>
              </div>
            </div>

            {/* Cordinha */}
            <div
              className={`${styles.mascoteFio} ${!isLuzApagada ? styles.fioPuxado : ''}`}
              onClick={handleToggleLuz}
              title="Puxe para acender/apagar"
            ></div>

            <div className={styles.mascoteHaste}></div>
            <div className={styles.mascoteBase}></div>
          </div>
        </div>

        {/* =========================================
            📝 CARD DO FORMULÁRIO (LOGIN / CADASTRO)
        ========================================= */}
        <div className={styles.cardWrapper}>

          {/* Mensagem de Aviso Externa e Nítida */}
          {isLuzApagada && (
            <div className={styles.avisoLuz}>
              💡 Puxe a cordinha para acender e liberar o acesso!
            </div>
          )}

          <motion.div
            className={`${styles.formCard} ${!isLuzApagada ? styles.cardIluminado : styles.cardApagado}`}
            layout
          >
            {/* O mode="wait" garante que uma tela suma antes da outra deslizar */}
            <AnimatePresence mode="wait">
              {isLogin ? (
                /* =========================================
                    TELA DE LOGIN
                ========================================= */
                <motion.div
                  key="loginView"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <h2>Login</h2>
                  <form onSubmit={handleSubmit}>
                    <div className={styles.inputBox}>
                      <User className={styles.icon} size={20} />
                      <input
                        type="email"
                        placeholder="Seu e-mail"
                        required
                        disabled={isLuzApagada}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className={styles.inputBox}>
                      <Lock className={styles.icon} size={20} />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Sua senha"
                        required
                        disabled={isLuzApagada}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={() => !isLuzApagada && setFormState('password')}
                        onBlur={() => !isLuzApagada && setFormState('success')}
                      />
                      <button
                        type="button"
                        className={styles.togglePassword}
                        disabled={isLuzApagada}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>

                    <button type="submit" className={styles.submitBtn} disabled={isLuzApagada || isSubmitting}>
                      {isSubmitting ? 'Entrando...' : 'Entrar'}
                    </button>
                  </form>

                  <p 
                    className={styles.switchText} 
                    style={{ zIndex: 999, position: 'relative', pointerEvents: 'auto' }}
                  >
                    Não tem uma conta?{' '}
                    <span 
                      onClick={() => { if (!isLuzApagada) alternarTela(false); }}
                      style={{ cursor: isLuzApagada ? 'default' : 'pointer', fontWeight: 'bold', display: 'inline-block', padding: '5px' }}
                    >
                      Cadastre-se
                    </span>
                  </p>
                </motion.div>
              ) : (
                /* =========================================
                    TELA DE CADASTRO
                ========================================= */
                <motion.div
                  key="cadastroView"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <h2>Criar Conta</h2>
                  <form onSubmit={handleSubmit}>
                    <div className={styles.inputBox}>
                      <User className={styles.icon} size={20} />
                      <input
                        type="text"
                        placeholder="Seu nome completo"
                        required
                        disabled={isLuzApagada}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>

                    <div className={styles.inputBox}>
                      <Mail className={styles.icon} size={20} />
                      <input
                        type="email"
                        placeholder="Seu melhor e-mail"
                        required
                        disabled={isLuzApagada}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className={styles.inputBox}>
                      <Lock className={styles.icon} size={20} />
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Escolha uma senha"
                        required
                        disabled={isLuzApagada}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={() => !isLuzApagada && setFormState('password')}
                        onBlur={() => !isLuzApagada && setFormState('success')}
                      />
                      <button
                        type="button"
                        className={styles.togglePassword}
                        disabled={isLuzApagada}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>

                    <div className={styles.inputBox}>
                      <Lock className={styles.icon} size={20} />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Repita a senha"
                        required
                        disabled={isLuzApagada}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        onFocus={() => !isLuzApagada && setFormState('password')}
                        onBlur={() => !isLuzApagada && setFormState('success')}
                      />
                      <button
                        type="button"
                        className={styles.togglePassword}
                        disabled={isLuzApagada}
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>

                    <button type="submit" className={styles.submitBtn} disabled={isLuzApagada || isSubmitting}>
                      {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
                    </button>
                  </form>

                  <p 
                    className={styles.switchText} 
                    style={{ zIndex: 999, position: 'relative', pointerEvents: 'auto' }}
                  >
                    Já tem uma conta?{' '}
                    <span 
                      onClick={() => { if (!isLuzApagada) alternarTela(true); }}
                      style={{ cursor: isLuzApagada ? 'default' : 'pointer', fontWeight: 'bold', display: 'inline-block', padding: '5px' }}
                    >
                      Faça Login
                    </span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </div>
  );
}