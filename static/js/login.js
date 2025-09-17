document.getElementById('loginForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageElement = document.getElementById('message');

    try {
        const response = await fetch('/login',{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({username: username, password:password}),
        });

        const data = await response.json();

        if (response.ok){
            messageElement.textContent = 'Login Successful! Redirecting...';
            messageElement.style.color = 'green';

            window.location.href = '/tasks'
        }else{
            messageElement.textContent = 'Error:' + data.message;
            messageElement.style.color = 'red' ;
        }
    }catch (error){
        messageElement.textContent = 'An error occurred. Please try again.';
        messageElement.style.color = 'red';
    }
});