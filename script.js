  // 1. Sembunyikan amplop dan munculkan surat
    document.getElementById('section1').style.display = 'none';
    document.getElementById('section2').style.display = 'block';
    document.body.style.backgroundColor = "#fffafa"; 

    // 2. TRIGGER MUSIK (PENTING!)
    // Kita memasukkan iframe musik tepat saat klik terjadi agar browser menganggap ini izin dari user
     musicBox = document.getElementById('music-container');
    
    // Gunakan parameter autoplay=1 dan mute=0
    musicBox.innerHTML = `
        <iframe 
            width="1" height="1" 
            src="https://www.youtube.com/embed/f1De87ETXwo?autoplay=1&mute=0" 
            frameborder="0" 
            allow="autoplay">
        </iframe>`;