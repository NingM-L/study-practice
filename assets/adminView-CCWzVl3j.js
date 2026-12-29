import{i as p,e as r}from"./index-ilxWV0Za.js";var g=(t=>(t[t.Border=-1]="Border",t[t.Data=0]="Data",t[t.Function=1]="Function",t[t.Position=2]="Position",t[t.Timing=3]="Timing",t[t.Alignment=4]="Alignment",t))(g||{});const q=[0,1],R=[1,0],B=[2,3],F=[3,2],j={L:q,M:R,Q:B,H:F},D=/^\d*$/,V=/^[A-Z0-9 $%*+./:-]*$/,M="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",A=1,C=40,z=3,Y=3,y=40,G=10,I=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],x=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]];class K{constructor(e,n,a,s){if(this.version=e,this.ecc=n,e<A||e>C)throw new RangeError("Version value out of range");if(s<-1||s>7)throw new RangeError("Mask value out of range");this.size=e*4+17;const i=Array.from({length:this.size}).fill(!1);for(let l=0;l<this.size;l++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();const o=this.addEccAndInterleave(a);if(this.drawCodewords(o),s===-1){let l=1e9;for(let d=0;d<8;d++){this.applyMask(d),this.drawFormatBits(d);const c=this.getPenaltyScore();c<l&&(s=d,l=c),this.applyMask(d)}}this.mask=s,this.applyMask(s),this.drawFormatBits(s)}size;mask;modules=[];types=[];getModule(e,n){return e>=0&&e<this.size&&n>=0&&n<this.size&&this.modules[n][e]}drawFunctionPatterns(){for(let a=0;a<this.size;a++)this.setFunctionModule(6,a,a%2===0,g.Timing),this.setFunctionModule(a,6,a%2===0,g.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const e=this.getAlignmentPatternPositions(),n=e.length;for(let a=0;a<n;a++)for(let s=0;s<n;s++)a===0&&s===0||a===0&&s===n-1||a===n-1&&s===0||this.drawAlignmentPattern(e[a],e[s]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){const n=this.ecc[1]<<3|e;let a=n;for(let i=0;i<10;i++)a=a<<1^(a>>>9)*1335;const s=(n<<10|a)^21522;for(let i=0;i<=5;i++)this.setFunctionModule(8,i,h(s,i));this.setFunctionModule(8,7,h(s,6)),this.setFunctionModule(8,8,h(s,7)),this.setFunctionModule(7,8,h(s,8));for(let i=9;i<15;i++)this.setFunctionModule(14-i,8,h(s,i));for(let i=0;i<8;i++)this.setFunctionModule(this.size-1-i,8,h(s,i));for(let i=8;i<15;i++)this.setFunctionModule(8,this.size-15+i,h(s,i));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let a=0;a<12;a++)e=e<<1^(e>>>11)*7973;const n=this.version<<12|e;for(let a=0;a<18;a++){const s=h(n,a),i=this.size-11+a%3,o=Math.floor(a/3);this.setFunctionModule(i,o,s),this.setFunctionModule(o,i,s)}}drawFinderPattern(e,n){for(let a=-4;a<=4;a++)for(let s=-4;s<=4;s++){const i=Math.max(Math.abs(s),Math.abs(a)),o=e+s,l=n+a;o>=0&&o<this.size&&l>=0&&l<this.size&&this.setFunctionModule(o,l,i!==2&&i!==4,g.Position)}}drawAlignmentPattern(e,n){for(let a=-2;a<=2;a++)for(let s=-2;s<=2;s++)this.setFunctionModule(e+s,n+a,Math.max(Math.abs(s),Math.abs(a))!==1,g.Alignment)}setFunctionModule(e,n,a,s=g.Function){this.modules[n][e]=a,this.types[n][e]=s}addEccAndInterleave(e){const n=this.version,a=this.ecc;if(e.length!==k(n,a))throw new RangeError("Invalid argument");const s=x[a[0]][n],i=I[a[0]][n],o=Math.floor(E(n)/8),l=s-o%s,d=Math.floor(o/s),c=[],b=nt(i);for(let m=0,v=0;m<s;m++){const $=e.slice(v,v+d-i+(m<l?0:1));v+=$.length;const L=at($,b);m<l&&$.push(0),c.push($.concat(L))}const u=[];for(let m=0;m<c[0].length;m++)c.forEach((v,$)=>{(m!==d-i||$>=l)&&u.push(v[m])});return u}drawCodewords(e){if(e.length!==Math.floor(E(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let a=this.size-1;a>=1;a-=2){a===6&&(a=5);for(let s=0;s<this.size;s++)for(let i=0;i<2;i++){const o=a-i,d=(a+1&2)===0?this.size-1-s:s;!this.types[d][o]&&n<e.length*8&&(this.modules[d][o]=h(e[n>>>3],7-(n&7)),n++)}}}applyMask(e){if(e<0||e>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let a=0;a<this.size;a++){let s;switch(e){case 0:s=(a+n)%2===0;break;case 1:s=n%2===0;break;case 2:s=a%3===0;break;case 3:s=(a+n)%3===0;break;case 4:s=(Math.floor(a/3)+Math.floor(n/2))%2===0;break;case 5:s=a*n%2+a*n%3===0;break;case 6:s=(a*n%2+a*n%3)%2===0;break;case 7:s=((a+n)%2+a*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][a]&&s&&(this.modules[n][a]=!this.modules[n][a])}}getPenaltyScore(){let e=0;for(let i=0;i<this.size;i++){let o=!1,l=0;const d=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[i][c]===o?(l++,l===5?e+=z:l>5&&e++):(this.finderPenaltyAddHistory(l,d),o||(e+=this.finderPenaltyCountPatterns(d)*y),o=this.modules[i][c],l=1);e+=this.finderPenaltyTerminateAndCount(o,l,d)*y}for(let i=0;i<this.size;i++){let o=!1,l=0;const d=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][i]===o?(l++,l===5?e+=z:l>5&&e++):(this.finderPenaltyAddHistory(l,d),o||(e+=this.finderPenaltyCountPatterns(d)*y),o=this.modules[c][i],l=1);e+=this.finderPenaltyTerminateAndCount(o,l,d)*y}for(let i=0;i<this.size-1;i++)for(let o=0;o<this.size-1;o++){const l=this.modules[i][o];l===this.modules[i][o+1]&&l===this.modules[i+1][o]&&l===this.modules[i+1][o+1]&&(e+=Y)}let n=0;for(const i of this.modules)n=i.reduce((o,l)=>o+(l?1:0),n);const a=this.size*this.size,s=Math.ceil(Math.abs(n*20-a*10)/a)-1;return e+=s*G,e}getAlignmentPatternPositions(){if(this.version===1)return[];{const e=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,a=[6];for(let s=this.size-7;a.length<e;s-=n)a.splice(1,0,s);return a}}finderPenaltyCountPatterns(e){const n=e[1],a=n>0&&e[2]===n&&e[3]===n*3&&e[4]===n&&e[5]===n;return(a&&e[0]>=n*4&&e[6]>=n?1:0)+(a&&e[6]>=n*4&&e[0]>=n?1:0)}finderPenaltyTerminateAndCount(e,n,a){return e&&(this.finderPenaltyAddHistory(n,a),n=0),n+=this.size,this.finderPenaltyAddHistory(n,a),this.finderPenaltyCountPatterns(a)}finderPenaltyAddHistory(e,n){n[0]===0&&(e+=this.size),n.pop(),n.unshift(e)}}function f(t,e,n){if(e<0||e>31||t>>>e)throw new RangeError("Value out of range");for(let a=e-1;a>=0;a--)n.push(t>>>a&1)}function h(t,e){return(t>>>e&1)!==0}class P{constructor(e,n,a){if(this.mode=e,this.numChars=n,this.bitData=a,n<0)throw new RangeError("Invalid argument");this.bitData=a.slice()}getData(){return this.bitData.slice()}}const H=[1,10,12,14],X=[2,9,11,13],W=[4,8,16,16];function N(t,e){return t[Math.floor((e+7)/17)+1]}function T(t){const e=[];for(const n of t)f(n,8,e);return new P(W,t.length,e)}function Z(t){if(!U(t))throw new RangeError("String contains non-numeric characters");const e=[];for(let n=0;n<t.length;){const a=Math.min(t.length-n,3);f(Number.parseInt(t.substring(n,n+a),10),a*3+1,e),n+=a}return new P(H,t.length,e)}function J(t){if(!O(t))throw new RangeError("String contains unencodable characters in alphanumeric mode");const e=[];let n;for(n=0;n+2<=t.length;n+=2){let a=M.indexOf(t.charAt(n))*45;a+=M.indexOf(t.charAt(n+1)),f(a,11,e)}return n<t.length&&f(M.indexOf(t.charAt(n)),6,e),new P(X,t.length,e)}function Q(t){return t===""?[]:U(t)?[Z(t)]:O(t)?[J(t)]:[T(et(t))]}function U(t){return D.test(t)}function O(t){return V.test(t)}function tt(t,e){let n=0;for(const a of t){const s=N(a.mode,e);if(a.numChars>=1<<s)return Number.POSITIVE_INFINITY;n+=4+s+a.bitData.length}return n}function et(t){t=encodeURI(t);const e=[];for(let n=0;n<t.length;n++)t.charAt(n)!=="%"?e.push(t.charCodeAt(n)):(e.push(Number.parseInt(t.substring(n+1,n+3),16)),n+=2);return e}function E(t){if(t<A||t>C)throw new RangeError("Version number out of range");let e=(16*t+128)*t+64;if(t>=2){const n=Math.floor(t/7)+2;e-=(25*n-10)*n-55,t>=7&&(e-=36)}return e}function k(t,e){return Math.floor(E(t)/8)-I[e[0]][t]*x[e[0]][t]}function nt(t){if(t<1||t>255)throw new RangeError("Degree out of range");const e=[];for(let a=0;a<t-1;a++)e.push(0);e.push(1);let n=1;for(let a=0;a<t;a++){for(let s=0;s<e.length;s++)e[s]=_(e[s],n),s+1<e.length&&(e[s]^=e[s+1]);n=_(n,2)}return e}function at(t,e){const n=e.map(a=>0);for(const a of t){const s=a^n.shift();n.push(0),e.forEach((i,o)=>n[o]^=_(i,s))}return n}function _(t,e){if(t>>>8||e>>>8)throw new RangeError("Byte out of range");let n=0;for(let a=7;a>=0;a--)n=n<<1^(n>>>7)*285,n^=(e>>>a&1)*t;return n}function it(t,e,n=1,a=40,s=-1,i=!0){if(!(A<=n&&n<=a&&a<=C)||s<-1||s>7)throw new RangeError("Invalid value");let o,l;for(o=n;;o++){const u=k(o,e)*8,m=tt(t,o);if(m<=u){l=m;break}if(o>=a)throw new RangeError("Data too long")}for(const u of[R,B,F])i&&l<=k(o,u)*8&&(e=u);const d=[];for(const u of t){f(u.mode[0],4,d),f(u.numChars,N(u.mode,o),d);for(const m of u.getData())d.push(m)}const c=k(o,e)*8;f(0,Math.min(4,c-d.length),d),f(0,(8-d.length%8)%8,d);for(let u=236;d.length<c;u^=253)f(u,8,d);const b=Array.from({length:Math.ceil(d.length/8)},()=>0);return d.forEach((u,m)=>b[m>>>3]|=u<<7-(m&7)),new K(o,e,b,s)}function st(t,e){const{ecc:n="L",boostEcc:a=!1,minVersion:s=1,maxVersion:i=40,maskPattern:o=-1,border:l=1}=e||{},d=typeof t=="string"?Q(t):Array.isArray(t)?[T(t)]:void 0;if(!d)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof t}`);const c=it(d,j[n],s,i,o,a),b=ot({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},l);return e?.invert&&(b.data=b.data.map(u=>u.map(m=>!m))),e?.onEncoded?.(b),b}function ot(t,e=1){if(!e)return t;const{size:n}=t,a=n+e*2;t.size=a,t.data.forEach(i=>{for(let o=0;o<e;o++)i.unshift(!1),i.push(!1)});for(let i=0;i<e;i++)t.data.unshift(Array.from({length:a},o=>!1)),t.data.push(Array.from({length:a},o=>!1));const s=g.Border;t.types.forEach(i=>{for(let o=0;o<e;o++)i.unshift(s),i.push(s)});for(let i=0;i<e;i++)t.types.unshift(Array.from({length:a},o=>s)),t.types.push(Array.from({length:a},o=>s));return t}function S(t){return t.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function lt(t,e={}){const n=st(t,e),{pixelSize:a=10,whiteColor:s="white",blackColor:i="black"}=e,o=n.size*a,l=n.size*a;let d=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${l} ${o}">`;const c=[];for(let b=0;b<n.size;b++)for(let u=0;u<n.size;u++){const m=u*a,v=b*a;n.data[b][u]&&c.push(`M${m},${v}h${a}v${a}h-${a}z`)}return d+=`<rect fill="${S(s)}" width="${l}" height="${o}"/>`,d+=`<path fill="${S(i)}" d="${c.join("")}"/>`,d+="</svg>",d}const dt={single:"单选",multi:"多选",judge:"判断",fill:"填空"},rt=[{value:"off",label:"关闭"},{value:"strict",label:"严格"},{value:"standard",label:"标准"},{value:"relaxed",label:"宽松"}],ct=[{value:"open",label:"自由注册"},{value:"invite_code",label:"邀请码"},{value:"closed",label:"暂停注册"}];function ut(t){if(!t)return"—";const e=new Date(t);if(Number.isNaN(e.getTime()))return"—";const n=String(e.getMonth()+1).padStart(2,"0"),a=String(e.getDate()).padStart(2,"0"),s=String(e.getHours()).padStart(2,"0"),i=String(e.getMinutes()).padStart(2,"0");return`${n}-${a} ${s}:${i}`}function w(t,e,n){return`
    <button
      type="button"
      role="switch"
      aria-checked="${t?"true":"false"}"
      aria-label="${r(e)}"
      class="admin-switch ${t?"is-on":""}"
      ${n}
    >
      <span class="admin-switch-thumb" aria-hidden="true"></span>
    </button>
  `}function mt(t){return t?`
    <div class="admin-kpi-grid">
      <div class="admin-kpi-card">
        <span class="admin-kpi-label">总用户</span>
        <strong class="admin-kpi-val">${t.totalUsers}</strong>
      </div>
      <div class="admin-kpi-card">
        <span class="admin-kpi-label">24h 活跃</span>
        <strong class="admin-kpi-val">${t.activeUsers24h}</strong>
      </div>
      <div class="admin-kpi-card">
        <span class="admin-kpi-label">24h 拉题</span>
        <strong class="admin-kpi-val">${t.questions24h}</strong>
      </div>
      <div class="admin-kpi-card ${t.blocked24h>0?"is-warn":""}">
        <span class="admin-kpi-label">24h 拦截</span>
        <strong class="admin-kpi-val">${t.blocked24h}</strong>
      </div>
      <div class="admin-kpi-card ${t.bannedUsers>0?"is-danger":""}">
        <span class="admin-kpi-label">封禁数</span>
        <strong class="admin-kpi-val">${t.bannedUsers}</strong>
      </div>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>科目状态</h3>
      </div>
      <div class="admin-course-pills">
        ${t.courseCounts.map(e=>`
          <div class="admin-course-stat">
            <span class="admin-course-name">${r(e.title)}</span>
            <span class="admin-mono">${e.enabledQuestions}/${e.totalQuestions}</span>
            <span class="admin-status-tag ${e.enabled?"is-ok":"is-off"}">${e.enabled?"已开启":"已停用"}</span>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>近期题库请求</h3>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>时间</th>
              <th>用户</th>
              <th>科目</th>
              <th>题数</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            ${t.recentLogs.length===0?'<tr><td colspan="5" class="admin-td-empty">暂无日志</td></tr>':t.recentLogs.map(e=>`
              <tr>
                <td data-label="时间" class="admin-mono">${ut(e.createdAt)}</td>
                <td data-label="用户" class="admin-mono">${r(e.email)}</td>
                <td data-label="科目">${r(e.courseKey||"—")}</td>
                <td data-label="题数" class="admin-mono">${e.questionCount}</td>
                <td data-label="状态">
                  <span class="admin-status-tag ${e.blocked?"is-danger":"is-ok"}">
                    ${e.blocked?r(e.blockReason||"已拦截"):"正常"}
                  </span>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `:'<div class="admin-empty">正在读取运行数据…</div>'}function bt(t){const e=t.bankTree;if(!e)return'<div class="admin-empty">正在读取题库结构…</div>';const n=e.courses.find(i=>i.course_key===t.bankCourseKey),a=t.bankSearch.trim().toLowerCase(),s=e.questions.filter(i=>!(t.bankChapterFilter!=="all"&&i.chapter_id!==t.bankChapterFilter||a&&!i.stem.toLowerCase().includes(a)&&!i.question_id.toLowerCase().includes(a)));return`
    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>科目开关</h3>
      </div>
      <div class="admin-toggle-list">
        ${e.courses.map(i=>`
          <div class="admin-toggle-row">
            <button
              type="button"
              class="admin-course-select ${i.course_key===t.bankCourseKey?"is-active":""}"
              data-admin-bank-course="${r(i.course_key)}"
            >
              <span>${r(i.title)}</span>
              <span class="admin-status-tag ${i.enabled?"is-ok":"is-off"}">${i.enabled?"开启":"停用"}</span>
            </button>
            ${w(i.enabled,`${i.title}总开关`,`data-admin-toggle-course="${r(i.course_key)}" data-next-enabled="${!i.enabled}"`)}
          </div>
        `).join("")}
      </div>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>${r(n?.title??"")}章节开关</h3>
      </div>
      <div class="admin-chapter-grid">
        ${e.chapters.map(i=>`
          <div class="admin-chapter-item">
            <button
              type="button"
              class="admin-chapter-link ${t.bankChapterFilter===i.chapter_id?"is-active":""}"
              data-admin-chapter-filter="${r(i.chapter_id)}"
            >
              <span class="admin-mono">${r(i.chapter_id)}</span>
              <span class="admin-chapter-name">${r(i.title)}</span>
            </button>
            ${w(i.enabled,`${i.title}开关`,`data-admin-toggle-chapter="${r(i.chapter_id)}" data-course-key="${r(i.course_key)}" data-next-enabled="${!i.enabled}"`)}
          </div>
        `).join("")}
      </div>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>题目开关 <span class="admin-mono">(${s.length})</span></h3>
        <div class="admin-inline-actions">
          <button type="button" class="btn btn-outline btn-xs" data-admin-batch-enable="true">全部开启</button>
          <button type="button" class="btn btn-outline btn-xs" data-admin-batch-enable="false">全部停用</button>
        </div>
      </div>

      <div class="admin-filter-bar">
        <select class="admin-select" id="admin-chapter-select" aria-label="筛选章节">
          <option value="all" ${t.bankChapterFilter==="all"?"selected":""}>全部章节</option>
          ${e.chapters.map(i=>`<option value="${r(i.chapter_id)}" ${t.bankChapterFilter===i.chapter_id?"selected":""}>${r(i.chapter_id)} ${r(i.title)}</option>`).join("")}
        </select>
        <input
          type="search"
          id="admin-question-search"
          class="admin-input"
          placeholder="搜索题号或题干关键词"
          value="${r(t.bankSearch)}"
        />
      </div>

      <div class="admin-question-list">
        ${s.length===0?'<div class="admin-empty">无匹配题目</div>':s.slice(0,120).map(i=>`
          <div class="admin-question-row ${i.enabled?"":"is-disabled"}">
            <div class="admin-q-meta">
              <span class="admin-mono">${r(i.question_id)}</span>
              <span class="admin-q-type">${r(dt[i.q_type]||i.q_type)}</span>
            </div>
            <div class="admin-q-stem">${r(i.stem)}</div>
            ${w(i.enabled,`题目${i.question_id}开关`,`data-admin-toggle-question="${r(i.question_id)}" data-next-enabled="${!i.enabled}"`)}
          </div>
        `).join("")}
        ${s.length>120?'<div class="admin-more-hint">仅展示前 120 题，请按章节或关键词筛选</div>':""}
      </div>
    </div>
  `}function ht(t){const e=t.watermarkResult;return`
    <div class="admin-panel-block">
      <div class="admin-block-head">
        <div class="admin-head-title">
          <h3>零宽水印溯源</h3>
          <button
            type="button"
            class="admin-tip-btn"
            title="粘贴疑似泄露的题干文本，系统会自动提取隐形零宽字符并定位对应账号"
            aria-label="水印溯源说明"
          >${p("question",15)}</button>
        </div>
      </div>
      <div class="admin-wm-form">
        <textarea
          id="admin-wm-input"
          class="admin-textarea"
          rows="2"
          placeholder="粘贴疑似流出的题干文本"
        >${r(t.watermarkInput)}</textarea>
        <button type="button" class="btn btn-primary btn-sm" id="admin-wm-lookup-btn">溯源</button>
      </div>
      ${e?e.found?`<div class="admin-wm-result is-found">
                <span class="admin-status-tag is-danger">命中账号</span>
                <span class="admin-mono">${r(e.email||"")}</span>
                <span class="admin-mono">#${e.watermarkCode}</span>
                <span class="admin-mono">风险 ${e.riskScore??0}</span>
              </div>`:'<div class="admin-wm-result is-miss">未检测到有效用户水印</div>':""}
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>风控名单 <span class="admin-mono">(${t.securityUsers.length})</span></h3>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>账号</th>
              <th>水印码</th>
              <th>24h 题量</th>
              <th>风险分</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${t.securityUsers.length===0?'<tr><td colspan="6" class="admin-td-empty">暂无风控记录</td></tr>':t.securityUsers.map(n=>{const a=!!(n.cooldownUntil&&new Date(n.cooldownUntil).getTime()>Date.now()),s=n.isBanned?"已封禁":a?"冷却中":"正常",i=n.isBanned?"is-danger":a?"is-warn":"is-ok";return`
                <tr>
                  <td data-label="账号" class="admin-mono">${r(n.email)}</td>
                  <td data-label="水印码" class="admin-mono">#${n.watermarkCode}</td>
                  <td data-label="24h 题量" class="admin-mono">${n.q24h} (${n.blocked24h}拦)</td>
                  <td data-label="风险分" class="admin-mono">${n.riskScore}</td>
                  <td data-label="状态"><span class="admin-status-tag ${i}">${s}</span></td>
                  <td data-label="操作" class="admin-td-actions">
                    ${n.isBanned?`<button type="button" class="btn btn-outline btn-xs" data-admin-user-op="unban" data-target-user="${r(n.userId)}">解封</button>`:`<button type="button" class="btn btn-outline btn-xs is-danger-btn" data-admin-open-ban="${r(n.userId)}">封禁</button>`}
                    ${a||n.riskScore>0?`<button type="button" class="btn btn-outline btn-xs" data-admin-user-op="clear_cooldown" data-target-user="${r(n.userId)}">清冷却</button>`:""}
                  </td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <div class="admin-head-title">
          <h3>验证器管理</h3>
          <button
            type="button"
            class="admin-tip-btn"
            title="更换手机或重装验证器时，可输入当前口令重置并重新扫码绑定"
            aria-label="验证器管理说明"
          >${p("question",15)}</button>
        </div>
        <button type="button" class="btn btn-outline btn-xs" id="admin-totp-reset-open-btn">重置绑定</button>
      </div>
    </div>
  `}function ft(t){return t?`
    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>站点公告</h3>
        ${w(t.announcement_enabled,"公告开关",`id="admin-site-ann-switch" data-next-enabled="${!t.announcement_enabled}"`)}
      </div>
      <textarea
        id="admin-site-ann-text"
        class="admin-textarea"
        rows="2"
        placeholder="公告内容"
      >${r(t.announcement_text||"")}</textarea>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>注册策略</h3>
      </div>
      <div class="admin-seg-row" role="radiogroup" aria-label="注册策略">
        ${ct.map(e=>`
          <button
            type="button"
            class="admin-seg-btn ${t.registration_mode===e.value?"is-active":""}"
            data-admin-reg-mode="${e.value}"
          >${e.label}</button>
        `).join("")}
      </div>
      ${t.registration_mode==="invite_code"?`<div class="admin-field-row">
              <label for="admin-invite-code" class="admin-field-label">邀请码</label>
              <input
                type="text"
                id="admin-invite-code"
                class="admin-input"
                value="${r(t.invite_code||"")}"
                placeholder="输入邀请码"
              />
            </div>`:""}
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <div class="admin-head-title">
          <h3>防爬限流档位</h3>
          <button
            type="button"
            class="admin-tip-btn"
            title="关闭：停用题库限流、爬虫拦截与自动冷却/封禁；严格：每分钟 6 次 / 120 题；标准：每分钟 12 次 / 240 题；宽松：每分钟 24 次 / 480 题"
            aria-label="限流档位说明"
          >${p("question",15)}</button>
        </div>
      </div>
      <div class="admin-seg-row" role="radiogroup" aria-label="防爬限流档位">
        ${rt.map(e=>`
          <button
            type="button"
            class="admin-seg-btn ${t.rate_limit_level===e.value?"is-active":""}"
            data-admin-rate-level="${e.value}"
          >${e.label}</button>
        `).join("")}
      </div>
    </div>

    <div class="admin-save-bar">
      <button type="button" class="btn btn-primary" id="admin-save-site-btn">保存配置</button>
    </div>
  `:'<div class="admin-empty">正在读取站点配置…</div>'}function pt(t,e){if(t.status==="checking")return e?`
        <div class="admin-panel-block admin-mfa-card">
          <div class="admin-empty">校验未完成，请重试</div>
          <div class="admin-dialog-actions">
            <button type="button" class="btn btn-primary btn-sm" id="admin-mfa-retry-btn">重新校验</button>
          </div>
        </div>
      `:'<div class="admin-panel-block admin-mfa-card"><div class="admin-empty">校验安全状态…</div></div>';if(t.status==="enroll"){const n=t.enrollUri?lt(t.enrollUri,{whiteColor:"#f8fafc",blackColor:"#0f172a",border:2}):"";return`
      <div class="admin-panel-block admin-mfa-card">
        <div class="admin-block-head">
          <div class="admin-head-title">
            ${p("shieldCheck",18)}
            <h3>绑定验证器</h3>
            <button
              type="button"
              class="admin-tip-btn"
              title="使用 Google / Microsoft / 1Password 等验证器扫码或输入密钥"
              aria-label="绑定验证器说明"
            >${p("question",15)}</button>
          </div>
        </div>
        ${n?`<div class="admin-qr-box" aria-label="验证器二维码">${n}</div>`:""}
        ${t.enrollSecret?`<div class="admin-secret-row">
                <code class="admin-mono admin-secret-code">${r(t.enrollSecret)}</code>
                <button type="button" class="btn btn-outline btn-xs" id="admin-copy-secret-btn">复制密钥</button>
              </div>`:""}
        <div class="admin-mfa-form">
          <input
            type="text"
            id="admin-totp-code"
            class="admin-input admin-totp-input"
            inputmode="numeric"
            pattern="[0-9]*"
            maxlength="6"
            autocomplete="one-time-code"
            placeholder="输入 6 位动态口令"
            value="${r(t.codeInput)}"
          />
          <button type="button" class="btn btn-primary" id="admin-totp-submit-btn" ${t.submitting?"disabled":""}>
            ${t.submitting?"校验中":"完成绑定"}
          </button>
        </div>
      </div>
    `}return`
    <div class="admin-panel-block admin-mfa-card">
      <div class="admin-block-head">
        <div class="admin-head-title">
          ${p("shieldCheck",18)}
          <h3>验证器口令</h3>
          <button
            type="button"
            class="admin-tip-btn"
            title="输入验证器当前显示的 6 位动态口令，单次会话 12 小时内有效"
            aria-label="验证器口令说明"
          >${p("question",15)}</button>
        </div>
      </div>
      <div class="admin-mfa-form">
        <input
          type="text"
          id="admin-totp-code"
          class="admin-input admin-totp-input"
          inputmode="numeric"
          pattern="[0-9]*"
          maxlength="6"
          autocomplete="one-time-code"
          placeholder="输入 6 位动态口令"
          value="${r(t.codeInput)}"
        />
        <button type="button" class="btn btn-primary" id="admin-totp-submit-btn" ${t.submitting?"disabled":""}>
          ${t.submitting?"校验中":"解锁"}
        </button>
      </div>
    </div>
  `}function gt(t){const e=[{key:"overview",label:"概览"},{key:"bank",label:"题库开关"},{key:"security",label:"防爬安全"},{key:"site",label:"站点运营"}],n=t.pendingBanUser,a=t.mfa.status==="verified";return`
    <section class="view admin-view">
      <header class="admin-header">
        <div class="admin-header-left">
          <button type="button" class="btn btn-outline btn-sm" id="admin-back-btn">
            ${p("arrowLeft",15)}
            <span>返回</span>
          </button>
          <div class="admin-title-wrap">
            <h2>管理后台</h2>
          </div>
        </div>
        <div class="admin-inline-actions">
          ${a?`<button type="button" class="btn btn-outline btn-sm" id="admin-lock-btn">锁定</button>
                 <button type="button" class="btn btn-outline btn-sm" id="admin-refresh-btn" ${t.loading?"disabled":""}>
                   ${p("rotateCcw",14)}
                   <span>${t.loading?"加载中":"刷新"}</span>
                 </button>`:""}
        </div>
      </header>

      ${t.error?`<div class="alert alert-error">${r(t.error)}</div>`:""}
      ${t.notice?`<div class="alert alert-success">${r(t.notice)}</div>`:""}

      ${a?`
        <div class="admin-tablist" role="tablist" aria-label="管理后台模块">
          ${e.map(s=>`
            <button
              type="button"
              role="tab"
              id="admin-tab-${s.key}"
              aria-selected="${t.activeTab===s.key?"true":"false"}"
              aria-controls="admin-panel-${s.key}"
              class="admin-tab ${t.activeTab===s.key?"is-active":""}"
              data-admin-tab="${s.key}"
            >${s.label}</button>
          `).join("")}
        </div>

        <div
          class="admin-tabpanel"
          role="tabpanel"
          id="admin-panel-${t.activeTab}"
          aria-labelledby="admin-tab-${t.activeTab}"
        >
          ${t.activeTab==="overview"?mt(t.overview):t.activeTab==="bank"?bt(t):t.activeTab==="security"?ht(t):ft(t.siteSettings)}
        </div>

        <dialog id="admin-ban-dialog" class="admin-dialog" aria-labelledby="admin-ban-title">
          <div class="admin-dialog-box">
            <h3 id="admin-ban-title">确认封禁账号</h3>
            <p class="admin-dialog-target admin-mono">${n?r(n.email):""}</p>
            <input
              type="text"
              id="admin-ban-reason-input"
              class="admin-input"
              value="异常采集触发人工封禁"
              placeholder="封禁原因"
            />
            <div class="admin-dialog-actions">
              <button type="button" class="btn btn-outline btn-sm" id="admin-ban-cancel-btn">取消</button>
              <button type="button" class="btn btn-primary btn-sm is-danger-solid" id="admin-ban-confirm-btn">确认封禁</button>
            </div>
          </div>
        </dialog>

        <dialog id="admin-totp-reset-dialog" class="admin-dialog" aria-labelledby="admin-totp-reset-title">
          <div class="admin-dialog-box">
            <h3 id="admin-totp-reset-title">重置验证器</h3>
            <input
              type="text"
              id="admin-totp-reset-code"
              class="admin-input admin-totp-input"
              inputmode="numeric"
              pattern="[0-9]*"
              maxlength="6"
              autocomplete="one-time-code"
              placeholder="输入当前 6 位动态口令"
            />
            <div class="admin-dialog-actions">
              <button type="button" class="btn btn-outline btn-sm" id="admin-totp-reset-cancel-btn">取消</button>
              <button type="button" class="btn btn-primary btn-sm is-danger-solid" id="admin-totp-reset-confirm-btn">确认重置</button>
            </div>
          </div>
        </dialog>
      `:pt(t.mfa,t.error)}
    </section>
  `}export{gt as renderAdminView};
