/* 플래니 첫 화면 쉽게 하기: 4개 언어 화면이 함께 쓴다. 만들기 창의 순서와 안내만 맡고, 읽기·계산은 index.html 이 한다.
 * 1) 서류 넣기를 맨 앞으로  2) 만들기 단추가 안 눌릴 때 남은 일을 알림  3) 창을 닫으면 0원뿐인 빈 제안서 대신 시작 안내 */
(function(){
  "use strict";
  if (CUST) return;
  var T = {
    ko: { doc: "서류 넣기", who: "고객 정보", ana: "고객이 지금 든 보험", prop: "새로 권할 보험", prac: "🎓 연습해 보기",
      need: "서류를 하나 넣으면 만들 수 있어요", name: "이제 고객 이름을 적어 주세요", age: "이제 고객 나이를 적어 주세요",
      h: "아직 만든 제안서가 없어요", p: "보장분석이나 가입제안서 가운데 하나만 있으면 만들 수 있어요. PDF를 넣으면 되고, 보장분석은 화면 캡처 사진도 돼요.", go: "서류 넣고 만들기", try: "서류 없이 연습해 보기" },
    zh: { doc: "放入文件", who: "客户信息", ana: "客户现有的保险", prop: "准备推荐的保险", prac: "🎓 练习一下",
      need: "放入一份文件即可生成", name: "请填写客户姓名", age: "请填写客户年龄",
      h: "还没有做好的建议书", p: "保障分析（보장분석）或投保设计书（가입제안서）有一份就能生成。PDF可以，保障分析的截图也可以。", go: "放入文件并生成", try: "没有文件，先练习" },
    vi: { doc: "Đưa tài liệu vào", who: "Thông tin khách hàng", ana: "Bảo hiểm khách đang có", prop: "Bảo hiểm sẽ đề xuất", prac: "🎓 Luyện tập",
      need: "Chỉ cần đưa vào một tài liệu là làm được", name: "Hãy nhập tên khách hàng", age: "Hãy nhập tuổi khách hàng",
      h: "Chưa có bản đề xuất nào", p: "Chỉ cần một trong hai: phân tích quyền lợi (보장분석) hoặc bảng thiết kế hợp đồng (가입제안서). Dùng PDF, hoặc ảnh chụp màn hình phân tích quyền lợi.", go: "Đưa tài liệu và tạo", try: "Luyện tập không cần tài liệu" },
    ru: { doc: "Добавьте документы", who: "Данные клиента", ana: "Что уже есть у клиента", prop: "Что вы предлагаете", prac: "🎓 Тренировка",
      need: "Достаточно добавить один документ", name: "Теперь укажите имя клиента", age: "Теперь укажите возраст клиента",
      h: "Готовых предложений пока нет", p: "Достаточно одного документа: анализ покрытия (보장분석) или коммерческое предложение (가입제안서). Подойдёт PDF, а для анализа покрытия и снимок экрана.", go: "Добавить и создать", try: "Попробовать без документов" }
  }[(document.documentElement.lang || "ko").slice(0, 2)];
  var $ = function(s){ return document.querySelector(s); }, root = document.documentElement;

  /* 1) 순서: 연습·보관함(한 줄) → 서류 → 고객 정보 → 만들기 → 개인정보 안내 */
  function make(tag, cls, text){ var e = document.createElement(tag); e.className = cls; e.textContent = text; return e; }
  function arrange(){
    var win = $("#pdfBox .pwin"), docs = $("#pdfBox .pd2"), who = $("#pdfBox .pf3"), safe = $("#pdfBox .psafe"), prac = $("#pPrac"), box = $("#pBox"), row = make("div", "plRow", "");
    docs.insertAdjacentElement("beforebegin", make("h3", "plH", T.doc));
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
    h.textContent = !$("#pGo").disabled || shot ? "" : !has ? T.need : !$("#pName").value.trim() ? T.name : T.age;
  }

  /* 3) 창을 닫았을 때: 아무것도 넣지 않은 처음 상태면 시작 안내를 보인다. 숫자를 직접 고치는 중이면 제안서를 그대로 둔다 */
  var blank = JSON.stringify(DATA);
  function empty(){ root.classList.toggle("plEmpty", !DATA.fromPdf && !PRAC.on && !$("#panel").classList.contains("open") && JSON.stringify(DATA) === blank); }
  function startCard(){
    var c = make("section", "", ""), go = make("button", "plGo", T.go), pr = make("button", "plTry", T.try); c.id = "plStart"; go.type = pr.type = "button";
    c.appendChild(make("h2", "", T.h)); c.appendChild(make("p", "", T.p)); c.appendChild(go); c.appendChild(pr);
    go.onclick = function(){ pdfBox(true); }; pr.onclick = pracStart;
    $("#vAsk").insertAdjacentElement("afterend", c);
  }

  var css = document.createElement("style");
  css.textContent = "#pdfBox .pwin{display:flex;flex-direction:column}#pdfBox .pwin>*{order:3;flex:none}#pdfBox .pwin>.phd{order:0}#pdfBox .pwin>.phd~:has(#vpko){order:1}#pdfBox .pwin>#pResume{order:2}"
    + "#pdfBox .plRow{display:flex;gap:8px;margin:0 0 14px}#pdfBox .plRow>*{flex:1 1 0;min-width:0;margin:0}#pdfBox .plRow #pPrac small{display:none}#pdfBox .plRow button{width:100%;height:100%;min-height:44px;margin:0;padding:8px 10px;border:1px solid #D1D5DB;border-radius:12px;background:#fff;color:#1A1A1A;font:700 14px Pretendard,sans-serif}"
    + "#pdfBox .plH{margin:4px 0 8px;font:800 16px Pretendard,sans-serif;color:var(--ink)}#pdfBox .plW{display:block;margin:0 0 2px;font:700 13px Pretendard,sans-serif;color:var(--red)}#pdfBox .pd2 .pdz{border-color:#9CA3AF}#pdfBox .psafe{margin:14px 0 0}"
    + "#plHint{margin:8px 0 0;text-align:center;font:600 14px Pretendard,sans-serif;color:#4B5563}#plHint:empty{display:none}"
    + "#plStart{display:none;max-width:560px;margin:clamp(40px,12vh,120px) auto;padding:0 24px;text-align:center;word-break:keep-all}html.plEmpty:not(.ordOn) #plStart{display:block}html.plEmpty:not(.ordOn) :is(#vSum,#vPt,#sumJ),#vAsk.on~#plStart{display:none!important}"
    + "#plStart h2{margin:0 0 10px;font:800 26px/1.35 Pretendard,sans-serif;color:var(--ink)}#plStart p{margin:0 0 24px;font:500 16px/1.6 Pretendard,sans-serif;color:#4B5563}#plStart button{display:block;width:100%;max-width:340px;min-height:52px;margin:0 auto 10px;border-radius:999px;cursor:pointer;font:700 16px Pretendard,sans-serif}#plStart .plGo{border:0;background:var(--red);color:#fff}#plStart .plTry{border:1px solid #D1D5DB;background:#fff;color:#1A1A1A}"
    + "@media(max-width:760px){body:has(#pdfBox.open) #syNav{display:none!important}}@media print{#plStart{display:none!important}}";
  document.head.appendChild(css);
  arrange(); startCard();
  var h = make("p", "", ""); h.id = "plHint"; h.setAttribute("role", "status"); $("#pGo").insertAdjacentElement("afterend", h);
  pdfStatus = (function(f){ return function(){ var r = f.apply(this, arguments); hint(); return r; }; })(pdfStatus);
  renderAll = (function(f){ return function(){ root.classList.remove("plEmpty"); var r = f.apply(this, arguments); empty(); return r; }; })(renderAll); // 숨긴 채 그리면 쪽 높이가 0이라 채움 카드가 1쪽에 몰린다
  ["#pName", "#pAge"].forEach(function(s){ $(s).addEventListener("input", hint); });
  new MutationObserver(empty).observe($("#panel"), { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(hint).observe($("#pShotR"), { childList: true });
  hint(); empty();
})();
