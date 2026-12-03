(() => {
  const strings = {
    ko: ["QR 인증", "제품 인증 테스트", "제품 인증번호", "인증번호 확인", "샘플 번호로 열기", "테스트 사이트 · 주문 접수 중지"],
    en: ["Verify QR", "Product verification demo", "Product code", "Check code", "Open sample code", "Demo site · ordering disabled"],
    zh: ["二维码验证", "产品验证演示", "产品编号", "验证编号", "打开示例编号", "演示网站 · 暂停接单"],
    ja: ["QR認証", "製品認証デモ", "製品番号", "番号を確認", "サンプル番号で開く", "デモサイト · 注文受付停止中"],
    vi: ["Xác minh QR", "Kiểm tra mã sản phẩm mẫu", "Mã sản phẩm", "Kiểm tra mã", "Mở mã mẫu", "Trang thử nghiệm · không nhận đơn hàng"]
  };
  const shared = {
    ko:['QR을 찍거나 포장의 제품 번호를 입력하세요. 확인 버튼을 누르면 조회 기록이 저장됩니다.','등록된 제품 번호입니다. 처음 조회했습니다.','이미 조회된 제품 번호입니다.','최초 조회','조회 서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.','등록되지 않은 제품 번호입니다.'],
    en:['Scan the QR code or enter the number on the package. Checking records the lookup.','Registered product number. First lookup.','This product number has already been checked.','First lookup','Could not confirm the result. Please try again.','Unregistered product number.'],
    ja:['QRを読み取るか、パッケージの製品番号を入力してください。確認すると照会履歴が保存されます。','登録済みの製品番号です。初回の照会です。','この製品番号は照会済みです。','初回照会','結果を確認できません。もう一度お試しください。','未登録の製品番号です。'],
    zh:['扫描二维码或输入包装上的产品编号。点击验证后会保存查询记录。','已登记的产品编号。首次查询。','该产品编号已被查询过。','首次查询','暂时无法确认结果，请重试。','未登记的产品编号。'],
    vi:['Quét mã QR hoặc nhập mã trên bao bì. Nhấn kiểm tra để lưu lần tra cứu.','Mã sản phẩm đã đăng ký. Đây là lần tra cứu đầu tiên.','Mã sản phẩm này đã được tra cứu.','Lần tra cứu đầu tiên','Chưa thể xác nhận kết quả. Vui lòng thử lại.','Mã sản phẩm chưa được đăng ký.']
  };
  const lang = document.documentElement.lang.split('-')[0];
  const t = strings[lang] || strings.en;
  const byId = id => document.getElementById(id);
  ['qr-menu','qr-heading','qr-label','qr-check','qr-example'].forEach((id,i) => { byId(id).textContent=t[i]; });
  const sample='APAS-7362FE5848A6712BB6AF9D03';
  const messages=shared[lang] || shared.en;
  byId('qr-help').textContent=messages[0];
  byId('qr-image').src='sample-'+lang+'.png';
  byId('qr-example').href='?lang='+lang+'&code='+sample+'#verify';
  const input=byId('qr-code');
  const code=new URLSearchParams(location.search).get('code');
  if(code) {
    input.value=code==='APAS-DEMO-001'?sample:code.slice(0,60);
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
  byId('qr-form').addEventListener('submit',async event=>{
    event.preventDefault();
    event.stopPropagation();
    const button=byId('qr-check');
    if(button.disabled) return;
    button.disabled=true;
    input.readOnly=true;
    result.textContent='…';
    try {
      const response=await fetch('https://apas-qr-registry-ikoon.bright-dune-2441.chatgpt.site/verify',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({code:input.value.trim().toUpperCase()}),signal:AbortSignal.timeout(15000)
      });
      if(!response.ok) throw Error('Server unavailable');
      const record=await response.json();
      if(record.status==='unknown'){result.textContent=messages[5];return;}
      if(!['first','repeat'].includes(record.status)) throw Error('Unexpected response');
      const date=new Date(record.firstAt).toLocaleString(lang,{timeZoneName:'short'});
      result.textContent=messages[record.status==='first'?1:2]+' '+messages[3]+' · '+date;
    }catch{result.textContent=messages[4];}
    finally{button.disabled=false;input.readOnly=false;}
  });
  const order=byId('contact_form');
  order.querySelectorAll('input').forEach(el=>{el.disabled=true;});
  order.addEventListener('submit',event=>{event.preventDefault();event.stopPropagation();});
  const submit=byId('submit_btn_6');
  submit.disabled=true;
  submit.textContent=t[5];
})();
