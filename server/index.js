import {createApp} from './app.js';
import {connectStore} from './store.js';

try {
  const store = await connectStore(process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017',process.env.MONGODB_DB ?? 'applylog');
  const port = Number(process.env.PORT ?? 3001);
  const server = createApp(store).listen(port,'127.0.0.1',()=>console.log('ApplyLog listening on http://127.0.0.1:'+port));
  let closing = false;
  for (const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>{
    if (closing) return;
    closing = true;
    server.close(()=>{store.close().catch(console.error);});
  });
} catch (err) {
  console.error('ApplyLog could not connect to MongoDB. Check MONGODB_URI and database availability.');
  process.exitCode = 1;
}
