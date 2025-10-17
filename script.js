setTimeout(() => {
            document.getElementById('intro').style.display = 'none';
            document.getElementById('home').style.display = 'flex';
            document.getElementById('bg-music').play().catch(e => console.log('音樂播放失敗:', e));
        }, 5000);

      
        function toggleMenu() {
            const menu = document.getElementById('menu');
            menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
        }

        function showCircles() {
            document.getElementById('circles').style.display = 'flex';
            document.querySelector('.buttons').style.display = 'none';
        }

        let mode = '';
        function startMode(m) {
            mode = m;
            document.getElementById('home').style.display = 'none';
            document.getElementById('circles').style.display = 'none';
            const form = document.getElementById('life-card-form');
            form.style.display = 'flex';
            if (m === 'real') {
                document.getElementById('random-race').style.display = 'none';
                document.getElementById('random-name').style.display = 'none';
                document.getElementById('random-cause').style.display = 'none';
            } else {
                document.getElementById('random-race').style.display = 'inline';
                document.getElementById('random-name').style.display = 'inline';
                document.getElementById('random-cause').style.display = 'inline';
            }
        }

        const randomData = {
            race: ['人類', '貓', '狗', '植物', '物品'],
            name: ['王曉明', '小花', '阿明', '綠綠', '舊鞋子'],
            cause: ['吃提拉米蘇時呼吸導致嗆死', '老死', '意外', '壞掉', '遺忘'],
            message: ['謝謝你', '還不錯', '困惑中', '再見', '永別']
        };

        function randomField(field) {
            const input = document.getElementById(field);
            const options = randomData[field];
            input.value = options[Math.floor(Math.random() * options.length)];
        }

        function confirmCard() {
            const race = document.getElementById('race').value;
            const name = document.getElementById('name').value;
            const cause = document.getElementById('cause').value;
            const message = document.getElementById('message').value;
            if (!race || !name || !cause || !message) {
                alert('請填寫所有欄位');
                return;
            }
            if (confirm(`種族: ${race}\n姓名: ${name}\n死因: ${cause}\n訊息: ${message}\n確認資訊?`)) {
                if (confirm('是否建立生命檔案?')) {
                    // 生成PNG
                    const canvas = document.createElement('canvas');
                    canvas.width = 400;
                    canvas.height = 300;
                    const ctx = canvas.getContext('2d');
                    ctx.fillStyle = '#FFFFFF';
                    ctx.fillRect(0, 0, 400, 300);
                    ctx.fillStyle = '#000';
                    ctx.font = '20px Arial';
                    ctx.fillText(`種族: ${race}`, 20, 50);
                    ctx.fillText(`姓名: ${name}`, 20, 100);
                    ctx.fillText(`死因: ${cause}`, 20, 150);
                    ctx.fillText(`訊息: ${message}`, 20, 200);
                    const link = document.createElement('a');
                    link.download = 'life-card.png';
                    link.href = canvas.toDataURL();
                    link.click();

                    if (confirm('是否上傳到生命小卡牆?')) {
                        let cards = JSON.parse(localStorage.getItem('lifeCards')) || [];
                        cards.push({race, name, cause, message});
                        localStorage.setItem('lifeCards', JSON.stringify(cards));
                        alert('已上傳至生命小卡牆');
                    }
                    window.location.href = 'game.html';
                }
                startGame();
            }
        }

// life-card.html 表單送出 → 存入 localStorage 並導向遊戲
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("lifeForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const entity = document.getElementById("entity").value;
      const message = document.getElementById("message").value;

      const card = { name, entity, message };
      localStorage.setItem("currentCard", JSON.stringify(card));
      window.location.href = "game.html";
    });
  }



  // life-wall.html 顯示生命牆
  const wallDiv = document.getElementById("wall");
  if (wallDiv) {
    let wall = JSON.parse(localStorage.getItem("lifeWall")) || [];
    wall.forEach(c => {
      const cardDiv = document.createElement("div");
      cardDiv.className = "card";
      cardDiv.innerHTML = `<h3>${c.name}</h3><p>${c.entity}</p><p>${c.message}</p>`;
      wallDiv.appendChild(cardDiv);
    });
  }
});
