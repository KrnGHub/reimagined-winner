/* ============================================
   FORM HANDLER — Validation & submission
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('inquiry-form');
    if (!form) return;

    const submitBtn = document.getElementById('submit-btn');

    // --- Validation Functions ---
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isValidPhone(phone) {
        // Allow digits, spaces, dashes, plus sign; minimum 7 digits
        const digits = phone.replace(/\D/g, '');
        return digits.length >= 7;
    }

    function showError(input, message) {
        clearError(input);
        input.style.borderColor = '#e53935';
        const errorEl = document.createElement('span');
        errorEl.className = 'form-error';
        errorEl.style.cssText = 'color:#e53935;font-size:0.8rem;display:block;margin-top:4px;font-weight:500;';
        errorEl.textContent = message;
        input.parentNode.appendChild(errorEl);
    }

    function clearError(input) {
        input.style.borderColor = '';
        const existing = input.parentNode.querySelector('.form-error');
        if (existing) existing.remove();
    }

    function clearAllErrors() {
        form.querySelectorAll('.form-error').forEach(el => el.remove());
        form.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(el => {
            el.style.borderColor = '';
        });
    }


    // --- Real-time Validation ---
    const nameInput = document.getElementById('inquiry-name');
    const emailInput = document.getElementById('inquiry-email');
    const phoneInput = document.getElementById('inquiry-phone');
    const reqInput = document.getElementById('inquiry-requirements');

    [nameInput, emailInput, phoneInput, reqInput].forEach(input => {
        if (input) {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearError(input));
        }
    });

    function validateField(input) {
        const value = input.value.trim();

        switch (input.id) {
            case 'inquiry-name':
                if (!value) showError(input, 'Please enter your name or organization');
                else if (value.length < 2) showError(input, 'Name must be at least 2 characters');
                else clearError(input);
                break;

            case 'inquiry-email':
                if (!value) showError(input, 'Email address is required');
                else if (!isValidEmail(value)) showError(input, 'Please enter a valid email address');
                else clearError(input);
                break;

            case 'inquiry-phone':
                if (!value) showError(input, 'Phone number is required');
                else if (!isValidPhone(value)) showError(input, 'Please enter a valid phone number');
                else clearError(input);
                break;

            case 'inquiry-requirements':
                if (!value) showError(input, 'Please describe your requirements');
                else if (value.length < 10) showError(input, 'Please provide more details (at least 10 characters)');
                else clearError(input);
                break;
        }
    }


    // --- Form Submission ---
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearAllErrors();

        // Validate all fields
        let isValid = true;
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const requirements = reqInput.value.trim();

        if (!name || name.length < 2) {
            showError(nameInput, name ? 'Name must be at least 2 characters' : 'Please enter your name or organization');
            isValid = false;
        }
        if (!email || !isValidEmail(email)) {
            showError(emailInput, email ? 'Please enter a valid email address' : 'Email address is required');
            isValid = false;
        }
        if (!phone || !isValidPhone(phone)) {
            showError(phoneInput, phone ? 'Please enter a valid phone number' : 'Phone number is required');
            isValid = false;
        }
        if (!requirements || requirements.length < 10) {
            showError(reqInput, requirements ? 'Please provide more details (at least 10 characters)' : 'Please describe your requirements');
            isValid = false;
        }

        if (!isValid) {
            // Scroll to first error
            const firstError = form.querySelector('.form-error');
            if (firstError) {
                firstError.closest('.form-group').scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Collect form data
        const formData = {
            name: name,
            email: email,
            phone: phone,
            businessType: document.getElementById('inquiry-type').value,
            requirements: requirements,
            timestamp: new Date().toISOString()
        };

        // Show sending state
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending Request...';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';

        // Simulate submission (replace with actual API call)
        setTimeout(() => {
            // Success state
            submitBtn.textContent = '✓ Request Sent Successfully!';
            submitBtn.classList.add('success');
            submitBtn.style.opacity = '1';
            form.reset();

            // Log data (for development — replace with actual endpoint)
            console.log('Inquiry submitted:', formData);

            // Construct mailto fallback
            const mailtoSubject = encodeURIComponent(`Bulk Inquiry from ${formData.name}`);
            const mailtoBody = encodeURIComponent(
                `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nBusiness Type: ${formData.businessType}\n\nRequirements:\n${formData.requirements}`
            );
            console.log(`Mailto link: mailto:contact@mahalaxmipaper.com?subject=${mailtoSubject}&body=${mailtoBody}`);

            // Reset button after 4 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.classList.remove('success');
                submitBtn.disabled = false;
            }, 4000);

        }, 1500);
    });

});
