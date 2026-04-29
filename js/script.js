document.addEventListener('DOMContentLoaded', () => {
    // State Management
    let state = {
        totalCapacity: 1000,
        currentSeats: parseInt(localStorage.getItem('currentSeats')) || 952,
        hasJoined: localStorage.getItem('hasJoined') === 'true',
        recentRSVPs: JSON.parse(localStorage.getItem('recentRSVPs')) || [
            { name: "John Tan", time: "2 hours ago" },
            { name: "Sarah Lim", time: "5 hours ago" },
            { name: "Muhammad Faiz", time: "8 hours ago" },
            { name: "Priya Das", time: "1 day ago" }
        ]
    };

    // DOM Elements
    const rsvpBtn = document.getElementById('rsvp-btn');
    const leaveBtn = document.getElementById('leave-btn');
    const currentSeatsEl = document.getElementById('current-seats');
    const progressFill = document.getElementById('progress-fill');
    const confirmationMsg = document.getElementById('confirmation-msg');
    const toggleDashboard = document.getElementById('toggle-dashboard');
    const dashboardModal = document.getElementById('dashboard-modal');
    const rsvpModal = document.getElementById('rsvp-modal');
    const closeModal = document.getElementById('close-modal');
    const closeRSVPModal = document.getElementById('close-rsvp-modal');
    const rsvpForm = document.getElementById('rsvp-form');
    const rsvpList = document.getElementById('rsvp-list');
    const dashTotal = document.getElementById('dash-total');
    const dashRemaining = document.getElementById('dash-remaining');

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

    leaveBtn.addEventListener('click', () => {
        leaveEvent();
    });

    toggleDashboard.addEventListener('click', () => {
        populateDashboard();
        dashboardModal.classList.remove('hidden');
    });

    closeModal.addEventListener('click', () => {
        dashboardModal.classList.add('hidden');
    });

    closeRSVPModal.addEventListener('click', () => {
        rsvpModal.classList.add('hidden');
    });

    // Close modals on outside click
    window.addEventListener('click', (e) => {
        if (e.target === dashboardModal) {
            dashboardModal.classList.add('hidden');
        }
        if (e.target === rsvpModal) {
            rsvpModal.classList.add('hidden');
        }
    });

    // Functions
    function joinEvent(userName) {
        state.hasJoined = true;
        state.currentSeats += 1;
        
        // Add to recent RSVPs
        state.recentRSVPs.unshift({ name: userName || "You", time: "Just now" });
        
        saveState();
        updateUI();
        
        // Success UI updates
        rsvpBtn.classList.add('hidden');
        leaveBtn.classList.remove('hidden');
        confirmationMsg.classList.remove('hidden');
    }

    function leaveEvent() {
        state.hasJoined = false;
        state.currentSeats -= 1;
        
        // Find and remove the latest RSVP added (assuming it's the top one)
        // For simplicity in this demo, we'll just remove the first "You" or the top entry if it matches
        state.recentRSVPs.shift();
        
        saveState();
        updateUI();
        
        rsvpBtn.classList.remove('hidden');
        leaveBtn.classList.add('hidden');
        confirmationMsg.classList.add('hidden');
    }

    function updateUI() {
        // Update counters
        currentSeatsEl.textContent = state.currentSeats;
        
        // Update progress bar
        const percentage = (state.currentSeats / state.totalCapacity) * 100;
        progressFill.style.width = `${percentage}%`;
        
        // Toggle buttons based on state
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

    function populateDashboard() {
        dashTotal.textContent = state.currentSeats;
        dashRemaining.textContent = state.totalCapacity - state.currentSeats;
        
        rsvpList.innerHTML = '';
        state.recentRSVPs.forEach(rsvp => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${rsvp.name}</span>
                <span class="rsvp-time">${rsvp.time}</span>
            `;
            rsvpList.appendChild(li);
        });
    }

    function saveState() {
        localStorage.setItem('currentSeats', state.currentSeats);
        localStorage.setItem('hasJoined', state.hasJoined);
        localStorage.setItem('recentRSVPs', JSON.stringify(state.recentRSVPs));
    }
});
