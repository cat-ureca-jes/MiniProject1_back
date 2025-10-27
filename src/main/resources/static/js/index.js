// 원본 fetch 함수를 저장
const originalFetch = window.fetch;

// 전역 fetch 함수를 덮어씌움
window.fetch = async function (resource, options) {
  // 세션 스토리지에서 JWT 토큰을 가져옴
  const token = sessionStorage.getItem('jwt');

  // 토큰이 존재하면 요청 헤더에 Authorization을 추가
  if (token) {
    options = options || {}; // options가 없을 경우 초기화
    options.headers = {
      ...options.headers, // 기존 헤더들을 유지
      'Authorization': `Bearer ${token}` // 'Bearer' 접두사와 함께 토큰 추가
    };
  }

  // 수정된 options (또는 원본 options)와 함께 원본 fetch 함수를 호출
  return originalFetch(resource, options);
};

document.addEventListener('DOMContentLoaded', function() {
    // Bootstrap의 Dropdown 메뉴 활성화 (Bootstrap JS 번들에 포함되어 있지만, 명시적으로 사용 예시)
    // const dropdownElementList = [].slice.call(document.querySelectorAll('.dropdown-toggle'))
    // const dropdownList = dropdownElementList.map(function (dropdownToggleEl) {
    //   return new bootstrap.Dropdown(dropdownToggleEl)
    // })

    console.log("LG U+ 클론 페이지가 로드되었습니다.");
	
	if(sessionStorage.getItem("id")){
		console.log("logined");
		const logoutBtn = document.getElementById("logoutBtn");

		  // 내용과 스타일을 버튼처럼 바꿔주기
		  logoutBtn.innerText = "로그아웃";
		  logoutBtn.classList.add("btn", "btn-danger"); 
		  logoutBtn.style.cursor = "pointer"; // 마우스 올리면 버튼처럼
	}

    // 네비게이션 링크 클릭 이벤트 (예시)
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // event.preventDefault(); // 기본 링크 이동 동작 방지 (필요시 활성화)
            const linkText = this.textContent.trim();
            console.log(`${linkText} 링크를 클릭했습니다.`);
            // alert(`${linkText} 페이지로 이동합니다!`); // 간단한 알림 예시
            
            // 만약 드롭다운 메뉴 아이템이라면, 상위 드롭다운을 닫는 기능 추가
            if (this.closest('.dropdown-menu')) {
                const parentDropdown = this.closest('.dropdown');
                if (parentDropdown) {
                    const bsDropdown = bootstrap.Dropdown.getInstance(parentDropdown.querySelector('.dropdown-toggle'));
                    if (bsDropdown) {
                        bsDropdown.hide();
                    }
                }
            }
        });
    });
	
	// '로그아웃' 버튼 클릭 이벤트
	const logoutBtn = document.querySelector('#logoutBtn');
	if (logoutBtn) {
	    logoutBtn.addEventListener('click', function(event) {
			fetch('http://localhost:8080/upidLogout');
	        sessionStorage.removeItem("id");
			location.href="/";
	    });
	}

    // 이벤트 섹션 '이벤트 상세 보기' 버튼 클릭 이벤트 (예시)
    const eventButton = document.querySelector('.event-section .btn-info');
    if (eventButton) {
        eventButton.addEventListener('click', function(event) {
            event.preventDefault();
            console.log("이벤트 상세 보기 버튼 클릭!");
            alert("9월엔 폰교체 하자9 이벤트 페이지로 이동합니다!");
            // 실제 페이지로 이동하는 코드를 여기에 추가할 수 있습니다.
            // window.location.href = "이벤트_페이지_URL";
        });
    }

    // 푸터 링크 클릭 이벤트 (예시)
    const footerLinks = document.querySelectorAll('footer .list-inline-item a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // 기본 링크 이동 동작 방지
            const linkText = this.textContent.trim();
            console.log(`푸터의 ${linkText} 링크를 클릭했습니다.`);
            alert(`"${linkText}" 내용은 현재 클론 페이지에 구현되어 있지 않습니다.`);
        });
    });

    // 추가적인 자바스크립트 기능 (예: 스크롤 이벤트, 이미지 슬라이더, 동적 데이터 로딩 등)은 여기에 구현할 수 있습니다.
});


// 홈 화면
function renderHome() {
  return `
  <main class="container my-5" >
          <section class="jumbotron text-center bg-light p-5 rounded-3">
              <h1 class="display-4">LG U+에 오신 것을 환영합니다!</h1>
              <p class="lead">최신 모바일, 인터넷, IPTV 상품과 다양한 혜택을 만나보세요.</p>
              <hr class="my-4">
              <p>언제나 고객님의 더 나은 디지털 라이프를 위해 노력합니다.</p>
              <a class="btn btn-primary btn-lg" href="#" role="button">더 알아보기</a>
          </section>

          <!-- Event Section -->
          <section class="event-section my-5">
              <div class="row">
                  <div class="col-md-6 offset-md-3">
                      <div class="card shadow-sm">
                          <div class="card-body text-center">
                              <h2 class="card-title">9월엔 폰교체 하자9 이벤트!</h2>
                              <p class="card-text">
                                  2025-08-28 ~ 2025-09-30<br>
                                  지금 바로 새로운 폰으로 교체하고 특별한 혜택을 누리세요! [【4】](about:blank) [【5】](about:blank)
                              </p>
                              <a href="#" class="btn btn-info mt-3">이벤트 상세 보기</a>
                          </div>
                      </div>
                  </div>
              </div>
          </section>

          <!-- Feature Section (Placeholder) -->
          <section class="feature-section my-5">
              <h2 class="text-center mb-4">주요 서비스</h2>
              <div class="row text-center">
                  <div class="col-md-4">
                      <div class="p-3 border bg-light rounded-3 h-100">
                          <h3>모바일 서비스</h3>
                          <p>다양한 요금제와 최신 스마트폰을 만나보세요.</p>
                          <a href="#" class="btn btn-outline-primary">자세히 보기</a>
                      </div>
                  </div>
                  <div class="col-md-4">
                      <div class="p-3 border bg-light rounded-3 h-100">
                          <h3>인터넷/IPTV</h3>
                          <p>빠른 인터넷과 풍부한 채널의 IPTV를 경험하세요.</p>
                          <a href="#" class="btn btn-outline-primary">자세히 보기</a>
                      </div>
                  </div>
                  <div class="col-md-4">
                      <div class="p-3 border bg-light rounded-3 h-100">
                          <h3>고객 지원</h3>
                          <p>궁금한 점은 언제든지 문의하세요.</p>
                          <a href="#" class="btn btn-outline-primary">자세히 보기</a>
                      </div>
                  </div>
              </div>
          </section>
      </main>
  `;
}
