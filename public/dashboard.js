document.addEventListener('DOMContentLoaded', () => {
    const socket = io();
    const historyTable = document.getElementById('history-table');
    const btnAlert = document.getElementById('btn-alert');
    const buzzerSelect = document.getElementById('buzzer-time');
    const setBuzzerBtn = document.getElementById('set-buzzer');

    let alertOn = true;

    btnAlert.addEventListener('click', () => {
        alertOn = !alertOn;
        btnAlert.innerText = alertOn ? 'Tắt cảnh báo' : 'Bật cảnh báo';
        fetch(`/alert/${alertOn ? 'ON' : 'OFF'}`).then(res => res.text()).then(console.log).catch(console.error);
    });

    setBuzzerBtn.addEventListener('click', () => {
        const sec = buzzerSelect.value;
        fetch(`/buzzer/${sec}`).then(res => res.text()).then(console.log).catch(console.error);
    });

    historyTable.addEventListener('click', e => {
        if(e.target.classList.contains('delete-btn')){
            const stt = e.target.dataset.stt;
            fetch(`/history/delete/${stt}`).then(res => res.text()).then(console.log).then(loadHistory).catch(console.error);
        }
    });

    socket.on('motion', val => { if(val === "1") loadHistory(); });

    function loadHistory(){
        fetch('/history')
            .then(res => res.json())
            .then(data => {
                historyTable.innerHTML = '';
                data.forEach(h => {
                    historyTable.innerHTML += `<tr>
                        <td>${h.stt}</td>
                        <td>${h.hour}</td>
                        <td>${h.minute}</td>
                        <td>${h.second}</td>
                        <td>${h.day}</td>
                        <td>${h.month}</td>
                        <td>${h.year}</td>
                        <td><button class="delete-btn" data-stt="${h.stt}">Xóa</button></td>
                    </tr>`;
                });
            }).catch(console.error);
    }

    loadHistory();
});
