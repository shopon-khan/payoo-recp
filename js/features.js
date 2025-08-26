document.getElementById('addMoneyBtn').addEventListener('click', function(){
    
    const addMoneyForm = document.getElementById('add-money-form').classList.remove('hidden');
    const hideCashOut = document.getElementById('cash-out-form').classList.add('hidden');
});

document.getElementById('cashOutBtn').addEventListener('click', function(){
    const cashOutFrom = document.getElementById('cash-out-form').classList.remove('hidden');
    const hideAddMoney = document.getElementById('add-money-form').classList.add('hidden');
});