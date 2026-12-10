/* ============================================================
 아르떼조명 CS 상담자료 — 메뉴 정의 파일 (메인 목차 + 모든 페이지 상단 바 공통)
 이 파일 하나만 바꾸면 메인 목차와 모든 페이지의 상단 바 버튼이 함께 바뀝니다.
   t: 버튼 글씨   u: 주소(https://… 또는 happytalk/ 처럼 사이트 기준 경로, 비우면 준비중)
   soon:1 준비중   w:1 별도 창으로 열기   new:1 NEW 표시   nb:1 (그룹에) 상단 바에는 숨김
   nm:1 메인 목차에는 숨김(상단 바에만 표시)
 메인 목차 오른쪽 아래 '메뉴 편집'에서 버튼을 눌러 편집한 뒤 menu.js를 내려받아 교체해도 됩니다.
============================================================ */
window.ARTE_MENU = {
 "title": "아르떼조명",
 "sub": "CS 상담자료",
 "home": "https://pina-web.github.io/csallpage/",
 "groups": [
  {
   "name": "상담용 멘트 및 텍스트자료",
   "items": [
    {
     "t": "고객질문 정리",
     "u": "https://pina-web.github.io/happytalk/#faq"
    },
    {
     "t": "상담사용 매뉴얼",
     "u": "https://pina-web.github.io/happytalk/#card"
    },
    {
     "t": "이슈체커",
     "u": "https://pina-web.github.io/issueboard/"
    }
   ]
  },
  {
   "name": "상담용 툴 모음",
   "items": [
    {
     "t": "상담용 이미지 생성기",
     "u": "https://pina-web.github.io/artemaking/"
    },
    {
     "t": "도면 이미지 생성기",
     "u": "https://pina-web.github.io/artemaking/#blueprint"
    },
    {
     "t": "카드뉴스 생성기",
     "u": "https://pina-web.github.io/artedesign/"
    },
    {
     "t": "HWP파일·PPT편집기",
     "u": "https://pina-web.github.io/hangul/"
    },
    {
     "t": "시공 업무달력",
     "u": "https://pina-web.github.io/csallpage/plan/",
     "nb": 1
    }
   ]
  },
  {
   "name": "이미지 / 영상자료 모음",
   "items": [
    {
     "t": "이미지 파일 모음",
     "u": "https://pina-web.github.io/arteimagetank/"
    },
    {
     "t": "영상 파일 모음",
     "u": "https://pina-web.github.io/-artevideo/"
    },
    {
     "t": "조명 색변환 체험",
     "u": "https://pina-web.github.io/artelighting/"
    },
    {
     "t": "시공자재 리스트",
     "u": "https://pina-web.github.io/artelist/"
    },
    {
     "t": "영업용(박람회) 자료",
     "u": "",
     "soon": 1
    }
   ]
  },
  {
   "name": "필수 업무 매뉴얼",
   "items": [
    {
     "t": "필수 업무 매뉴얼",
     "u": "https://pina-web.github.io/csallpage/manual/"
    },
    {
     "t": "해피톡 매뉴얼",
     "u": "https://pina-web.github.io/csallpage/manual/#happytalk",
     "nb": 1
    },
    {
     "t": "견적서 작성법 매뉴얼",
     "u": "https://pina-web.github.io/csallpage/manual/#estimate",
     "nb": 1
    },
    {
     "t": "A/S 취소·환불 매뉴얼",
     "u": "https://pina-web.github.io/csallpage/manual/#as",
     "nb": 1
    },
    {
     "t": "신신페이 사용법",
     "u": "https://pina-web.github.io/csallpage/manual/#pay",
     "nb": 1
    },
    {
     "t": "비즈엠 발송방법",
     "u": "https://pina-web.github.io/csallpage/manual/#bzm",
     "nb": 1
    },
    {
     "t": "시공 업무달력",
     "u": "https://pina-web.github.io/csallpage/plan/",
     "nm": 1
    },
    {
     "t": "상담원용 시공가이드",
     "u": "https://pina-web.github.io/arteguide/",
     "pw": "100"
    },
    {
     "t": "PPT 매뉴얼 (업로드예정)",
     "u": "",
     "soon": 1,
     "nb": 1
    }
   ]
  },
  {
   "name": "바로가기",
   "items": [
    {
     "t": "아르떼 홈페이지",
     "u": "https://www.iotics.co.kr/home",
     "w": 1
    },
    {
     "t": "구경집 바로가기",
     "u": "https://gigantic-meteoroid-0f7.notion.site/df4188ba3fe94bff96f06edc77803940",
     "w": 1
    }
   ]
  }
 ],
 "manuals": [
  {
   "id": "happytalk",
   "t": "해피톡 매뉴얼",
   "d": "로그인부터 상담 마무리까지 해피톡 사용 순서",
   "u": "https://pina-web.github.io/artehappytalkinfo/"
  },
  {
   "id": "estimate",
   "t": "견적서 작성법 매뉴얼",
   "d": "견적서 등록·수정·공유 방법",
   "u": "https://pina-web.github.io/artewrighting/"
  },
  {
   "id": "as",
   "t": "A/S 취소·환불 매뉴얼",
   "d": "A/S 접수, 취소·환불 처리 절차",
   "u": "https://pina-web.github.io/arteas/"
  },
  {
   "id": "pay",
   "t": "신신페이 사용법",
   "d": "결제 요청·확인·취소 방법",
   "u": "https://pina-web.github.io/artepay/"
  },
  {
   "id": "bzm",
   "t": "비즈엠 발송방법",
   "d": "알림톡 템플릿 선택과 발송 절차",
   "u": "https://pina-web.github.io/bzm/"
  },
  {
   "id": "guide",
   "t": "상담원용 시공가이드",
   "d": "상담에 필요한 시공 지식 (사내 전용) · 별도 페이지",
   "u": "https://pina-web.github.io/arteguide/",
   "pw": "100",
   "ext": 1
  },
  {
   "id": "ppt",
   "t": "PPT 매뉴얼",
   "d": "업로드 예정",
   "u": "",
   "soon": 1
  }
 ],
 "base": "https://pina-web.github.io/"
};

/* ============================================================
 잠금(비밀번호) · 공통 기능 — 모든 페이지에서 함께 동작합니다.
  · 메뉴 항목에 "pw": "100" 을 넣으면 그 주소로 들어갈 때 비밀번호를 묻습니다.
  · 한 번 맞히면 브라우저를 닫을 때까지 다시 묻지 않습니다.
  · 다른 페이지 안에 끼워 넣어(iframe) 보여줄 때는 상단 바를 숨깁니다.
============================================================ */
(function(){
  var M = window.ARTE_MENU || {};
  var BASE = M.base || 'https://pina-web.github.io/';
  var framed = false; try{ framed = window.self !== window.top; }catch(e){ framed = true; }

  function res(u){ try{ return new URL(u, BASE); }catch(e){ return null; } }
  function key(u){ var x=res(u); return x ? (x.host + x.pathname.replace(/\/?$/,'/') + (x.hash||'')).toLowerCase() : ''; }

  /* 잠금 목록: 메뉴·매뉴얼 항목 중 pw 가 있는 것 */
  var LOCKS = [];
  (M.groups||[]).forEach(function(g){ (g.items||[]).forEach(function(it){ if(it.pw&&it.u) LOCKS.push({k:key(it.u), pw:String(it.pw), t:it.t}); }); });
  (M.manuals||[]).forEach(function(it){ if(it.pw&&it.u) LOCKS.push({k:key(it.u), pw:String(it.pw), t:it.t}); });

  function okKey(k){ return 'arte.unlock.'+k; }
  function isOpen(k){ try{ return sessionStorage.getItem(okKey(k))==='1'; }catch(e){ return false; } }
  function setOpen(k){ try{ sessionStorage.setItem(okKey(k),'1'); }catch(e){} }
  function find(u){ var k=key(u); for(var i=0;i<LOCKS.length;i++){ if(k===LOCKS[i].k || k.indexOf(LOCKS[i].k)===0) return LOCKS[i]; } return null; }

  /* 비밀번호 창 */
  function ask(opt){
    opt = opt || {};
    var title = opt.title || '사내 전용 자료';
    var pw = String(opt.pw==null?'':opt.pw);
    var done = opt.onOk || function(){};
    var m = document.createElement('div');
    m.setAttribute('style','position:fixed;inset:0;z-index:2147483600;background:rgba(32,30,27,.55);display:flex;align-items:center;justify-content:center;padding:20px;font-family:Pretendard,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif');
    m.innerHTML = '<div style="background:#fff;border-radius:16px;max-width:360px;width:100%;padding:26px 24px 20px;box-shadow:0 18px 50px rgba(20,18,15,.3)">'
      + '<div style="font-size:12px;font-weight:700;letter-spacing:.14em;color:#A39C8F">ARTE · 사내 전용</div>'
      + '<div style="font-size:19px;font-weight:800;letter-spacing:-.02em;margin:7px 0 4px;color:#23211D">'+String(title).replace(/[<>&]/g,'')+'</div>'
      + '<div style="font-size:13.5px;color:#6D6A63;line-height:1.65;margin-bottom:14px">비밀번호를 입력해야 볼 수 있는 자료입니다.</div>'
      + '<input type="password" inputmode="numeric" autocomplete="off" id="arteLockIn" placeholder="비밀번호" '
      + 'style="width:100%;height:46px;border:1px solid #DCD8CF;border-radius:10px;padding:0 14px;font-size:16px;letter-spacing:.1em;box-sizing:border-box;outline:0">'
      + '<div id="arteLockMsg" style="font-size:13px;color:#B5482F;min-height:19px;margin-top:7px"></div>'
      + '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:6px">'
      + '<button id="arteLockNo" style="height:40px;padding:0 15px;border:1px solid #DCD8CF;background:#fff;border-radius:10px;font-size:13.5px;font-weight:700;color:#4A463F;cursor:pointer">취소</button>'
      + '<button id="arteLockGo" style="height:40px;padding:0 19px;border:0;background:#2C2823;color:#fff;border-radius:10px;font-size:13.5px;font-weight:700;cursor:pointer">열기</button>'
      + '</div></div>';
    document.body.appendChild(m);
    var inp = m.querySelector('#arteLockIn');
    setTimeout(function(){ try{ inp.focus(); }catch(e){} }, 30);
    function close(){ try{ m.remove(); }catch(e){} }
    function go(){
      if(inp.value.trim() === pw){ close(); done(); }
      else { m.querySelector('#arteLockMsg').textContent = '비밀번호가 맞지 않습니다.'; inp.select(); }
    }
    m.querySelector('#arteLockGo').onclick = go;
    m.querySelector('#arteLockNo').onclick = close;
    inp.addEventListener('keydown', function(e){ if(e.key==='Enter') go(); if(e.key==='Escape') close(); });
    m.addEventListener('click', function(e){ if(e.target===m) close(); });
  }

  /* 잠긴 주소로 가는 링크를 가로채 비밀번호를 묻는다 */
  document.addEventListener('click', function(e){
    if(!LOCKS.length) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if(!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    var L = find(a.getAttribute('href'));
    if(!L || isOpen(L.k)) return;
    e.preventDefault(); e.stopPropagation();
    var href = a.href, tgt = a.target;
    ask({title:L.t, pw:L.pw, onOk:function(){ setOpen(L.k); if(tgt==='_blank') window.open(href,'_blank','noopener'); else location.href = href; }});
  }, true);

  /* 잠긴 페이지를 주소로 바로 열었을 때 */
  function guardSelf(){
    if(framed) return;                       // 이미 열어 둔 화면 안에서 보여주는 경우
    var L = find(location.href);
    if(!L || isOpen(L.k)) return;
    var cover = document.createElement('div');
    cover.setAttribute('style','position:fixed;inset:0;z-index:2147483500;background:#fff');
    document.documentElement.appendChild(cover);
    ask({title:L.t, pw:L.pw, onOk:function(){ setOpen(L.k); try{ cover.remove(); }catch(e){} }});
  }

  /* 다른 페이지 안에 끼워 넣어 보여줄 때는 상단 바를 숨긴다 */
  function hideBarInFrame(){
    if(!framed) return;
    var st = document.createElement('style');
    st.textContent = '.arte-bar{display:none!important}';
    document.head && document.head.appendChild(st);
  }

  /* 메뉴 항목에 "nb": 1 이 있으면 상단 바에서만 감춘다 (메인 목차에는 그대로) */
  function trimBar(){
    var bar = document.getElementById('arteBar');
    if(!bar) return;
    var box = bar.querySelector('.ab-items') || bar;
    var els = [].slice.call(box.querySelectorAll('a.ab-b,span.ab-b'));
    var k = 0, kill = [];
    (M.groups||[]).forEach(function(g){
      if(g.nb) return;
      (g.items||[]).forEach(function(it){
        var el = els[k++];
        if(el && it.nb) kill.push(el);      /* 같은 주소가 다른 자리에 또 있어도 이 자리만 지운다 */
      });
    });
    kill.forEach(function(el){ el.remove(); });
  }

  function boot(){ hideBarInFrame(); trimBar(); guardSelf(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.arteLock = {ask:ask, isOpen:isOpen, setOpen:setOpen, find:find, key:key};
})();
