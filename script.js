document.addEventListener('DOMContentLoaded', () => {
   
    const sections = document.querySelectorAll('section[id]');

    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
              
                entry.target.classList.add('is-active');
            } else {
              
                entry.target.classList.remove('is-active');
            }
        });
    }, {
        
        threshold: 0.5 
    });

    
    sections.forEach(section => {
        observer.observe(section);
    });
});

