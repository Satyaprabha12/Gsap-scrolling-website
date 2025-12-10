const tl= gsap.timeline()
tl.from(".main",{
    y:1000,
    duration: 1,
})
tl.from("#coffeeC",{
    y:800,
    duration: 1,
    scale: 2,
    opacity: 0,
})
tl.from(".main h1",{
    y:1000,
    duration: 1,
})
tl.from(["#bean1","#bean2","#bean3","#bean4","#bean5","#bean6"], {
  y: 800,
  duration: 0,
  scale: 2,
  opacity: 0,
  ease: "back.out(1.7)",
  stagger: 0.2,
})
tl.to(["#bean1","#bean3","#bean4","#bean5","#bean6"], {
   rotation: "+=15",
   yoyo: true,
   repeat: -1,
   duration: 1,
   ease: "sine.inOut",
})
const tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: "#about",
    scroller: "body",
    scrub: 2,
    start:"0% 90%",
    end:"50% 50%"
  }
})
tl2.to("#coffeeC", {
    left: 94,
    top: 966,
    scale: 0.9,
},"same")
tl2.to("#bean2", {
    top: 885,
    left: 224,
    scale: 0.9,
},"same")
const tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: "#menu",
    scroller: "body",
    scrub: 2,
    start:"0% 90%",
    end:"50% 50%"
  }
})
tl3.to("#coffeeC", {
    left: 635,
    top: 1837,
    scale: 0.9,
    duration: 1,
},"same")
tl3.to("#bean2", {
    left: 763,
    top: 1734,
    scale: 0.9,
    rotate: 140,
},"same")
tl3.from("#can1", {
    x:-300,
    duration: 1,
    scale: 2,
    opacity: 0,
    ease: "back.out(1.7)",
    stagger: 0.2,
},"same")
tl3.from("#can2", {
    x: 300,
    duration: 1,
    scale: 2,
    opacity: 0,
    ease: "back.out(1.7)",
    stagger: 0.2,
}, "same")
tl3.from("#b1", {
    x:-300,
    duration: 1,
    rotate:200
},"same")
tl3.from("#b2", {
    x: 300,
    duration: 1,
    rotate: 200
}, "same")
const tl4 = gsap.timeline({
  scrollTrigger: {
    trigger: "#contact",
    scroller: "body",
    scrub: 2,
    start:"0% 90%",
    end:"50% 50%"
  }
})
tl4.to("#coffeeC", {
    left: 1005,
    top: 2793,
    scale: 0.9,
    duration: 1,
},"same")
tl4.to("#bean2", {
    left: 1154,
    top: 3167,
    duration: 1,
    scale: 0.9,
    rotate: 20,
    zIndex: 3
},"same")
tl4.to("#can1", {
    left: 580,
    top:  765,
    scale: 0.9,
    duration: 1,
    rotate: -20,
},"same")
tl4.to("#can2", {
    left: 161,
    top: 765,
    scale: 0.9,
    duration: 1,
    rotate: 10,
},"same")
