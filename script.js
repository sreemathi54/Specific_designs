// Smooth scroll for navbar links
document.querySelectorAll('.nav-links a, .contact-link').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// CTA scroll to contact
document.getElementById("startBtn").addEventListener("click", function(){
    document.querySelector("#contact").scrollIntoView({ behavior: 'smooth' });
});
