import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { STATUSES } from '../shared/statuses.js';

const validStatus = value => typeof value === 'string' && STATUSES.includes(value);
const validText = value => typeof value === 'string' && value.trim().length > 0 && value.trim().length <= 80;
const dist = fileURLToPath(new URL('../dist/', import.meta.url));

export function createApp(store,{serveUi=true}={}) {
  const app = express();
  app.disable('x-powered-by');
  app.use('/api', express.json({limit:'8kb'}));

  app.get('/api/applications', async (req,res)=>{
    const {status} = req.query;
    if (status !== undefined && !validStatus(status)) return res.status(400).json({error:'Choose a valid status filter.'});
    res.json(await store.list(status));
  });

  app.post('/api/applications', async (req,res)=>{
    const {company,role,status} = req.body ?? {};
    if (!validText(company) || !validText(role)) return res.status(400).json({error:'Company and role must each contain 1–80 characters.'});
    if (!validStatus(status)) return res.status(400).json({error:'Choose a valid application status.'});
    res.status(201).json(await store.create({company:company.trim(),role:role.trim(),status}));
  });

  app.patch('/api/applications/:id', async (req,res)=>{
    const {id} = req.params;
    if (!/^[a-f0-9]{24}$/i.test(id)) return res.status(400).json({error:'Invalid application ID.'});
    if (!validStatus(req.body?.status)) return res.status(400).json({error:'Choose a valid application status.'});
    const result = await store.updateStatus(id,req.body.status);
    if (!result) return res.status(404).json({error:'Application not found.'});
    res.json(result);
  });

  app.use('/api', (_req,res)=>res.status(404).json({error:'API route not found.'}));
  if (serveUi && existsSync(dist)) app.use(express.static(dist));
  app.use((err,_req,res,next)=>{
    if (res.headersSent) return next(err);
    if (err.type === 'entity.too.large') return res.status(413).json({error:'Request body is too large.'});
    if (err.type === 'entity.parse.failed') return res.status(400).json({error:'Request body must contain valid JSON.'});
    console.error('Unhandled request error:',err.name);
    res.status(500).json({error:'Something went wrong. Try again.'});
  });
  return app;
}
