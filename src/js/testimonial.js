function changeSlide(ci){
    let slides = document.getElementsByClassName("testimonial-slide__content");
    let dots = document.getElementsByClassName("dot");

    for(let i = 0; i < slides.length; i++){
        slides[i].classList.remove("current");
        dots[i].classList.remove("active");
    }
    slides[ci].classList.add("current")
    dots[ci].classList.add("active");

}