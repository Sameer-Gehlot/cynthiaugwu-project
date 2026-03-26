var timeout;

const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
});


// function chaptaCircleKaro() {
//     var xScale = 1;
//     var yScale = 1;

//     var xprev = 0;
//     var yprev = 0;
//     window.addEventListener("mousemove", function (e) {
//         xScale = gsap.utils.clamp(.8, 1.2, e.clientX - xprev);
//         yScale = gsap.utils.clamp(.8, 1.2, e.clientY - yprev);


//         x.prev = e.clientX;
//         y.prev = e.clientY;

      


//     })



// }
// var cursor = document.getElementById("minicircle");
// function movecircle() {
//     window.addEventListener("mousemove", (e) => {
//    document.getElementById("minicircle").style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
//     });
// }
// movecircle();
// var cursor = document.getElementById("minicircle");



// main.addEventListener("mousemove", function (dets) {

//     gsap.to("#minicircle", {
//         x: dets.x,
//         y: dets.y,
//         duration: 1.3,
//         ease: "power4.out",
//     });
// });
var timeout;
function circleChaptaKaro() {
    // define default scale value
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;

    window.addEventListener("mousemove", function (dets) {
        clearTimeout(timeout);

        xscale = gsap.utils.clamp(0.6, 1.2, dets.clientX - xprev);
        yscale = gsap.utils.clamp(0.6, 1.2, dets.clientY - yprev);

        xprev = dets.clientX;
        yprev = dets.clientY;

        circleMouseFollower(xscale, yscale);

        timeout = setTimeout(function () {
            document.querySelector(
                "#minicircle"
            ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1, 1)`;
        }, 100);
    });
}

function circleMouseFollower(xscale, yscale) {
    main.addEventListener("mousemove", function (dets) {
        document.querySelector(
            "#minicircle"
        ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
    });
}

circleMouseFollower();
circleChaptaKaro();


var tl = gsap.timeline()


var tl = gsap.timeline();

var tl = gsap.timeline();

// bottom → top fill
tl.to(".fill-text", {
    backgroundPosition: "top",
    duration: .5,
    ease: "power2.inOut"
});

// loader exit
tl.to("#loader", {
    y: "-100%",
    duration: 1,
    ease: "power4.inOut"
});


tl.from("#nav",{
    y: -10,
    opacity: 0,
    duration: 1.5,
    ease: "expo.inOut",
})
 tl.to(".hidepro", {
    y: 0,
     duration: 2,
     delay:-1,
    ease: "expo.inOut",
    stagger: .2,
})
tl.from("#herofooter", {
    y: -10,
    opacity: 0,
    duration: 1.5,
    delay: -1,
    ease: "expo.inOut",
    
})






// tl.from("#hero #heading #pro", {
//     y: 70,
//     opacity: 0,
//     // duration: 1,
//     ease: "expo.inOut"
// })

// tl.from("#hero #heading #sectext", {
//     y: 70,
//     opacity: 0,
//     // duration: 1,
//    ease: "expo.inOut"
// })
   
// tl.from("#hero #heading h4", {
//     y: 70,
//     opacity: 0,
//     // duration: 1,
//    ease: "expo.inOut"
// })

// tl.from("#hero #rightheading h4", {
//     y: -70,
//     opacity: 0,
//     // duration: 1,
//    ease: "expo.inOut"
// })

document.querySelectorAll(".elem").forEach(function (elem) {
    var rotate = 0;
    var diffrot = 0;

    elem.addEventListener("mouseleave", function (dets) {
        gsap.to(elem.querySelector("img"), {
            opacity: 0,
            ease: Power3,
            duration: 0.5,
        });
    });

    elem.addEventListener("mousemove", function (dets) {
        var diff = dets.clientY - elem.getBoundingClientRect().top;
        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;
        gsap.to(elem.querySelector("img"), {
            opacity: 1,
            ease: Power3,
            top: diff,
            left: dets.clientX,
            rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
        });
    });
});

document.querySelectorAll(".hover-underline").forEach(function (elem) {

    var line = document.createElement("span");

    // style apply
    line.style.position = "absolute";
    line.style.left = "0";
    line.style.bottom = "-5px";
    line.style.width = "100%";
    line.style.height = "2px";
    line.style.background = "white";
    line.style.transform = "scaleX(0)";
    line.style.transformOrigin = "left";

    elem.appendChild(line);

    elem.addEventListener("mouseenter", function () {
        gsap.to(line, {
            scaleX: 1,
            transformOrigin: "left",
            duration: 0.4,
            ease: "power2.out"
        });
    });

    elem.addEventListener("mouseleave", function () {
        gsap.to(line, {
            scaleX: 0,
            transformOrigin: "right",
            duration: 0.4,
            ease: "power2.in"
        });
    });

});