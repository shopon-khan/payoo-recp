document.getElementById('loginBtn')
.addEventListener('click', function(event){
    event.preventDefault();
    console.log('loginnnnnnnnnn');
    const Amount = document.getElementById('amount').value;
   const  AmountNumber = parseFloat(Amount);
    console.log(AmountNumber);
    const pinNumber = document.getElementById('pinNumberInput').value;
    console.log(pinNumber);

    if (pinNumber === '1234') {
    //    current balance add
    const balance = document.getElementById('Balance').innerText;
    console.log(balance);
    const balanceNumber = parseFloat(balance);
    console.log(balanceNumber);

    const cashAdd = AmountNumber + balanceNumber;
    console.log(cashAdd);
    
    document.getElementById('Balance').innerText = cashAdd;
    


    
        
    } else {
        alert('Wrong pin or phone number');
    }
    
    
});

// cashout start

document.getElementById('cashoutBtn').addEventListener('click', function(e){
        e.preventDefault();
        console.log('ppppp');
        const cashOutInput = document.getElementById('cash-out-amount').value;
        const cashOutInputNumber = parseFloat(cashOutInput);
        console.log(cashOutInput,cashOutInputNumber);

        const cashoutBalance = document.getElementById('Balance').innerText;
        console.log(cashoutBalance);
        const cashoutBalanceNumber = parseFloat(cashoutBalance);
        console.log(cashoutBalanceNumber);

        const cashOutPin = document.getElementById('cash-out-pinNumber').value;
        console.log(cashOutPin );
        if (cashOutPin === '1234') {
            const updateBalance =  cashoutBalanceNumber - cashOutInputNumber;
            console.log(updateBalance);
            document.getElementById('Balance').innerText = updateBalance;
            
            
        } else {
            alert('wrong pin or password!!');
            
        }
        
        
        
        
        
});
// cash out end