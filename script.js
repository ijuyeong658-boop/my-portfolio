
// 상세 보기 버튼 가져오기
const buttons = document.querySelectorAll(".detail-button");

// 각 버튼에 클릭 이벤트 설정
buttons.forEach(button => {
    button.addEventListener("click", () => {

        const detail = button.nextElementSibling;

        // 상세 내용 표시 또는 숨기기
        detail.hidden = !detail.hidden;

        // 버튼 문구 변경
        button.textContent = detail.hidden
            ? "상세 보기"
            : "상세 내용 닫기";

        button.setAttribute("aria-expanded", !detail.hidden);
    });
});
