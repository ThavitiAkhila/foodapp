import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './store.js'

createRoot(document.getElementById('root')).render( //here creating root used to get element from that id that is root ,root is northing but a closed container.
  <StrictMode> 
    <Provider store={store}>
    <App />
    </Provider>
  </StrictMode>,//here strict mode is used to find the error in the apllication.
)
//provider is used to gave access to app to access the componets in the app throgh provider

