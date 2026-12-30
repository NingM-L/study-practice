import{i as o,e as i,r as u}from"./index-CpytcbAU.js";const v={single:"单选",multi:"多选",judge:"判断",fill:"填空"},m={xigai:"习概",maogai:"毛概"},p={mock_exam:"模拟考试",community_hard:"全站易错",all_random:"全库随机",stats:"学习统计",memorize:"背题模式",wrong_book:"错题重刷"},h=[{value:"off",label:"关闭"},{value:"strict",label:"严格"},{value:"standard",label:"标准"},{value:"relaxed",label:"宽松"}],$=[{value:"open",label:"自由注册"},{value:"invite_code",label:"邀请码"},{value:"closed",label:"暂停注册"}];function r(a){if(!a)return"—";const t=new Date(a);if(Number.isNaN(t.getTime()))return"—";const e=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),l=String(t.getHours()).padStart(2,"0"),d=String(t.getMinutes()).padStart(2,"0");return`${e}-${s} ${l}:${d}`}function c(a,t,e){return`
    <button
      type="button"
      role="switch"
      aria-checked="${a?"true":"false"}"
      aria-label="${i(t)}"
      class="admin-switch ${a?"is-on":""}"
      ${e}
    >
      <span class="admin-switch-thumb" aria-hidden="true"></span>
    </button>
  `}function k(a){return a?`
    <div class="admin-kpi-grid">
      <div class="admin-kpi-card is-primary">
        <span class="admin-kpi-label">总用户</span>
        <strong class="admin-kpi-val">${a.totalUsers}</strong>
      </div>
      <div class="admin-kpi-card">
        <span class="admin-kpi-label">24h 活跃</span>
        <strong class="admin-kpi-val">${a.activeUsers24h}</strong>
      </div>
      <div class="admin-kpi-card">
        <span class="admin-kpi-label">24h 拉题</span>
        <strong class="admin-kpi-val">${a.questions24h}</strong>
      </div>
      <div class="admin-kpi-card ${a.blocked24h>0?"is-warn":""}">
        <span class="admin-kpi-label">24h 拦截</span>
        <strong class="admin-kpi-val">${a.blocked24h}</strong>
      </div>
      <div class="admin-kpi-card ${a.bannedUsers>0?"is-danger":""}">
        <span class="admin-kpi-label">封禁数</span>
        <strong class="admin-kpi-val">${a.bannedUsers}</strong>
      </div>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>科目状态</h3>
      </div>
      <div class="admin-course-pills">
        ${a.courseCounts.map(t=>`
          <div class="admin-course-stat">
            <div class="admin-course-stat-left">
              <span class="admin-course-name">${i(t.title)}</span>
              <span class="admin-mono admin-course-count">${t.enabledQuestions}/${t.totalQuestions} 题</span>
            </div>
            <span class="admin-status-tag ${t.enabled?"is-ok":"is-off"}">${t.enabled?"已开启":"已停用"}</span>
          </div>
        `).join("")}
      </div>
    </div>

    ${a.featureStats.length>0?`
    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>功能入口统计</h3>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>科目</th>
              <th>功能</th>
              <th class="is-num">人数</th>
              <th class="is-num">进入次数</th>
            </tr>
          </thead>
          <tbody>
            ${a.featureStats.map(t=>`
              <tr>
                <td data-label="科目">${i(m[t.course_key]||t.course_key)}</td>
                <td data-label="功能">${i(p[t.feature_key]||t.feature_key)}</td>
                <td data-label="人数" class="admin-mono is-num">${t.user_count}</td>
                <td data-label="进入次数" class="admin-mono is-num">${t.enter_count}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
    `:""}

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
              <th class="is-num">题数</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            ${a.recentLogs.length===0?'<tr><td colspan="5" class="admin-td-empty">暂无日志</td></tr>':a.recentLogs.map(t=>`
              <tr>
                <td data-label="时间" class="admin-mono admin-muted-cell">${r(t.createdAt)}</td>
                <td data-label="用户" class="admin-mono">${i(t.email)}</td>
                <td data-label="科目">${i(t.courseKey&&m[t.courseKey]||t.courseKey||"—")}</td>
                <td data-label="题数" class="admin-mono is-num">${t.questionCount}</td>
                <td data-label="状态">
                  <span class="admin-status-tag ${t.blocked?"is-danger":"is-ok"}">
                    ${t.blocked?i(t.blockReason||"已拦截"):"正常"}
                  </span>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `:'<div class="admin-empty">正在读取运行数据…</div>'}function y(a){const t=a.bankTree;if(!t)return'<div class="admin-empty">正在读取题库结构…</div>';const e=t.courses.find(n=>n.course_key===a.bankCourseKey),s=t.courses.filter(n=>n.enabled).length,l=a.bankSearch.trim().toLowerCase(),d=t.questions.filter(n=>!(a.bankChapterFilter!=="all"&&n.chapter_id!==a.bankChapterFilter||l&&!n.stem.toLowerCase().includes(l)&&!n.question_id.toLowerCase().includes(l)));return`
    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>科目开关</h3>
      </div>
      <div class="admin-toggle-list">
        ${t.courses.map(n=>{const b=n.enabled&&s<=1;return`
          <div class="admin-toggle-row">
            <button
              type="button"
              class="admin-course-select ${n.course_key===a.bankCourseKey?"is-active":""}"
              data-admin-bank-course="${i(n.course_key)}"
            >
              <span>${i(n.title)}</span>
              <span class="admin-status-tag ${n.enabled?"is-ok":"is-off"}">${n.enabled?"开启":"停用"}</span>
            </button>
            ${c(n.enabled,b?`${n.title}总开关（至少保留一个开启的科目）`:`${n.title}总开关`,`data-admin-toggle-course="${i(n.course_key)}" data-next-enabled="${!n.enabled}"${b?' disabled aria-disabled="true" title="至少保留一个开启的科目"':""}`)}
          </div>
        `}).join("")}
      </div>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>${i(e?.title??"")}章节开关</h3>
      </div>
      <div class="admin-chapter-grid">
        ${t.chapters.map(n=>`
          <div class="admin-chapter-item">
            <button
              type="button"
              class="admin-chapter-link ${a.bankChapterFilter===n.chapter_id?"is-active":""}"
              data-admin-chapter-filter="${i(n.chapter_id)}"
            >
              <span class="admin-mono">${i(n.chapter_id)}</span>
              <span class="admin-chapter-name">${i(n.title)}</span>
            </button>
            ${c(n.enabled,`${n.title}开关`,`data-admin-toggle-chapter="${i(n.chapter_id)}" data-course-key="${i(n.course_key)}" data-next-enabled="${!n.enabled}"`)}
          </div>
        `).join("")}
      </div>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>题目开关 <span class="admin-mono">(${d.length})</span></h3>
        <div class="admin-inline-actions">
          <button type="button" class="btn btn-outline btn-xs" data-admin-batch-enable="true">全部开启</button>
          <button type="button" class="btn btn-outline btn-xs" data-admin-batch-enable="false">全部停用</button>
        </div>
      </div>

      <div class="admin-filter-bar">
        <select class="admin-select" id="admin-chapter-select" aria-label="筛选章节">
          <option value="all" ${a.bankChapterFilter==="all"?"selected":""}>全部章节</option>
          ${t.chapters.map(n=>`<option value="${i(n.chapter_id)}" ${a.bankChapterFilter===n.chapter_id?"selected":""}>${i(n.chapter_id)} ${i(n.title)}</option>`).join("")}
        </select>
        <input
          type="search"
          id="admin-question-search"
          class="admin-input"
          placeholder="搜索题号或题干关键词"
          value="${i(a.bankSearch)}"
        />
      </div>

      <div class="admin-question-list">
        ${d.length===0?'<div class="admin-empty">无匹配题目</div>':d.slice(0,120).map(n=>`
          <div class="admin-question-row ${n.enabled?"":"is-disabled"}">
            <div class="admin-q-meta">
              <span class="admin-mono">${i(n.question_id)}</span>
              <span class="admin-q-type">${i(v[n.q_type]||n.q_type)}</span>
            </div>
            <div class="admin-q-stem">${i(n.stem)}</div>
            ${c(n.enabled,`题目${n.question_id}开关`,`data-admin-toggle-question="${i(n.question_id)}" data-next-enabled="${!n.enabled}"`)}
          </div>
        `).join("")}
        ${d.length>120?'<div class="admin-more-hint">仅展示前 120 题，请按章节或关键词筛选</div>':""}
      </div>
    </div>
  `}function g(a){const t=a.watermarkResult;return`
    <div class="admin-panel-block">
      <div class="admin-block-head">
        <div class="admin-head-title">
          <h3>零宽水印溯源</h3>
          <button
            type="button"
            class="admin-tip-btn"
            title="粘贴疑似泄露的题干文本，系统会自动提取隐形零宽字符并定位对应账号"
            aria-label="水印溯源说明"
          >${o("question",15)}</button>
        </div>
      </div>
      <div class="admin-wm-form">
        <textarea
          id="admin-wm-input"
          class="admin-textarea"
          rows="2"
          placeholder="粘贴疑似流出的题干文本"
        >${i(a.watermarkInput)}</textarea>
        <button type="button" class="btn btn-primary btn-sm" id="admin-wm-lookup-btn">溯源</button>
      </div>
      ${t?t.found?`<div class="admin-wm-result is-found">
                <span class="admin-status-tag is-danger">命中账号</span>
                <span class="admin-mono">${i(t.email||"")}</span>
                <span class="admin-mono">#${t.watermarkCode}</span>
                <span class="admin-mono">风险 ${t.riskScore??0}</span>
              </div>`:'<div class="admin-wm-result is-miss">未检测到有效用户水印</div>':""}
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>风控名单 <span class="admin-mono">(${a.securityUsers.length})</span></h3>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>账号</th>
              <th>水印码</th>
              <th class="is-num">24h 题量</th>
              <th class="is-num">风险分</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${a.securityUsers.length===0?'<tr><td colspan="6" class="admin-td-empty">暂无风控记录</td></tr>':a.securityUsers.map(e=>{const s=!!(e.cooldownUntil&&new Date(e.cooldownUntil).getTime()>Date.now()),l=e.isBanned?"已封禁":s?"冷却中":"正常",d=e.isBanned?"is-danger":s?"is-warn":"is-ok";return`
                <tr>
                  <td data-label="账号" class="admin-mono">${i(e.email)}</td>
                  <td data-label="水印码" class="admin-mono admin-muted-cell">#${e.watermarkCode}</td>
                  <td data-label="24h 题量" class="admin-mono is-num">${e.q24h}${e.blocked24h>0?` <span class="admin-inline-warn">(${e.blocked24h}拦)</span>`:""}</td>
                  <td data-label="风险分" class="admin-mono is-num">${e.riskScore}</td>
                  <td data-label="状态"><span class="admin-status-tag ${d}">${l}</span></td>
                  <td data-label="操作" class="admin-td-actions">
                    ${e.isBanned?`<button type="button" class="btn btn-outline btn-xs" data-admin-user-op="unban" data-target-user="${i(e.userId)}">解封</button>`:`<button type="button" class="btn btn-outline btn-xs is-danger-btn" data-admin-open-ban="${i(e.userId)}">封禁</button>`}
                    ${s||e.riskScore>0?`<button type="button" class="btn btn-outline btn-xs" data-admin-user-op="clear_cooldown" data-target-user="${i(e.userId)}">清冷却</button>`:""}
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
          >${o("question",15)}</button>
        </div>
        <button type="button" class="btn btn-outline btn-xs" id="admin-totp-reset-open-btn">重置绑定</button>
      </div>
    </div>
  `}const f=[{value:"info",label:"公告"},{value:"warn",label:"提醒"},{value:"ok",label:"更新"}],_={unread:"未读",read:"已读",adopted:"已采纳"};function w(a){if(!a)return'<div class="admin-empty">正在读取站点配置…</div>';const t=a.announcement_tone==="warn"||a.announcement_tone==="ok"?a.announcement_tone:"info";return`
    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>站点公告</h3>
        ${c(a.announcement_enabled,"公告开关",`id="admin-site-ann-switch" data-next-enabled="${!a.announcement_enabled}"`)}
      </div>
      <div class="admin-toggle-row">
        <span class="admin-field-label">开屏弹窗</span>
        ${c(!!a.announcement_splash_enabled,"开屏弹窗",`id="admin-site-ann-splash-switch" data-next-enabled="${!a.announcement_splash_enabled}"`)}
      </div>
      <div class="admin-seg-row" role="radiogroup" aria-label="公告语义色">
        ${f.map(e=>`
          <button
            type="button"
            class="admin-seg-btn ${t===e.value?"is-active":""}"
            data-admin-ann-tone="${e.value}"
          >${e.label}</button>
        `).join("")}
      </div>
      <textarea
        id="admin-site-ann-text"
        class="admin-textarea"
        rows="2"
        placeholder="公告内容"
      >${i(a.announcement_text||"")}</textarea>
      <div class="admin-panel-actions">
        <button type="button" class="btn btn-primary btn-sm" id="admin-save-ann-btn">保存公告</button>
      </div>
    </div>

    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>注册策略</h3>
      </div>
      <div class="admin-seg-row" role="radiogroup" aria-label="注册策略">
        ${$.map(e=>`
          <button
            type="button"
            class="admin-seg-btn ${a.registration_mode===e.value?"is-active":""}"
            data-admin-reg-mode="${e.value}"
          >${e.label}</button>
        `).join("")}
      </div>
      ${a.registration_mode==="invite_code"?`<div class="admin-field-row">
              <label for="admin-invite-code" class="admin-field-label">邀请码</label>
              <input
                type="text"
                id="admin-invite-code"
                class="admin-input"
                value="${i(a.invite_code||"")}"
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
          >${o("question",15)}</button>
        </div>
      </div>
      <div class="admin-seg-row" role="radiogroup" aria-label="防爬限流档位">
        ${h.map(e=>`
          <button
            type="button"
            class="admin-seg-btn ${a.rate_limit_level===e.value?"is-active":""}"
            data-admin-rate-level="${e.value}"
          >${e.label}</button>
        `).join("")}
      </div>
    </div>

    <div class="admin-save-bar">
      <button type="button" class="btn btn-primary" id="admin-save-site-btn">保存配置</button>
    </div>
  `}function x(a,t){if(a.status==="checking")return t?`
        <div class="admin-panel-block admin-mfa-card">
          <div class="admin-empty">校验未完成，请重试</div>
          <div class="admin-dialog-actions">
            <button type="button" class="btn btn-primary btn-sm" id="admin-mfa-retry-btn">重新校验</button>
          </div>
        </div>
      `:'<div class="admin-panel-block admin-mfa-card"><div class="admin-empty">校验安全状态…</div></div>';if(a.status==="enroll"){const e=a.enrollUri?u(a.enrollUri,{whiteColor:"#f8fafc",blackColor:"#0f172a",border:2}):"";return`
      <div class="admin-panel-block admin-mfa-card">
        <div class="admin-block-head">
          <div class="admin-head-title">
            ${o("shieldCheck",18)}
            <h3>绑定验证器</h3>
            <button
              type="button"
              class="admin-tip-btn"
              title="使用 Google / Microsoft / 1Password 等验证器扫码或输入密钥"
              aria-label="绑定验证器说明"
            >${o("question",15)}</button>
          </div>
        </div>
        ${e?`<div class="admin-qr-box" aria-label="验证器二维码">${e}</div>`:""}
        ${a.enrollSecret?`<div class="admin-secret-row">
                <code class="admin-mono admin-secret-code">${i(a.enrollSecret)}</code>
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
            value="${i(a.codeInput)}"
          />
          <button type="button" class="btn btn-primary" id="admin-totp-submit-btn" ${a.submitting?"disabled":""}>
            ${a.submitting?"校验中":"完成绑定"}
          </button>
        </div>
      </div>
    `}return`
    <div class="admin-panel-block admin-mfa-card">
      <div class="admin-block-head">
        <div class="admin-head-title">
          ${o("shieldCheck",18)}
          <h3>验证器口令</h3>
          <button
            type="button"
            class="admin-tip-btn"
            title="输入验证器当前显示的 6 位动态口令，单次会话 12 小时内有效"
            aria-label="验证器口令说明"
          >${o("question",15)}</button>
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
          value="${i(a.codeInput)}"
        />
        <button type="button" class="btn btn-primary" id="admin-totp-submit-btn" ${a.submitting?"disabled":""}>
          ${a.submitting?"校验中":"解锁"}
        </button>
      </div>
    </div>
  `}function S(a){const t=a.feedbackFilter??"all",e=a.feedbackItems??[],s=t==="all"?e:e.filter(d=>d.status===t),l=[{key:"all",label:"全部"},{key:"unread",label:"未读"},{key:"read",label:"已读"},{key:"adopted",label:"已采纳"}];return`
    <div class="admin-panel-block">
      <div class="admin-block-head">
        <h3>用户建议箱 <span class="admin-mono admin-head-count">(${s.length})</span></h3>
      </div>
      <div class="admin-seg-row" role="radiogroup" aria-label="建议状态筛选">
        ${l.map(d=>`
          <button
            type="button"
            class="admin-seg-btn ${t===d.key?"is-active":""}"
            data-admin-fb-filter="${d.key}"
          >${d.label}</button>
        `).join("")}
      </div>
      <div class="admin-feedback-list">
        ${s.length===0?'<div class="admin-empty">暂无建议</div>':s.map(d=>`
          <article class="admin-feedback-row">
            <div class="admin-feedback-meta">
              <div class="admin-feedback-meta-left">
                <span class="admin-status-tag ${d.status==="adopted"?"is-ok":d.status==="read"?"is-off":"is-warn"}">${_[d.status]||d.status}</span>
                <span class="admin-mono admin-feedback-email">${i(d.email)}</span>
              </div>
              <span class="admin-mono admin-feedback-time">${r(d.createdAt)}</span>
            </div>
            <p class="admin-feedback-body">${i(d.content)}</p>
            <div class="admin-inline-actions admin-feedback-actions">
              ${d.status!=="read"?`<button type="button" class="btn btn-outline btn-xs" data-admin-fb-op="read" data-fb-id="${d.id}">标已读</button>`:""}
              ${d.status!=="adopted"?`<button type="button" class="btn btn-outline btn-xs" data-admin-fb-op="adopted" data-fb-id="${d.id}">已采纳</button>`:""}
              <button type="button" class="btn btn-outline btn-xs is-danger-btn" data-admin-fb-op="delete" data-fb-id="${d.id}">删除</button>
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  `}function C(a){const t=(a.feedbackItems??[]).filter(d=>d.status==="unread").length,e=[{key:"overview",label:"概览"},{key:"bank",label:"题库开关"},{key:"security",label:"防爬安全"},{key:"site",label:"站点运营"},{key:"feedback",label:"建议箱",badge:t>0?t:void 0}],s=a.pendingBanUser,l=a.mfa.status==="verified";return`
    <section class="view admin-view">
      <header class="admin-header">
        <div class="admin-header-left">
          <button type="button" class="btn btn-outline btn-sm" id="admin-back-btn">
            ${o("arrowLeft",15)}
            <span>返回</span>
          </button>
          <div class="admin-title-wrap">
            <h2>管理后台</h2>
          </div>
        </div>
        <div class="admin-inline-actions">
          ${l?`<button type="button" class="btn btn-outline btn-sm" id="admin-lock-btn">锁定</button>
                 <button type="button" class="btn btn-outline btn-sm" id="admin-refresh-btn" ${a.loading?"disabled":""}>
                   ${o("rotateCcw",14)}
                   <span>${a.loading?"加载中":"刷新"}</span>
                 </button>`:""}
        </div>
      </header>

      ${a.error?`<div class="alert alert-error">${i(a.error)}</div>`:""}
      ${a.notice?`<div class="alert alert-success">${i(a.notice)}</div>`:""}

      ${l?`
        <div class="admin-tablist" role="tablist" aria-label="管理后台模块">
          ${e.map(d=>`
            <button
              type="button"
              role="tab"
              id="admin-tab-${d.key}"
              aria-selected="${a.activeTab===d.key?"true":"false"}"
              aria-controls="admin-panel-${d.key}"
              class="admin-tab ${a.activeTab===d.key?"is-active":""}"
              data-admin-tab="${d.key}"
            ><span>${d.label}</span>${d.badge?`<span class="admin-tab-badge admin-mono">${d.badge}</span>`:""}</button>
          `).join("")}
        </div>

        <div
          class="admin-tabpanel"
          role="tabpanel"
          id="admin-panel-${a.activeTab}"
          aria-labelledby="admin-tab-${a.activeTab}"
        >
          ${a.activeTab==="overview"?k(a.overview):a.activeTab==="bank"?y(a):a.activeTab==="security"?g(a):a.activeTab==="feedback"?S(a):w(a.siteSettings)}
        </div>

        <dialog id="admin-ban-dialog" class="admin-dialog" aria-labelledby="admin-ban-title">
          <div class="admin-dialog-box">
            <h3 id="admin-ban-title">确认封禁账号</h3>
            <p class="admin-dialog-target admin-mono">${s?i(s.email):""}</p>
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
      `:x(a.mfa,a.error)}
    </section>
  `}export{C as renderAdminView};
