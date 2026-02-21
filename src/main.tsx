import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './Routes.tsx'
import 'font-awesome/css/font-awesome.min.css';
import './index.css'
import { ChakraProvider } from "@chakra-ui/react";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ChakraProvider>
      <App />
    </ChakraProvider>
  </React.StrictMode>,
)
