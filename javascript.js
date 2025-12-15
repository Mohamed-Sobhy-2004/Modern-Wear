let header = document.getElementById('header');
let whatwedosection = document.getElementById('what-we-do-section');
let aboutussection = document.getElementById('about-us-section');
let modernwearsection = document.getElementById('modern-wear-section');
let ourgalarysection = document.getElementById('our-galary-section');
let hupSection = document.getElementById('hup-section');

let widthsc =  window.screen.width;
function on() {
    if (widthsc <= 900 && widthsc >= 800) {
        low()
    } else if (widthsc > 1000 ) {
        max()
    } else if (widthsc <= 500){
        ffoth()
    }
    console.log(scrollY)
}

function low() {

    window.onscroll = function () {
        if (scrollY >= 50) {
            header.style.background = '#fff'
        } else {
            header.style.background = 'none'
        }

        if (scrollY >= 700) {
            whatwedosection.style.opacity = '1'
        } else {
            whatwedosection.style.opacity = '0'
        }

        if (scrollY >= 2400) {
            aboutussection.style.opacity = '1'
        } else {
            aboutussection.style.opacity = '0'
        }

        if (scrollY >= 3629) {
            modernwearsection.style.opacity = '1'
        } else {
            modernwearsection.style.opacity = '0'
        }

        if (scrollY >= 5118) {
            ourgalarysection.style.opacity = '1'
        } else {
            ourgalarysection.style.opacity = '0'
        }
        if(scrollY >= 5728){
            hupSection.style.opacity = '1'
        }else{
            hupSection.style.opacity = '0'
        }

    }
}

function max() {

    window.onscroll = function () {
        if (scrollY >= 50) {
            header.style.background = '#fff'
        } else {
            header.style.background = 'none'
        }

        if (scrollY >= 50) {
            whatwedosection.style.opacity = '1'
        } else {
            whatwedosection.style.opacity = '0'
        }

        if (scrollY >= 800) {
            aboutussection.style.opacity = '1'
        } else {
            aboutussection.style.opacity = '0'
        }

        if (scrollY >= 1500) {
            modernwearsection.style.opacity = '1'
        } else {
            modernwearsection.style.opacity = '0'
        }

        if (scrollY >= 2500) {
            ourgalarysection.style.opacity = '1'
        } else {
            ourgalarysection.style.opacity = '0'
        }

    }
}

function ffoth() {
    
    window.onscroll = function () {
        if (scrollY >= 50) {
            header.style.background = '#fff'
        } else {
            header.style.background = 'none'
        }

        if (scrollY >= 350) {
            whatwedosection.style.opacity = '1'
        } else {
            whatwedosection.style.opacity = '0'
        }

        if (scrollY >= 1798) {
            aboutussection.style.opacity = '1'
        } else {
            aboutussection.style.opacity = '0'
        }

        if (scrollY >= 2690) {
            modernwearsection.style.opacity = '1'
        } else {
            modernwearsection.style.opacity = '0'
        }

        if (scrollY >= 3948) {
            ourgalarysection.style.opacity = '1'
        } else {
            ourgalarysection.style.opacity = '0'
        }

    }
}

setInterval(on, 1500)

console.log(widthsc)