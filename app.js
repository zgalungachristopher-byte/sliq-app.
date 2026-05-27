document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('uploadForm');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const submitBtn = document.getElementById('submitBtn');
        submitBtn.innerText = 'Uploading to Sliq Engine...';
        submitBtn.disabled = true;

        const name = document.getElementById('studentName').value;
        const phone = document.getElementById('whatsappNumber').value;
        const fileInput = document.getElementById('pdfFile');
        const file = fileInput.files[0];

        const formData = new FormData();
        formData.append('fullName', name);
        formData.append('whatsapp', phone);
        formData.append('studyFile', file);

        try {
            // Replace the URL below with your actual Make.com Webhook address
            const response = await fetch('PASTE_YOUR_MAKE_WEBHOOK_URL_HERE', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                alert('Success! Your PDF is being parsed by Sliq AI. Check your WhatsApp shortly.');
                form.reset();
            } else {
                alert('Engine response failed. Check your Make.com doorbell connection.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Could not connect to the Sliq automation server.');
        } finally {
            submitBtn.innerText = 'Generate AI Notes';
            submitBtn.disabled = false;
        }
    });
});