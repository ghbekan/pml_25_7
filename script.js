document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const actionButtons = document.querySelectorAll('.action-btn');
    const statCards = document.querySelectorAll('.stat-card');
    const activityItems = document.querySelectorAll('.activity-item');
    const chartBars = document.querySelectorAll('.chart-bar');
    
    // Add click event listeners to action buttons
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.querySelector('span').textContent;
            showNotification(`Starting ${buttonText} activity!`);
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
    
    // Add hover effects to stat cards
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Add click events to activity items
    activityItems.forEach(item => {
        item.addEventListener('click', function() {
            const activityName = this.querySelector('h3').textContent;
            showNotification(`Viewing details for ${activityName}`);
        });
    });
    
    // Add hover effects to chart bars
    chartBars.forEach(bar => {
        bar.addEventListener('mouseenter', function() {
            const height = this.style.height;
            this.style.transform = 'scaleY(1.1)';
            this.style.transformOrigin = 'bottom';
        });
        
        bar.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Simulate real-time updates for health stats
    function updateHealthStats() {
        // In a real app, this would fetch data from an API
        const heartRateElement = document.querySelector('.heart-rate').closest('.stat-card').querySelector('.stat-value');
        const stepsElement = document.querySelector('.steps').closest('.stat-card').querySelector('.stat-value');
        const waterElement = document.querySelector('.water').closest('.stat-card').querySelector('.stat-value');
        const sleepElement = document.querySelector('.sleep').closest('.stat-card').querySelector('.stat-value');
        
        // Simulate small fluctuations
        const currentHeartRate = parseInt(heartRateElement.textContent);
        const newHeartRate = Math.max(60, Math.min(90, currentHeartRate + Math.floor(Math.random() * 3) - 1));
        heartRateElement.textContent = newHeartRate;
        
        // Update steps occasionally
        if (Math.random() > 0.7) {
            const currentSteps = parseInt(stepsElement.textContent.replace(/,/g, ''));
            const newSteps = currentSteps + Math.floor(Math.random() * 10);
            stepsElement.textContent = newSteps.toLocaleString();
        }
        
        setTimeout(updateHealthStats, 5000);
    }
    
    // Start updating health stats
    updateHealthStats();
    
    // Animate progress bars on load
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });
    
    // Animate chart bars on load
    chartBars.forEach((bar, index) => {
        const height = bar.style.height;
        bar.style.height = '0';
        setTimeout(() => {
            bar.style.height = height;
        }, 500 + index * 100);
    });
    
    // Show notification function
    function showNotification(message) {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            backgroundColor: '#3b82f6',
            color: 'white',
            padding: '15px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: '1000',
            transform: 'translateY(20px)',
            opacity: '0',
            transition: 'all 0.3s ease'
        });
        
        // Add to document
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateY(20px)';
            notification.style.opacity = '0';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Add click event to stat cards for detailed view
    statCards.forEach(card => {
        card.addEventListener('click', function() {
            const statName = this.querySelector('h3').textContent;
            const statValue = this.querySelector('.stat-value').textContent;
            showNotification(`Detailed view for ${statName}: ${statValue}`);
        });
    });
});