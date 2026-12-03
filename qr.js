(() => {
  const strings = {
    ko: ['QR 인증','제품 인증 테스트','샘플 번호로 조회해 보세요. 데모 조회 기록은 이 브라우저에만 저장됩니다.','제품 인증번호','인증번호 확인','샘플 번호로 열기','등록된 테스트 번호입니다. 이 브라우저에서 처음 조회했습니다.','등록된 테스트 번호입니다. 이 브라우저에서 이미 조회했습니다.','등록되지 않은 테스트 번호입니다.','등록된 테스트 번호입니다.','테스트 사이트 · 주문 접수 중지'],
    en: ['Verify QR','Product verification demo','Check a sample code. Demo lookup history is stored only in this browser.','Product code','Check code','Open sample code','Registered demo code. First check in this browser.','Registered demo code. Previously checked in this browser.','Unregistered demo code.','Registered demo code.','Demo site · ordering disabled'],
    zh: ['二维码验证','产品验证演示','请输入示例编号。查询记录仅保存在当前浏览器中。','产品编号','验证编号','打开示例编号','已登记的测试编号。本浏览器首次查询。','已登记的测试编号。本浏览器曾查询过。','未登记的测试编号。','已登记的测试编号。','演示网站 · 暂停接单'],
    ja: ['QR認証','製品認証デモ','サンプル番号でお試しください。照会履歴はこのブラウザにのみ保存されます。','製品番号','番号を確認','サンプル番号で開く','登録済みのテスト番号です。このブラウザでは初回の照会です。','登録済みのテスト番号です。このブラウザで照会済みです。','未登録のテスト番号です。','登録済みのテスト番号です。','デモサイト · 注文受付停止中'],
    vi: ['Xác minh QR','Kiểm tra mã sản phẩm mẫu','Nhập mã mẫu để kiểm tra. Lịch sử chỉ được lưu trong trình duyệt này.','Mã sản phẩm','Kiểm tra mã','Mở mã mẫu','Mã thử nghiệm đã đăng ký. Đây là lần kiểm tra đầu tiên trên trình duyệt này.','Mã thử nghiệm đã đăng ký và đã được kiểm tra trên trình duyệt này.','Mã thử nghiệm chưa được đăng ký.','Mã thử nghiệm đã đăng ký.','Trang thử nghiệm · không nhận đơn hàng']
  };
  const lang = document.documentElement.lang.split('-')[0];
  const t = strings[lang] || strings.en;
  const byId = id => document.getElementById(id);
  ['qr-menu','qr-heading','qr-help','qr-label','qr-check','qr-example'].forEach((id,i) => { byId(id).textContent=t[i]; });
  const sample='APAS-DEMO-001';
  byId('qr-image').src='sample-'+lang+'.png';
  byId('qr-example').href='?lang='+lang+'&code='+sample+'#verify';
  const input=byId('qr-code');
  const code=new URLSearchParams(location.search).get('code');
  if(code) {
    input.value=code.slice(0,60);
    if (!location.hash) location.replace('#verify');
  }
  document.querySelectorAll('[data-language]').forEach(link=>{
    link.addEventListener('click',()=>{
      if (location.hash==='#verify' || input.value) {
        const next=new URL(link.href);
        if(input.value) next.searchParams.set('code',input.value.slice(0,60));
        next.hash='verify';
        link.href=next.href;
      }
    });
  });
  const result=byId('qr-result');
  input.addEventListener('input',()=>{result.textContent='';});
  byId('qr-form').addEventListener('submit',event=>{
    event.preventDefault();
    event.stopPropagation();
    if(input.value.trim().toUpperCase()!==sample){result.textContent=t[8];return;}
    try {
      const key='apas-demo-lookup-v1';
      const seen=localStorage.getItem(key);
      localStorage.setItem(key,'seen');
      result.textContent=seen?t[7]:t[6];
    } catch {result.textContent=t[9];}
  });
  const order=byId('contact_form');
  order.querySelectorAll('input').forEach(el=>{el.disabled=true;});
  order.addEventListener('submit',event=>{event.preventDefault();event.stopPropagation();});
  const submit=byId('submit_btn_6');
  submit.disabled=true;
  submit.textContent=t[10];
})();
