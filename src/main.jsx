import {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {STATUSES} from '../shared/statuses.js';
import './styles.css';

const EMPTY = {company:'',role:'',status:'Saved'};
const endpoint = '/api/applications';
const statusClass = status => 'chip '+status.toLowerCase();

async function request(path,{method='GET',body,signal}={}) {
  const response = await fetch(endpoint+path,{method,signal,...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Request failed. Try again.');
  return data;
}

function App() {
  const [form,setForm] = useState(EMPTY);
  const [rows,setRows] = useState([]);
  const [filter,setFilter] = useState('');
  const [loading,setLoading] = useState(true);
  const [saving,setSaving] = useState(false);
  const [busyRow,setBusyRow] = useState(null);
  const [listError,setListError] = useState('');
  const [actionError,setActionError] = useState('');
  const [notice,setNotice] = useState('');
  const [version,setVersion] = useState(0);
  const companyInput = useRef(null);

  useEffect(()=>{
    const controller = new AbortController();
    setLoading(true); setListError('');
    request(filter?'?status='+encodeURIComponent(filter):'',{signal:controller.signal})
      .then(data=>{if(!controller.signal.aborted) setRows(data);})
      .catch(err=>{if(!controller.signal.aborted){setRows([]);setListError(err.message || 'Could not load applications.');}})
      .finally(()=>{if(!controller.signal.aborted)setLoading(false);});
    return ()=>controller.abort();
  },[filter,version]);

  function field(e) {setForm({...form,[e.target.name]:e.target.value});}

  async function add(e) {
    e.preventDefault();
    setActionError(''); setNotice('');
    if (!form.company.trim() || !form.role.trim()) {setActionError('Enter a company and role.'); return;}
    setSaving(true);
    try {
      const created = await request('',{method:'POST',body:form});
      setForm(EMPTY); setFilter(''); setVersion(v=>v+1);
      setNotice(created.company+' was added.');
    } catch(err) {setActionError(err.message);}
    finally {setSaving(false);}
  }

  async function change(row,status) {
    if (row.status === status) return;
    setBusyRow(row.id); setActionError(''); setNotice('');
    try {
      await request('/'+row.id,{method:'PATCH',body:{status}});
      setVersion(v=>v+1);
      setNotice(row.company+' moved to '+status+'.');
    } catch(err) {setActionError(err.message);}
    finally {setBusyRow(null);}
  }

  return <main className="shell">
    <header className="hero"><div className="brand"><span className="mark" aria-hidden="true">↗</span> APPLYLOG</div><h1>Application tracker</h1><p>Keep internship applications and their next steps in one place.</p></header>
    <section className="panel form-panel" aria-labelledby="add-title">
      <h2 id="add-title">Add an application</h2>
      <form onSubmit={add} aria-label="Add an application">
        <label>Company<input ref={companyInput} name="company" value={form.company} onChange={field} placeholder="e.g. Northstar Labs" required maxLength={80}/></label>
        <label>Role<input name="role" value={form.role} onChange={field} placeholder="e.g. Software Engineer Intern" required maxLength={80}/></label>
        <label>Status<select name="status" value={form.status} onChange={field}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></label>
        <button disabled={saving} type="submit">{saving?'Adding…':'Add application'}</button>
      </form>
    </section>
    <div className="feedback" aria-live="polite">{notice}</div>
    {actionError && <p className="error" role="alert">{actionError}</p>}
    <section className="panel list-panel" aria-labelledby="list-title" aria-busy={loading}>
      <div className="list-top"><div><h2 id="list-title">Your applications</h2>{!loading&&!listError&&<p>{rows.length} {rows.length===1?'application':'applications'} shown</p>}</div>
        <label>Filter by status<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All statuses</option>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></label>
      </div>
      {loading ? <p className="empty">Loading applications…</p> : listError ? <div className="empty"><p role="alert">{listError}</p><button onClick={()=>setVersion(v=>v+1)}>Retry</button></div> : rows.length===0 ? <div className="empty"><p>{filter?'No applications match this status.':'You haven’t added an application yet.'}</p>{filter?<button onClick={()=>setFilter('')}>Clear filter</button>:<button onClick={()=>companyInput.current?.focus()}>Add your first application</button>}</div> :
      <ul className="applications">{rows.map(row=><li key={row.id}>
        <div><strong>{row.company}</strong><p>{row.role}</p></div><span className={statusClass(row.status)}>{row.status}</span>
        <label className="change"><span className="sr-only">Change status for {row.company}, {row.role}</span><select aria-label={'Change status for '+row.company+', '+row.role} disabled={busyRow!==null} value={row.status} onChange={e=>change(row,e.target.value)}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select></label>
      </li>)}</ul>}
    </section>
    <footer>ApplyLog · Local-first MERN demo</footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
