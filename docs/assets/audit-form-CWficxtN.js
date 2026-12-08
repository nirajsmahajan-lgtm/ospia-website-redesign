const y={formId:"audit-request-form",successId:"audit-form-success",title:"Book a 30-min Audit",subtitle:"Confidential diagnostic · Confirmed within 1 business day",submitLabel:"Book a 30-min Audit →",reassurance:"Confidential · Read-only access · We reply within one business day",successEyebrow:"Request Confirmed",roleOptions:[{value:"owner",label:"Hotel Owner / Asset Manager"},{value:"gm",label:"General Manager"},{value:"commercial",label:"Commercial / Revenue"},{value:"operations",label:"Operations / Banquets"},{value:"corporate",label:"Corporate Leadership"},{value:"other",label:"Other"}],topicOptions:[{value:"See what Ospira would find",label:"See what Ospira would find"},{value:"Hotel Marketing",label:"Hotel Marketing"},{value:"Revenue & commercial",label:"Revenue & commercial"},{value:"Operations",label:"Operations"},{value:"Banquets",label:"Banquets"},{value:"Ways to Work (Platform / Partner / Complete)",label:"Ways to Work (Platform / Partner / Complete)"},{value:"Something else",label:"Something else"}]};function l(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function k(e,a){const t=`<option value="" disabled selected>${l(e)}</option>`,s=a.map(r=>`<option value="${l(r.value)}">${l(r.label)}</option>`).join(`
                      `);return`${t}
                      ${s}`}function B(e=y){return`
              <div class="final-cta-card-header">
                <h3 class="final-cta-card-title">${l(e.title)}</h3>
                <p class="final-cta-card-subtitle">${l(e.subtitle)}</p>
              </div>

              <form id="${l(e.formId)}" class="final-cta-form" novalidate>
                <div class="form-group">
                  <label class="form-label" for="audit-name">Full Name</label>
                  <input type="text" id="audit-name" name="name" class="input-field" placeholder="e.g. Vikram Singhania" autocomplete="name" required>
                </div>

                <div class="final-cta-fields-row two-cols">
                  <div class="form-group">
                    <label class="form-label" for="audit-email">Work Email</label>
                    <input type="email" id="audit-email" name="email" class="input-field" placeholder="name@hotelgroup.com" autocomplete="email" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="audit-phone">Phone / WhatsApp</label>
                    <input type="tel" id="audit-phone" name="phone" class="input-field" placeholder="+91 98765 43210" autocomplete="tel" required>
                  </div>
                </div>

                <div class="final-cta-fields-row two-cols">
                  <div class="form-group">
                    <label class="form-label" for="audit-hotel">Hotel or Group Name</label>
                    <input type="text" id="audit-hotel" name="hotel" class="input-field" placeholder="e.g. Grand Heritage Hotel" required>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="audit-role">Role / Position</label>
                    <select id="audit-role" name="role" class="select-field" required>
                      ${k("Select role",e.roleOptions)}
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label" for="audit-topic">Discussion Focus</label>
                  <select id="audit-topic" name="topic" class="select-field" required>
                    ${k("Select focus area",e.topicOptions)}
                  </select>
                </div>

                <div class="form-group">
                  <label class="form-label" for="audit-message">Anything you'd like us to know? <span style="font-weight: 400; opacity: 0.6; text-transform: none;">(Optional)</span></label>
                  <textarea id="audit-message" name="message" class="input-field" rows="3" placeholder="Share any key priorities, systems, or questions for the team..."></textarea>
                </div>

                <button type="submit" class="btn btn-primary btn-lg final-cta-btn" style="width: 100%;">
                  ${l(e.submitLabel)}
                </button>

                <div class="final-cta-reassurance">
                  ${l(e.reassurance)}
                </div>
              </form>

              <div id="${l(e.successId)}" hidden role="status" aria-live="polite" style="display: none; padding: var(--space-xl); background-color: var(--ospira-navy); border: 1px solid var(--ospira-accent-gold); border-radius: var(--radius-sm); text-align: center;">
                <div class="eyebrow" style="color: var(--ospira-accent-gold);">${l(e.successEyebrow)}</div>
                <p id="audit-success-message" style="font-size: var(--text-base); color: #F7F5F0; line-height: 1.65; margin: 0;">
                  Thank you, <span id="success-user-name"></span>. We have your request for <strong id="success-user-hotel" style="color: var(--ospira-accent-gold);"></strong>. Our team will reply within one business day.
                </p>
              </div>
  `.trim()}function F(e){return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)}function n(e,a){if(!e)return;let t=document.getElementById(e.id+"-error");t||(t=document.createElement("span"),t.id=e.id+"-error",t.className="audit-field-error",t.setAttribute("role","alert"),e.parentNode.appendChild(t)),t.textContent=a,e.setAttribute("aria-invalid","true"),e.setAttribute("aria-describedby",t.id),e.classList.add("audit-input-error")}function i(e){if(!e)return;const a=document.getElementById(e.id+"-error");a&&(a.textContent=""),e.removeAttribute("aria-invalid"),e.removeAttribute("aria-describedby"),e.classList.remove("audit-input-error")}function $(e,a=y){if(!e)return;const t=e.querySelector(`#${a.formId}`),s=e.querySelector(`#${a.successId}`);if(!t||!s)return;const r=e.querySelector("#audit-name"),u=e.querySelector("#audit-email"),c=e.querySelector("#audit-phone"),d=e.querySelector("#audit-hotel"),m=e.querySelector("#audit-role"),p=e.querySelector("#audit-topic"),g=e.querySelector("#audit-message");[r,u,c,d,m,p].forEach(b=>{b&&["input","change"].forEach(f=>{b.addEventListener(f,()=>i(b))})}),t.addEventListener("submit",b=>{b.preventDefault();const f=r?r.value.trim():"",v=u?u.value.trim():"",q=c?c.value.trim():"",h=d?d.value.trim():"",S=m?m.value.trim():"",w=p?p.value.trim():"",x=g?g.value.trim():"";let o=!1;if(f?i(r):(n(r,"Please enter your full name."),o=!0),!v||!F(v)?(n(u,"Please enter a valid work email address."),o=!0):i(u),q?i(c):(n(c,"Please enter your phone or WhatsApp number."),o=!0),h?i(d):(n(d,"Please enter your hotel or group name."),o=!0),S?i(m):(n(m,"Please select your role or position."),o=!0),w?i(p):(n(p,"Please select a discussion focus."),o=!0),o){const I=t.querySelector('[aria-invalid="true"]');I&&I.focus();return}t.dispatchEvent(new CustomEvent("ospira:auditSubmitted",{bubbles:!0,detail:{name:f,email:v,phone:q,hotel:h,role:S,topic:w,message:x}})),t.style.display="none",s.style.display="block",s.removeAttribute("hidden");const E=e.querySelector("#success-user-name");E&&(E.textContent=f);const A=e.querySelector("#success-user-hotel");A&&(A.textContent=h),s.setAttribute("tabindex","-1"),s.focus(),e.scrollIntoView({behavior:"smooth",block:"center"})})}function P(e,a=y){e&&(e.innerHTML=B(a),$(e,a))}function O(){const e=document.querySelectorAll("[data-ospira-audit-form]");if(e.length>0){e.forEach(t=>P(t));return}const a=document.getElementById("audit-form-card");a&&$(a)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",O):O();
