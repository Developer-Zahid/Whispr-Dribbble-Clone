$(document).ready(function () {
    gsap.registerPlugin(GSDevTools, SplitText);

    const bannerTl = gsap.timeline();

    const bannerTitle = new SplitText('.header__title', {type: 'chars'});

    bannerTl.from(bannerTitle.chars, {
        yPercent: 150,
        autoAlpha: 0,
        // duration: 1,
        // ease: 'power3',
        stagger: 0.01,
    })
    .to('.header__card__media', {
        y: 0,
        scale: 1,
        stagger: 0.1,
        duration: 1,
        ease: 'power3'
    }, '<0.03')
    .from('.header__subtitle', {
        yPercent: 50,
        autoAlpha: 0,
    }, '<0.3');


    GSDevTools.create({bannerTl});
    
});