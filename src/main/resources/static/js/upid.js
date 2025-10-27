// U+ID 로그인 화면
function renderUpid() {
  return `
    <div class="upid-card">
      <h2>U+ID 로그인</h2>
      <form id="upidForm">
        <div class="form-group">
          <label for="upid">아이디</label>
          <input type="text" id="upid" name="upid" placeholder="아이디 입력" required>
        </div>
        <div class="form-group">
          <label for="password">비밀번호</label>
          <input type="password" id="password" name="password" placeholder="비밀번호 입력" required>
        </div>
        <button type="submit" class="btn-primary" >로그인</button>
      </form>
      <div class="links">
        <a href="#">아이디/비밀번호 찾기</a> | 
        <a href="/signup" data-link>회원가입</a>
      </div>
	  
	  <div id="messageArea" style="margin-top: 1rem; text-align: center;"></div>
    </div>
  `;
}

// 이벤트 핸들러 등록
function attachUpidFormHandler() {
  const form = document.getElementById("upidForm");
  if (form) {
    form.addEventListener("submit", async e => {
      e.preventDefault();
      
      // 폼 데이터 수집
      const formData = new FormData(e.target);
      const id = formData.get('upid');	  
      const pw = formData.get('password');
      console.log(id, pw);
      
      const url = 'http://localhost:8080/upidTokenLogin';
      
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({ id, pw })
        });
        
        const result = await response.json();
        
        if (result.msg == "success") {
          // 성공 처리
          showSuccessMessage(messageArea, 'login이 완료되었습니다!');
          
          sessionStorage.setItem("id", id);
          
          // Access Token과 Refresh Token 저장
          if (result.accessToken) {
            sessionStorage.setItem("accessToken", result.accessToken);
            console.log("Access Token 저장됨");
          }
          
          if (result.refreshToken) {
            sessionStorage.setItem("refreshToken", result.refreshToken);
            console.log("Refresh Token 저장됨");
          }
          
          // 3초 후 홈 페이지로 이동
          setTimeout(() => {
            window.location.href = '/';
          }, 3000);
          
        } else {
          // 서버 에러 처리
          showErrorMessage(messageArea, result.msg || 'login에 실패했습니다.');
        }
      } catch (error) {
        console.error("로그인 오류:", error);
        showErrorMessage(messageArea, '로그인 중 오류가 발생했습니다.');
      }
    });
  }
}

// DOM 변경 감지 → 핸들러 부착
function setupUpidObserver() {
  const observer = new MutationObserver(() => {
    const form = document.getElementById("upidForm");
    if (form && !form.hasAttribute("data-handler-attached")) {
      attachUpidFormHandler();
      form.setAttribute("data-handler-attached", "true");
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupUpidObserver);
} else {
  setupUpidObserver();
}