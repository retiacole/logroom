'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs');
require('../src/cases.js');
if(fs.existsSync(__dirname+'/../src/cases-extra.js'))require('../src/cases-extra.js');
require('../src/shell.js');
require('../src/practice.js');
const golden=[
  {
    "id": "ssh",
    "tasks": [
      {
        "id": "source",
        "answer": "198.51.100.73"
      },
      {
        "id": "count",
        "answer": "60"
      },
      {
        "id": "account",
        "answer": "deploy"
      },
      {
        "id": "login-time",
        "answer": "09:18:42"
      },
      {
        "id": "sudo",
        "answer": "/usr/bin/systemctl restart nginx"
      },
      {
        "id": "target-count",
        "answer": "3"
      },
      {
        "id": "top-target",
        "answer": "admin"
      },
      {
        "id": "success-gap",
        "answer": "50"
      },
      {
        "id": "sudo-count",
        "answer": "2"
      },
      {
        "id": "trusted-key-count",
        "answer": "8"
      }
    ],
    "files": {
      "/home/analyst/README.txt": "d4095e9cc0d5890c85bfaefa6fd8972e0b50445ebe9acb7a67a5590200d384e1",
      "/etc/hostname": "236d7d0fd3ed61a56a4d22a4125dbca7ff2bcba23486d8b2867821e6cafdfde1",
      "/var/log/auth.log": "d8ec55858aef171f4fe56b1451a5fc785120be63de572c2946aaa23aa2a56362",
      "/var/log/auth.log.1": "fca26c9f009ce4e877a060e39ccda997181787999578fa7dcc14f6cf6b06e6aa",
      "/var/log/auth.log.2.gz": "a73502da136e7fad4fe7d4255ada89a7d8eb62cffb50a685062f05c036fe6cd8"
    },
    "baseline": {
      "/etc/hostname": "236d7d0fd3ed61a56a4d22a4125dbca7ff2bcba23486d8b2867821e6cafdfde1",
      "/home/analyst/README.txt": "fc4495485a5e2cfd9d3af56a21383ed22452ceda86ca5af4ecf0b11484a33f10",
      "/var/log/auth.log": "4fa0722c2534e92c6a5c6c232be3c877a5db7a3425ff756c6c4470cf887cdd22",
      "/var/log/auth.log.1": "fca26c9f009ce4e877a060e39ccda997181787999578fa7dcc14f6cf6b06e6aa",
      "/var/log/auth.log.2.gz": "a73502da136e7fad4fe7d4255ada89a7d8eb62cffb50a685062f05c036fe6cd8"
    }
  },
  {
    "id": "web",
    "tasks": [
      {
        "id": "source",
        "answer": "203.0.113.88"
      },
      {
        "id": "account",
        "answer": "report-admin"
      },
      {
        "id": "endpoint",
        "answer": "/admin/export/users.csv"
      },
      {
        "id": "rows",
        "answer": "320"
      },
      {
        "id": "request-id",
        "answer": "req-2048"
      },
      {
        "id": "request-count",
        "answer": "19"
      },
      {
        "id": "not-found-count",
        "answer": "5"
      },
      {
        "id": "denied-resource",
        "answer": "payments"
      },
      {
        "id": "response-bytes",
        "answer": "128460"
      },
      {
        "id": "login-export-gap",
        "answer": "167"
      }
    ],
    "files": {
      "/home/analyst/README.txt": "ae909f8833ca8640f78d92d5cea6efe35e8127987b17a934f8b46a1ee2bd7b5b",
      "/etc/hostname": "b01422841fc4f78ddc9aaa347b6a03b7cdf36d9c543222d4652b0aa61edaae6d",
      "/var/log/nginx/access.log": "3ccceb1d4759b96dcd2236e77c6c9d410d4792df938c7280a0c5f0cc62306336",
      "/var/log/app/audit.log": "51c7ea83535b5bf450a947390b3a5fc13fb85c7c53b76238334ab2434d7f672f"
    },
    "baseline": {
      "/etc/hostname": "b01422841fc4f78ddc9aaa347b6a03b7cdf36d9c543222d4652b0aa61edaae6d",
      "/home/analyst/README.txt": "19ee4c441b451e3cba7dee355e1d3a7784656af9838a6451d283c048c5bc69ae",
      "/var/log/nginx/access.log": "f8052ae1abe5cbf2771eeadcd35975b131d6f4e06b80c4170b3f2ae4039772b4",
      "/var/log/app/audit.log": "f30123e671231f266fe753ada44942d173382ea41f7dd75b2817ac095739427b"
    }
  },
  {
    "id": "egress",
    "tasks": [
      {
        "id": "workstation",
        "answer": "192.0.2.34"
      },
      {
        "id": "domain",
        "answer": "archive-sync.example"
      },
      {
        "id": "dns-answer",
        "answer": "198.51.100.202"
      },
      {
        "id": "post-count",
        "answer": "4"
      },
      {
        "id": "mail-account",
        "answer": "svc-reports"
      },
      {
        "id": "queue",
        "answer": "C6D71A20F1"
      },
      {
        "id": "upload-bytes",
        "answer": "1048576"
      },
      {
        "id": "dns-names",
        "answer": "1"
      },
      {
        "id": "mail-size",
        "answer": "846120"
      },
      {
        "id": "mail-delay",
        "answer": "1.2"
      },
      {
        "id": "first-domain-time",
        "answer": "11:15:02"
      },
      {
        "id": "recipient",
        "answer": "drop@archive-sync.example"
      }
    ],
    "files": {
      "/home/analyst/README.txt": "1ba2543c2a18512b60bd614b4349f0157a37345d855907dd92b6e3650b582739",
      "/etc/hostname": "38f6475f3926a9d8c56ce8567001abf3c2568c7fdad99a73e5c90d08700bf077",
      "/var/log/proxy/access.log": "91514fe2e48cdcf46215cdc22720a6b8914fe84c3fe26b747fc80ccf1849bc0e",
      "/var/log/named/query.log": "c3d9da829abd88160a6c80616eb7dbbe7888b2778cb80375c687d97d099f84dc",
      "/var/log/mail.log": "54e7b2bc8e42cb6f4edba1d79a4eb856ce23a629374ea800b1d417770cf23f6e"
    },
    "baseline": {
      "/etc/hostname": "38f6475f3926a9d8c56ce8567001abf3c2568c7fdad99a73e5c90d08700bf077",
      "/home/analyst/README.txt": "ab55323b63af2c2ee47af7ccbc5d17788c5f95beadc03f6883e608ac0e5f8937",
      "/var/log/proxy/access.log": "5f693a009638994f2e9d3618db62b9d5145ecbe881436024c263f21b811cb313",
      "/var/log/named/query.log": "6e7888a1589a52fc11f15ab09d2da6cddd671246165bd979e16ec43eadcd7063",
      "/var/log/mail.log": "f1f968dd97dcafba87dd531ac65318ef7f272bceb5522cdf68b5181c940d2228"
    }
  },
  {
    "id": "sqli",
    "tasks": [
      {
        "id": "source",
        "answer": "198.51.100.164"
      },
      {
        "id": "syntax-request",
        "answer": "req-sql-201"
      },
      {
        "id": "success-request",
        "answer": "req-sql-202"
      },
      {
        "id": "rows",
        "answer": "2400"
      },
      {
        "id": "benign-mode",
        "answer": "prepared"
      },
      {
        "id": "observed-shape",
        "answer": "title_equals_or_true"
      },
      {
        "id": "db-user",
        "answer": "search_ro"
      },
      {
        "id": "prepared-count",
        "answer": "25"
      },
      {
        "id": "normal-term-count",
        "answer": "6"
      },
      {
        "id": "response-bytes",
        "answer": "198432"
      }
    ],
    "files": {
      "/home/analyst/README.txt": "0ca08004c9efa41b5af52c8a1a940399c1947b545779d926da4c272bc282a247",
      "/etc/hostname": "b66d63e4f8bd614b455d3ee527436ff18e01a37d520216bc3386168d62704efa",
      "/var/log/nginx/access.log": "e13599a278af724deb26bf25ede04523308734e9f8881e5382077fa3d3da2c30",
      "/var/log/app/audit.log": "ed42c0d033ba2b84ee956422bba1d7962cb1b0fae4678b58b08aa068a86805c1",
      "/var/log/app/audit.jsonl": "bcff6753bcb4b90b9a1e17093f86e5beda6962f8e2fb8432bc7172561f771dc4",
      "/var/log/db/query.log": "58e4020b40f66d6bf2796d69f2062951a4ac657300ca717c2e89ee6f630d2039"
    },
    "baseline": {
      "/etc/hostname": "b66d63e4f8bd614b455d3ee527436ff18e01a37d520216bc3386168d62704efa",
      "/home/analyst/README.txt": "11e118153fdb2014006ca12d6e91e236b6dd97ab3b2be7119853664bfb91acd0",
      "/var/log/nginx/access.log": "aa4861e65e5fcbc2721397e6c5ae36980119fa014087d4386231895b024fd7fd",
      "/var/log/app/audit.log": "8a300d041d3b8266bdf57d3d562fa4fbbde2e0be7bb5978cd2db606f4ff9beb9",
      "/var/log/app/audit.jsonl": "c6c0abe0e3e8e54887e885951f58f3fa86f84f2f48eaa69e4eb9b4ce10104854",
      "/var/log/db/query.log": "d825098df08314a2d4598a244ab3573f9be5ea18a18daf97f2928ed5b42995be"
    }
  },
  {
    "id": "cmdinj",
    "tasks": [
      {
        "id": "source",
        "answer": "203.0.113.166"
      },
      {
        "id": "denied",
        "answer": "req-diag-401"
      },
      {
        "id": "unexpected-exe",
        "answer": "/usr/bin/id"
      },
      {
        "id": "run-user",
        "answer": "diag-web"
      },
      {
        "id": "executed-request",
        "answer": "req-diag-402"
      },
      {
        "id": "parent",
        "answer": "8840"
      },
      {
        "id": "decoded-target",
        "answer": "192.0.2.1;id"
      },
      {
        "id": "exec-count",
        "answer": "3"
      },
      {
        "id": "normal-exec-count",
        "answer": "50"
      },
      {
        "id": "parent-exe",
        "answer": "/bin/sh"
      },
      {
        "id": "shell-duration",
        "answer": "1"
      },
      {
        "id": "response-delta",
        "answer": "234"
      }
    ],
    "files": {
      "/home/analyst/README.txt": "3262c14fa7a57db115aa7d021cdbb8fa5c7d75b85ee95c94ba1bfe69794117b1",
      "/etc/hostname": "1b4f264fc6d5496d64d98441c65a2878d656bd1b2a8267d41eca8015a711bc5e",
      "/var/log/nginx/access.log": "7ce982377cf2bc2b81f631c295ba49a8d11044d0e9374a10241e6f304df86d2f",
      "/var/log/app/audit.log": "798d5ee9adf19d28f2065e0aa10ff306051621b3016f7ecaa3e1950f71053997",
      "/var/log/app/audit.jsonl": "31331a048e7268563236e258cd24157b763d5f945989b113f40f4e6a16932c7a",
      "/var/log/process/exec.log": "6d61a6e43355151fa7540f38df961152ae4a488bc4b0ebb319fbfd62672a57fd"
    },
    "baseline": {
      "/etc/hostname": "1b4f264fc6d5496d64d98441c65a2878d656bd1b2a8267d41eca8015a711bc5e",
      "/home/analyst/README.txt": "e7effe357aaa3da833bdff7a2cf27326751a89082a650f2c289efc210ad22620",
      "/var/log/nginx/access.log": "dfb0ffe0c62f04555aa1d0885bd80a87881457ad654fd4f82d5ebfb3ca463b80",
      "/var/log/app/audit.log": "af795da0756cf45e0129c8fcf9aac2754418e11475bad9ea760404be528003d6",
      "/var/log/app/audit.jsonl": "c2ea3b7c1feec5b51b4c33cf323c7843dd40f6ea0ee4ada06e1dd9f189b88669",
      "/var/log/process/exec.log": "657594f8ba643928f5d3195ceb81abaf85db23ce47cdd0aa4e604c8831d71c48"
    }
  }
];
let passed=0,failed=0;
const test=(name,fn)=>{try{fn();passed++;}catch(e){failed++;console.error('FAIL',name,'\n'+e.message);}};
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const lines=s=>s.trimEnd().split('\n');
const cases=globalThis.LOG_LAB_CASES;
const originals=new Set(golden.map(c=>c.id));
const extras=cases.filter(c=>!originals.has(c.id));
test('exact 10 cases',()=>assert.equal(cases.length,10));
test('unique 10 case IDs',()=>assert.equal(new Set(cases.map(c=>c.id)).size,10));
test('104 total tasks',()=>assert.equal(cases.reduce((n,c)=>n+c.tasks.length,0),104));
test('exact 5 additional cases',()=>assert.equal(extras.length,5));
test('equivalent UTC, second and row-count answers are accepted in both sets of cases', () => {
  const {normalizeAnswer} = globalThis.LogroomPractice;
  const samples = [
    ['ssh', 'login-time', '2026-08-12 09:18:42', '2026-08-11 09:18:42'],
    ['egress', 'first-domain-time', '2026-08-12 11:15:02', '2026-08-12T11:15:02+09:00'],
    ['webauth', 'login-time', '2026-08-12 15:07:02', '2026-08-13 15:07:02'],
    ['webauth', 'revoke-time', '2026-08-12 15:09:20', '2026-08-12 15:09:21'],
    ['web', 'login-export-gap', '167 seconds', '167 bytes'],
    ['egress', 'mail-delay', '1.2 seconds', '12 seconds'],
    ['tamper', 'gap', '122 seconds', '122 minutes'],
    ['web', 'rows', '320行', '320バイト'],
    ['webauth', 'rows', '18行', '18バイト'],
  ];
  for (const [caseId, taskId, correct, incorrect] of samples) {
    const task = cases.find(c => c.id === caseId).tasks.find(t => t.id === taskId);
    const accepted = task.accepted.map(normalizeAnswer);
    assert.ok(accepted.includes(normalizeAnswer(correct)), caseId + ':' + taskId + ' should accept ' + correct);
    assert.ok(!accepted.includes(normalizeAnswer(incorrect)), caseId + ':' + taskId + ' should reject ' + incorrect);
  }
});
for(const old of golden){
 const c=cases.find(c=>c.id===old.id);
 test(c.id+' reviewed task order IDs and answers',()=>assert.deepEqual(c.tasks.map(t=>({id:t.id,answer:t.answer})),old.tasks));
 for(const [p,digest]of Object.entries(old.files))test(c.id+' reviewed fixture '+p,()=>assert.equal(hash(c.files[p]),digest));
 for(const [p,digest]of Object.entries(old.baseline))test(c.id+' reviewed normal fixture '+p,()=>assert.equal(hash(c.baselineFiles[p]),digest));
}
for(const c of extras){
 test(c.id+' 10 tasks',()=>assert.equal(c.tasks.length,10));
 test(c.id+' unique task IDs',()=>assert.equal(new Set(c.tasks.map(t=>t.id)).size,10));
 test(c.id+' baseline and attack metadata',()=>{assert(c.baselineFiles);assert(c.attack?.label);assert(c.attack?.summary);assert(c.logPaths.length);assert(c.initialCommand);});
 const snapshots=Object.fromEntries(Object.entries(c.baselineFiles).filter(([p])=>p.startsWith('/var/log/')).map(([p,s])=>['/baseline'+p,s]));
 let additions=0;
 for(const p of c.logPaths){
  test(c.id+' baseline integrity '+p,()=>{assert(p.startsWith('/var/log/'));assert.equal(typeof c.files[p],'string');assert.equal(typeof c.baselineFiles[p],'string');const b=lines(c.baselineFiles[p]),full=lines(c.files[p]);assert(b.length>0);if(c.id==='tamper'&&p==='/var/log/nginx/access.log'){assert.equal(b.length,20);assert.equal(full.length,2);assert(b.every(row=>!full.includes(row)));assert(c.briefing.some(s=>s.includes('消え')));}else{let pos=0;for(const row of b){while(pos<full.length&&full[pos]!==row)pos++;assert(pos<full.length,'baseline row not found in full: '+row);pos++;}}additions+=full.filter(row=>!b.includes(row)).length;});
  test(c.id+' normal diff0 and after diff1 '+p,()=>{const before=new LogLabShell({...c.baselineFiles,...snapshots}).run(`diff /baseline${p} ${p}`);assert.equal(before.code,0,JSON.stringify(before));assert.equal(before.stdout,'');assert.equal(before.stderr,'');const after=new LogLabShell({...c.files,...snapshots}).run(`diff -u /baseline${p} ${p}`);assert.equal(after.code,1,JSON.stringify(after));assert(after.stdout);assert.equal(after.stderr,'');});
 }
 test(c.id+' positive scenario additions',()=>assert(additions>0));
 const commands=[{label:'initial',command:c.initialCommand},...c.walkthrough.map((w,i)=>({label:'walkthrough '+i,command:w.command})),...c.tasks.flatMap(t=>t.hints.filter(h=>h.command).map((h,i)=>({label:'hint '+t.id+'/'+i,command:h.command})))];
 for(const {label,command}of commands)test(c.id+' executable '+label,()=>{const r=new LogLabShell({...c.files,...snapshots}).run(command);assert(r.code===0||(command.trim().startsWith('diff ')&&r.code===1),JSON.stringify({command,...r}));assert.equal(r.stderr,'');assert(r.stdout,'empty output: '+command);});
 for(const t of c.tasks)test(c.id+' exact evidence '+t.id,()=>{assert(t.accepted.includes(t.answer));assert(t.evidence.length);for(const e of t.evidence)assert.equal(c.files[e.path].split('\n')[e.line-1],e.quote);});
}
// Add independent event-derived answer maps for each of the five new cases below.
const kv=line=>Object.fromEntries([...line.matchAll(/([A-Za-z_][A-Za-z0-9_]*)=("(?:[^"\\]|\\.)*"|[^\s]+)/g)].map(m=>[m[1],m[2].startsWith('"')?JSON.parse(m[2]):m[2]]));
const A='/var/log/nginx/access.log',J='/var/log/app/audit.jsonl',T='/var/log/app/audit.log';
const events=c=>lines(c.files[J]).map(JSON.parse);
const nginx=s=>lines(s).map(line=>{const m=line.match(/^(\S+) - - \[([^\]]+)\] "(\S+) (\S+) HTTP\/[^"]+" (\d+) (\d+) .*request_id=(\S+)$/);assert(m,line);return {line,ip:m[1],time:m[2],method:m[3],path:m[4],status:+m[5],bytes:+m[6],id:m[7]};});
const timeOnly=s=>new Date(s).toISOString().slice(11,19);
const answers={};
{
 const c=extras.find(c=>c.id==='pathtraversal'),app=events(c).filter(e=>e.action==='file_read'&&!e.resolved_path.startsWith(e.allowed_root+'/')),access=nginx(c.files[A]),os=lines(c.files['/var/log/audit/file.log']).map(kv);
 const success=app.find(e=>e.result==='success'),read=os.find(e=>e.event==='read'&&e.request_id===success.request_id&&e.result==='success'),denied=app.find(e=>e.reason==='outside_root'),missing=app.find(e=>e.reason==='not_found');
 const request=access.find(e=>e.id===success.request_id),relative=new URL('https://lab.test'+request.path).searchParams.get('file');
 const canonical=require('node:path').posix.resolve(success.allowed_root,relative);
 test('pathtraversal decoded request canonical path matches OS',()=>{assert.equal(canonical,read.path);assert(!canonical.startsWith(success.allowed_root+'/'));assert.equal(read.path,success.resolved_path);assert.equal(+read.bytes,success.read_bytes);assert.equal(request.bytes,success.read_bytes);});
 answers.pathtraversal={source:success.src_ip,root:success.allowed_root,path:read.path,bytes:String(+read.bytes),'os-user':read.user,confirmed:read.request_id,blocked:denied.request_id,missing:os.find(e=>e.request_id===missing.request_id).result,'request-count':String(access.filter(e=>e.ip===success.src_ip).length),'read-count':String(os.filter(e=>e.event==='read'&&app.some(a=>a.request_id===e.request_id)&&e.result==='success').length)};
}
{
 const c=extras.find(c=>c.id==='webauth'),app=events(c),session=lines(c.files['/var/log/session/events.log']).map(line=>({...kv(line),timestamp:line.split(' ')[0]}));
 const login=app.find(e=>e.action==='login'&&e.result==='success'&&app.some(f=>f.action==='login'&&f.result==='failure'&&f.src_ip===e.src_ip)),attempts=app.filter(e=>e.action==='login'&&e.src_ip===login.src_ip),report=app.find(e=>e.action==='report_view'&&e.session_id===login.session_id),revoke=session.find(e=>e.event==='revoke'&&e.session_id===login.session_id);
 test('webauth issue/use/revoke all correspond',()=>{const issue=session.find(e=>e.event==='issue'&&e.session_id===login.session_id),use=session.find(e=>e.event==='validate'&&e.request_id===report.request_id),logout=app.find(e=>e.action==='logout'&&e.session_id===login.session_id);assert.equal(issue.actor,login.actor);assert.equal(issue.timestamp,login.timestamp);assert.equal(use.result,'success');assert.equal(use.session_id,login.session_id);assert.equal(logout.timestamp,revoke.timestamp);assert.equal(logout.revoked,true);});
 answers.webauth={source:login.src_ip,'failure-count':String(attempts.filter(e=>e.result==='failure').length),'name-count':String(new Set(attempts.map(e=>e.actor)).size),account:login.actor,'login-time':timeOnly(login.timestamp),session:login.session_id,resource:report.resource,rows:String(report.rows),mfa:String(login.mfa_used),'revoke-time':timeOnly(revoke.timestamp)};
}
{
 const c=extras.find(c=>c.id==='ssrf'),app=events(c).filter(e=>e.action==='url_fetch'&&e.src_ip===events(c).find(a=>a.reason==='destination_policy').src_ip),egress=lines(c.files['/var/log/egress/http.log']).map(kv);
 const success=app.find(e=>e.result==='success'),denied=app.find(e=>e.reason==='destination_policy'),flow=egress.filter(e=>e.request_id===success.request_id),final=flow.find(e=>e.result==='success'),redirect=flow.find(e=>e.result==='redirect');
 test('ssrf independent redirect and fetch prove final response',()=>{assert.equal(flow.length,2);assert.equal(redirect.location,success.final_url);assert.equal(new URL(success.final_url).hostname,final.host);assert.equal(+final.bytes,success.bytes);assert.equal(+final.status,200);assert.notEqual(final.src,success.src_ip);assert(!egress.some(e=>e.request_id===denied.request_id));});
 answers.ssrf={source:success.src_ip,blocked:denied.request_id,confirmed:success.request_id,'internal-ip':final.dst,'worker-ip':final.src,redirect:redirect.status,bytes:String(+final.bytes),'egress-count':String(egress.filter(e=>app.some(a=>a.request_id===e.request_id)).length),'success-count':String(app.filter(e=>e.result==='success').length),'final-url':success.final_url};
}
{
 const c=extras.find(c=>c.id==='upload'),app=events(c),artifact=lines(c.files['/var/log/audit/artifact.log']).map(kv),access=nginx(c.files[A]);
 const suspicious=app.find(e=>e.action==='upload'&&e.result==='stored'&&e.declared_type!==e.detected_type),stored=app.filter(e=>e.action==='upload'&&e.result==='stored'&&e.src_ip===suspicious.src_ip),denied=app.find(e=>e.reason==='extension_blocked'),created=artifact.find(e=>e.event==='create'&&e.file_id===suspicious.file_id),exec=artifact.find(e=>e.event==='exec'&&e.file_id===suspicious.file_id),exit=artifact.find(e=>e.event==='exit'&&e.pid===exec.pid);
 test('upload create/lookup/exec link without HTTP-only inference',()=>{const view=app.find(e=>e.action==='artifact_view'&&e.file_id===suspicious.file_id);assert.equal(created.path,suspicious.stored_path);assert.equal(+created.bytes,suspicious.bytes);assert.equal(exec.request_id,view.request_id);assert.notEqual(exec.request_id,suspicious.request_id);assert.equal(exit.status,'0');assert(!artifact.some(e=>e.event==='create'&&e.request_id===denied.request_id));});
 answers.upload={source:suspicious.src_ip,denied:denied.request_id,route:access.find(e=>e.id===suspicious.request_id).path,type:suspicious.detected_type,path:created.path,'file-id':suspicious.file_id,exe:exec.exe,user:exec.user,'stored-count':String(stored.length),'stored-bytes':String(stored.reduce((n,e)=>n+e.bytes,0))};
}
{
 const c=extras.find(c=>c.id==='tamper'),app=events(c),trunc=app.find(e=>e.action==='file_truncate'&&e.result==='success'),auth=lines(c.files['/var/log/auth.log']),login=auth.find(l=>l.includes('Accepted publickey for '+trunc.actor+' ')),active=nginx(c.files[trunc.path]),collector=nginx(c.files['/var/log/collector/nginx-access.log']);
 test('tamper independent byte sizes and collector conservation',()=>{assert.equal(trunc.old_size,Buffer.byteLength(c.baselineFiles[trunc.path]));assert.equal(trunc.new_size,0);assert(c.baselineFiles[trunc.path].split('\n').filter(Boolean).every(l=>collector.some(e=>e.line===l)));assert(active.every(e=>collector.some(x=>x.id===e.id&&x.line===e.line)));assert.equal(app.filter(e=>e.action==='file_append').at(-1).new_size,Buffer.byteLength(c.files[trunc.path]));assert(auth.some(l=>l.includes('sudo: '+trunc.actor+' :')&&kv(l).pid===String(trunc.ppid)&&l.includes('USER=root')));});
 answers.tamper={actor:trunc.actor,source:login.match(/ from (\S+) port/)[1],path:trunc.path,'old-size':String(Buffer.byteLength(c.baselineFiles[trunc.path])),'active-count':String(active.length),'collector-count':String(collector.length),euid:String(trunc.euid),pid:String(trunc.pid),serial:String(trunc.audit_serial),gap:String((Date.parse(trunc.timestamp)-Date.parse('2026-08-12T'+login.match(/^Aug 12 (\S+)/)[1]+'Z'))/1000)};
}
const attackMarker={pathtraversal:/req-path-30[123]|outside_root|\/etc\/app\/service.conf/,webauth:/req-wa-50[1-7]|sess-lab-42/,ssrf:/req-ssrf-40[123]|config\.internal\.test/,upload:/req-up-40[1-4]|f-70[12]|event=exec/,tamper:/local-480[123]|\bmaint\b|file_truncate/};
for(const c of extras){
 for(const t of c.tasks)test(c.id+' independently derived answer '+t.id,()=>{assert.equal(typeof answers[c.id][t.id],'string','missing independent derivation');assert.equal(t.answer,answers[c.id][t.id]);});
 test(c.id+' every independent answer has a task',()=>assert.equal(Object.keys(answers[c.id]).length,c.tasks.length));
 for(const p of c.logPaths)test(c.id+' baseline has no scenario attack '+p,()=>assert(!attackMarker[c.id].test(c.baselineFiles[p]),p));
 test(c.id+' JSON and text audit events agree',()=>{const json=events(c),text=lines(c.files[T]);assert.equal(json.length,text.length);for(let i=0;i<json.length;i++){const j=json[i],l=text[i];assert(l.startsWith(j.timestamp+' '+j.host+' '));for(const [k,v]of Object.entries(j)){if(['host','timestamp'].includes(k))continue;assert(l.includes(k+'='+v),'mismatched '+k+': '+l);}}});
 for(const p of c.logPaths)test(c.id+' full log chronological '+p,()=>{let times=[];for(const l of lines(c.files[p])){if(l[0]==='{')times.push(Date.parse(JSON.parse(l).timestamp));else if(/^\d{4}-\d\d-\d\dT/.test(l))times.push(Date.parse(l.split(' ')[0]));else if(/^Aug 12 /.test(l))times.push(Date.parse('2026-08-12T'+l.split(/\s+/)[2]+'Z'));else{const m=l.match(/\[(\d+)\/(\w+)\/(\d+):(\d\d:\d\d:\d\d) \+0000\]/);assert(m);times.push(Date.parse(`${m[1]} ${m[2]} ${m[3]} ${m[4]} GMT`));}}assert(times.every(Number.isFinite));for(let i=1;i<times.length;i++)assert(times[i]>=times[i-1],'timestamp order at line '+(i+1));});
}
console.log('V4 cases QA:',passed,'passed,',failed,'failed');if(failed)process.exitCode=1;
