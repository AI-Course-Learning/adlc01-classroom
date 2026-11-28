import {defineConfig} from '@playwright/test';
import {randomUUID} from 'node:crypto';
export default defineConfig({testDir:'tests/e2e',use:{baseURL:'http://127.0.0.1:5174'},webServer:[{command:'npm run dev:counter',url:'http://127.0.0.1:5171',reuseExistingServer:false},{command:'npm run dev:wheel',url:'http://127.0.0.1:5173',reuseExistingServer:false},{command:'npm run dev:roombook',url:'http://127.0.0.1:5174',reuseExistingServer:false,env:{DB_PATH:`./data/e2e-${randomUUID()}.sqlite`,APP_ORIGIN:'http://127.0.0.1:5174'}}],reporter:[['list'],['html',{open:'never'}]]});
