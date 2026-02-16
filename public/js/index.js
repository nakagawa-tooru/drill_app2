window.addEventListener('load', function(){
  const menuWin = document.getElementById("menuWin");
  const menuBtn = document.getElementById("menuBtn");
  const line1 = this.document.querySelector('.menu-line1')
  const line2 = this.document.querySelector('.menu-line2')
  const line3 = this.document.querySelector('.menu-line3')

  // 初期状態フラグ
  let isMenuOpen = false;

  menuBtn.addEventListener("click", () => {
    if(isMenuOpen){
      menuWin.style.right = "-300px"; // slide out
      // ボタンの見た目を閉じる状態に変更
      line1.setAttribute("style", "transform: rotate(0deg);");
      line2.setAttribute("style", "display: block;");
      line3.setAttribute("style", "transform:    rotate(0deg);") 
    } else {
      menuWin.style.right = "0px"; // slide in
      // ボタンの見た目を開く状態に変更
      line1.setAttribute("style", "transform: rotate(-45deg);");
      line2.setAttribute("style", "display: none;");
      line3.setAttribute("style", "transform: translate(0, -5px) rotate(45deg);") 

    }
    isMenuOpen = !isMenuOpen; // Open状態の切り替え
  });
});