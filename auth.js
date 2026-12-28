// NutriCare shared authentication layer. Loaded after app.js to preserve the existing dashboard UI.
(function(){
 const phoneDigits=v=>String(v||"").replace(/\D/g,"");
 const loginAlias=v=>"phone-"+phoneDigits(v)+"@accounts.nutricare.invalid";
 const message=(el,s,ok=false)=>{el.textContent=s;el.style.color=ok?"#18734f":"#c94747";};
 document.querySelector("#signupForm").addEventListener("submit",async e=>{
  e.preventDefault();e.stopImmediatePropagation();
  const $=s=>document.querySelector(s),role=$("#signupRole").value,name=$("#signupName").value.trim(),phone=phoneDigits($("#signupPhone").value),email=$("#signupEmail").value.trim().toLowerCase(),pw=$("#signupPassword").value,confirm=$("#signupConfirm").value,out=$("#signupMessage");
  message(out,"");
  if(phone.length<10||phone.length>15){message(out,"Enter a valid mobile number (10–15 digits).");return;}
  if(pw.length<8||pw!==confirm){message(out,pw!==confirm?"Passwords do not match.":"Use a password with at least 8 characters.");return;}
  const meta={full_name:name,phone,contact_email:email||null,role};
  if(role==="teacher"){const ci=Number($("#signupCentre").value);if(!Number.isInteger(ci)||!window.centres?.[ci]){message(out,"Choose your assigned centre.");return;}meta.centre_name=window.centres[ci].name;}
  else {const code=$("#signupChildId").value.trim().toUpperCase();if(!/^NC\d{3}$/.test(code)){message(out,"Enter your child's NutriCare ID (for example NC001).");return;}meta.child_code=code;}
  const {data,error}=await window.nutriSupabase.auth.signUp({email:loginAlias(phone),password:pw,options:{data:meta}});
  if(error){message(out,error.message);return;}
  message(out,"Account created. Sign in with your mobile number and password.",true);$("#email").value=$("#signupPhone").value;$("#loginRole").value=role;$("#signupForm").reset();$("#signupRole").value="parent";$("#signupRole").dispatchEvent(new Event("change"));document.querySelector("#showLogin").click();
 },true);
 document.querySelector("#loginForm").addEventListener("submit",async e=>{
  const $=s=>document.querySelector(s);if($("#loginRole").value==="admin")return;
  e.preventDefault();e.stopImmediatePropagation();const phone=phoneDigits($("#email").value),pw=$("#password").value,out=$("#loginError"),role=$("#loginRole").value;
  if(phone.length<10){message(out,"Enter your registered mobile number.");return;}
  const {data,error}=await window.nutriSupabase.auth.signInWithPassword({email:loginAlias(phone),password:pw});
  if(error){message(out,"Mobile number or password is incorrect.");return;}
  const {data:p,error:pe}=await window.nutriSupabase.from("profiles").select("role,full_name,account_status,centre_name,child_code").eq("id",data.user.id).maybeSingle();
  if(pe||!p){message(out,"Could not load your account profile.");await window.nutriSupabase.auth.signOut();return;}
  if(p.role!==role){message(out,"Choose the account type used during registration.");await window.nutriSupabase.auth.signOut();return;}
  if(p.account_status==="pending"){message(out,"Your teacher account is awaiting administrator approval.");await window.nutriSupabase.auth.signOut();return;}
  window.loggedIn=phone;$("#loginView").classList.add("hidden");$("#appView").classList.remove("hidden");$("#adminTools").classList.add("hidden");
  if(role==="teacher"){const i=window.centres.findIndex(c=>c.name===p.centre_name);if(i<0){message(out,"Your centre assignment is missing.");await window.nutriSupabase.auth.signOut();return;}window.setView("teacher:"+i);}
  else {const i=window.children.findIndex(c=>c.id===p.child_code);if(i<0){message(out,"Your child ID is not available in the current child list.");await window.nutriSupabase.auth.signOut();return;}window.setView("parent:"+i);}
  $("#userRole").textContent=p.full_name||role;$("#userEmail").textContent=phone;
 },true);
})();
