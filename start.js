/* 플래니 첫 화면 쉽게 하기: 4개 언어 화면이 함께 쓴다. 만들기 창의 순서와 안내만 맡고, 읽기·계산은 index.html 이 한다.
 * 1) 서류 넣기를 맨 앞으로  2) 만들기 단추가 안 눌릴 때 남은 일을 알림  3) 처음 열면 예시와 보장분석 넣는 곳 */
(function(){
  "use strict";
  if (CUST) return;
  var T = {
    ko: { q: ["나이만 적고 남·여를 누르면 바로 나와요","나이","이름 (비워도 돼요)","👨 남성으로 보기","👩 여성으로 보기","가입제안서 더 넣기 · 해지할 보험 고르기","나이를 먼저 적어 주세요","읽는 중이에요…","고객","두 파일을 함께 넣어도 돼요","쓰던 제안서","이어서 쓰기","읽기 안내 $개","다른 파일 고르기","이름 적기","저장","보험 $n건 · 월 $p원","남","여"],
      doc: "서류 넣기", who: "고객 정보", ana: "고객이 지금 든 보험", prop: "새로 권할 보험", prac: "🎓 연습해 보기",
      how: ["보장분석 PDF는 어디서 받나요?", "영업포탈에서 '보장분석 MeAI'를 눌러 고객을 여세요", "왼쪽 메뉴 아래의 빨간 '출력하기'를 누르세요", "선택출력 창에서 '출력'을 누르세요", "'저장'을 누르세요. 이름에 'M보장분석'이 들어간 PDF예요"],
      need: "서류를 하나 넣으면 만들 수 있어요", name: "이제 고객 이름을 적어 주세요", age: "이제 고객 나이를 적어 주세요",
      h: "보장분석 PDF 하나면<br><b>이렇게 나와요</b>", p: "가입제안서가 없어도 돼요. 부족한 보장과 추천 담보를 바로 보여 드려요.", ex: "예시 · 43세 남성 가상 고객", now: "지금", aft: "추천 후", none: "없어요", u: "$만원", r: ["다빈치 로봇 암수술", "면역항암제 치료", "뇌혈관 혈전제거술", "심근경색 스텐트", "무릎 인공관절 수술"], c: ["🔎 보장 진단", "💊 치료별 받는 돈", "🔪 남녀 맞춤 수술비", "✨ 추천 담보와 예상 보험료"], n: "추천 담보를 모두 넣었을 때의 예시예요. 실제 금액은 약관과 가입설계서를 따라요.", dz: "보장분석 PDF 넣기", dzP: "여기로 끌어다 놓거나 눌러서 고르세요", dzM: "눌러서 고르세요", safe: "🔒 PDF는 이 기기에서만 읽어요", go: "가입제안서·캡처 사진 넣기",
      try: "서류 없이 연습해 보기" },
    zh: { q: ["填写年龄，再点男或女，马上显示","年龄","姓名（可不填）","👨 按男性查看","👩 按女性查看","添加投保设计书 · 选择要解约的保险","请先填写年龄","正在读取…","客户","两份文件可以一起放入","未完成的方案","继续编辑","读取提示 $ 条","重新选择文件","填写姓名","保存","保险$n份 · 每月$p韩元","男","女"], er: ["PDF有密码。请解除密码并重新保存后再放入。", "PDF文件已损坏或不是PDF。请重新下载后放入。", "无法打开文件。请确认文件是否被移动或正在使用。", "未能加载PDF读取程序。请检查网络后刷新页面。", "这是没有文字的PDF（图片PDF）。请从公司系统重新下载PDF。", "没有找到保障分析表。请确认是否为保障分析PDF。"],
      doc: "放入文件", who: "客户信息", ana: "客户现有的保险", prop: "准备推荐的保险", prac: "🎓 练习一下",
      how: ["保障分析PDF在哪里下载？", "在营业门户（영업포탈）点击“보장분석 MeAI”，打开客户", "点击左侧菜单下方红色的“출력하기”（打印）", "在“선택출력”窗口点击“출력”（打印）", "点击“저장”（保存）。文件名里有“M보장분석”"],
      need: "放入一份文件即可生成", name: "请填写客户姓名", age: "请填写客户年龄",
      h: "只要一份保障分析PDF<br><b>就能得到这样的报告</b>", p: "没有投保设计书也可以。马上显示保障缺口和推荐保障。", ex: "示例 · 43岁男性虚拟客户", now: "现在", aft: "推荐后", none: "没有", u: "$万韩元", r: ["达芬奇机器人癌症手术", "免疫抗癌药治疗", "脑血管取栓术", "心肌梗死支架", "膝关节置换手术"], c: ["🔎 保障诊断", "💊 各项治疗可得金额", "🔪 按性别显示手术费", "✨ 推荐保障和预计保费"], n: "这是加入全部推荐保障时的示例。实际金额以条款和投保设计书为准。", dz: "放入保障分析PDF", dzP: "拖到这里或点击选择", dzM: "点击选择", safe: "🔒 PDF只在本设备上读取", go: "放入投保设计书或截图",
      try: "没有文件，先练习" },
    vi: { q: ["Nhập tuổi rồi bấm Nam hoặc Nữ là có ngay","Tuổi","Tên (có thể bỏ trống)","👨 Xem cho nam","👩 Xem cho nữ","Thêm bảng thiết kế · chọn bảo hiểm sẽ hủy","Hãy nhập tuổi trước","Đang đọc…","Khách hàng","Có thể đưa cả hai tệp cùng lúc","Đề xuất đang làm dở","Làm tiếp","$ lưu ý khi đọc","Chọn tệp khác","Nhập tên","Lưu","$n hợp đồng · $p won/tháng","Nam","Nữ"], er: ["PDF có mật khẩu. Hãy bỏ mật khẩu, lưu lại rồi thêm vào.", "Tệp PDF bị hỏng hoặc không phải PDF. Hãy tải lại rồi thêm vào.", "Không mở được tệp. Hãy kiểm tra xem tệp có bị di chuyển hoặc đang được dùng không.", "Không tải được chương trình đọc PDF. Hãy kiểm tra mạng rồi tải lại trang.", "PDF này không có chữ (PDF dạng ảnh). Hãy tải lại PDF từ hệ thống công ty.", "Không tìm thấy bảng phân tích quyền lợi. Hãy kiểm tra có đúng PDF phân tích quyền lợi không."],
      doc: "Đưa tài liệu vào", who: "Thông tin khách hàng", ana: "Bảo hiểm khách đang có", prop: "Bảo hiểm sẽ đề xuất", prac: "🎓 Luyện tập",
      how: ["Lấy PDF phân tích quyền lợi ở đâu?", "Trong cổng kinh doanh (영업포탈), bấm “보장분석 MeAI” rồi mở khách hàng", "Bấm nút đỏ “출력하기” (in) ở cuối menu bên trái", "Trong cửa sổ “선택출력”, bấm “출력” (in)", "Bấm “저장” (lưu). Tên tệp có chữ “M보장분석”"],
      need: "Chỉ cần đưa vào một tài liệu là làm được", name: "Hãy nhập tên khách hàng", age: "Hãy nhập tuổi khách hàng",
      h: "Chỉ cần một PDF phân tích quyền lợi<br><b>là có báo cáo như thế này</b>", p: "Không cần bảng thiết kế. Xem ngay phần còn thiếu và quyền lợi đề xuất.", ex: "Ví dụ · Khách hàng giả định, nam 43 tuổi", now: "Hiện tại", aft: "Sau đề xuất", none: "Không có", u: "$ man won", r: ["Phẫu thuật ung thư bằng robot da Vinci", "Điều trị thuốc miễn dịch ung thư", "Lấy huyết khối mạch máu não", "Đặt stent nhồi máu cơ tim", "Thay khớp gối"], c: ["🔎 Chẩn đoán quyền lợi", "💊 Số tiền theo điều trị", "🔪 Phẫu thuật theo giới tính", "✨ Quyền lợi đề xuất và phí dự kiến"], n: "Ví dụ khi thêm tất cả quyền lợi đề xuất. Số tiền thực tế theo điều khoản và bảng thiết kế.", dz: "Thêm PDF phân tích quyền lợi", dzP: "Kéo thả vào đây hoặc bấm để chọn", dzM: "Bấm để chọn", safe: "🔒 PDF chỉ được đọc trên thiết bị này", go: "Thêm bảng thiết kế hoặc ảnh chụp",
      try: "Luyện tập không cần tài liệu" },
    ru: { q: ["Укажите возраст и нажмите пол — всё готово","Возраст","Имя (можно пропустить)","👨 Для мужчины","👩 Для женщины","Добавить расчёт · выбрать полисы к расторжению","Сначала укажите возраст","Читаем…","Клиент","Можно добавить оба файла сразу","Незаконченное предложение","Продолжить","Замечания: $","Выбрать другой файл","Ввести имя","Сохранить","Полисов: $n · $p вон/мес.","Мужчина","Женщина"], er: ["PDF защищён паролем. Снимите пароль, сохраните файл заново и добавьте его.", "Файл PDF повреждён или это не PDF. Скачайте его заново.", "Не удалось открыть файл. Проверьте, не перемещён ли он и не занят ли другой программой.", "Не загрузилась программа чтения PDF. Проверьте интернет и обновите страницу.", "В этом PDF нет текста (только изображение). Скачайте PDF из системы компании заново.", "Таблица анализа покрытия не найдена. Проверьте, тот ли это PDF."],
      doc: "Добавьте документы", who: "Данные клиента", ana: "Что уже есть у клиента", prop: "Что вы предлагаете", prac: "🎓 Тренировка",
      how: ["Где взять PDF анализа покрытия?", "На портале продаж (영업포탈) нажмите «보장분석 MeAI» и откройте клиента", "Внизу левого меню нажмите красную кнопку «출력하기» (печать)", "В окне «선택출력» нажмите «출력» (печать)", "Нажмите «저장» (сохранить). В имени файла есть «M보장분석»"],
      need: "Достаточно добавить один документ", name: "Теперь укажите имя клиента", age: "Теперь укажите возраст клиента",
      h: "Достаточно одного PDF с анализом покрытия<br><b>и отчёт готов</b>", p: "Расчёт не обязателен. Сразу покажем, чего не хватает и что рекомендуем.", ex: "Пример · вымышленный клиент, мужчина, 43 года", now: "Сейчас", aft: "После", none: "Нет", u: "$ ман вон", r: ["Операция при раке роботом da Vinci", "Иммунотерапия рака", "Удаление тромба в сосудах мозга", "Стент при инфаркте", "Замена коленного сустава"], c: ["🔎 Разбор покрытия", "💊 Выплаты по лечению", "🔪 Операции с учётом пола", "✨ Рекомендации и примерный взнос"], n: "Пример со всеми рекомендованными покрытиями. Фактические суммы зависят от условий и расчёта.", dz: "Добавить PDF с анализом покрытия", dzP: "Перетащите сюда или нажмите, чтобы выбрать", dzM: "Нажмите, чтобы выбрать", safe: "🔒 PDF читается только на этом устройстве", go: "Добавить расчёт или снимок экрана",
      try: "Попробовать без документов" }
  }[(document.documentElement.lang || "ko").slice(0, 2)];
  var $ = function(s){ return document.querySelector(s); }, root = document.documentElement;
  // 이름을 비우면 '고객'을 대신 넣는다. 다른 언어판에서 옮겨 온 것도 알아본다. 이름이 쓰이는 글·통계·가리기에서는 빈 이름으로 다룬다
  var isNo = function(n){ n = String(n || "").trim(); return !n || ["고객", "客户", "Khách hàng", "Клиент"].indexOf(n) >= 0; };
  var bare = function(f){ return function(){ var d = DATA, e = $("#pName"), c = d && d.customer, v = e.value; if (d && isNo(c)) d.customer = ""; if (isNo(v)) e.value = ""; try { return f.apply(this, arguments); } finally { if (d) d.customer = c; e.value = v; } }; };

  /* 1) 순서: 연습·보관함(한 줄) → 서류 → 고객 정보 → 만들기 → 개인정보 안내 */
  function make(tag, cls, text){ var e = document.createElement(tag); e.className = cls; e.textContent = text; return e; }
  /* 보장분석 PDF 받는 순서(사용자가 준 영업포탈 화면, 2026-12-30). 접어 두고 누르면 펼친다 */
  function howTo(){
    var d = make("details", "plHow", ""), ol = document.createElement("ol");
    d.appendChild(make("summary", "", T.how[0])); T.how.slice(1).forEach(function(t){ ol.appendChild(make("li", "", t)); }); d.appendChild(ol);
    return d;
  }
  function arrange(){
    var win = $("#pdfBox .pwin"), docs = $("#pdfBox .pd2"), who = $("#pdfBox .pf3"), safe = $("#pdfBox .psafe"), prac = $("#pPrac"), box = $("#pBox"), row = make("div", "plRow", "");
    docs.insertAdjacentElement("beforebegin", make("h3", "plH", T.doc));
    docs.insertAdjacentElement("beforebegin", howTo());
    $("#shotCatL").insertAdjacentElement("beforebegin", who); who.insertAdjacentElement("beforebegin", make("h3", "plH", T.who));
    $("#pdfBox .plH").insertAdjacentElement("beforebegin", row);
    if (prac) { row.appendChild(prac); prac.querySelector("button").textContent = T.prac; }
    if (box) row.appendChild(box);
    $("#pAna").insertAdjacentElement("afterbegin", make("em", "plW", T.ana)); $("#pProp").insertAdjacentElement("afterbegin", make("em", "plW", T.prop));
    if (safe) win.appendChild(safe);
  }

  /* 2) 만들기 단추 아래 남은 일 한 줄. 사진을 확인하는 중이면 그쪽 안내를 따르게 비운다 */
  function hint(){
    var h = $("#plHint"), has = PDF_IN.ana || PDF_IN.prop, shot = !has && $("#pShotR").textContent.trim();
    h.textContent = !$("#pGo").disabled || shot ? "" : !has ? T.need : !$("#pName").value.trim() ? T.name : +$("#pAge").value > 0 ? "" : T.age; // 성별 안내는 본문(#pGoN)이 한다
  }

  /* 3) 창을 닫았을 때: 아무것도 넣지 않은 처음 상태면 시작 안내를 보인다. 숫자를 직접 고치는 중이면 제안서를 그대로 둔다 */
  var blank = JSON.stringify(DATA);
  function isEmpty(){ return !DATA.fromPdf && !PRAC.on && !$("#panel").classList.contains("open") && JSON.stringify(DATA) === blank; }
  function empty(){ root.classList.toggle("plUsed", !!RS_PENDING || boxRead().length > 0); if (!root.classList.toggle("plEmpty", isEmpty()) && VIEW !== "ask") drawView(VIEW); }
  /* 예시 금액은 연습용 가상 고객(43세 남)에게 추천 담보를 모두 넣은 값. 추천 담보의 기본 금액을 바꾸면 함께 바꾼다(첫화면시험.js가 견준다) */
  var EX = [[30, 4150], [0, 9610], [30, 2250], [30, 2350], [30, 210]];
  function startCard(){
    var c = make("section", "", ""), won = function(v){ return v ? T.u.replace("$", v.toLocaleString("en-US")) : T.none; }; c.id = "plStart";
    c.innerHTML = '<div class="plA"><h2>' + T.h + '</h2><p>' + T.p + '</p><div class="plX"><div class="plT"><span>' + T.ex + '</span></div><table><tr><th></th><th>' + T.now + '</th><th>' + T.aft + '</th></tr>'
      + EX.map(function(x, i){ return '<tr><td>' + T.r[i] + '</td><td>' + won(x[0]) + '</td><td>' + won(x[1]) + '</td></tr>'; }).join("") + '</table><ul>' + T.c.map(function(x){ return '<li>' + x + '</li>'; }).join("") + '</ul></div><small>' + T.n + '</small></div>'
      + '<div class="plB"><button type="button" class="plD" data-k="레포트: 첫 화면에서 넣기"><i aria-hidden="true">📄</i><b>' + T.dz + '</b><span class="tPc">' + T.dzP + '</span><span class="tMb">' + T.dzM + '</span></button><input type="file" accept="application/pdf" multiple hidden><p class="plS">' + T.safe + '<br>' + T.q[9] + '</p><button type="button" class="plGo">' + T.go + '</button><button type="button" class="plTry">' + T.try + '</button></div>';
    var q = function(s){ return c.querySelector(s); }, dz = q(".plD"), inp = q("input");
    // 읽는 일은 본문(pdfTake)이 한다. 가입제안서가 섞여 있으면 본문이 알아서 ②번으로 옮긴다
    var give = async function(fs){ fs = [].slice.call(fs || []); if (!fs.length) return; pdfBox(true); quick(true); PDF_IN = { ana: null, prop: null, props: [], ok: {} }; $("#pName").value = $("#pAge").value = $("#pSex").value = "";
      var bad = [], got, e; tell(0, 0); say(T.q[7], 1);
      for (var i = 0; i < fs.length; i++) { var was = PDF_IN.ana; await pdfTake("ana", fs[i]); if (e = $("#pAnaS").querySelector('[style*="red"]')) { bad.push((fs.length > 1 ? fs[i].name + " " : "") + why(e.textContent)); if (was) { PDF_IN.ana = was; pdfStatus(); } } } // 뒤 파일이 틀려도 먼저 읽은 보장분석은 지킨다
      got = PDF_IN.ana || PDF_IN.prop; tell(bad.length, !got); // 못 읽은 파일이 있으면 작은 창에서 까닭과 [다른 파일 고르기]. 읽은 것이 있으면 그것만으로 이어 갈 수 있다
      say((got ? [($("#pAnaS").textContent + " " + (PDF_IN.prop ? "✅ " + PDF_IN.props.map(function(x){ return x.name; }).join(", ") : "")).trim()] : []).concat(bad).join("\n")); $(got ? "#plAge" : ".plRe").focus({ preventScroll: true }); };
    dz.onclick = function(){ inp.click(); }; inp.onchange = function(){ give(inp.files).then(function(){ inp.value = ""; }); };
    dz.ondragover = function(e){ e.preventDefault(); dz.classList.add("on"); }; dz.ondragleave = function(){ dz.classList.remove("on"); };
    dz.ondrop = function(e){ e.preventDefault(); dz.classList.remove("on"); give(e.dataTransfer.files); };
    q(".plGo").onclick = function(){ pdfBox(true); }; q(".plTry").onclick = pracStart;
    q(".plS").insertAdjacentElement("beforebegin", howTo());
    $("#vAsk").insertAdjacentElement("afterend", c);
  }

  /* 4) 바로 보기: 나이를 적고 남·여를 누르면 곧바로 결과 화면. 확인·해지 고르기는 결과 화면의 노란 줄이 이어서 안내한다 (캡틴 2026-12-30) */
  var GO = false, FRESH = false, say = function(t, busy){ $("#plSay").textContent = t; $("#plQ").classList.toggle("busy", !!busy); };
  // 못 읽은 까닭(본문 pdfErr·pdfTake의 한국어)을 이 언어로. 모르는 까닭은 그대로 보인다
  function why(t){ var i = ["비밀번호", "깨졌", "열지 못", "프로그램", "글자가 없는", "찾지 못"].findIndex(function(k){ return t.indexOf(k) >= 0; }); return T.er && i >= 0 ? "❌ " + T.er[i] : t; }
  function tell(bad, none){ var q = $("#plQ"); q.classList.toggle("bad", !!bad); q.classList.toggle("none", !!none); q.querySelector(".plMore").textContent = none ? T.go : T.q[5]; }
  function quick(on){ root.classList.toggle("plQ", on); }
  function quickCard(){
    var c = make("div", "", ""); c.id = "plQ";
    c.innerHTML = '<p id="plSay" role="status"></p><button type="button" class="plRe">' + T.q[13] + '</button><h3>' + T.q[0] + '</h3><label>' + T.q[1] + '<input id="plAge" type="number" inputmode="numeric" min="1" max="110"></label><label>' + T.q[2] + '<input id="plName" autocomplete="off"></label>'
      + '<div class="plSx"><button type="button" data-k="바로 보기: 남">' + T.q[3] + '</button><button type="button" data-k="바로 보기: 여">' + T.q[4] + '</button></div><p id="plErr" role="alert"></p><button type="button" class="plMore">' + T.q[5] + "</button>";
    var put = function(){ $("#pName").value = $("#plName").value.trim(); $("#pAge").value = $("#plAge").value; pdfStatus(); };
    [].forEach.call(c.querySelectorAll(".plSx button"), function(b, i){ b.onclick = function(){
      if (!(+$("#plAge").value > 0)) { $("#plErr").textContent = T.q[6]; $("#plAge").focus(); return; }
      $("#plErr").textContent = ""; put(); FRESH = !$("#pName").value; if (FRESH) $("#pName").value = T.q[8];
      $("#pSex").selectedIndex = i + 1; pdfStatus(); $("#pGo").click(); if (GO && window.CPOL_WAIT) say(MV_T.wait, 1); else if (GO) { GO = false; quick(false); } }; }); // 약관을 받는 중이면 받은 뒤 저절로 이어지고, 만들지 못했으면 까닭이 보이는 원래 창으로
    c.querySelector(".plRe").onclick = function(){ $("#plStart input").click(); };
    c.querySelector(".plMore").onclick = function(){ put(); quick(false); };
    $("#pdfBox .phd").insertAdjacentElement("afterend", c);
  }
  // 연락할 고객 칸은 첫 화면이 보이면 첫 화면에, 창이 열리면 창 안에 둔다
  function callAt(){ var c = $("#boxCall"), h = $("#plStart"); if (c) !$("#pdfBox").classList.contains("open") && h && h.offsetHeight ? h.querySelector(".plB").prepend(c) : $("#pdfBox .plRow").after(c); }
  boxCall = (function(f){ return function(){ var r = f.apply(this, arguments), l = boxRead(); callAt();
    [].forEach.call(document.querySelectorAll("#boxCall [data-b]"), function(b){ var x = l.filter(function(y){ return y.bid === b.getAttribute("data-b"); })[0]; if (x && noName(x)) b.firstChild.appendChild(make("small", "", info(x, 1))); }); return r; }; })(boxCall);
  pdfBox = (function(f){ return function(){ quick(false); var r = f.apply(this, arguments); callAt(); return r; }; })(pdfBox);
  $("#pGo").addEventListener("click", function(){ GO = !PRAC.on; }, true);
  pdfBuild = (function(f){ return function(keep){ var r = f.apply(this, arguments); if (GO && keep !== true) { GO = false; if (rcOn()) rcView(); else { pdfBox(false); setView("sum"); window.scrollTo(0, 0); } } return r; }; })(pdfBuild);
  // 이름을 비운 고객끼리는 나이·성별이 같아도 보관함 칸을 따로 쓴다. 고객 링크에는 이름 없이 '고객님'으로 나간다
  boxPick = (function(f){ return function(){ if (!$("#pName").value.trim() || !isNo($("#pName").value)) return f.apply(this, arguments); if (FRESH || !BOX_ID) BOX_ID = boxId(); FRESH = false; }; })(boxPick);
  slimData = (function(f){ return function(){ var d = f.apply(this, arguments); if (isNo(d.customer)) d.customer = ""; return d; }; })(slimData);
  cutGuideText = bare(cutGuideText); track = bare(track); sayMask = bare(sayMask); repName = bare(repName);
  nagMsg = (function(f){ return function(x){ return f(x.f && isNo(x.f.name) ? Object.assign({}, x, { f: Object.assign({}, x.f, { name: "" }) }) : x); }; })(nagMsg);
  RS_T.who = (function(f){ return function(n){ return f(isNo(n) ? "" : n); }; })(RS_T.who);
  // 이름 없는 고객은 성별·보험 건수·보험료로 구별하고, 보관함에서 바로 이름을 적는다
  var noName = function(x){ return isNo((x.f || {}).name || x.data.customer); };
  function info(x, age){ var d = x.data; return [age && +d.age ? d.age + BOX_T.age : "", d.sex ? T.q[d.sex === "남" ? 17 : 18] : "", d.contracts && !d.noAna ? T.q[16].replace("$n", d.contracts).replace("$p", (+d.premiumNow || 0).toLocaleString("en-US")) : ""].filter(Boolean).join(" · "); }
  function nameIt(bid, v){
    boxSet(bid, function(x){ x.f = Object.assign({}, x.f, { name: v }); x.data.customer = v; x.k = boxSig(x.f, x.data); });
    var s = RS_PENDING;
    if (s && s.bid === bid) { s.f = Object.assign({}, s.f, { name: v }); s.data.customer = v; try { localStorage.setItem(RS_KEY, JSON.stringify(s)); } catch (e) {} rsCard(); resume(); }
    else if (bid === BOX_ID && DATA.fromPdf) { if (isNo($("#pName").value)) $("#pName").value = v; DATA.customer = v; renderAll(); buildForm(); rsSave(); }
    boxDraw(BOX_GOT && !BOX_GOT.no ? BOX_GOT : undefined); boxCall();
  }
  boxDraw = (function(f){ return function(){
    var keep = {}, at = document.activeElement; [].forEach.call(document.querySelectorAll("#boxList .plNm input"), function(i){ keep[i.closest(".bxr").getAttribute("data-b")] = [i.value, i === at]; }); // 열어 봤는지 물어본 뒤 다시 그려도 적던 이름을 지킨다
    var r = f.apply(this, arguments), l = boxRead();
    [].forEach.call(document.querySelectorAll("#boxList .bxr"), function(e){
      var bid = e.getAttribute("data-b"), x = l.filter(function(y){ return y.bid === bid; })[0]; if (!x || !noName(x)) return;
      var m = make("form", "plNm", ""), i = make("input", "", ""), b = make("button", "", T.q[15]), k = keep[bid]; i.maxLength = 20; i.autocomplete = "off"; i.placeholder = T.q[14]; i.setAttribute("aria-label", T.q[14]);
      m.appendChild(make("p", "", info(x))); m.appendChild(i); m.appendChild(b); m.onsubmit = function(ev){ ev.preventDefault(); var v = i.value.trim(); if (isNo(v)) i.focus(); else nameIt(bid, v); };
      e.querySelector(".bxn").after(m); if (k) { i.value = k[0]; if (k[1]) i.focus(); }
    }); return r; }; })(boxDraw);
  // 만들기 창에서 보던 읽기 안내(빨간 줄)를 결과 화면에서도 열 수 있게
  nxtDraw = (function(f){ return function(){ var r = f.apply(this, arguments), n = $("#nxt"), k = document.querySelectorAll("#pResult .prc.bad").length, m = n && !n.hidden && k && n.querySelector("small"), b;
    if (m) { b = make("a", "plNt", T.q[12].replace("$", k)); b.href = "#"; b.onclick = function(e){ e.preventDefault(); pdfBox(true); $("#pResult .prc.bad").scrollIntoView({ block: "center" }); }; m.appendChild(b); } return r; }; })(nxtDraw);
  function resume(){ // 쓰던 고객이 있으면 첫 화면 맨 위에서 바로 잇는다
    var s = RS_PENDING, o = $(".plRs"); if (!s) return; if (o) o.remove(); var d = make("div", "plRs", ""), b = make("button", "", T.q[11]), t = make("span", "", "📝 " + T.q[10]);
    t.appendChild(make("small", "", [RS_T.who(s.data.customer), noName(s) ? info(s, 1) : "", rsWhen(s.t)].filter(Boolean).join(" · "))); b.type = "button"; b.onclick = rsRestore; d.appendChild(t); d.appendChild(b); $("#plStart .plB").insertAdjacentElement("afterbegin", d);
  }

  var css = document.createElement("style");
  css.textContent = "#pdfBox .pwin{display:flex;flex-direction:column}#pdfBox .pwin>*{order:3;flex:none}#pdfBox .pwin>.phd{order:0}#pdfBox .pwin>.phd~:has(#vpko){order:1}#pdfBox .pwin>#pResume{order:2}"
    + "#pdfBox .plRow{display:flex;gap:8px;margin:0 0 14px}#pdfBox .plRow>*{flex:1 1 0;min-width:0;margin:0}#pdfBox .plRow #pPrac small{display:none}#pdfBox .plRow button{width:100%;height:100%;min-height:44px;margin:0;padding:8px 10px;border:1px solid #D1D5DB;border-radius:12px;background:#fff;color:#1A1A1A;font:700 14px Pretendard,sans-serif}"
    + "#pdfBox .plH{margin:4px 0 8px;font:800 16px Pretendard,sans-serif;color:var(--ink)}#pdfBox .plW{display:block;margin:0 0 2px;font:700 13px Pretendard,sans-serif;color:var(--red)}#pdfBox .pd2 .pdz{border-color:#9CA3AF}#pdfBox .psafe{margin:14px 0 0}"
    + ".plHow{margin:0 0 10px;text-align:left;border-radius:12px;background:#F3F4F6;color:#374151;font:500 14px/1.6 Pretendard,sans-serif;word-break:keep-all}.plHow summary{padding:11px 14px;min-height:44px;font-weight:700;cursor:pointer}.plHow ol{margin:0;padding:0 16px 12px 34px}.plHow li{margin:4px 0}"
    + "#plQ{display:none}html.plQ #pdfBox .pwin{max-width:460px}html.plQ #pdfBox .pwin>*:not(.phd):not(#plQ){display:none!important}html.plQ #plQ{display:block;font-family:Pretendard,sans-serif;word-break:keep-all}#plQ h3{margin:14px 0 14px;font:800 21px/1.35 Pretendard,sans-serif}#plSay{margin:6px 0 0;padding:11px 14px;border-radius:12px;background:#ECFDF3;color:#14532D;font:700 14.5px/1.5 Pretendard,sans-serif;overflow-wrap:anywhere}#plQ.busy #plSay{background:#FFF7E6;color:#6B4E16}#plQ.busy>:not(#plSay){opacity:.35;pointer-events:none}"
    + "#plQ label{display:block;margin:0 0 12px;font:700 14px Pretendard,sans-serif;color:#374151}#plQ input{display:block;width:100%;height:52px;margin-top:5px;padding:0 14px;border:1.5px solid #9CA3AF;border-radius:12px;font:700 19px Pretendard,sans-serif;box-sizing:border-box}#plName{font-weight:500!important}.plSx{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.plSx button{min-height:64px;padding:8px;border:0;border-radius:16px;background:var(--red);color:#fff;font:800 17px/1.3 Pretendard,sans-serif;cursor:pointer}#plErr{margin:9px 0 0;text-align:center;color:var(--red);font:700 14.5px Pretendard,sans-serif}#plErr:empty{display:none}.plMore{display:block;width:100%;min-height:44px;margin-top:12px;border:0;background:none;color:#4B5563;font:600 14px Pretendard,sans-serif;text-decoration:underline;cursor:pointer}"
    + ".plRs{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 12px;padding:12px 14px;border-radius:16px;background:#FFF7E6;box-shadow:inset 0 0 0 1px #F0CF94;text-align:left;font:800 15px Pretendard,sans-serif;color:#3B2A10}#plStart .plRs small{margin-top:3px;color:#6B4E16}.plRs button{flex:none;min-height:44px;padding:0 16px;border:0;border-radius:999px;background:#1A1A1A;color:#fff;font:700 14.5px Pretendard,sans-serif;cursor:pointer}#nxt .plNt{margin:0 0 0 8px;padding:0;min-height:0;border:0;background:none;color:#B3122E;font:700 13px Pretendard,sans-serif;text-decoration:underline;box-shadow:none}"
    + "#plSay{white-space:pre-line}#plQ.bad #plSay{background:#FEECEC;color:#8E1024}.plRe{display:none;width:100%;min-height:56px;margin-top:12px;border:0;border-radius:16px;background:var(--red);color:#fff;font:800 17px/1.3 Pretendard,sans-serif;cursor:pointer}#plQ.bad .plRe{display:block}#plQ.bad:not(.none) .plRe{min-height:44px;background:#fff;color:var(--red);box-shadow:inset 0 0 0 1px var(--red);font-size:15px}#plQ.none>:is(h3,label,.plSx,#plErr){display:none}"
    + ".plNm{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 8px}.plNm p{flex:1 1 100%;margin:0;font:600 14px/1.45 Pretendard,sans-serif;color:#374151}.plNm input{flex:1 1 0;min-width:0;min-height:44px;box-sizing:border-box;padding:0 12px;border:1px solid #9CA3AF;border-radius:12px;font:500 16px Pretendard,sans-serif}.plNm button{flex:none;min-height:44px;padding:0 16px;border:0;border-radius:12px;background:#1A1A1A;color:#fff;font:700 14.5px Pretendard,sans-serif;cursor:pointer}#boxCall [data-b] span:first-child small{display:block;font-weight:500}"
    + "#plHint{margin:8px 0 0;text-align:center;font:600 14px Pretendard,sans-serif;color:#4B5563}#plHint:empty{display:none}"
    + "#plStart{display:none;max-width:1000px;margin:clamp(16px,4vh,44px) auto 110px;padding:0 20px;word-break:keep-all;hyphens:auto;color:var(--ink)}html.plEmpty:not(.ordOn) #plStart{display:grid;grid-template-columns:1.25fr 1fr;gap:28px;align-items:center}html.plEmpty:not(.ordOn) :is(#vSum,#vPt,#sumJ),#vAsk.on~#plStart{display:none!important}"
    // 제안서가 없을 때는 제안서를 다루는 단추를 감춘다. 담보 풀이를 보는 동안에는 첫 화면으로 돌아올 ① 단추만 남긴다 (캡틴 2026-12-31)
    + "html.plEmpty:not(.ordOn) .bar :is(#bPt,#bOrd,#bSay,#bList,#bJs,#bPrint,#bLink),html.plEmpty:not(.ordOn) body:not(:has(#vAsk.on)) #bSum{display:none!important}"
    + "#plStart h2{margin:0 0 10px;font:800 32px/1.3 Pretendard,sans-serif}#plStart h2 b{color:var(--red);font-weight:900}#plStart p{margin:0 0 16px;font:500 16px/1.55 Pretendard,sans-serif;color:#4B5563}#plStart small{display:block;margin-top:9px;font:500 12.5px/1.5 Pretendard,sans-serif;color:#4B5563}"
    + "#plStart .plX{background:#fff;border-radius:18px;padding:16px 18px;box-shadow:0 10px 30px rgba(15,23,42,.1)}#plStart .plT span{display:inline-block;padding:4px 11px;border-radius:999px;background:#FEF3C7;color:#78350F;font:700 12.5px Pretendard,sans-serif}"
    + "#plStart table{width:100%;border-collapse:collapse;margin:8px 0 12px;font:700 15px/1.35 Pretendard,sans-serif}#plStart th{padding:4px 0;font-size:12.5px;color:#4B5563;text-align:right}#plStart td{padding:8px 0;border-top:1px solid var(--line);text-align:right;white-space:nowrap}#plStart td:first-child{text-align:left;overflow-wrap:anywhere;white-space:normal;padding-right:8px}#plStart td:nth-child(2){color:#4B5563;font-weight:600}#plStart td:nth-child(3){padding-left:14px;color:var(--red);font-size:19px;font-weight:900}"
    + "#plStart ul{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none}#plStart li{padding:6px 11px;border-radius:999px;background:#F3F4F6;font:700 12.5px Pretendard,sans-serif}"
    + "#plStart .plB{text-align:center}#plStart .plD{position:relative;overflow:hidden;display:block;width:100%;padding:34px 16px;border:0;border-radius:22px;background:var(--red);color:#fff;box-shadow:0 12px 30px rgba(179,18,46,.32);cursor:pointer;font-family:Pretendard,sans-serif}#plStart .plD i{display:block;margin-bottom:8px;font:400 44px/1 sans-serif}#plStart .plD b{display:block;font-size:23px;font-weight:800;line-height:1.3}#plStart .plD span{margin-top:6px;font-size:14.5px;font-weight:600}#plStart .plD.on{outline:4px dashed #FACC15;outline-offset:4px}#plStart .plD:focus-visible{outline:4px solid #FACC15;outline-offset:3px}"
    + "#plStart .plD::after{content:'';position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);animation:vbS 2.6s ease-in-out infinite;pointer-events:none}@media(prefers-reduced-motion:reduce){#plStart .plD::after{display:none}}"
    + "#plStart .plHow li{padding:0;border-radius:0;background:none;font:500 14px/1.6 Pretendard,sans-serif}#plStart .plHow{margin:12px 0 0;background:#fff;border:1px solid #E5E7EB}#plStart .plS{margin:12px 0 16px;font-size:14px}#plStart :is(.plGo,.plTry){display:block;width:100%;min-height:48px;margin:0 0 9px;border:1px solid #D1D5DB;border-radius:999px;background:#fff;color:#1A1A1A;font:700 15px Pretendard,sans-serif;cursor:pointer}"
    + "@media(max-width:760px){#vSum .sdb{margin:8px 0 12px auto}html.plUsed #plStart .plB{order:-1}html.plEmpty:not(.ordOn) #plStart{grid-template-columns:minmax(0,1fr);gap:14px;padding:0 14px}#plStart h2{font-size:25px;margin-bottom:6px}#plStart p{font-size:14.5px;margin-bottom:10px}#plStart .plX{padding:12px 14px}#plStart table{font-size:14px;margin:4px 0 8px}#plStart td{padding:5px 0}#plStart td:nth-child(3){font-size:17px;padding-left:8px}#plStart li{padding:5px 9px;font-size:12px}#plStart .plD{padding:18px 14px}#plStart .plD i{display:none}#plStart .plD b{font-size:21px}}"
    + "@media(max-width:760px){body:has(#pdfBox.open) #syNav{display:none!important}}@media print{#plStart{display:none!important}}";
  document.head.appendChild(css);
  arrange(); quickCard(); startCard(); resume();
  var h = make("p", "", ""); h.id = "plHint"; h.setAttribute("role", "status"); $("#pGo").insertAdjacentElement("afterend", h);
  pdfStatus = (function(f){ return function(){ var r = f.apply(this, arguments); hint(); return r; }; })(pdfStatus);
  // 제안서가 없으면 그리지 않는다. 숨긴 채 그리면 느리고, 쪽 높이가 0이라 채움 카드가 1쪽에 몰린다. 앞 고객의 제안서도 지운다
  drawView = (function(f){ return function(v){ if (v === "ask" || !root.classList.contains("plEmpty")) return f.apply(this, arguments); $("#vSum").innerHTML = $("#stage").innerHTML = ""; PTQ = null; }; })(drawView);
  renderAll = (function(f){ return function(){ root.classList.toggle("plEmpty", isEmpty()); var r = f.apply(this, arguments); empty(); return r; }; })(renderAll);
  ["#pName", "#pAge"].forEach(function(s){ $(s).addEventListener("input", hint); });
  new MutationObserver(empty).observe($("#panel"), { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(hint).observe($("#pShotR"), { childList: true });
  hint(); empty();
  if (root.classList.contains("plEmpty")) pdfBox(false); // 늘 첫 화면부터. 쓰던 고객은 그 위의 [이어서 쓰기]로 (캡틴 2026-12-30)
})();
