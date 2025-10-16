// Client-side form validation
document.addEventListener('DOMContentLoaded', function () {
    const forms = document.querySelectorAll('#regForm, #loginForm');
    forms.forEach(form => {
        form.addEventListener('submit', function (event) {
            let valid = true;
            form.querySelectorAll('input[required]').forEach(input => {
                if (!input.value.trim()) {
                    input.classList.add('is-invalid');
                    let feedback = input.nextElementSibling;
                    if (!feedback || !feedback.classList.contains('invalid-feedback')) {
                        feedback = document.createElement('div');
                        feedback.classList.add('invalid-feedback');
                        feedback.textContent = 'This field is required.';
                        input.after(feedback);
                    }
                    valid = false;
                } else {
                    input.classList.remove('is-invalid');
                    const feedback = input.nextElementSibling;
                    if (feedback && feedback.classList.contains('invalid-feedback')) {
                        feedback.remove();
                    }
                }
            });
            if (!valid) {
                event.preventDefault();
            }
        });
    });
});