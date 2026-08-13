// JavaScript for dynamic role display
    const roles = [
      "Web Developer",
      "Full Stack Java Developer",
      "Software Engineer"
    ];

    let index = 0;
    setInterval(() => {
      index = (index + 1) % roles.length;
      document.getElementById("roleText").textContent = roles[index];
    }, 2000);


     let slide = [
        document.getElementById('msg1'),
        document.getElementById('msg2'),
        document.getElementById('msg3'),
       ];

         let currentSlide = 0;

            setInterval(() => {
            slide[currentSlide].style.display = 'none';
            currentSlide = (currentSlide + 1) % slide.length;
            slide[currentSlide].style.display = 'block';
            }, 2000);
