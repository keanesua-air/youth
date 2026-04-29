document.addEventListener('DOMContentLoaded', () => {
    // State Management
    let state = {
        totalCapacity: 1000,
        currentSeats: parseInt(localStorage.getItem('currentSeats')) || 952,
        hasJoined: localStorage.getItem('hasJoined') === 'true',
        recentRSVPs: JSON.parse(localStorage.getItem('recentRSVPs')) || []
    };

    // DOM Elements
    const rsvpBtn = document.getElementById('rsvp-btn');
    const leaveBtn = document.getElementById('leave-btn');
    const currentSeatsEl = document.getElementById('current-seats');
    const progressFill = document.getElementById('progress-fill');
    const confirmationMsg = document.getElementById('confirmation-msg');
    const rsvpModal = document.getElementById('rsvp-modal');
    const closeRSVPModal = document.getElementById('close-rsvp-modal');
    const rsvpForm = document.getElementById('rsvp-form');

    // Initialize UI
    updateUI();

    // Event Listeners
    rsvpBtn.addEventListener('click', () => {
        if (state.currentSeats < state.totalCapacity) {
            rsvpModal.classList.remove('hidden');
        } else {
            alert('Sorry, the event is fully booked!');
        }
    });

    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('user-name').value;
        const email = document.getElementById('user-email').value;
        const mobile = document.getElementById('user-mobile').value;

        if (name && email && mobile) {
            joinEvent(name);
            rsvpModal.classList.add('hidden');
            rsvpForm.reset();
        }
    });

    leaveBtn.addEventListener('click', () => leaveEvent());

    closeRSVPModal.addEventListener('click', () => {
        rsvpModal.classList.add('hidden');
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === rsvpModal) {
            rsvpModal.classList.add('hidden');
        }
    });

    // Functions
    function joinEvent(userName) {
        state.hasJoined = true;
        state.currentSeats += 1;
        state.recentRSVPs.unshift({ name: userName || "You", time: "Just now" });
        saveState();
        updateUI();
        rsvpBtn.classList.add('hidden');
        leaveBtn.classList.remove('hidden');
        confirmationMsg.classList.remove('hidden');
    }

    function leaveEvent() {
        state.hasJoined = false;
        state.currentSeats -= 1;
        state.recentRSVPs.shift();
        saveState();
        updateUI();
        rsvpBtn.classList.remove('hidden');
        leaveBtn.classList.add('hidden');
        confirmationMsg.classList.add('hidden');
    }

    function updateUI() {
        currentSeatsEl.textContent = state.currentSeats;
        const percentage = (state.currentSeats / state.totalCapacity) * 100;
        progressFill.style.width = `${percentage}%`;
        if (state.hasJoined) {
            rsvpBtn.classList.add('hidden');
            leaveBtn.classList.remove('hidden');
            confirmationMsg.classList.remove('hidden');
        } else {
            rsvpBtn.classList.remove('hidden');
            leaveBtn.classList.add('hidden');
            confirmationMsg.classList.add('hidden');
        }
    }

    function saveState() {
        localStorage.setItem('currentSeats', state.currentSeats);
        localStorage.setItem('hasJoined', state.hasJoined);
        localStorage.setItem('recentRSVPs', JSON.stringify(state.recentRSVPs));
    }
});
