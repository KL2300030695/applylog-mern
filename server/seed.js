import {connectStore} from './store.js';
const rows = [
  {company:'Pine & Pixel',role:'Full Stack Intern',status:'Saved'},
  {company:'Copperline Studio',role:'Software Engineer Intern',status:'Applied'},
  {company:'Northstar Labs',role:'AI Engineering Intern',status:'Interview'},
  {company:'Harbor Works',role:'Backend Intern',status:'Closed'}
];
const store = await connectStore(process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017',process.env.MONGODB_DB ?? 'applylog');
try {await store.seed(rows);console.log('Four fictional sample applications are available.');}
finally {await store.close();}
