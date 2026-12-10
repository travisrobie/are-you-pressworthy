// SETUP ********************************************************************************
// let ogObj = {};
// ogObj.url = window.location.origin;
// ogObj.image = window.location.origin + '/images/generic_share.jpg';

console.log = function(){};

history.scrollRestoration = 'manual';

let downArrowDest = "#questions";

const evt = new Event('PlaceUpdated');
evt.initEvent("input", false, true);

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);


// GLOBAL FUNCTIONS **********************************************************************
// function setOGTags(){
//   $('meta[property=og\\:url]').attr('content', ogObj.url);
//   $('meta[property=og\\:image]').attr('content', ogObj.image);
// }

let currentBg = 1;
let currentActive = '.top';


function setBackground(n){
  console.log('set background ' + n);
  let bgDiv = '#backgrounds .bg' + n;
  $('#backgrounds div').removeClass('next');
  $(bgDiv).addClass('next');
}


// DOCUMENT VAR - VIEWPORT HEIGHT **********************************************************************
const updateViewportHeight = () => {
  console.log('update viewport height');
  document.documentElement.style.setProperty('--viewport-height', `${window.innerHeight}px`);
};
window.addEventListener('resize', updateViewportHeight);
updateViewportHeight();

// ACTIVITY WATCHER SWITCH
let watchScroll = true;

// ABOUT VIDEO
const aboutVideo = new Vimeo.Player("about_video");

$(function(){

// SETUP **************************************************************************


// preload class prevents transitions from playing during load (bug)
$('body').removeClass('preload');


imagesLoaded( $('body'), { background: true }, function( instance ) {
  console.log('all images are loaded');
  gsap.set('main', {scrollTo: 0});
  setTimeout(anim_landingIntro, 1000);

  //initResultsScrollTriggers();
});




// MAIN NAVIGATION *****************************************************************

$('#link_home').on('click', function(){
  $('#nav_toggle, nav#main').removeClass('open');
  gsap.to('main', {duration: 2, ease: "power2.inOut", scrollTo: 0});
});

$('#logo').on('click', function(){
  console.log($('#about').css('left'));
  console.log($('#learn_more').css('left'));
  $('#nav_toggle, nav#main').removeClass('open');

  if(!$('#about').hasClass('active') && !$('#learn_more').hasClass('active')){
    console.log('scroll to top');
    gsap.to('main', {duration: 2, ease: "power2.inOut", scrollTo: 0});
  }

});

$('#nav_toggle').on('click', function(){
  $('#nav_toggle, nav#main').toggleClass('open');
});

$('#link_about').on('click', function(){
  gsap.set('#about', {scrollTo: 0});
  // gsap.to('#about', {left:0, duration:0.5, ease:"power3.out"});
  $('#about').addClass('active');
  $('#main_nav, #social_nav, .burger-icon, #copyright').addClass('dark_mode');
  $('#learn_more').removeClass('active');
  $('#nav_toggle, nav#main').removeClass('open');
});



$('.about_layout a.back, #logo').on('click', function(){
  // gsap.to('.about_layout', {left:'100%', duration:0.3, ease:"power2.in"});
  $('.about_layout').removeClass('active');
  $('#main_nav, #social_nav, .burger-icon, #copyright').removeClass('dark_mode');
  aboutVideo.pause();
});

$('#down_arrow').on('click', function(){
  console.log('click');
  gsap.to('main', {duration: 1, ease: "power2.inOut", scrollTo: downArrowDest});
});



// WATCH FOR INTERACTION (SHOW DOWN ARROW RESULTS) ******************************************************************************************
function activityWatcher(){
    var secondsSinceLastActivity = 0;
    var maxInactivity = 1;
    setInterval(function(){
        secondsSinceLastActivity++;
        // console.log(secondsSinceLastActivity + ' seconds since the user was last active');
        if(secondsSinceLastActivity > maxInactivity && watchScroll){
            // console.log('User has been inactive for more than ' + maxInactivity + ' seconds');
            $('#down_arrow').removeClass('interaction-disabled');
            gsap.to('#down_arrow', {opacity: 1,duration: 1});
        }
    }, 1000);

    function activity(){
        secondsSinceLastActivity = 0;
        if(watchScroll){
          $('#down_arrow').addClass('interaction-disabled');
          gsap.to('#down_arrow', {opacity: 0,duration: 1});
        }
    }
    var activityEvents = [

        'scroll'
    ];
    activityEvents.forEach(function(eventName) {
        document.addEventListener(eventName, activity, true);
    });
}

activityWatcher();



// SOCIAL NAVIGATION & SHARING **************************************************************************
$('#social_share_test').on('click', function(){
  // cleanURL();
  sendShareImage(function(){
    console.log('SHARE IMAGE GENERATED, COMPLETE');
  });
});


// GENERIC SHARE
$('.share_facebook').on('click', function(){
	var fb_share_url = "https://www.facebook.com/sharer/sharer.php?u=" + window.location.hostname;
	window.open(fb_share_url, "Share on Facebook", "width=500,height=500");
});

$('.share_twitter').on('click', function(){
	var twitter_share_url = "https://twitter.com/intent/tweet?url=" + window.location.hostname + "&text=Due to systemic bias in the reporting, not all missing persons are covered equally. Learn your press value and join the fight for coverage equality, because %23EveryoneIsPressworthy";
	window.open(twitter_share_url, "Share on Twitter", "width=500,height=600");
});

$('.share_linkedin').on('click', function(){
  var linkedin_share_url = "https://www.linkedin.com/shareArticle?mini=true&url=" + window.location.hostname;
	window.open(linkedin_share_url, "Share on Linkedin", "width=500,height=500");
});



}); // END WRAPPER
