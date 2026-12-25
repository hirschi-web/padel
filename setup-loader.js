(async()=>{
  try{
    const r=await fetch('/padel/neon-preview/setup.html',{cache:'no-store'});
    if(!r.ok) throw new Error('Setup-Basis nicht ladbar');
    let h=await r.text();
    h=h.replace(/<script[^>]*src=["'][^"']*@supabase\/supabase-js[^"']*["'][^>]*><\/script>/i,'');
    h=h.replace('<head>','<head><base href="/padel/neon-preview/"><style>#neonDebugLog{display:none!important}</style>');
    h=h.replace('<script src="setup-functions.js"></script>','<script src="/padel/setup-neon-bootstrap.js?v=20261118-1"><\/script>');
    h=h.replace('</body>','<script src="/padel/setup-live-links.js?v=20261016-1"><\/script><script src="/padel/americano-court-fairness.js?v=20260907-2"><\/script></body>');
    h=h.replace('<body>', '<body><div style="max-width:900px;margin:0 auto 14px"><a style="display:block;text-align:center;padding:13px;border-radius:12px;background:#07130f;color:#95df7a;font:600 16px system-ui;text-decoration:none" href="https://padel-hirsch.at/setup/">Padel Hirsch · Neues Setup &amp; Benutzerverwaltung →</a></div>');
    document.open();
    document.write(h);
    document.close();
  }catch(e){
    document.body.innerHTML='<pre style="font-family:monospace;padding:24px;color:#b91c1c">Setup-Fehler: '+String(e.stack||e.message||e)+'</pre>';
  }
})();