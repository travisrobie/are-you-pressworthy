let resultsInitialized = false;
let scrollDown = true;

// comparison bubble sizes and titles
let comp2_width, comp3_width, comp4_width, comp2_desc, comp3_desc, comp4_desc, num_stories, reach_copy1, reach_copy2, twitter_prepop;

// result animation objects
let stories1_anim, stories1_scroll, stories2_anim, stories2_scroll, stories3_anim, stories3_scroll, reach_anim, reach_scroll, reach_scroll2, news_cycle_anim, news_cycle_scroll, news_cycle_chart_anim, news_cycle_chart_scroll, outlets_shown_anim, outlets_shown_scroll, outlets_not_shown_anim, outlets_not_shown_scroll, comparison1_anim, comparison1_scroll, comparison2_anim, comparison2_scroll, comparison3_anim, comparison3_scroll, comparison4_anim, comparison4_scroll, least_most_anim, least_most_scroll, real_case_anim, real_case_scroll, share_anim, share_scroll;

let swiper;


ScrollTrigger.defaults({
  scroller: "main",
  start: 'top 80%',
  end: 'top 20%',
  // start: 'top bottom',
  // end: 'bottom bottom',
  toggleActions:'play none none none',
  scrub: 1,
});


function anim_landingIntro() {

  gsap.from('#landing_screen h1', {
    filter: 'blur(8px)',
    opacity: 0,
    y: '-40%',
    duration: 1.5,
    ease:'power3.out',
    clearProps: 'all',
    delay:1
  });

  gsap.from('#backgrounds .active', {
    y: '10%',
    opacity:0,
    duration: 3,
    ease:'power3.out',
    clearProps: 'all'
  });

  // gsap.from('#down_arrow', {
  //   opacity: 0,
  //   y: '-40%',
  //   duration: 1,
  //   ease:'power1.out',
  //   delay:2
  // });

  // gsap.fromTo('#big_glitch', {y: 0}, {y: '-5vh',duration: 3,ease:'power3.out'});

  gsap.to("#loader", {opacity: 0, duration:3})
      .then(function(){
          $('#loader').remove();
  });
}




// INTRO *****************************************************************************************



let intro_scroll = gsap.timeline({
  scrollTrigger: {
    trigger: '#questions',
    // preventOverlaps: 'backgrounds',
    onLeaveBack: function(){
      console.log('leave back');
      // $('nav#main').removeClass('fadeOut');
      $('ul#social_nav, li#link_about').removeClass('fadeOut');
      $('#down_arrow').removeClass('interaction-disabled');
      //gsap.to('#down_arrow', {opacity: 1,duration: 1});
      watchScroll = false;
      downArrowDest = "#questions";
    },
    onEnter: function(){
      watchScroll = false;
      $('#down_arrow').addClass('interaction-disabled');
      if(currentQuestion > 1){
        // $('nav#main').addClass('fadeOut');
        $('ul#social_nav, li#link_about').addClass('fadeOut');
      }
    },
    onEnterBack: function(){
      // watchScroll = true;
    },
  },
});
intro_scroll.addLabel('start')
.fromTo('#down_arrow', {opacity: 1},{opacity: 0,duration: 2},'start')
.to('#landing_screen h1', {filter: 'blur(8px)',opacity: 0,duration:10,}, 'start')
;


let intro_anim = gsap.timeline({
  scrollTrigger: {
    trigger: '#questions',
    start: 'top 40%',
    end: 'bottom 60%',
    scrub: false,
    // preventOverlaps: false
  },
});

intro_anim.from('#intro_screen h1', {filter: 'blur(8px)',opacity: 0, duration:1})
.from('#intro_screen h2', {filter: 'blur(8px)',opacity: 0,duration:1})
.from('#intro_screen >a', {opacity: 0,duration:1});




function initResultsScrollTriggers() {

  console.log('init results');

  num_stories = $('#stories_result').data('numstories');

  reach_copy1 = $('#reach_result h1').data('copy1');
  reach_copy2 = $('#reach_result h1').data('copy2');

  reach_width2 = $('#reach_map .overlay').data('width2');

  twitter_prepop = "Due to systemic bias in the reporting, I would be worth " + num_stories + " articles if I went missing. Learn your press value and join the fight for coverage equality, because %23EveryoneIsPressworthy";

  function setup(){
    if(resultsInitialized){
      killAllResultAnimations();
    }else{
      // PROGRESS BAR *****************************************************************************************
      gsap.to('#progress_bar .bar', {
        height:'100%',
        ease:'none',
        scrollTrigger: {
          trigger: '#results',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub:0
          // preventOverlaps:false,
        },
      });
      resultsInitialized = true;
    }
  }



  // swiper
  swiper = new Swiper('.swiper', {
      on: {
        init: setup,
      },
      // Default parameters
      slidesPerView: 1,
      spaceBetween: 0,
      //loop: true,
      // Responsive breakpoints
      breakpoints: {

        897: {
          slidesPerView: 4,
          spaceBetween: 20
        }
      },
      pagination: {
        el: '.swiper-pagination',
        type: 'bullets',
      }
    });



// CUSTOM SHARE LINKS *****************************************************************************************


    $('.personal_share_facebook').on('click', function(){
      console.log('facebook share link');
      var fb_share_url = "https://www.facebook.com/sharer/sharer.php?u=" + window.location.href;
      window.open(fb_share_url, "Share on Facebook", "width=500,height=500");
    });

    $('.personal_share_twitter').on('click', function(){
      var twitter_share_url = "https://twitter.com/intent/tweet?url=" + window.location.href + "&text=" + twitter_prepop;
      window.open(twitter_share_url, "Share on Twitter", "width=500,height=600");
    });

    $('.personal_share_linkedin').on('click', function(){
      var linkedin_share_url = "https://www.linkedin.com/shareArticle?mini=true&url=" + window.location.href;
      window.open(linkedin_share_url, "Share on Linkedin", "width=500,height=500");
    });




    // LEARN MORE LINK
    $('#learn_more_hidden_page').on('click', function(){
      console.log('learn more click');
      gsap.set('#learn_more', {scrollTo: 0});
      // gsap.to('#learn_more', {left:0, duration:0.5, ease:"power3.out"});
      $('#learn_more').addClass('active');
      $('#main_nav, #social_nav, .burger-icon, #copyright').addClass('dark_mode');
      $('#nav_toggle, nav#main').removeClass('open');
      aboutVideo.pause();
    });





// STORIES SECTION 1 *****************************************************************************************
stories1_scroll = gsap.timeline({
  scrollTrigger: {
    trigger: '#stories_result .sec1',
    id:"story1",
    preventOverlaps: 'backgrounds',
    onEnter: function(){
      watchScroll = true;
      scrollDown = true;
      //$('nav#main').addClass('fadeOut');
      $('ul#social_nav').addClass('fadeOut');
      $('li#link_about, p#copyright').removeClass('fadeOut');
      downArrowDest = "#stories_result .sec3";
      // $('#down_arrow').removeClass('interaction-disabled');
    },
    onEnterBack: function(){
      // scrollDown = false;
      console.log('enter back');
    },
    onLeaveBack: function(){
      scrollDown = false;
      watchScroll = false;
      downArrowDest = "#stories_result .sec1";
      // $('nav#main').removeClass('fadeOut');
      $('ul#social_nav, li#link_about, p#copyright').removeClass('fadeOut');
      // $('#down_arrow').addClass('interaction-disabled');
    },
  },
});
stories1_scroll.addLabel('start')
.fromTo('#backgrounds .bg2', {opacity:0, y:'10%'}, { opacity:1, y:0, duration:10}, 'start')
.to('#backgrounds .bg4', {opacity:0, y:'-10%',  duration:10}, 'start')
.to('#intro_screen', {opacity: 0, duration:2}, 'start')
.to('#results_load_icon', {opacity: 0, duration:4}, 'start')
.to('#question_results_loader p', {opacity: 0, duration:3}, 'start')
.to('#question_results_loader h1', {opacity: 0, filter: 'blur(8px)', duration:4}, '-=8')
// .to('#down_arrow', {opacity: 1,duration: 2}, 8)
;

stories1_anim = gsap.timeline({
  scrollTrigger: {
    trigger: '#stories_result .sec1',
    start: 'top 40%',
    end: 'bottom 60%',
    scrub: false,
    // preventOverlaps: false,
  },
});

stories1_anim.from('#stories_result .number_bg', {opacity: 0, duration:1})
.from('#stories_result .sec1 h1', {filter: 'blur(8px)',opacity: 0,y: '100px', duration:1, ease:'power3.inOut'}, '<65%')
.from('#stories_result .sec1 h2', {filter: 'blur(8px)',opacity: 0,y: '100px', duration:1, ease:'power3.inOut'}, '<50%');






// STORIES SECTION 3 *****************************************************************************************
stories3_scroll = gsap.timeline({
  scrollTrigger: {
    trigger: '#results #stories_result .sec3',
    preventOverlaps: 'backgrounds',
    onEnter: function(){
      // $('#down_arrow').addClass('interaction-disabled');
      downArrowDest = "#outlets_shown_result";
    },
    onEnterBack: function(){

    },
    onLeaveBack: function(){
      downArrowDest = "#results #stories_result .sec3";
      // $('#down_arrow').removeClass('interaction-disabled');
    }
  },

});
stories3_scroll.addLabel('start')
// .to('#down_arrow', {opacity: 0,duration: 1}, 'start')
;

stories3_anim = gsap.timeline({
  scrollTrigger: {
    trigger: '#stories_result .sec3',
    start: 'top 40%',
    end: 'bottom 60%',
    scrub: false,
  },
});

stories3_anim.from('#stories_result .sec3 .stat_block', {opacity: 0, duration:1.5, y: '100px', stagger: 0.25, ease:'power3.out'})
.from('#stories_result .sec3 .stat_block .num_sizer', {filter: 'blur(20px)', duration:1.5, stagger: 0.25, ease:'power3.out'}, '<')
;





// OUTLETS REPORTING *****************************************************************************************
outlets_shown_scroll = gsap.timeline({
  scrollTrigger: {
    trigger: '#outlets_shown_result',
    preventOverlaps: 'backgrounds',
    onEnter: function(){
      // $('#down_arrow').addClass('interaction-disabled');
      downArrowDest = "#outlets_not_shown_result";
    },
    onLeaveBack: function(){
      downArrowDest = "#outlets_shown_result";
    },
  },
});
outlets_shown_scroll.addLabel('start')
.fromTo('#backgrounds .bg1', {opacity:0, y:'10%'}, { opacity:1, y:0, duration:10}, 'start')
.to('#backgrounds .bg2', {opacity:0, y:'-10%',  duration:10}, 'start')
// .to('#news_cycle_chart', {opacity: 0, duration:2}, 'start')
;

outlets_shown_anim = gsap.timeline({
  scrollTrigger: {
    trigger: '#outlets_shown_result',
    start: 'top 40%',
    end: 'bottom 60%',
    scrub: false,
    preventOverlaps: false
  },
});

outlets_shown_anim.from('#outlets_shown_result h1', {opacity: 0,duration:1, filter: 'blur(8px)'})
.from('#outlets_shown_result .outlets .img', {opacity:0, duration:0.5, stagger: 0.15, y:'50px', ease: 'power2.out'}, '<30%');





// OUTLETS NOT REPORTING *****************************************************************************************
outlets_not_shown_scroll = gsap.timeline({
  scrollTrigger: {
    trigger: '#outlets_not_shown_result',
    preventOverlaps: 'backgrounds',
    onEnter: function(){
      // $('#down_arrow').addClass('interaction-disabled');
      downArrowDest = "#least_most_chart";
    },
    onLeaveBack: function(){
      downArrowDest = "#outlets_not_shown_result";
    },
  },
});
outlets_not_shown_scroll.addLabel('start')
;

outlets_not_shown_anim = gsap.timeline({
  scrollTrigger: {
    trigger: '#outlets_not_shown_result',
    start: 'top 40%',
    end: 'bottom 60%',
    scrub: false,
    preventOverlaps: false
  },
});

outlets_not_shown_anim.from('#outlets_not_shown_result h1', {opacity: 0,duration:1, filter: 'blur(8px)'})
.from('#outlets_not_shown_result .outlets .img', {opacity:0, duration:0.5, stagger: 0.15, y:'50px', ease: 'power2.out'}, '<30%');







// LEAST MOST GRAPH *****************************************************************************************
least_most_scroll = gsap.timeline({
  scrollTrigger: {
    trigger: '#least_most_chart',
    preventOverlaps: 'backgrounds',
    onEnter: function(){
      // $('#down_arrow').addClass('interaction-disabled');
      downArrowDest = "#reach_result";
    },
    onLeaveBack: function(){
      downArrowDest = "#least_most_chart";
    },
  },
});
least_most_scroll.addLabel('start')
.fromTo('#backgrounds .bg5', {opacity:0, y:'10%'}, { opacity:1, y:0, duration:10}, 'start')
.to('#backgrounds .bg1', {opacity:0, y:'-10%',  duration:10}, 'start')
;

least_most_anim = gsap.timeline({
  scrollTrigger: {
    trigger: '#least_most_chart',
    start: 'top 40%',
    end: 'bottom 60%',
    scrub: false,
    preventOverlaps: false
  },
});

least_most_anim.from('#least_most_chart h1', {opacity:0, duration:0.75}, 'start')
.from('#least_most_chart p', {opacity:0, duration:0.75, y:'60px', ease:'power2.out'}, '<50%')

.from('#least_most_chart .map_container .o1', {opacity:0, duration:0.75}, '<50%')

.from('#least_most_chart .map_container .bg', {opacity:0, duration:0.75}, '<50%')
.from('#least_most_chart .map_container .o2', {opacity:0, duration:0.75}, '<')

.addLabel('indicator_in')

.from('#least_most_chart #dt_least_most_dat', {opacity:0, duration:0.5, scale:0, ease:'back.out'}, 'indicator_in')
.from('#least_most_chart #mobile_least_most_dat', {opacity:0, duration:0.5, scale:0, ease:'back.out'}, 'indicator_in')
;






// REACH MAP *****************************************************************************************
reach_scroll = gsap.timeline({
  scrollTrigger: {
    trigger: '#reach_result',
    preventOverlaps: 'backgrounds',
    onEnter: function(){
      // $('#down_arrow').addClass('interaction-disabled');
      downArrowDest = "#reach_result .result2";
    },
    onLeaveBack: function(){
      downArrowDest = "#reach_result";
    },
  },
});
reach_scroll.addLabel('start')
.fromTo('#backgrounds .bg2', {opacity:0, y:'10%'}, { opacity:1, y:0, duration:10}, 'start')
.to('#backgrounds .bg5', {opacity:0, y:'-10%',  duration:10}, 'start')
;

reach_anim = gsap.timeline({
  // delay:1,
  scrollTrigger: {
    trigger: '#reach_result .result1',
    // start: 'top 40%',
    // end: 'bottom 60%',

    start: 'top 80%',
    end: 'top 20%',

    scrub: false,
    preventOverlaps: 'backgrounds',
  },
});

reach_anim.addLabel('start')
.from('#reach_result .bg_map', {opacity: 0, filter: 'blur(8px)', duration:1}, 'start')
.from('#reach_result #reach_map_dat', {opacity:0, duration:3, width:'100%', ease:'power3.inOut'}, 'start')

.from('#reach_result h1', {opacity: 0, filter: 'blur(8px)', duration:0.75}, '<50%')
.from('#reach_result h1 .num_people', {opacity: 0, duration:1}, '<75%')
.from('#reach_result .bottom_content', {opacity: 0, duration:1}, '<75%');




reach_scroll2 = gsap.timeline({
  scrollTrigger: {
    trigger: '#reach_result .result2',
    preventOverlaps: 'backgrounds',
    onEnter: function(){
      scrollDown = true;
      downArrowDest = "#real_case";
    },
    onEnterBack: function(){
      scrollDown = false;
    },
    onLeaveBack: function(){
      downArrowDest = "#reach_result .result2";
    },
  },
});
reach_scroll2.addLabel('start')
.to('#reach_result h1', {opacity:0, duration:4}, 'start')
.to('#reach_result .bottom_content', {opacity:0, duration:4}, 'start')
.to('#reach_map .overlay', {duration:10, width:reach_width2}, 'start')
.add(function(){
  if(scrollDown){
    console.log(reach_copy2);
    $('#reach_result h1').html(reach_copy2);
  }else{
    console.log(reach_copy1);
    $('#reach_result h1').html(reach_copy1);
  }
}, 5)
.to('#reach_result h1', {opacity:1, duration:4}, 6)
;






// REAL CASES *****************************************************************************************
real_case_scroll = gsap.timeline({
  scrollTrigger: {
    trigger: '#real_case',
    preventOverlaps: 'backgrounds',
    onEnter: function(){
      // $('#down_arrow').addClass('interaction-disabled');
      downArrowDest = "#share_new";
    },
    onLeaveBack: function(){
      downArrowDest = "#real_case";
    },
  },
});
real_case_scroll.addLabel('start')
.fromTo('#backgrounds .bg3', {opacity:0, y:'10%'}, { opacity:1, y:0, duration:10}, 'start')
.to('#backgrounds .bg2', {opacity:0, y:'-10%',  duration:10}, 'start')
;

real_case_anim = gsap.timeline({
  scrollTrigger: {
    trigger: '#real_case',
    start: 'top 40%',
    end: 'bottom 60%',
    scrub: false,
    preventOverlaps: false
  },
});


real_case_anim.from('#real_case h1', {opacity:0, duration:1})
.from('#real_case h2', {opacity:0, y:'40px', ease:'power2.out', duration:1},'<20%')
.from('#real_case .swiper', {opacity:0, duration:1.5, y:'40px', ease: 'power2.inOut'}, '<40%')
.from('#real_case .sub', {opacity:0, duration:2},'<80%');





// SHARE *****************************************************************************************
share_scroll = gsap.timeline({
  scrollTrigger: {
    trigger: '#share_new',
    preventOverlaps: 'backgrounds',
    onEnter: function(){
      watchScroll = false;
    },
    onLeaveBack: function(){
      watchScroll = true;
      downArrowDest = "#share_new";
    },
  },
});
share_scroll.addLabel('start')
.fromTo('#backgrounds .bg4_duplicate', {opacity:0, y:'10%'}, { opacity:1, y:0, duration:10}, 'start')
.to('#backgrounds .bg3', {opacity:0, y:'-10%',  duration:10}, 'start')

;

share_anim = gsap.timeline({
  scrollTrigger: {
    trigger: '#share_new',
    start: 'top 40%',
    end: 'bottom 60%',
    scrub: false,
    preventOverlaps: false
  },
});


share_anim.from('#share_new h1', {opacity:0, duration:1})
.from('#share_new p', {opacity:0, y:'40px', ease:'power2.out', duration:1},'<20%')
.from('#share_new .social_row', {opacity:0, duration:1, stagger: 0.25, y:'40px', ease: 'power2.inOut'}, '<20%')
.from('#share_new .share_image_container', {opacity:0, duration:1.5, y:'40px', ease: 'power2.inOut'}, '<30%')
.from('#share_new #learn_more_hidden_page', {opacity:0, duration:1.5},'<50%');




//}// if initialized
}// function close


function killAllResultAnimations(){

  stories1_anim.kill();
  stories1_scroll.kill();
  // stories2_anim.kill();
  // stories2_scroll.kill();
  stories3_anim.kill();
  stories3_scroll.kill();
  reach_anim.kill();
  reach_scroll.kill();
  reach_scroll2.kill();
  // news_cycle_anim.kill();
  // news_cycle_scroll.kill();
  // news_cycle_chart_anim.kill();
  // news_cycle_chart_scroll.kill();
  outlets_shown_anim.kill();
  outlets_shown_scroll.kill();
  outlets_not_shown_anim.kill();
  outlets_not_shown_scroll.kill();
  // comparison1_anim.kill();
  // comparison1_scroll.kill();
  // comparison2_scroll.kill();
  // comparison3_scroll.kill();
  // comparison4_scroll.kill();
  least_most_anim.kill();
  least_most_scroll.kill();
  real_case_anim.kill();
  real_case_scroll.kill();
  // share_anim.kill();
  // share_scroll.kill();

  swiper.destroy();

}
