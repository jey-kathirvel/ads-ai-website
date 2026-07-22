/* ===========================================================
ADS AI WEBSITE
Version : 2.0
app.js
===========================================================*/

"use strict";

/* ===========================================================
DOM READY
===========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initStickyHeader();
    initSmoothScroll();
    initScrollReveal();
    initCounterAnimation();
    initTypingTerminal();
    initActiveNavigation();
    initCardHover();

});

/* ===========================================================
STICKY HEADER
===========================================================*/

function initStickyHeader(){

    const header=document.querySelector(".header");

    if(!header) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY>40){

            header.classList.add("scrolled");

        }else{

            header.classList.remove("scrolled");

        }

    });

}

/* ===========================================================
SMOOTH SCROLL
===========================================================*/

function initSmoothScroll(){

    document.querySelectorAll('a[href^="#"]').forEach(link=>{

        link.addEventListener("click",(e)=>{

            const href=link.getAttribute("href");

            if(!href || href==="#" || !href.startsWith("#")) return;

            let target=null;

            try{
                target=document.querySelector(href);
            }catch(error){
                return;
            }

            if(!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth",

                block:"start"

            });

        });

    });

}

/* ===========================================================
ACTIVE MENU
===========================================================*/

function initActiveNavigation(){

    const sections=document.querySelectorAll("section[id]");

    const navLinks=document.querySelectorAll(".nav-link");

    window.addEventListener("scroll",()=>{

        let current="";

        sections.forEach(section=>{

            const top=section.offsetTop-150;

            const height=section.offsetHeight;

            if(window.scrollY>=top && window.scrollY<top+height){

                current=section.getAttribute("id");

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#"+current){

                link.classList.add("active");

            }

        });

    });

}

/* ===========================================================
SCROLL REVEAL
===========================================================*/

function initScrollReveal(){

    const items=document.querySelectorAll(

        ".service-card,.product-card,.tech-card,.feature-card,.portfolio-card,.contact-card,.cta-box"

    );

    const observer=new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },{

        threshold:0.15

    });

    items.forEach(item=>{

        item.classList.add("fade-up");

        observer.observe(item);

    });

}

/* ===========================================================
COUNTERS
===========================================================*/

function initCounterAnimation(){

    const counters=document.querySelectorAll(".hero-stats h2");

    if(!counters.length) return;

    let started=false;

    window.addEventListener("scroll",()=>{

        if(started) return;

        const hero=document.querySelector(".hero");

        if(!hero) return;

        if(window.scrollY<hero.offsetHeight){

            started=true;

            counters.forEach(counter=>{

                animateCounter(counter);

            });

        }

    });

}

function animateCounter(element){

    const text=element.innerText;

    const number=parseInt(text.replace(/\D/g,""));

    const suffix=text.replace(/[0-9]/g,"");

    let current=0;

    const step=Math.max(1,Math.ceil(number/60));

    const timer=setInterval(()=>{

        current+=step;

        if(current>=number){

            current=number;

            clearInterval(timer);

        }

        element.innerText=current+suffix;

    },25);

}

/* ===========================================================
TERMINAL TYPING
===========================================================*/

function initTypingTerminal(){

    const terminal=document.querySelector(".terminal");

    if(!terminal) return;

    const lines=[

        "> Loading AI Engine...",

        "✓ Connecting ERP",

        "✓ Connecting CRM",

        "✓ Connecting HotelFlow",

        "✓ SprintIQ Online",

        "✓ AI Agents Running",

        "✓ Deployment Successful"

    ];

    terminal.innerHTML="";

    let index=0;

    function addLine(){

        if(index>=lines.length) return;

        const div=document.createElement("div");

        div.textContent=lines[index];

        terminal.appendChild(div);

        index++;

        setTimeout(addLine,500);

    }

    addLine();

}

/* ===========================================================
CARD HOVER
===========================================================*/

function initCardHover(){

    document.querySelectorAll(

        ".service-card,.product-card,.tech-card,.feature-card,.portfolio-card"

    ).forEach(card=>{

        card.addEventListener("mousemove",(e)=>{

            const rect=card.getBoundingClientRect();

            const x=e.clientX-rect.left;

            const y=e.clientY-rect.top;

            card.style.setProperty("--x",x+"px");

            card.style.setProperty("--y",y+"px");

        });

    });

}

/* ===========================================================
APP.JS — PART 2
PREMIUM INTERACTIONS
===========================================================*/

/* ===========================================================
HEADER SCROLL STATE
===========================================================*/

function updateHeaderState(){

    const header=document.querySelector(".header");

    if(!header) return;

    if(window.scrollY>50){

        header.style.background="rgba(5,8,22,.94)";
        header.style.boxShadow="0 12px 35px rgba(0,0,0,.25)";
        header.style.padding="10px 0";

    }else{

        header.style.background="rgba(5,8,22,.55)";
        header.style.boxShadow="none";
        header.style.padding="18px 0";

    }

}

window.addEventListener(
    "scroll",
    updateHeaderState,
    {passive:true}
);

updateHeaderState();

/* ===========================================================
SCROLL PROGRESS BAR
===========================================================*/

function initScrollProgress(){

    let progress=document.getElementById("adsScrollProgress");

    if(!progress){

        progress=document.createElement("div");

        progress.id="adsScrollProgress";

        Object.assign(progress.style,{

            position:"fixed",
            top:"0",
            left:"0",
            width:"0%",
            height:"3px",
            background:"linear-gradient(90deg,#2563eb,#06b6d4,#38bdf8)",
            zIndex:"100000",
            pointerEvents:"none",
            transition:"width .08s linear"

        });

        document.body.appendChild(progress);

    }

    function updateProgress(){

        const doc=document.documentElement;

        const maxScroll=
            doc.scrollHeight-doc.clientHeight;

        const percentage=
            maxScroll>0
            ?(doc.scrollTop/maxScroll)*100
            :0;

        progress.style.width=
            Math.min(100,Math.max(0,percentage))+"%";

    }

    window.addEventListener(
        "scroll",
        updateProgress,
        {passive:true}
    );

    updateProgress();

}

initScrollProgress();

/* ===========================================================
BACK TO TOP BUTTON
===========================================================*/

function initBackToTop(){

    let button=document.getElementById("adsBackToTop");

    if(!button){

        button=document.createElement("button");

        button.id="adsBackToTop";

        button.type="button";

        button.setAttribute(
            "aria-label",
            "Back to top"
        );

        button.innerHTML=
            '<i class="fa-solid fa-arrow-up"></i>';

        Object.assign(button.style,{

            position:"fixed",
            right:"28px",
            bottom:"28px",
            width:"56px",
            height:"56px",
            border:"0",
            borderRadius:"50%",
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            background:"linear-gradient(135deg,#2563eb,#06b6d4)",
            color:"#ffffff",
            fontSize:"20px",
            cursor:"pointer",
            zIndex:"9998",
            boxShadow:"0 15px 40px rgba(37,99,235,.35)",
            opacity:"0",
            visibility:"hidden",
            transform:"translateY(20px)",
            transition:"all .3s ease"

        });

        document.body.appendChild(button);

    }

    function updateButton(){

        if(window.scrollY>500){

            button.style.opacity="1";
            button.style.visibility="visible";
            button.style.transform="translateY(0)";

        }else{

            button.style.opacity="0";
            button.style.visibility="hidden";
            button.style.transform="translateY(20px)";

        }

    }

    button.addEventListener("click",()=>{

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

    window.addEventListener(
        "scroll",
        updateButton,
        {passive:true}
    );

    updateButton();

}

initBackToTop();

/* ===========================================================
POINTER SPOTLIGHT
===========================================================*/

function initPointerSpotlight(){

    if(
        !window.matchMedia(
            "(pointer:fine)"
        ).matches
    ) return;

    const spotlight=document.createElement("div");

    spotlight.id="adsPointerSpotlight";

    Object.assign(spotlight.style,{

        position:"fixed",
        left:"0",
        top:"0",
        width:"320px",
        height:"320px",
        borderRadius:"50%",
        pointerEvents:"none",
        zIndex:"-1",
        opacity:"0",
        background:
            "radial-gradient(circle,rgba(56,189,248,.12) 0%,rgba(37,99,235,.05) 35%,transparent 72%)",
        transform:"translate(-50%,-50%)",
        transition:"opacity .3s ease"

    });

    document.body.appendChild(spotlight);

    let mouseX=0;
    let mouseY=0;
    let currentX=0;
    let currentY=0;

    window.addEventListener("mousemove",(event)=>{

        mouseX=event.clientX;
        mouseY=event.clientY;

        spotlight.style.opacity="1";

    });

    document.documentElement.addEventListener(
        "mouseleave",
        ()=>{

            spotlight.style.opacity="0";

        }
    );

    function animateSpotlight(){

        currentX+=(mouseX-currentX)*0.12;
        currentY+=(mouseY-currentY)*0.12;

        spotlight.style.left=currentX+"px";
        spotlight.style.top=currentY+"px";

        requestAnimationFrame(animateSpotlight);

    }

    animateSpotlight();

}

initPointerSpotlight();

/* ===========================================================
HERO PARALLAX
===========================================================*/

function initHeroParallax(){

    const hero=document.querySelector(".hero");

    const card=document.querySelector(".hero-card");

    if(!hero || !card) return;

    if(
        !window.matchMedia(
            "(pointer:fine)"
        ).matches
    ) return;

    hero.addEventListener("mousemove",(event)=>{

        const rect=hero.getBoundingClientRect();

        const x=
            (event.clientX-rect.left)/
            rect.width-.5;

        const y=
            (event.clientY-rect.top)/
            rect.height-.5;

        card.style.transform=
            `perspective(1200px)
             rotateX(${y*-5}deg)
             rotateY(${x*7}deg)
             translateY(-4px)`;

    });

    hero.addEventListener("mouseleave",()=>{

        card.style.transform=
            "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)";

    });

}

initHeroParallax();

/* ===========================================================
CARD POINTER GLOW
===========================================================*/

function initCardPointerGlow(){

    const selector=[
        ".service-card",
        ".product-card",
        ".tech-card",
        ".feature-card",
        ".portfolio-card"
    ].join(",");

    document.querySelectorAll(selector).forEach(card=>{

        card.addEventListener("mousemove",(event)=>{

            const rect=card.getBoundingClientRect();

            const x=event.clientX-rect.left;
            const y=event.clientY-rect.top;

            card.style.background=
                `radial-gradient(
                    420px circle at ${x}px ${y}px,
                    rgba(56,189,248,.13),
                    rgba(255,255,255,.045) 42%,
                    rgba(255,255,255,.03) 72%
                )`;

        });

        card.addEventListener("mouseleave",()=>{

            card.style.removeProperty("background");

        });

    });

}

initCardPointerGlow();

/* ===========================================================
TECH ICON FLOAT
===========================================================*/

function initTechnologyIcons(){

    const icons=document.querySelectorAll(
        ".tech-card i"
    );

    icons.forEach((icon,index)=>{

        icon.animate(

            [

                {
                    transform:"translateY(0px)"
                },

                {
                    transform:"translateY(-8px)"
                },

                {
                    transform:"translateY(0px)"
                }

            ],

            {

                duration:2800+(index*120),

                iterations:Infinity,

                easing:"ease-in-out",

                delay:index*90

            }

        );

    });

}

initTechnologyIcons();

/* ===========================================================
BUTTON RIPPLE
===========================================================*/

function initButtonRipple(){

    document.querySelectorAll(".btn").forEach(button=>{

        button.style.position="relative";
        button.style.overflow="hidden";

        button.addEventListener("click",(event)=>{

            const rect=button.getBoundingClientRect();

            const size=
                Math.max(
                    rect.width,
                    rect.height
                )*1.5;

            const ripple=document.createElement("span");

            Object.assign(ripple.style,{

                position:"absolute",
                width:size+"px",
                height:size+"px",
                borderRadius:"50%",
                left:
                    event.clientX-
                    rect.left-
                    size/2+"px",
                top:
                    event.clientY-
                    rect.top-
                    size/2+"px",
                background:
                    "rgba(255,255,255,.28)",
                transform:"scale(0)",
                pointerEvents:"none"

            });

            button.appendChild(ripple);

            const animation=ripple.animate(

                [

                    {
                        transform:"scale(0)",
                        opacity:"1"
                    },

                    {
                        transform:"scale(1)",
                        opacity:"0"
                    }

                ],

                {

                    duration:600,
                    easing:"ease-out"

                }

            );

            animation.onfinish=()=>{

                ripple.remove();

            };

        });

    });

}

initButtonRipple();

/* ===========================================================
MOBILE NAVIGATION AUTO CLOSE
===========================================================*/

function initMobileNavigation(){

    const menu=document.getElementById("menu");

    if(!menu) return;

    document.querySelectorAll(
        "#menu .nav-link"
    ).forEach(link=>{

        link.addEventListener("click",()=>{

            if(
                window.innerWidth>=992
            ) return;

            if(
                typeof bootstrap==="undefined"
            ) return;

            const instance=
                bootstrap.Collapse.getOrCreateInstance(
                    menu,
                    {
                        toggle:false
                    }
                );

            instance.hide();

        });

    });

}

initMobileNavigation();

/* ===========================================================
FORM INTERACTION
===========================================================*/

function initContactForm(){

    const form=document.querySelector(
        ".contact-form form"
    );

    if(!form) return;

    form.addEventListener("submit",(event)=>{

        event.preventDefault();

        const button=form.querySelector(
            'button[type="submit"],button'
        );

        if(!button) return;

        const originalHTML=button.innerHTML;

        button.disabled=true;

        button.innerHTML=
            '<i class="fa-solid fa-spinner fa-spin me-2"></i>Sending...';

        setTimeout(()=>{

            button.innerHTML=
                '<i class="fa-solid fa-circle-check me-2"></i>Enquiry Ready';

            setTimeout(()=>{

                button.disabled=false;

                button.innerHTML=originalHTML;

            },1800);

        },900);

    });

}

initContactForm();

/* ===========================================================
REDUCED MOTION ACCESSIBILITY
===========================================================*/

function applyReducedMotion(){

    const reducedMotion=
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

    if(!reducedMotion.matches) return;

    document.documentElement.style.scrollBehavior="auto";

    document.querySelectorAll("*").forEach(element=>{

        element.style.animationDuration="0.01ms";
        element.style.animationIterationCount="1";
        element.style.transitionDuration="0.01ms";

    });

}

applyReducedMotion();

/* ===========================================================
APP.JS — PART 3
PERFORMANCE + FINAL PRODUCTION POLISH
===========================================================*/

/* ===========================================================
SAFE INITIAL HERO COUNTER START
===========================================================*/

function startHeroCountersOnLoad(){

    const counters=document.querySelectorAll(
        ".hero-stats h2"
    );

    if(!counters.length) return;

    const observer=new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(!entry.isIntersecting) return;

            counters.forEach(counter=>{

                if(
                    counter.dataset.animated==="true"
                ) return;

                counter.dataset.animated="true";

                animateCounter(counter);

            });

            observer.disconnect();

        });

    },{

        threshold:.25

    });

    const stats=document.querySelector(
        ".hero-stats"
    );

    if(stats){

        observer.observe(stats);

    }

}

startHeroCountersOnLoad();

/* ===========================================================
SECTION TITLE REVEAL
===========================================================*/

function initSectionTitleReveal(){

    const titles=document.querySelectorAll(
        ".section-title"
    );

    if(!titles.length) return;

    const observer=new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.animate(

                    [

                        {
                            opacity:0,
                            transform:"translateY(30px)"
                        },

                        {
                            opacity:1,
                            transform:"translateY(0)"
                        }

                    ],

                    {

                        duration:700,
                        easing:"ease-out",
                        fill:"forwards"

                    }

                );

                observer.unobserve(
                    entry.target
                );

            }

        });

    },{

        threshold:.18

    });

    titles.forEach(title=>{

        title.style.opacity="0";

        observer.observe(title);

    });

}

initSectionTitleReveal();

/* ===========================================================
LAZY LOAD IMAGES
===========================================================*/

function initLazyImages(){

    document.querySelectorAll("img").forEach(image=>{

        if(
            !image.hasAttribute("loading")
        ){

            image.setAttribute(
                "loading",
                "lazy"
            );

        }

        if(
            !image.hasAttribute("decoding")
        ){

            image.setAttribute(
                "decoding",
                "async"
            );

        }

    });

}

initLazyImages();

/* ===========================================================
EXTERNAL LINK SECURITY
===========================================================*/

function secureExternalLinks(){

    document.querySelectorAll(
        'a[target="_blank"]'
    ).forEach(link=>{

        const rel=new Set(
            (
                link.getAttribute("rel")||""
            )
            .split(/\s+/)
            .filter(Boolean)
        );

        rel.add("noopener");
        rel.add("noreferrer");

        link.setAttribute(
            "rel",
            Array.from(rel).join(" ")
        );

    });

}

secureExternalLinks();

/* ===========================================================
KEYBOARD FOCUS SUPPORT
===========================================================*/

function initKeyboardFocus(){

    document.addEventListener("keydown",(event)=>{

        if(event.key==="Tab"){

            document.body.classList.add(
                "keyboard-navigation"
            );

        }

    });

    document.addEventListener("mousedown",()=>{

        document.body.classList.remove(
            "keyboard-navigation"
        );

    });

}

initKeyboardFocus();

/* ===========================================================
WINDOW RESIZE OPTIMIZATION
===========================================================*/

function initResizeOptimization(){

    let resizeTimer=null;

    window.addEventListener("resize",()=>{

        document.body.classList.add(
            "is-resizing"
        );

        clearTimeout(resizeTimer);

        resizeTimer=setTimeout(()=>{

            document.body.classList.remove(
                "is-resizing"
            );

        },180);

    },{

        passive:true

    });

}

initResizeOptimization();

/* ===========================================================
PAGE VISIBILITY PERFORMANCE
===========================================================*/

function initVisibilityHandling(){

    document.addEventListener(
        "visibilitychange",
        ()=>{

            document.body.classList.toggle(
                "page-hidden",
                document.hidden
            );

        }
    );

}

initVisibilityHandling();

/* ===========================================================
FINAL READY STATE
===========================================================*/

window.addEventListener("load",()=>{

    document.body.classList.add(
        "ads-page-ready"
    );

});


/* ===========================================================
ADS AI V3 - AI PLAYGROUND BOUNCE PHYSICS
Lightweight requestAnimationFrame orb engine
=========================================================== */

(() => {

    "use strict";

    const playground = document.getElementById(
        "adsAiPlayground"
    );

    const scene = document.getElementById(
        "adsAiPlaygroundScene"
    );

    if (!playground || !scene) {
        return;
    }

    const orbElements = Array.from(
        scene.querySelectorAll(".ads-ai-orb")
    );

    if (!orbElements.length) {
        return;
    }

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const state = {
        width: 0,
        height: 0,
        running: false,
        frameId: 0,
        lastTime: 0,
        resizeTimer: 0
    };

    const seeds = [
        { x: 0.78, y: 0.20, vx: 0.62, vy: 0.44 },
        { x: 0.70, y: 0.66, vx: -0.54, vy: 0.48 },
        { x: 0.88, y: 0.52, vx: -0.58, vy: -0.46 },
        { x: 0.59, y: 0.34, vx: 0.48, vy: -0.52 },
        { x: 0.84, y: 0.78, vx: -0.66, vy: -0.42 },
        { x: 0.54, y: 0.74, vx: 0.56, vy: 0.38 }
    ];

    const orbs = orbElements.map((element, index) => {

        const size = Number(
            element.dataset.size
        ) || 64;

        const speed = Number(
            element.dataset.speed
        ) || 1;

        const seed = seeds[index % seeds.length];

        return {
            element,
            size,
            radius: size / 2,
            speed,
            x: 0,
            y: 0,
            vx: seed.vx * speed,
            vy: seed.vy * speed,
            seedX: seed.x,
            seedY: seed.y,
            visible: true
        };
    });

    const clamp = (value, min, max) => {
        return Math.max(
            min,
            Math.min(max, value)
        );
    };

    const measure = () => {

        const rect = scene.getBoundingClientRect();

        state.width = Math.max(
            1,
            rect.width
        );

        state.height = Math.max(
            1,
            rect.height
        );

        orbs.forEach((orb) => {

            const style = window.getComputedStyle(
                orb.element
            );

            orb.visible = (
                style.display !== "none" &&
                style.visibility !== "hidden"
            );

            if (!orb.visible) {
                return;
            }

            const renderedWidth = parseFloat(
                style.width
            );

            const renderedHeight = parseFloat(
                style.height
            );

            const renderedSize = Math.max(
                renderedWidth || orb.size,
                renderedHeight || orb.size
            );

            orb.radius = renderedSize / 2;

            if (!orb.x || !orb.y) {

                orb.x = clamp(
                    state.width * orb.seedX,
                    orb.radius,
                    state.width - orb.radius
                );

                orb.y = clamp(
                    state.height * orb.seedY,
                    orb.radius,
                    state.height - orb.radius
                );

            } else {

                orb.x = clamp(
                    orb.x,
                    orb.radius,
                    state.width - orb.radius
                );

                orb.y = clamp(
                    orb.y,
                    orb.radius,
                    state.height - orb.radius
                );
            }
        });
    };

    const resolveWalls = (orb) => {

        const minX = orb.radius;
        const maxX = state.width - orb.radius;
        const minY = orb.radius;
        const maxY = state.height - orb.radius;

        if (orb.x <= minX) {
            orb.x = minX;
            orb.vx = Math.abs(orb.vx);
        }

        if (orb.x >= maxX) {
            orb.x = maxX;
            orb.vx = -Math.abs(orb.vx);
        }

        if (orb.y <= minY) {
            orb.y = minY;
            orb.vy = Math.abs(orb.vy);
        }

        if (orb.y >= maxY) {
            orb.y = maxY;
            orb.vy = -Math.abs(orb.vy);
        }
    };

    const resolveCollision = (a, b) => {

        if (!a.visible || !b.visible) {
            return;
        }

        const dx = b.x - a.x;
        const dy = b.y - a.y;

        const minDistance = (
            a.radius +
            b.radius
        );

        const distanceSquared = (
            dx * dx +
            dy * dy
        );

        if (
            distanceSquared <= 0 ||
            distanceSquared >= minDistance * minDistance
        ) {
            return;
        }

        const distance = Math.sqrt(
            distanceSquared
        );

        const nx = dx / distance;
        const ny = dy / distance;

        const overlap = (
            minDistance -
            distance
        );

        a.x -= nx * overlap * 0.5;
        a.y -= ny * overlap * 0.5;

        b.x += nx * overlap * 0.5;
        b.y += ny * overlap * 0.5;

        const relativeVx = b.vx - a.vx;
        const relativeVy = b.vy - a.vy;

        const velocityAlongNormal = (
            relativeVx * nx +
            relativeVy * ny
        );

        if (velocityAlongNormal > 0) {
            return;
        }

        const restitution = 0.92;

        const impulse = (
            -(1 + restitution) *
            velocityAlongNormal /
            2
        );

        const impulseX = impulse * nx;
        const impulseY = impulse * ny;

        a.vx -= impulseX;
        a.vy -= impulseY;

        b.vx += impulseX;
        b.vy += impulseY;
    };

    const render = () => {

        orbs.forEach((orb) => {

            if (!orb.visible) {
                return;
            }

            orb.element.style.left = "0px";
            orb.element.style.top = "0px";

            orb.element.style.transform = (
                `translate3d(` +
                `${orb.x - orb.radius}px,` +
                `${orb.y - orb.radius}px,` +
                `0)`
            );
        });
    };

    const update = (delta) => {

        const motionScale = 46;

        orbs.forEach((orb) => {

            if (!orb.visible) {
                return;
            }

            orb.x += (
                orb.vx *
                motionScale *
                delta
            );

            orb.y += (
                orb.vy *
                motionScale *
                delta
            );

            resolveWalls(orb);
        });

        for (
            let i = 0;
            i < orbs.length;
            i += 1
        ) {
            for (
                let j = i + 1;
                j < orbs.length;
                j += 1
            ) {
                resolveCollision(
                    orbs[i],
                    orbs[j]
                );
            }
        }
    };

    const tick = (time) => {

        if (!state.running) {
            return;
        }

        if (!state.lastTime) {
            state.lastTime = time;
        }

        const delta = Math.min(
            0.034,
            Math.max(
                0,
                (time - state.lastTime) / 1000
            )
        );

        state.lastTime = time;

        update(delta);
        render();

        state.frameId = window.requestAnimationFrame(
            tick
        );
    };

    const start = () => {

        if (
            state.running ||
            reduceMotion.matches ||
            document.hidden
        ) {
            return;
        }

        measure();
        render();

        state.running = true;
        state.lastTime = 0;

        state.frameId = window.requestAnimationFrame(
            tick
        );
    };

    const stop = () => {

        state.running = false;
        state.lastTime = 0;

        if (state.frameId) {
            window.cancelAnimationFrame(
                state.frameId
            );

            state.frameId = 0;
        }
    };

    const handleResize = () => {

        window.clearTimeout(
            state.resizeTimer
        );

        state.resizeTimer = window.setTimeout(
            () => {
                measure();
                render();
            },
            120
        );
    };

    const handleVisibility = () => {

        if (document.hidden) {
            stop();
        } else {
            start();
        }
    };

    const handleMotionPreference = () => {

        if (reduceMotion.matches) {
            stop();
            measure();
            render();
        } else {
            start();
        }
    };

    window.addEventListener(
        "resize",
        handleResize,
        { passive: true }
    );

    document.addEventListener(
        "visibilitychange",
        handleVisibility
    );

    if (
        typeof reduceMotion.addEventListener ===
        "function"
    ) {
        reduceMotion.addEventListener(
            "change",
            handleMotionPreference
        );
    } else if (
        typeof reduceMotion.addListener ===
        "function"
    ) {
        reduceMotion.addListener(
            handleMotionPreference
        );
    }

    measure();
    render();
    start();

})();

/* ===========================================================
END ADS AI V3 - AI PLAYGROUND BOUNCE PHYSICS
=========================================================== */

/* ===========================================================
ADS AI V3 - AI PLAYGROUND MOUSE AND GLOW CONNECTIONS
Pointer attraction + dynamic canvas network
=========================================================== */

(() => {

    "use strict";

    const playground = document.getElementById(
        "adsAiPlayground"
    );

    const scene = document.getElementById(
        "adsAiPlaygroundScene"
    );

    const canvas = document.getElementById(
        "adsAiConnections"
    );

    if (!playground || !scene || !canvas) {
        return;
    }

    const context = canvas.getContext(
        "2d",
        {
            alpha: true
        }
    );

    if (!context) {
        return;
    }

    const orbElements = Array.from(
        scene.querySelectorAll(".ads-ai-orb")
    );

    if (!orbElements.length) {
        return;
    }

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    const state = {
        width: 0,
        height: 0,
        dpr: 1,
        running: false,
        frameId: 0,
        resizeTimer: 0,
        pointer: {
            x: 0,
            y: 0,
            active: false
        }
    };

    const clamp = (value, min, max) => {
        return Math.max(
            min,
            Math.min(max, value)
        );
    };

    const getOrbCenter = (element) => {

        const sceneRect = scene.getBoundingClientRect();
        const orbRect = element.getBoundingClientRect();

        return {
            x:
                orbRect.left -
                sceneRect.left +
                orbRect.width / 2,

            y:
                orbRect.top -
                sceneRect.top +
                orbRect.height / 2,

            radius:
                Math.max(
                    orbRect.width,
                    orbRect.height
                ) / 2,

            visible:
                orbRect.width > 0 &&
                orbRect.height > 0
        };
    };

    const resizeCanvas = () => {

        const rect = scene.getBoundingClientRect();

        state.width = Math.max(
            1,
            rect.width
        );

        state.height = Math.max(
            1,
            rect.height
        );

        state.dpr = clamp(
            window.devicePixelRatio || 1,
            1,
            2
        );

        canvas.width = Math.round(
            state.width * state.dpr
        );

        canvas.height = Math.round(
            state.height * state.dpr
        );

        canvas.style.width = (
            state.width + "px"
        );

        canvas.style.height = (
            state.height + "px"
        );

        context.setTransform(
            state.dpr,
            0,
            0,
            state.dpr,
            0,
            0
        );
    };

    const drawLine = (
        ax,
        ay,
        bx,
        by,
        alpha,
        width
    ) => {

        const gradient = context.createLinearGradient(
            ax,
            ay,
            bx,
            by
        );

        gradient.addColorStop(
            0,
            `rgba(79,124,255,${alpha})`
        );

        gradient.addColorStop(
            0.5,
            `rgba(6,182,212,${alpha * 0.92})`
        );

        gradient.addColorStop(
            1,
            `rgba(236,72,153,${alpha * 0.78})`
        );

        context.beginPath();

        context.moveTo(
            ax,
            ay
        );

        context.lineTo(
            bx,
            by
        );

        context.strokeStyle = gradient;

        context.lineWidth = width;

        context.stroke();
    };

    const drawOrbConnections = (centers) => {

        const threshold = Math.min(
            250,
            Math.max(
                150,
                state.width * 0.22
            )
        );

        for (
            let i = 0;
            i < centers.length;
            i += 1
        ) {
            for (
                let j = i + 1;
                j < centers.length;
                j += 1
            ) {

                const a = centers[i];
                const b = centers[j];

                if (!a.visible || !b.visible) {
                    continue;
                }

                const dx = b.x - a.x;
                const dy = b.y - a.y;

                const distance = Math.hypot(
                    dx,
                    dy
                );

                if (distance >= threshold) {
                    continue;
                }

                const strength = (
                    1 -
                    distance / threshold
                );

                const alpha = (
                    0.08 +
                    strength * 0.28
                );

                drawLine(
                    a.x,
                    a.y,
                    b.x,
                    b.y,
                    alpha,
                    0.7 + strength * 1.1
                );
            }
        }
    };

    const drawPointerConnections = (centers) => {

        if (
            !state.pointer.active ||
            !finePointer.matches
        ) {
            return;
        }

        const threshold = 210;

        centers.forEach((orb) => {

            if (!orb.visible) {
                return;
            }

            const dx = (
                state.pointer.x -
                orb.x
            );

            const dy = (
                state.pointer.y -
                orb.y
            );

            const distance = Math.hypot(
                dx,
                dy
            );

            if (distance >= threshold) {
                return;
            }

            const strength = (
                1 -
                distance / threshold
            );

            drawLine(
                orb.x,
                orb.y,
                state.pointer.x,
                state.pointer.y,
                0.08 + strength * 0.32,
                0.8 + strength * 1.25
            );
        });
    };

    const applyPointerReaction = (centers) => {

        if (
            !state.pointer.active ||
            !finePointer.matches
        ) {
            orbElements.forEach((element) => {
                element.style.setProperty(
                    "--ads-pointer-x",
                    "0px"
                );

                element.style.setProperty(
                    "--ads-pointer-y",
                    "0px"
                );
            });

            return;
        }

        const radius = 230;

        centers.forEach((orb, index) => {

            const element = orbElements[index];

            if (!orb.visible) {
                return;
            }

            const dx = (
                orb.x -
                state.pointer.x
            );

            const dy = (
                orb.y -
                state.pointer.y
            );

            const distance = Math.max(
                1,
                Math.hypot(dx, dy)
            );

            if (distance >= radius) {

                element.style.setProperty(
                    "--ads-pointer-x",
                    "0px"
                );

                element.style.setProperty(
                    "--ads-pointer-y",
                    "0px"
                );

                return;
            }

            const strength = (
                1 -
                distance / radius
            );

            const push = (
                10 * strength
            );

            element.style.setProperty(
                "--ads-pointer-x",
                `${(dx / distance) * push}px`
            );

            element.style.setProperty(
                "--ads-pointer-y",
                `${(dy / distance) * push}px`
            );
        });
    };

    const render = () => {

        context.clearRect(
            0,
            0,
            state.width,
            state.height
        );

        const centers = orbElements.map(
            getOrbCenter
        );

        drawOrbConnections(
            centers
        );

        drawPointerConnections(
            centers
        );

        applyPointerReaction(
            centers
        );
    };

    const tick = () => {

        if (!state.running) {
            return;
        }

        render();

        state.frameId = window.requestAnimationFrame(
            tick
        );
    };

    const start = () => {

        if (
            state.running ||
            document.hidden ||
            reduceMotion.matches
        ) {
            return;
        }

        resizeCanvas();

        state.running = true;

        state.frameId = window.requestAnimationFrame(
            tick
        );
    };

    const stop = () => {

        state.running = false;

        if (state.frameId) {

            window.cancelAnimationFrame(
                state.frameId
            );

            state.frameId = 0;
        }

        context.clearRect(
            0,
            0,
            state.width,
            state.height
        );
    };

    const updatePointer = (event) => {

        if (!finePointer.matches) {
            return;
        }

        const rect = scene.getBoundingClientRect();

        state.pointer.x = (
            event.clientX -
            rect.left
        );

        state.pointer.y = (
            event.clientY -
            rect.top
        );

        state.pointer.active = (
            state.pointer.x >= 0 &&
            state.pointer.x <= rect.width &&
            state.pointer.y >= 0 &&
            state.pointer.y <= rect.height
        );
    };

    const clearPointer = () => {

        state.pointer.active = false;
    };

    const handleResize = () => {

        window.clearTimeout(
            state.resizeTimer
        );

        state.resizeTimer = window.setTimeout(
            () => {
                resizeCanvas();
                render();
            },
            120
        );
    };

    const handleVisibility = () => {

        if (document.hidden) {
            stop();
        } else {
            start();
        }
    };

    const handleMotionPreference = () => {

        if (reduceMotion.matches) {
            stop();
        } else {
            start();
        }
    };

    window.addEventListener(
        "pointermove",
        updatePointer,
        {
            passive: true
        }
    );

    window.addEventListener(
        "blur",
        clearPointer
    );

    scene.addEventListener(
        "pointerleave",
        clearPointer
    );

    window.addEventListener(
        "resize",
        handleResize,
        {
            passive: true
        }
    );

    document.addEventListener(
        "visibilitychange",
        handleVisibility
    );

    if (
        typeof reduceMotion.addEventListener ===
        "function"
    ) {
        reduceMotion.addEventListener(
            "change",
            handleMotionPreference
        );
    }

    resizeCanvas();
    start();

})();

/* ===========================================================
END ADS AI V3 - AI PLAYGROUND MOUSE AND GLOW CONNECTIONS
=========================================================== */

/* ===========================================================
ADS AI V3 - ORB 5 SECOND BLAST LIFECYCLE JS
=========================================================== */

(() => {

    "use strict";

    const initAdsAiOrbBlastLifecycle = () => {

        const playground =
            document.getElementById("adsAiPlayground");

        if (!playground) {
            return;
        }

        /*
         * Prevent duplicate timers if another initialization
         * path invokes this function again.
         */
        if (playground.dataset.blastLifecycleReady === "1") {
            return;
        }

        playground.dataset.blastLifecycleReady = "1";

        /*
         * Always begin each fresh page load visible.
         */
        playground.classList.remove(
            "ads-ai-playground--blast",
            "ads-ai-playground--vanished"
        );

        /*
         * Five seconds of visible playground motion.
         */
        window.setTimeout(() => {

            if (!playground.isConnected) {
                return;
            }

            playground.classList.add(
                "ads-ai-playground--blast"
            );

            /*
             * Wait for staggered blast animation to finish,
             * then remove the complete playground visually.
             */
            window.setTimeout(() => {

                if (!playground.isConnected) {
                    return;
                }

                playground.classList.add(
                    "ads-ai-playground--vanished"
                );

            }, 1100);

        }, 5000);

    };

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initAdsAiOrbBlastLifecycle,
            { once:true }
        );

    } else {

        initAdsAiOrbBlastLifecycle();

    }

})();

/* ===========================================================
END ADS AI V3 - ORB 5 SECOND BLAST LIFECYCLE JS
=========================================================== */

/* ===========================================================
ADS AI V3 - EXACT 5 SECOND VISIBILITY LOCK JS
=========================================================== */

(() => {

    "use strict";

    const startExactOrbLifecycle = () => {

        const playground =
            document.getElementById("adsAiPlayground");

        if (!playground) {
            return;
        }

        /*
         * Remove any state left by competing code
         * during this page initialization.
         */
        playground.classList.remove(
            "ads-ai-playground--blast",
            "ads-ai-playground--vanished"
        );

        /*
         * Unique lifecycle token.
         */
        const token =
            String(Date.now());

        playground.dataset.exactLifecycleToken =
            token;

        /*
         * Continuously protect initial visible state
         * for the complete five-second play window.
         */
        const visibilityGuard =
            window.setInterval(() => {

                if (!playground.isConnected) {

                    window.clearInterval(
                        visibilityGuard
                    );

                    return;
                }

                if (
                    playground.dataset.exactLifecycleToken
                    !== token
                ) {

                    window.clearInterval(
                        visibilityGuard
                    );

                    return;
                }

                playground.classList.remove(
                    "ads-ai-playground--blast",
                    "ads-ai-playground--vanished"
                );

            }, 100);

        /*
         * EXACTLY after five seconds:
         * stop guard and start blast.
         */
        window.setTimeout(() => {

            window.clearInterval(
                visibilityGuard
            );

            if (!playground.isConnected) {
                return;
            }

            if (
                playground.dataset.exactLifecycleToken
                !== token
            ) {
                return;
            }

            playground.classList.remove(
                "ads-ai-playground--vanished"
            );

            playground.classList.add(
                "ads-ai-playground--blast"
            );

            /*
             * After blast animation:
             * vanish completely.
             */
            window.setTimeout(() => {

                if (!playground.isConnected) {
                    return;
                }

                playground.classList.add(
                    "ads-ai-playground--vanished"
                );

            }, 850);

        }, 5000);

    };

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            startExactOrbLifecycle,
            { once:true }
        );

    } else {

        startExactOrbLifecycle();

    }

})();

/* ===========================================================
END ADS AI V3 - EXACT 5 SECOND VISIBILITY LOCK JS
=========================================================== */

/* ADS AI V13 - SERVICE AI IFRAME MODAL */

(() => {
    "use strict";

    const experiences = [
        {
            title: "Artificial Intelligence",
            src: "assets/ai-experiences/artificial-intelligence.html"
        },
        {
            title: "AI Automation",
            src: "assets/ai-experiences/ai-automation.html"
        },
        {
            title: "Enterprise ERP",
            src: "assets/ai-experiences/enterprise-erp.html"
        },
        {
            title: "CRM Development",
            src: "assets/ai-experiences/crm-development.html"
        },
        {
            title: "Hotel Solutions",
            src: "assets/ai-experiences/hotel-solutions.html"
        },
        {
            title: "Mobile Applications",
            src: "assets/ai-experiences/mobile-applications.html"
        }
    ];

    const init = () => {
        const services = document.getElementById("services");

        if (!services) {
            return;
        }

        const cards = Array.from(
            services.querySelectorAll(".service-card")
        );

        if (cards.length !== experiences.length) {
            console.warn(
                "ADS AI V13: expected 6 service cards, found",
                cards.length
            );
            return;
        }

        let modal = document.getElementById(
            "adsAiExperienceModal"
        );

        if (!modal) {
            modal = document.createElement("div");
            modal.id = "adsAiExperienceModal";
            modal.className = "ads-ai-xp-modal";
            modal.setAttribute("aria-hidden", "true");

            modal.innerHTML = `
                <div
                    class="ads-ai-xp-modal__backdrop"
                    data-ads-ai-xp-close
                    aria-hidden="true"
                ></div>

                <div
                    class="ads-ai-xp-modal__dialog"
                    role="dialog"
                    aria-modal="true"
                    aria-label="ADS AI service experience"
                >
                    <button
                        type="button"
                        class="ads-ai-xp-modal__close"
                        data-ads-ai-xp-close
                        aria-label="Close experience"
                    >
                        <i
                            class="fa-solid fa-xmark"
                            aria-hidden="true"
                        ></i>
                    </button>

                    <iframe
                        class="ads-ai-xp-modal__frame"
                        title="ADS AI service experience"
                        loading="eager"
                        referrerpolicy="same-origin"
                    ></iframe>
                </div>
            `;

            document.body.appendChild(modal);
        }

        const frame = modal.querySelector(
            ".ads-ai-xp-modal__frame"
        );

        const closeButton = modal.querySelector(
            ".ads-ai-xp-modal__close"
        );

        let originLink = null;
        let originCard = null;
        let savedScrollY = 0;
        let closeTimer = null;

        cards.forEach((card, index) => {
            const title = card.querySelector("h3");
            const links = Array.from(
                card.querySelectorAll("a")
            );

            const learnLink = links.find(link =>
                /Learn\s+More/i.test(
                    link.textContent || ""
                )
            );

            if (!title || !learnLink) {
                console.warn(
                    "ADS AI V13: incomplete service card",
                    index + 1
                );
                return;
            }

            const actualTitle = title.textContent
                .replace(/\s+/g, " ")
                .trim();

            const expected = experiences[index];

            if (actualTitle !== expected.title) {
                console.warn(
                    "ADS AI V13: title mismatch",
                    actualTitle,
                    expected.title
                );
                return;
            }

            learnLink.setAttribute(
                "data-ads-ai-experience",
                String(index)
            );

            learnLink.setAttribute(
                "aria-haspopup",
                "dialog"
            );

            learnLink.setAttribute(
                "aria-controls",
                "adsAiExperienceModal"
            );
        });

        const restoreOrigin = () => {
            const targetScrollY = savedScrollY;

            requestAnimationFrame(() => {
                window.scrollTo({
                    top: targetScrollY,
                    left: 0,
                    behavior: "auto"
                });

                requestAnimationFrame(() => {
                    if (
                        originLink &&
                        document.contains(originLink)
                    ) {
                        originLink.focus({
                            preventScroll: true
                        });
                    }

                    if (
                        originCard &&
                        document.contains(originCard)
                    ) {
                        const rect =
                            originCard.getBoundingClientRect();

                        const visible =
                            rect.bottom > 0 &&
                            rect.top < window.innerHeight;

                        if (!visible) {
                            window.scrollTo({
                                top: targetScrollY,
                                left: 0,
                                behavior: "auto"
                            });
                        }
                    }
                });
            });
        };

        const closeModal = () => {
            if (!modal.classList.contains("is-open")) {
                return;
            }

            modal.classList.remove("is-open");
            modal.setAttribute("aria-hidden", "true");
            document.body.classList.remove(
                "ads-ai-xp-modal-open"
            );

            window.clearTimeout(closeTimer);

            closeTimer = window.setTimeout(() => {
                frame.removeAttribute("src");
                frame.title =
                    "ADS AI service experience";

                restoreOrigin();
            }, 330);
        };

        const openModal = (link, index) => {
            const experience = experiences[index];

            if (!experience) {
                return;
            }

            window.clearTimeout(closeTimer);

            originLink = link;
            originCard = link.closest(".service-card");
            savedScrollY =
                window.scrollY ||
                document.documentElement.scrollTop ||
                0;

            frame.title =
                `${experience.title} | ADS AI`;

            frame.src = experience.src;

            modal.setAttribute("aria-hidden", "false");
            document.body.classList.add(
                "ads-ai-xp-modal-open"
            );

            requestAnimationFrame(() => {
                modal.classList.add("is-open");

                requestAnimationFrame(() => {
                    closeButton.focus({
                        preventScroll: true
                    });
                });
            });
        };

        /*
         * Capture phase is intentional.
         * Existing global href="#" handlers must not
         * steal these six service interactions.
         */
        services.addEventListener(
            "click",
            event => {
                const link = event.target.closest(
                    "a[data-ads-ai-experience]"
                );

                if (!link) {
                    return;
                }

                event.preventDefault();
                event.stopPropagation();

                const index = Number(
                    link.getAttribute(
                        "data-ads-ai-experience"
                    )
                );

                openModal(link, index);
            },
            true
        );

        modal.addEventListener("click", event => {
            const closer = event.target.closest(
                "[data-ads-ai-xp-close]"
            );

            if (!closer) {
                return;
            }

            event.preventDefault();
            closeModal();
        });

        document.addEventListener("keydown", event => {
            if (
                event.key === "Escape" &&
                modal.classList.contains("is-open")
            ) {
                event.preventDefault();
                closeModal();
            }
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            init,
            { once: true }
        );
    } else {
        init();
    }
})();

/* END ADS AI V13 - SERVICE AI IFRAME MODAL */

/* ADS AI V14 - PRODUCT CARD IFRAME EXPERIENCE */

(() => {
    "use strict";

    const products = [
        {
            title: "SprintIQ",
            src:
                "assets/ai-experiences/sprintiq.html"
        },
        {
            title: "ADS ERP",
            src:
                "assets/ai-experiences/ads-erp.html"
        },
        {
            title: "ADS CRM",
            src:
                "assets/ai-experiences/ads-crm.html"
        },
        {
            title: "HotelFlow AI",
            src:
                "assets/ai-experiences/hotelflow-ai.html"
        },
        {
            title: "ExpenseIQ",
            src:
                "assets/ai-experiences/expenseiq.html"
        },
        {
            title: "ADS AI Studio",
            src:
                "assets/ai-experiences/ads-ai-studio.html"
        }
    ];

    const init = () => {

        const section =
            document.getElementById("products");

        if (!section) {
            return;
        }

        const cards = Array.from(
            section.querySelectorAll(
                ".product-card"
            )
        );

        if (cards.length !== products.length) {
            console.warn(
                "ADS AI V14: expected 6 product cards, found",
                cards.length
            );
            return;
        }

        const modal =
            document.getElementById(
                "adsAiExperienceModal"
            );

        if (!modal) {
            console.warn(
                "ADS AI V14: V13 shared modal not available"
            );
            return;
        }

        const frame =
            modal.querySelector(
                ".ads-ai-xp-modal__frame"
            );

        const closeButton =
            modal.querySelector(
                ".ads-ai-xp-modal__close"
            );

        if (!frame || !closeButton) {
            console.warn(
                "ADS AI V14: shared modal incomplete"
            );
            return;
        }

        let originCard = null;
        let savedScrollY = 0;

        cards.forEach((card, index) => {

            const heading =
                card.querySelector("h3");

            if (!heading) {
                console.warn(
                    "ADS AI V14: product heading missing",
                    index + 1
                );
                return;
            }

            const actualTitle =
                heading.textContent
                    .replace(/\s+/g, " ")
                    .trim();

            const expected =
                products[index];

            if (
                actualTitle !==
                expected.title
            ) {
                console.warn(
                    "ADS AI V14: title mismatch",
                    actualTitle,
                    expected.title
                );
                return;
            }

            card.setAttribute(
                "data-ads-ai-product-xp",
                String(index)
            );

            card.setAttribute(
                "role",
                "button"
            );

            card.setAttribute(
                "tabindex",
                "0"
            );

            card.setAttribute(
                "aria-haspopup",
                "dialog"
            );

            card.setAttribute(
                "aria-controls",
                "adsAiExperienceModal"
            );

            card.setAttribute(
                "aria-label",
                `Explore ${expected.title}`
            );
        });

        const openProduct = (
            card,
            index
        ) => {

            const product =
                products[index];

            if (!product) {
                return;
            }

            originCard = card;

            savedScrollY =
                window.scrollY ||
                document.documentElement.scrollTop ||
                0;

            /*
             * Shared V13 modal is reused.
             * We provide V14 origin metadata so
             * restoration remains product-card aware.
             */
            modal.dataset.adsAiV14Origin = "product";
            modal.dataset.adsAiV14ScrollY =
                String(savedScrollY);

            frame.title =
                `${product.title} | ADS AI`;

            frame.src =
                product.src;

            modal.setAttribute(
                "aria-hidden",
                "false"
            );

            document.body.classList.add(
                "ads-ai-xp-modal-open"
            );

            requestAnimationFrame(() => {

                modal.classList.add(
                    "is-open"
                );

                requestAnimationFrame(() => {
                    closeButton.focus({
                        preventScroll:true
                    });
                });
            });
        };

        section.addEventListener(
            "click",
            event => {

                const card =
                    event.target.closest(
                        ".product-card[data-ads-ai-product-xp]"
                    );

                if (!card) {
                    return;
                }

                /*
                 * Preserve any genuine nested
                 * interactive control.
                 */
                const interactive =
                    event.target.closest(
                        "a,button,input,select,textarea"
                    );

                if (
                    interactive &&
                    interactive !== card
                ) {
                    return;
                }

                event.preventDefault();
                event.stopPropagation();

                const index =
                    Number(
                        card.getAttribute(
                            "data-ads-ai-product-xp"
                        )
                    );

                openProduct(
                    card,
                    index
                );
            },
            true
        );

        section.addEventListener(
            "keydown",
            event => {

                if (
                    event.key !== "Enter" &&
                    event.key !== " "
                ) {
                    return;
                }

                const card =
                    event.target.closest(
                        ".product-card[data-ads-ai-product-xp]"
                    );

                if (!card) {
                    return;
                }

                event.preventDefault();
                event.stopPropagation();

                const index =
                    Number(
                        card.getAttribute(
                            "data-ads-ai-product-xp"
                        )
                    );

                openProduct(
                    card,
                    index
                );
            },
            true
        );

        /*
         * V13 owns normal service close behavior.
         * This listener adds exact V14 product-card
         * restoration after the shared modal closes.
         */
        const restoreProductOrigin = () => {

            if (
                modal.dataset.adsAiV14Origin !==
                "product"
            ) {
                return;
            }

            const targetScrollY =
                Number(
                    modal.dataset.adsAiV14ScrollY ||
                    savedScrollY ||
                    0
                );

            delete modal.dataset.adsAiV14Origin;
            delete modal.dataset.adsAiV14ScrollY;

            window.setTimeout(() => {

                window.scrollTo({
                    top:targetScrollY,
                    left:0,
                    behavior:"auto"
                });

                requestAnimationFrame(() => {

                    if (
                        originCard &&
                        document.contains(originCard)
                    ) {
                        originCard.focus({
                            preventScroll:true
                        });
                    }

                    window.scrollTo({
                        top:targetScrollY,
                        left:0,
                        behavior:"auto"
                    });
                });

            }, 360);
        };

        modal.addEventListener(
            "click",
            event => {

                const closer =
                    event.target.closest(
                        "[data-ads-ai-xp-close]"
                    );

                if (!closer) {
                    return;
                }

                restoreProductOrigin();
            },
            true
        );

        document.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Escape" &&
                    modal.classList.contains(
                        "is-open"
                    )
                ) {
                    restoreProductOrigin();
                }
            },
            true
        );
    };

    if (
        document.readyState ===
        "loading"
    ) {
        document.addEventListener(
            "DOMContentLoaded",
            init,
            {
                once:true
            }
        );
    } else {
        init();
    }

})();

/* END ADS AI V14 - PRODUCT CARD IFRAME EXPERIENCE */

/* ADS AI V15 - FOOTER GLASS CARDS AI IFRAME */

document.addEventListener("DOMContentLoaded", () => {
    const links = Array.from(
        document.querySelectorAll(".ads-footer-ai-link")
    );

    if (!links.length) {
        return;
    }

    const modal = document.createElement("div");
    modal.className = "ads-footer-ai-modal";
    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `
        <div
            class="ads-footer-ai-modal__backdrop"
            data-footer-ai-close
        ></div>

        <div
            class="ads-footer-ai-modal__dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="adsFooterAiTitle"
        >
            <div class="ads-footer-ai-modal__topbar">
                <div
                    class="ads-footer-ai-modal__title"
                    id="adsFooterAiTitle"
                >
                    ADS AI
                </div>

                <button
                    type="button"
                    class="ads-footer-ai-modal__close"
                    data-footer-ai-close
                    aria-label="Close AI experience"
                >
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <iframe
                class="ads-footer-ai-modal__frame"
                title="ADS AI Experience"
                loading="eager"
            ></iframe>
        </div>
    `;

    document.body.appendChild(modal);

    const frame = modal.querySelector(
        ".ads-footer-ai-modal__frame"
    );

    const title = modal.querySelector(
        ".ads-footer-ai-modal__title"
    );

    const closeButton = modal.querySelector(
        ".ads-footer-ai-modal__close"
    );

    let originLink = null;

    const openModal = (link) => {
        const src = link.dataset.footerAi;
        const label =
            link.dataset.footerTitle ||
            link.textContent.trim() ||
            "ADS AI";

        const tone =
            link.dataset.footerTone ||
            "violet";

        if (!src) {
            return;
        }

        originLink = link;

        modal.dataset.tone = tone;
        title.textContent = `${label} · AI Experience`;
        frame.title = `${label} AI Experience`;
        frame.src = src;

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add(
            "ads-footer-ai-modal-open"
        );

        window.setTimeout(() => {
            closeButton.focus({
                preventScroll: true
            });
        }, 40);
    };

    const closeModal = () => {
        if (!modal.classList.contains("is-open")) {
            return;
        }

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove(
            "ads-footer-ai-modal-open"
        );

        frame.src = "about:blank";

        const target = originLink;
        originLink = null;

        if (target && target.isConnected) {
            window.setTimeout(() => {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                window.setTimeout(() => {
                    target.focus({
                        preventScroll: true
                    });
                }, 280);
            }, 30);
        }
    };

    links.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            openModal(link);
        });
    });

    modal
        .querySelectorAll("[data-footer-ai-close]")
        .forEach((control) => {
            control.addEventListener(
                "click",
                closeModal
            );
        });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            modal.classList.contains("is-open")
        ) {
            closeModal();
        }
    });
});

/* END ADS AI V15 - FOOTER GLASS CARDS AI IFRAME */
