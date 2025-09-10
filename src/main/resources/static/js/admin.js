// 페이지 로드 시 URL 해시로 탭 활성화
document.addEventListener('DOMContentLoaded', function() {
    const hash = window.location.hash;
    if(hash) {
        const tabTrigger = new bootstrap.Tab(document.querySelector(`[data-bs-target="${hash}"]`));
        tabTrigger.show();
    }

    // 탭 클릭 시 URL 해시에 반영
    const tabLinks = document.querySelectorAll('#adminTab button[data-bs-toggle="tab"]');
    tabLinks.forEach(btn => {
        btn.addEventListener('shown.bs.tab', function (event) {
            window.location.hash = event.target.getAttribute('data-bs-target');
        });
    });
});
