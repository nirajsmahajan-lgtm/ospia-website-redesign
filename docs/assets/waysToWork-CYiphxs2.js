import"./hero-stars-DfIl8tNn.js";/* empty css                 *//* empty css                       *//* empty css                   */const b={platform:{level:"Level 01",descriptor:"You Run It.",title:"Platform",statement:"Ospira sends the morning brief. Your team acts on it.",audience:"For hotels with their own commercial team.",features:["Daily morning commercial brief.","Overnight data audit and anomaly detection.","No PMS migration or workflow changes."]},partner:{level:"Level 02",descriptor:"Partner With Us.",title:"Partner",statement:"A senior revenue specialist works with your team every week.",audience:"For independent hotels that want senior revenue guidance.",features:["Weekly strategy sessions and pricing review.","Real-time signal tracking and drift watch.","Senior revenue specialist on call."]},complete:{level:"Level 03",descriptor:"We Run It.",title:"Complete",statement:"Ospira runs your rates, distribution and revenue.",audience:"For owners without a revenue director.",features:["Dynamic rate distribution across channels.","WhatsApp inquiry and reservation desk.","Weekly owner P&L brief."]}};function g(){const t=document.createElement("div");return t.className="ways-modal-backdrop",t.id="ways-model-modal",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.setAttribute("aria-hidden","true"),t.setAttribute("aria-labelledby","ways-modal-title"),t.innerHTML=`
    <div class="ways-modal-dialog" tabindex="-1">
      <div class="ways-modal-topbar">
        <div class="ways-modal-meta">
          <span class="ways-modal-level" id="ways-modal-level"></span>
          <span aria-hidden="true" style="color: rgba(177, 138, 56, 0.45);">&middot;</span>
          <span class="ways-modal-descriptor" id="ways-modal-descriptor"></span>
        </div>
        <button type="button" class="ways-modal-close" id="ways-modal-close-btn" aria-label="Close modal">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <h3 class="ways-modal-title" id="ways-modal-title"></h3>
      <p class="ways-modal-statement" id="ways-modal-statement"></p>
      <p class="ways-modal-audience" id="ways-modal-audience"></p>
      <ul class="ways-modal-features" id="ways-modal-features"></ul>
      <div class="ways-modal-footer">
        <a href="./#audit" class="btn btn-primary btn-lg" id="ways-modal-audit-cta">Book a 30-min Audit</a>
      </div>
    </div>
  `,document.body.appendChild(t),t}function c(){const t=document.querySelectorAll("[data-model-modal]");if(t.length===0)return;const e=g();e.querySelector(".ways-modal-dialog");const l=e.querySelector("#ways-modal-close-btn"),u=e.querySelector("#ways-modal-level"),m=e.querySelector("#ways-modal-descriptor"),y=e.querySelector("#ways-modal-title"),p=e.querySelector("#ways-modal-statement"),w=e.querySelector("#ways-modal-audience"),r=e.querySelector("#ways-modal-features"),v=e.querySelector("#ways-modal-audit-cta");let s=null;function f(a,i){const o=b[a];o&&(s=i||null,u.textContent=o.level,m.textContent=o.descriptor,y.textContent=o.title,p.textContent=o.statement,w.textContent=o.audience,r.innerHTML="",o.features.forEach(h=>{const d=document.createElement("li");d.textContent=h,r.appendChild(d)}),document.body.style.overflow="hidden",e.setAttribute("aria-hidden","false"),e.classList.add("is-open"),l.focus())}function n(){e.classList.contains("is-open")&&(e.classList.remove("is-open"),e.setAttribute("aria-hidden","true"),document.body.style.overflow="",s&&typeof s.focus=="function"&&s.focus())}t.forEach(a=>{a.addEventListener("click",i=>{i.preventDefault(),f(a.getAttribute("data-model-modal"),a)})}),l.addEventListener("click",n),e.addEventListener("click",a=>{a.target===e&&n()}),v.addEventListener("click",()=>{document.body.style.overflow=""}),document.addEventListener("keydown",a=>{a.key==="Escape"&&e.classList.contains("is-open")&&n()})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",c):c();
