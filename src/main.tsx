import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {RainbowKitProvider, darkTheme} from '@rainbow-me/rainbowkit';
import '@rainbow-me/rainbowkit/styles.css';
import {WagmiProvider} from 'wagmi';
import App from './App.tsx';
import './index.css';
import {wagmiConfig} from '../lib/web3/chains';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={darkTheme({
          accentColor: '#2775CA',
          accentColorForeground: 'white',
          borderRadius: 'large',
        })}>
          <App />
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </StrictMode>,
);
