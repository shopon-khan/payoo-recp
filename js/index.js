document.getElementById('login-btn').addEventListener('click',function(e){
    e.preventDefault();
    console.log('login btn');

    // dom secletion

    const phoneNumber = document.getElementById('phone-number').value;
    console.log(phoneNumber);
    const pinNumber = document.getElementById('pin-number').value;
    console.log(pinNumber);

    if (phoneNumber === '018' && pinNumber === '1234') {
        window.location.href= "/home.html";
        
    } else {
        alert('wrong pin or phone number');
    }
    
    

});
