// Toggle Sidebar
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    if (window.innerWidth <= 1024) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    } else {
        sidebar.classList.toggle('collapsed');
    }
}

// Set Active Menu Item
function setActive(element) {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');
    
    // Close sidebar on mobile after selection
    if (window.innerWidth <= 1024) {
        setTimeout(() => {
            toggleSidebar();
        }, 300);
    }
}

// Animate Numbers
function animateNumbers() {
    const counters = document.querySelectorAll('.stat-value[data-target]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 50;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        // Start animation when element is in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Approve Registration
function approveRegistration(button) {
    const row = button.closest('tr');
    const statusCell = row.querySelector('.badge');
    
    // Add loading animation
    button.innerHTML = '<span class="loading"></span>';
    button.disabled = true;
    
    setTimeout(() => {
        statusCell.className = 'badge badge-success';
        statusCell.textContent = 'Approved';
        button.parentElement.textContent = '-';
        
        // Add success animation
        row.style.background = 'rgba(22, 163, 74, 0.05)';
        setTimeout(() => {
            row.style.background = '';
        }, 1000);
    }, 1000);
}

// Show All Registrations
function showAllRegistrations() {
    const additionalRegistrations = [
        {
            name: 'Jasem Al-Otaibi',
            event: 'Motorcycle Grand Prix',
            position: 'Medical Marshal',
            date: 'Nov 26, 2024',
            experience: 'Senior',
            status: 'Pending'
        },
        {
            name: 'Maryam Al-Zaabi',
            event: 'Kuwait GT3 Series',
            position: 'Grid Marshal',
            date: 'Nov 25, 2024',
            experience: 'Expert',
            status: 'Approved'
        },
        {
            name: 'Yousef Al-Hamad',
            event: 'Karting Championship',
            position: 'Track Marshal',
            date: 'Nov 25, 2024',
            experience: 'Intermediate',
            status: 'Pending'
        }
    ];
    
    const tbody = document.getElementById('registrationTable');
    
    additionalRegistrations.forEach((reg, index) => {
        setTimeout(() => {
            const row = document.createElement('tr');
            row.style.opacity = '0';
            row.innerHTML = `
                <td><strong>${reg.name}</strong></td>
                <td>${reg.event}</td>
                <td>${reg.position}</td>
                <td>${reg.date}</td>
                <td>${reg.experience}</td>
                <td><span class="badge badge-${reg.status === 'Pending' ? 'warning' : 'success'}">${reg.status}</span></td>
                <td>${reg.status === 'Pending' ? '<button class="btn btn-success btn-sm" onclick="approveRegistration(this)"><i class="fas fa-check"></i> Approve</button>' : '-'}</td>
            `;
            tbody.appendChild(row);
            
            // Animate row appearance
            setTimeout(() => {
                row.style.transition = 'opacity 0.3s ease';
                row.style.opacity = '1';
            }, 50);
        }, index * 100);
    });
}

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        
        if (window.innerWidth > 1024) {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        }
    }, 250);
});

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    animateNumbers();
    
    // Add stagger animation to cards
    document.querySelectorAll('.animate-fade-in').forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
    });
});