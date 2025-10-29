import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
// import store from './store/store.js'
import store1 from './store/store1.js'
import store2 from './store/store2.js'
import store3 from './store/store3.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store3}>
    <App />
    </Provider>
  </StrictMode>,
)
