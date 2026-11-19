import { fileURLToPath } from 'node:url';
import http from 'node:http';
import { defineConfig, loadEnv } from 'vite';
import { createAvatarMiddleware } from './local-api.mjs';

// Opt in only via dev:avatar. No provider or credentials are included in the
// normal site build and no cloud function is installed for this local review.
const root = fileURLToPath(new URL('../../', import.meta.url));
export default defineConfig(({mode}) => {
  // Only the opt-in local preview process. Keep OpenAI on its proxy,
  // but let DeepSeek remain usable when the proxy itself is down.
  if(process.execArgv.includes('--use-env-proxy') && typeof http.setGlobalProxyFromEnv==='function'){
    const bypass=[process.env.no_proxy||process.env.NO_PROXY,'127.0.0.1','localhost','::1','api.deepseek.com'].filter(Boolean).join(',');
    http.setGlobalProxyFromEnv({...process.env,NO_PROXY:bypass,no_proxy:bypass});
  }
  const env = { ...loadEnv(mode, root, ['AVATAR_', 'DEEPSEEK_', 'OPENAI_']), ...process.env };
  return {
    root, resolve: { preserveSymlinks: true },
    server: { host: '127.0.0.1', port: 5194, strictPort: true, cors: false },
    plugins: [{
      name: 'portfolio-avatar-local-only',
      configureServer(server) {
        const api = createAvatarMiddleware({env: process.env.AVATAR_PREVIEW_ONLY === '1' ? {} : env});
        server.middlewares.use(api);
        server.httpServer?.once('close', () => api.close());
      }
    }]
  };
});
