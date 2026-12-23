'use strict';
const $ = s => document.querySelector(s);
const panel=$('#panel'), dialog=$('dialog'), options=$('#options');
let lang='vi', page='signup', origin='signup';
const values={name:'',email:'',phone:'',agree:false};
const t=(vi,en)=>lang==='vi'?vi:en;
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const labels=()=>({
  name:[t('Họ và tên phụ huynh','Parent or guardian name'),t('Nhập họ và tên','Enter your full name'),'text','pencil'],
  email:['Email',t('Nhập địa chỉ email','Enter your email address'),'email','envelope'],
  phone:[t('Số điện thoại','Phone number'),t('Nhập số điện thoại','Enter your phone number'),'tel','tel'],
  password:[t('Mật khẩu','Password'),t('Nhập mật khẩu mẫu','Enter a sample password'),'password','key'],
  code:[t('Mã xác nhận','Verification code'),t('Nhập mã gồm 6 chữ số','Enter the six-digit code'),'text','key']
});
function field(id){
 const [label,placeholder,type,symbol]=labels()[id];
 return '<div class="field"><label for="'+id+'">'+label+'</label><div class="entry">'+icon(symbol)+
 '<input aria-label="'+label+'" id="'+id+'" type="'+type+'" placeholder="'+placeholder+'" required autocomplete="'+(id==='password'?'new-password':'off')+'" aria-describedby="'+id+'-error" '+(id==='code'?'inputmode="numeric" maxlength="6"':'maxlength="160"')+'>'+
 (id==='password'?'<button type="button" class="show" aria-label="'+t('Hiện mật khẩu','Show password')+'" aria-pressed="false">'+icon('eye')+'</button>':'')+
 '</div><p class="error" id="'+id+'-error" aria-live="polite" hidden></p></div>'
}
function link(action,label){return '<button class="link" data-go="'+action+'" type="button">'+label+'</button>'}
const providers={gmail:'Gmail',facebook:'Facebook',vneid:'VNeID'};
function providerOptions(){
 const action=t('Đăng nhập bằng','Sign in with');
 const buttons=Object.entries(providers).map(([id,name])=>
   '<button type="button" data-provider="'+id+'" aria-label="'+action+' '+name+'">'+icon(id)+'<span>'+name+'</span></button>'
 ).join('');
 return '<div class="divider">'+t('hoặc','or')+'</div>'+
   '<div class="providers" role="group" aria-label="'+action+'">'+buttons+'</div>'+
   '<p class="provider-note" role="status"></p>';
}

// Future provider sign-in belongs here. This demo never sends form values.
function startProviderSignIn(id){
 if(!Object.hasOwn(providers,id))return;
 const name=providers[id];
 panel.querySelector('.provider-note').textContent=t(
   'Đăng nhập bằng '+name+' sẽ sớm ra mắt.',
   'Sign-in with '+name+' is coming soon.'
 );
}

function render(focus=true){
 const signup=t('Tạo tài khoản','Create account'),login=t('Đăng nhập','Sign in'),reset=t('Quên mật khẩu','Forgot password');
 const [title,desc,fields,primary,alt]=({
 signup:[signup,t('Dành cho phụ huynh và người giám hộ','For parents and guardians'),['name','email','phone'],t('Gửi mã xác nhận','Send verification code'),t('Đã có tài khoản?','Already registered?')+link('login',login)],
 login:[login,t('Dùng thông tin mẫu để xem thử cổng tuyển sinh.','Use sample details to preview the admissions portal.'),['email','password'],login,t('Chưa có tài khoản?','New to Columbus?')+link('signup',signup)],
 reset:[reset,t('Nhập email mẫu để thử quy trình khôi phục.','Enter a sample email to try account recovery.'),['email'],t('Gửi mã xác nhận','Send verification code'),link('login',t('Quay lại đăng nhập','Back to sign in'))],
 verify:[t('Xác nhận email','Verify email'),t('Nhập mã để tiếp tục.','Enter the code to continue.'),['code'],t('Xác nhận','Verify'),link(origin,t('Đổi địa chỉ email','Change email'))],
 done:[t('Hoàn tất dùng thử','Preview complete'),t('Đây là bản mô phỏng. Không có tài khoản nào được tạo hoặc thay đổi. Thông tin bạn vừa nhập đã được xóa.','This is a simulation. No accounts were created or changed. Your entries have been cleared.'),[],t('Về trang đăng ký','Back to registration'),'']
 })[page];
 panel.innerHTML=(page==='done'?'<div class="success">'+icon('check')+'</div>':'')+
 '<h2 tabindex="-1" id="panel-title">'+title+'</h2><p class="subtitle">'+desc+'</p>'+
 (page==='verify'?'<p class="demo">'+t('Bản thử nghiệm dùng mã <b>123456</b>. Không gửi email thật.','Demo code <b>123456</b>. No email will be sent.')+'</p>':'')+
 '<form novalidate autocomplete="off">'+fields.map(field).join('')+
 (page==='signup'?'<div class="consent"><input type="checkbox" id="agree" required aria-describedby="agree-error"><div><label for="agree">'+t('Tôi đã đọc và đồng ý với','I have read and agree to the')+'</label> '+link('privacy',t('Chính sách bảo mật','Privacy policy'))+'</div></div><p id="agree-error" class="error" aria-live="polite" hidden></p>':'')+
 (page==='login'?'<div class="forgot">'+link('reset',reset+'?')+'</div>':'')+
 '<button class="primary" type="submit">'+primary+'</button></form>'+
 (page==='signup'||page==='login'?providerOptions():'')+
 (alt?'<div class="alt">'+alt+'</div>':'');
 for(const id of fields) if(id in values) $('#'+id).value=values[id];
 if($('#agree'))$('#agree').checked=values.agree;
 updateBoat();
 if(focus){
   $('#panel-title').focus({preventScroll:true});
   if(panel.getBoundingClientRect().top<0) panel.scrollIntoView({block:'start'});
 }
}
function go(name){
 if(name==='done'||name==='signup'||name==='login')Object.assign(values,{name:'',phone:'',email:name==='done'?'':values.email,agree:false});
 page=name;render();
}
function showInfo(privacy){
 const details=privacy?[
 t('Chính sách bảo mật','Privacy policy'),
 t('Đây là bản thử nghiệm giao diện. Vui lòng chỉ dùng thông tin giả lập. Không nhập mật khẩu thật hoặc thông tin của trẻ.','This is a front-end preview. Use fictional information only. Please do not enter a real password or any child’s information.'),
 t('Biểu mẫu chỉ kiểm tra dữ liệu trong trình duyệt. Trang không gửi thông tin trong biểu mẫu lên máy chủ, lưu hồ sơ hay gửi email.','The form checks your entries in this browser only. It does not submit form data to a server, save an application or send emails.'),
 t('Tải lại trang để xóa thông tin đang nhập. Chính sách dành cho hồ sơ thật sẽ được nhà trường công bố trước khi mở đăng ký.','Reload the page to clear your entries. The school will publish its admissions privacy policy before live registration opens.')
 ]:[
 t('Hướng dẫn đăng ký','Registration guide'),
 t('<strong>1. Tạo tài khoản</strong><br>Nhập họ tên, email và số điện thoại mẫu của phụ huynh. Đọc chính sách bảo mật và đánh dấu đồng ý.','<strong>1. Create an account</strong><br>Enter a sample parent name, email and phone number. Read and accept the privacy policy.'),
 t('<strong>2. Xác nhận email</strong><br>Chọn “Gửi mã xác nhận” và nhập mã mẫu 123456. Bản thử nghiệm không gửi email.','<strong>2. Verify your email</strong><br>Select “Send verification code” and enter the sample code 123456. No email will be sent.'),
 t('<strong>3. Đăng nhập</strong><br>Nếu đã có tài khoản, chọn “Đăng nhập” bên dưới biểu mẫu. Chỉ dùng dữ liệu mẫu. Trang này chưa tiếp nhận hồ sơ thật.','<strong>3. Sign in</strong><br>Returning parents can select “Sign in” below the form. Use sample details only. This preview does not accept applications.'),
 t('Columbus School · 28 Lương Yên, Hà Nội','Columbus School · 28 Luong Yen, Hanoi')
 ];
 $('#info').innerHTML='<h2 id="dialog-title">'+details.shift()+'</h2>'+details.map(d=>'<p>'+d+'</p>').join('')+'<button class="primary">'+t('Đã hiểu','Got it')+'</button>';
 $('.close').ariaLabel=t('Đóng','Close');dialog.showModal()
}
function error(input,message=''){
 const info=$('#'+input.id+'-error');
 info.textContent=message;info.hidden=!message;input.setAttribute('aria-invalid',String(!!message))
}
panel.addEventListener('input',e=>{
 const el=e.target;
 if(el.id in values)values[el.id]=el.id==='agree'?el.checked:el.value;
 error(el);updateBoat()
});
function message(el){
 const v=el.value.trim();
 return {
 name:!/[\p{L}]/u.test(v)&&t('Vui lòng nhập họ và tên.','Enter a full name.'),
 email:(!el.validity.valid||!/^\S+@[^@\s]+\.[^@\s]+$/.test(v))&&t('Vui lòng nhập email hợp lệ.','Enter a valid email address.'),
 phone:!/^\+?\d{9,15}$/.test(v.replace(/[\s.()-]/g,''))&&t('Vui lòng nhập số điện thoại hợp lệ.','Enter a valid phone number.'),
 agree:!el.checked&&t('Vui lòng xác nhận trước khi tiếp tục.','Please confirm before continuing.'),
 password:!v&&t('Vui lòng nhập mật khẩu mẫu.','Enter a sample password.'),
 code:v!=='123456'&&t('Mã mẫu chưa đúng. Hãy nhập 123456.','Please use the sample code 123456.')
 }[el.id];
}
panel.addEventListener('submit',e=>{
 e.preventDefault();
 const inputs=[...panel.querySelectorAll('input')];
 for(const el of inputs){
 const msg=message(el);error(el,msg||'')
 }
 const invalid=panel.querySelector('[aria-invalid="true"]');
 if(invalid)return invalid.focus();
 if(['signup','reset'].includes(page)){origin=page;go('verify')}
 else go(page==='done'?'signup':'done')
});
panel.addEventListener('click',e=>{
 const button=e.target.closest('button');if(!button)return;
 if(button.dataset.provider)return startProviderSignIn(button.dataset.provider);
 if(button.classList.contains('show')){
 const input=$('#password'),show=input.type==='password';input.type=show?'text':'password';
 button.setAttribute('aria-pressed',String(show));button.ariaLabel=show?t('Ẩn mật khẩu','Hide password'):t('Hiện mật khẩu','Show password')
 }
 if(button.dataset.go)button.dataset.go==='privacy'?showInfo(true):go(button.dataset.go)
});
$('#guide').onclick=()=>showInfo(false);
dialog.onclick=e=>{if(e.target.closest('button')||e.target===dialog)dialog.close()};
function switchLanguage(value){
 lang=value;document.documentElement.lang=value;
 $('#portal').textContent=t('Cổng đăng ký tuyển sinh','Admissions Portal');
 document.title=$('#portal').textContent+' · Columbus School';
 $('#first').textContent=t('Hành trình khám phá','Your child’s journey');
 $('#second').textContent=t('của con ','of discovery ');
 $('#last').textContent=t('bắt đầu từ đây','starts here');
 $('#guide span').textContent=t('Hướng dẫn đăng ký','Registration guide');
 $('#guide').ariaLabel=$('#guide span').textContent;
 $('nav').ariaLabel=t('Hỗ trợ','Help');
 $('#language span').textContent=value.toUpperCase();
 $('#language').ariaLabel=t('Chọn ngôn ngữ','Select language');
 options.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
 setLabels();render(false)
}
function dropdown(open){options.hidden=!open;$('#language').setAttribute('aria-expanded',String(open))}
$('#language').onclick=()=>dropdown(options.hidden);
options.onclick=e=>{if(e.target.dataset.lang){switchLanguage(e.target.dataset.lang);dropdown(false);$('#language').focus()}};
document.addEventListener('click',e=>{if(!e.target.closest('.languages'))dropdown(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!options.hidden){dropdown(false);$('#language').focus()}});

const scene=$('.scene'),boat=$('#boat'),tower=$('#tower'),sun=$('#sun-control');
const ports=[...document.querySelectorAll('.port')],pref=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=pref.matches,night=false,lit=false;
function labelButton(el,label){el.setAttribute('aria-label',label);el.title=label}
function setLabels(){
 labelButton($('#motion'),paused?t('Bật chuyển động','Play motion'):t('Dừng chuyển động','Pause motion'));
 $('#motion').innerHTML=icon(paused?'play':'pause');
 const mode=night?t('Chuyển sang ban ngày','Switch to day'):t('Chuyển sang ban đêm','Switch to night');
 labelButton($('#theme'),mode);labelButton(sun,mode);
 $('#theme').innerHTML=icon(night?'day':'moon');
 labelButton(boat,t('Cho thuyền lướt sóng','Sail the boat'));
 labelButton(tower,lit?t('Tắt đèn hải đăng','Turn off the lighthouse'):t('Bật đèn hải đăng','Turn on the lighthouse'));
}
function updateBoat(){
 const all=page==='verify'||page==='done';
 ['name','email','phone'].forEach((key,i)=>{
 const el=panel.querySelector('#'+key);
 ports[i].classList.toggle('on',all||!!(el&&!message(el)));
 });
 if(page==='done')sail();
}
function sail(){
 if(paused){boat.classList.toggle('starboard');return}
 boat.classList.remove('sailing');void boat.offsetWidth;boat.classList.add('sailing');
}
function applyMotion(){
 scene.classList.toggle('paused',paused);
 boat.classList.remove('sailing','starboard');
 setLabels();
}
function light(){
 scene.classList.toggle('lit',lit);tower.setAttribute('aria-pressed',String(lit));setLabels()
}
function changeSky(){
 night=!night;lit=night;scene.classList.toggle('night',night);light()
}
$('#theme').onclick=sun.onclick=changeSky;
tower.onclick=()=>{lit=!lit;light()};
boat.onclick=sail;
boat.addEventListener('animationend',e=>{if(e.animationName==='voyage')boat.classList.remove('sailing')});
$('#motion').onclick=()=>{paused=!paused;applyMotion()};
pref.addEventListener('change',e=>{paused=e.matches;applyMotion()});
applyMotion();
switchLanguage('vi');

// Keep the lighthouse and boat anchored when the map moves.
const panorama=$('.panorama');
function pan(x=0,y=0){
 panorama.style.setProperty('--pan-x',x+'px');
 panorama.style.setProperty('--pan-y',y+'px');
}
scene.addEventListener('pointermove',e=>{
 if(paused || e.pointerType!=='mouse')return;
 pan((e.clientX/window.innerWidth-.5)*-6,(e.clientY/window.innerHeight-.5)*-4);
});
scene.addEventListener('pointerleave',()=>{if(!paused)pan()});
