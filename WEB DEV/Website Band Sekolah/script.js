
    // small helper 

    document.getElementById('year').textContent = new Date().getFullYear(); 

 

    // Smooth scroll for nav links 

    document.querySelectorAll('a[href^="#"]').forEach(a=>{ 

      a.addEventListener('click', e=>{ 

        e.preventDefault(); 

        const id = a.getAttribute('href').slice(1); 

        const el = document.getElementById(id); 

        if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); 

      }) 

    }) 
