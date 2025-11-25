'use strict';

{
    
    // 登録ボタンを押したときに同じ名前があれば時間が足され、なければ新しく枠が作られる
    document.querySelector('.recordButton').addEventListener('click', (e) => {
        const nameInput = document.querySelectorAll('input')[0].value.trim();
        const timeInput = document.querySelectorAll('input')[1].value.trim();
        // string方式のtimeInputを数字の分に変換する
        function timeToMinute(timeStr) {
            const [h, m] = timeStr.split(":").map(Number);
            return h * 60 + m;
        }
        // 数字の分をstring方式に変換する
        function minuteToTime(minute) {
            const h = String(Math.floor(minute / 60)).padStart(4, "0");
            const m = String(minute % 60).padStart(2, "0");
            return `${h}:${m}`;
        }
        // 記録するためのplateを作る
        class plate {
            // HTML操作部
            constructor() {

                const section = document.createElement(`section`);
                section.classList.add(`plate`);

                this.name = document.createElement(`div`);
                this.name.classList.add(`name`);
                this.name.textContent = nameInput;

                this.time = document.createElement(`div`);
                this.time.classList.add(`time`);
                this.time.textContent = minuteToTime(timeToMinute(timeInput));

                this.button = document.createElement(`button`);
                this.button.classList.add(`deleteButton`);
                this.button.textContent = `削除`;

                section.appendChild(this.name);
                section.appendChild(this.time);
                section.appendChild(this.button);
                const main = document.querySelector(`main`);
                main.appendChild(section);
            }
        }

        // inputに何も入っていないときにエラーを出す
        if (nameInput === `` && timeInput === ``) {
            alert(`名前と時間が入力されていません`);
            return false;
        }
        if (nameInput === ``) {
            alert(`名前が入力されていません`);
            return false;
        }
        if (timeInput === ``) {
            alert(`時間が入力されていません`);
            return false;
        }

        //　nameInputと同じものがすでにあるかどうかを探索し、あるならtimeInputを足す。なければ新しく枠を作る。
        const plates = document.querySelectorAll('section.plate');
        let found = false;
        plates.forEach((plate) => {
            const nameDiv = plate.querySelector('.name');
            if (nameDiv.textContent === nameInput) {
                const timeDiv = plate.querySelector('.time');
                const times = timeToMinute(timeDiv.textContent) + timeToMinute(timeInput);
                timeDiv.textContent = minuteToTime(times);
                found = true;
            }
        });
        if (!found) {
            new plate();
        }

  });

    // 削除ボタンをおすと押されたセクションのみを消す
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('deleteButton')) {
            e.target.closest('section.plate').remove();
        }
    });
}