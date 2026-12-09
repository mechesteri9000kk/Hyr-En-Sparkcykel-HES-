
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    console.log('Username:', username);
    console.log('Password:', password);


    if (username == 'test' && password == 'hej123') {
        window.location.href = 'inloggad.html'; 
    }

    else {
        alert('Invalid username or password. Please try again.');
    }


});

