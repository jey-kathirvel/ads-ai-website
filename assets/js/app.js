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