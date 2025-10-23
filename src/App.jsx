import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Face from './assets/Face.png'
import Google from './assets/google.png'
import Apple from './assets/apple.png'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='Cinza'>
        <h1 className='login'>Login</h1>
        <div className='entradas'>
          <p className='usuario'>Usuario:</p>
          <input type="text" className='caixa'/>
          <p className='usuario'>Senha</p>
          <input type="text" className='caixa' />
        </div>
        <input type="checkbox"id='conectado'/>
        <label htmlFor="conectado">Manter Conectado</label>
        <a href="#">esqueceu a senha?</a>
        <button>Entrar</button>
        <p>logar com</p>
        <div>
          <div className="icon-social">
              <a href="#" target="_blank">
                <img src={Face} alt="" className="Face" />
              </a>
            </div>
            <div className="icon-social">
               <a href="#" target="_blank">
                <img src={Google} alt="" className="Google" />
              </a>
            </div>
            <div className="icon-social">
              <a href="#" target="_blank">
                 <img src={Apple} alt="" className="Apple" />
              </a>
            </div>
          </div>
        <p>NÃO TEM CONTA?<a href="#">inscrever-se</a></p>
      </div>
    </>
  )
}

export default App
