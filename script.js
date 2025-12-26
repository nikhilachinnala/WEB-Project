document.addEventListener('DOMContentLoaded', function() {

    // --------------------------------------------------------
    // --- 1. LOGIN FORM HANDLER (for login.html) ---
    // Simulates login and redirects based on email (for Admin access)
    // ***ALERT REMOVED for smooth transition***
    // --------------------------------------------------------
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const emailInput = document.getElementById('email').value.toLowerCase(); 

            // Simulate Admin login check
            if (emailInput === 'admin@mentormatch.com') {
                // Admin redirect
                window.location.href = 'admin-dashboard.html';
            } else {
                // Default Mentee login
                window.location.href = 'dashboard.html'; 
            }
        });
    }


    // --------------------------------------------------------
    // --- 2. DYNAMIC GOAL ADDITION FEATURE (for dashboard.html) ---
    // Allows mentees to add new goals to their list dynamically
    // --------------------------------------------------------
    const addGoalButton = document.getElementById('addGoalBtn');
    const goalInput = document.getElementById('newGoalInput');
    const goalList = document.getElementById('goalList');

    if (addGoalButton && goalInput && goalList) {
        addGoalButton.addEventListener('click', function() {
            const newGoalText = goalInput.value.trim();

            if (newGoalText) {
                // Create the new goal element (a div with class 'goal-item pending')
                const newGoalItem = document.createElement('div');
                newGoalItem.className = 'goal-item pending'; 
                
                // Set the internal HTML structure for the goal item
                newGoalItem.innerHTML = `
                    <span class="goal-text">${newGoalText}</span>
                    <span class="goal-status">⏳</span>
                `;

                goalList.appendChild(newGoalItem);
                goalInput.value = '';
                
                console.log(`Goal added: ${newGoalText}`);
            } else {
                alert("Please enter text for your new goal.");
            }
        });
    }

    // --------------------------------------------------------
    // --- 3. GOAL COMPLETION TOGGLE FEATURE (for dashboard.html) ---
    // Allows mentees to click a goal to toggle its status
    // --------------------------------------------------------
    const goalListContainer = document.getElementById('goalList');

    if (goalListContainer) {
        goalListContainer.addEventListener('click', function(event) {
            const goalItem = event.target.closest('.goal-item'); 

            if (goalItem) {
                const isPending = goalItem.classList.contains('pending');

                if (isPending) {
                    // Mark as complete
                    goalItem.classList.remove('pending');
                    goalItem.classList.add('completed');
                    goalItem.querySelector('.goal-status').textContent = '✅';
                    alert('Goal marked as complete!');
                } else {
                    // Mark as pending (optional toggle)
                    goalItem.classList.remove('completed');
                    goalItem.classList.add('pending');
                    goalItem.querySelector('.goal-status').textContent = '⏳';
                    alert('Goal reverted to pending.');
                }
                
                event.stopPropagation();
            }
        });
    }

    // --------------------------------------------------------
    // --- 4. ADMIN APPROVAL FEATURE (for admin-dashboard.html) ---
    // Simulates approval of mentor applications
    // --------------------------------------------------------
    const adminPanel = document.querySelector('.upcoming-sessions-panel');

    if (adminPanel) {
        adminPanel.addEventListener('click', function(event) {
            if (event.target.classList.contains('approve-btn')) {
                const button = event.target;
                const item = button.closest('.admin-item');

                if (item) {
                    item.classList.remove('pending-review');
                    item.style.borderLeft = '5px solid #4CAF50'; 
                    item.style.backgroundColor = '#dcf7dc'; 

                    const itemText = item.querySelector('.admin-item-text');
                    itemText.textContent += ' (Approved)';
                    button.textContent = 'Approved';
                    button.disabled = true;
                    button.style.backgroundColor = '#92d192'; 

                    alert("Mentor Application Approved! User has been notified.");
                }
            }
        });
    }

}); // End of DOMContentLoaded

// --------------------------------------------------------
// --- 5. FORM VALIDATION FUNCTION (for signup.html) ---
// Note: This function is OUTSIDE of DOMContentLoaded because it's called via 'onsubmit'
// ***ALERT REMOVED for smooth transition on success***
// --------------------------------------------------------
function validateForm() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm_password').value;
    const role = document.getElementById('role').value;

    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirm_password');

    // Check: Are the fields empty?
    if (password.trim() === "" || confirmPassword.trim() === "") {
        alert("Please fill out both password fields.");
        return false;
    }

    // Check: Do the passwords match?
    if (password !== confirmPassword) {
        alert("Error: Passwords do not match!");
        passwordInput.value = '';
        confirmInput.value = '';
        passwordInput.focus();
        return false;
    }
    
    // Successful validation - REDIRECT ONLY (no alert)
    if (role === 'mentor') {
        window.location.href = 'mentor-dashboard.html';
    } else {
        window.location.href = 'dashboard.html';
    }

    // CRUCIAL: Stop the default browser form submission (prevents 405 error)
    return false; 
}