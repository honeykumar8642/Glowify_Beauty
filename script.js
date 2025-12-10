let tl = gsap.timeline();
let t2 = gsap.timeline();
const boxes = document.querySelectorAll(".img-box");

let activeIndex = 0;

function activateBox(index) {
  boxes.forEach((box, i) => {
    const overlay = box.querySelector(".overlay");
    const code = box.querySelector(".code");

    if (i === index) {
   
      gsap.to(box, {
        width: 350,
        height: 350,
        duration: 0.4,
        ease: "power2.out",
      });

      gsap.to(overlay, { opacity: 1, duration: 0.3 });
      gsap.to(code, { opacity: 1, duration: 0.3 });
    } else {
      
      gsap.to(box, {
        width: 70,
        height: 350,
        duration: 0.4,
        ease: "power2.out",
      });

      gsap.to(overlay, { opacity: 0, duration: 0.3 });
      gsap.to(code, { opacity: 0, duration: 0.3 });
    }
  });
}

boxes.forEach((box, index) => {
  box.addEventListener("mouseenter", () => activateBox(index));
  box.addEventListener("click", () => activateBox(index));
});

// Initialize first active
activateBox(activeIndex);

tl.from(".main #nav h3", {
    x:20,
    
    stagger:1,
     opacity:0

})

tl.from(".hero",{
    opacity:0,
    scale:3,
    duration:1
})

tl.from("#heading h3",{
    x:-200,
    opacity:0,

})
tl.from("#heading h4",{
    delay:.5,
    x:200,
    opacity:0,
    
})
tl.from("#btn",{
    x:-20,
    scale:0,
    opacity:0
})
tl.from("#feat_list ul li",{
    x:-20,
    duration:.5,
    delay:.1,
    opacity:0
})
tl.from(".about",{
    opacity:0
})

gsap.from(".about #img_div .img_cont", {
    x: -200,        // move from left side
    opacity: 0,     // fade in
    duration: 1,
    stagger: 0.2,   // each image comes one-by-one
    scrollTrigger: {
        trigger: "#img_div",   // start when ABOUT section enters view
        scroller: "body",
        start: "top 50%",     // animate when about section is 70% down
        end: "top 10%",       // end position
        scrub: true,          // smooth animation with scroll
        // markers: true         // to debug (remove in production)
    }
});

gsap.to("#page2 #scroll-div h2",{
    transform:"translateX(-170%)",
    scrollTrigger:{
        trigger:"#page2  ",
        scroller:"body",
        start:"top 0%",
        end:"top -80%",
        scrub:4,
        pin:true
    

    }
})

  gsap.from("#footer .footer-section", {
    scrollTrigger: {
      trigger: "#footer",
      start: "top 80%", 
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out",
  });

  gsap.from("#footer .copyright", {
    scrollTrigger: {
      trigger: "#footer",
      start: "top 90%",
    },
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.5,
    ease: "power1.out",
  });



 gsap.registerPlugin(ScrollTrigger);

let row = document.querySelector(".product-row");

gsap.to(row, {
  x: () => -(row.scrollWidth - window.innerWidth),
  ease: "none",
  scrollTrigger: {
    trigger: "#product-section",
    start: "top 10%",
    end: () => "+=" + (row.scrollWidth - window.innerWidth),
    scrub: true,
    pin: true
  }
});



gsap.registerPlugin(ScrollTrigger);

// Animate left reviews from left
gsap.utils.toArray(".review.left").forEach((review) => {
  gsap.from(review, {
    x: -200,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: review,
      start: "top 80%",
      end: "top 50%",
      scrub: 1,
    },
  });
});

// Animate right reviews from right
gsap.utils.toArray(".review.right").forEach((review) => {
  gsap.from(review, {
    x: 200,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: review,
      start: "top 80%",
      end: "top 50%",
      scrub: 1,
    },
  });
});
