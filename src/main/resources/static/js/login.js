

// 마이페이지 화면
function renderMyPage() {
  return `
    <div class="mypage-card">
      <h2>로그인</h2>
      <p class="subtitle">
        어떤 방법으로 로그인/회원가입 하시겠어요?<br>
        <small>기업 고객은 U+ID로 로그인해 주세요.</small>
      </p>

      <div class="login-grid">
        <button class="login-btn kakao">카카오</button>
        <button class="login-btn naver">네이버</button>
        <button class="login-btn toss">토스</button>
        <button class="login-btn upid">U+ID</button>
        <button class="login-btn mylgid">MYLGID</button>
        <button class="login-btn apple">Apple</button>
        <button class="login-btn google">구글</button>
        <button class="login-btn passkey">패스키</button>
      </div>

      <div class="keep-login">
        <label><input type="checkbox"> 로그인 상태 유지</label>
      </div>

	  <a href="/signup" data-link class="btn-outline">U+ID 회원가입 하러 가기</a>

      <div class="links">
        <a href="#">ID / 비밀번호 찾기</a> | 
        <a href="#">비회원신청</a> / 
        <a href="#">주문조회</a>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", e => {
    if (e.target.classList.contains("login-btn") && e.target.classList.contains("upid")) {
      e.preventDefault();
      navigateTo("/upid");
    }
  });
});
