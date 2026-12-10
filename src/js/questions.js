// SETUP ************************************************************
let currentQuestion = 1;
const queryParams = {};

// GLOBAL FUNCTIONS **********************************************************************
function getQuestionBg(){
  switch(currentQuestion){
    case 1:
      return 1;
    case 2:
      return 2;
    case 3:
      return 3;
    case 4:
      return 4;
    case 5:
      return 5;
    default: // transitioning to resuts
      return 1;
  }
  // return currentQuestion;
}


// LOCATION AUTOCOMPLETE ******************************************************************
function initAutocomplete() {

  var options = {
    types: ['(cities)'],
    componentRestrictions: {country: "us"},
    fields: ['formatted_address']
  };

  const input = document.getElementById('input_location');
  const searchBox = new google.maps.places.Autocomplete(input, options);

  // Listen for the event fired when the user selects a prediction and retrieve
  // more details for that place.
  google.maps.event.addListener(searchBox, 'place_changed', function() {
      console.log('place changed');
      input.dispatchEvent(evt);
  });

  searchBox.addListener("places_changed", () => {
    const places = searchBox.getPlaces();
    console.log('places ' + places);

    if (places.length == 0) {
      return;
    }
  });
}




$(function(){

    // SETUP ************************************************************
    let animationForward = true;
    let animDir = 1;
    let animDur = 0.6;


    const stateAbbreviations = ['AL','AK','AS','AZ','AR','CA','CO','CT','DE','DC','FM','FL','GA','GU','HI','ID','IL','IN','IA','KS','KY','LA','ME','MH','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','MP','OH','OK','OR','PW','PA','PR','RI','SC','SD','TN','TX','UT','VT','VI','VA','WA','WV','WI','WY'];


    // AGE INPUT FILTER - NUMBERS ONLY
    $.fn.numFilter = function(inputFilter) {
      return this.on("input keyup", function() {
        console.log('filter input');
        if (inputFilter(this.value)) {
          this.oldValue = this.value;
          this.oldSelectionStart = this.selectionStart;
          this.oldSelectionEnd = this.selectionEnd;
        } else if (this.hasOwnProperty("oldValue")) {
          this.value = this.oldValue;
          this.setSelectionRange(this.oldSelectionStart, this.oldSelectionEnd);
        } else {
          this.value = "";
        }
      });
    };


    // QUESTIONS NAVIGATION ************************************************************
    $("#input_age").numFilter(function(value) {
        return /^\d*$/.test(value);    // Allow digits only, using a RegExp
    });

    $('#link_goto_questions').on('click', function(){
      $('#results').addClass('hidden').html('');
      cleanURL();
      // $('#results').html('').addClass('hidden');
      nextQuestion();
    });

    $('#question_next a.next').on('click', function(){
      nextQuestion();
    });

    $('#question_toolbar a.back').on('click', function(){
      prevQuestion();
    });

    $('#question_gender .choices p').on('click', function(){
      $('#question_gender .choices p').removeClass('active').addClass('blurBack');
      $(this).addClass('active').removeClass('blurBack');
      enableNext();
    });

    $('#question_ethnicity .choices p').on('click', function(){
      $('#question_ethnicity .choices p').removeClass('active').addClass('blurBack');
      $(this).addClass('active').removeClass('blurBack');
      enableNext();
    });


    $('#input_age').on('input keyup', function(e) {
        enableNext();
        if(e.which == 13) {
            nextQuestion();
        }
    });

    $('#input_location').on('input keyup', function(e) {
        // removeFromInput($('#input_location'), ', USA');
        enableNext();
        if(e.which == 13) {
            nextQuestion();
        }
    });




    // QUESTION TRANSITIONS **************************************************************************

    function g1_tween(){
      // glitchLoop();
      gsap.from('#intro_screen h1', {opacity: 0,clearProps: 'all', duration:0.5, delay:0.5});
      gsap.from('#intro_screen h2', {opacity: 0,x: ((animDir * 25)+'%'),ease: 'power1.out',duration:0.5, clearProps: 'all', delay:0.6});
      gsap.from('#intro_screen >a', {opacity: 0,x: ((animDir * 25)+'%'),ease: 'power1.out',duration:0.5, clearProps: 'all', delay:0.7});
      // gsap.to('#big_glitch', {opacity:1, x:0, ease: 'power1.inOut',duration:1});
    }

    function g2_tween(){
      gsap.set('#backgrounds div', {y:0});
      gsap.set('#question_age h1', {clearProps:'all'});
      gsap.from('#question_age h1', {opacity: 0, clearProps:"all", duration:0.5, delay:0.5}).then(function(){
        gsap.to('#question_age h1', {filter: 'blur(2px)',opacity: 0.5, duration:1});
      });
      gsap.from('#question_age input', {opacity: 0, clearProps:"all", duration:1, delay:1}).then(function(){
        if(currentQuestion == 2 && ScrollTrigger.isInViewport('#questions', 0.8)){$('#input_age').trigger('focus');}
      });
      gsap.from('#question_age .subtext', {opacity: 0, clearProps:"all", duration:1.5, delay:1.5});
      // gsap.to('#big_glitch', {opacity:0, x:'-10%', ease: 'power1.inOut',duration:1}).then(function(){
      //   glitchStop();
      // });
    }


    function g3_tween(){
      gsap.set('#question_gender h1', {clearProps:'all'});
      gsap.from('#question_gender h1', {opacity: 0, clearProps:"all", duration:0.5, delay:0.5}).then(function(){
        gsap.to('#question_gender h1', {filter: 'blur(2px)',opacity: 0.5, duration:1});
      });
      gsap.from('#question_gender .choices', {opacity: 0, x: ((animDir * 25)+'%'), clearProps:"all", duration:0.5, ease: "power2.out", delay:0.5});
      gsap.from('#question_gender .subtext', {opacity: 0, clearProps:"all", duration:1.5, delay:1});
    }

    function g4_tween(){
      gsap.set('#question_location h1', {clearProps:'all'});
      gsap.from('#question_location h1', {opacity: 0, clearProps:"all", duration:0.5, delay:0.5}).then(function(){
        gsap.to('#question_location h1', {filter: 'blur(2px)',opacity: 0.5, duration:1});
      });
      gsap.from('#question_location input', {opacity: 0, clearProps:"all", duration:1, delay:1}).then(function(){
        if(currentQuestion == 4 && ScrollTrigger.isInViewport('#questions', 0.8)){$('#input_location').trigger('focus');}
      });
      gsap.from('#question_location .subtext', {opacity: 0, clearProps:"all", duration:1.5, delay:1.5});
    }

    function g5_tween(){
      gsap.from('#question_ethnicity h1', {opacity: 0, clearProps:"all", duration:0.5, delay:0.5}).then(function(){
        gsap.to('#question_ethnicity h1', {filter: 'blur(2px)',opacity: 0.5, duration:1});
      });
      gsap.from('#question_ethnicity .choices', {opacity: 0, x: ((animDir * 25)+'%'), clearProps:"all", duration:0.5, ease: "power2.out", delay:0.5});
      gsap.from('#question_ethnicity .subtext', {opacity: 0, clearProps:"all", duration:1.5, delay:1});
    }

    function g6_tween(callback){
      gsap.from('#question_results_loader #results_load_icon', {opacity:0, duration:1, delay:1, clearProps:"all"});
      gsap.from('#question_results_loader h1', {opacity: 0, filter: 'blur(8px)', clearProps:"all", duration:1, delay:0.8});
      gsap.from('#question_results_loader p', {opacity: 0, filter: 'blur(8px)', clearProps:"all", duration:1, delay:1.6}).then(function(){
        setTimeout(callback, 4000);
      });
    }

    function showResultTransition(callback){
      // setTimeout(function(){
        gsap.set('#backgrounds .bg2', {x:0});
        $('#results').removeClass('hidden');
        callback();
        gsap.to('main', {duration: 1, ease: "power2.inOut", scrollTo: "#stories_result"})
            .then(function(){
              //reset questions
              resetQuestions();
        });
      // }, 8000);

    }




    function questionSwitchBg(){
      disableQuestionButtons();
      gsap.fromTo('#backgrounds .next', {opacity:0, x:((animDir * 10)+'%')}, {opacity:1, x:0, duration:1, ease:'power2.inOut'});
      gsap.to('#backgrounds .active', {opacity:0, x:((animDir * -10)+'%'), duration:1, ease:'power2.inOut'}).then(function(){
        $('#backgrounds div').removeClass('active');
        $('#backgrounds .next').removeClass('next').addClass('active');
        enableQuestionButtons();
      });
    }




    // QUESTIONS LOGIC **************************************************************************

    function disableQuestionButtons(){
      $('#question_next, #question_toolbar').addClass('disabled');
      $('#input_age, #input_location').prop('disabled', true);
    }

    function enableQuestionButtons(){
      $('#question_next, #question_toolbar').removeClass('disabled');
      $('#input_age, #input_location').prop('disabled', false);
    }

    function prevQuestion(){
      animationForward = false;
      animDir = -1;
      currentQuestion--;
      gotoQuestion();
    }

    function enableNext(){
      if(verifyQuestion()){
        $('#question_next a').addClass('active');
      }else{
        $('#question_next a').removeClass('active');
      }
    }

    function nextQuestion(){


      animationForward = true;
      animDir = 1;

      if(!verifyQuestion()){
        console.log('question not verified');
        return;
      }
      console.log('question verified');

      currentQuestion++;
      gotoQuestion();

    }

    function gotoQuestion(){
      console.log('question ' + currentQuestion);

      // check if question is completed, if so enable next button
      enableNext();

      // show back button if not first question
      if(currentQuestion > 1){
        // $('nav#main').addClass('fadeOut');
        $('ul#social_nav, li#link_about').addClass('fadeOut');
        // $('#question_toolbar .back').addClass('active');
        $('#question_toolbar, #question_next').addClass('active');

        // Dot question indicator update
        // $('#question_toolbar .q_indicator div').removeClass('active');
        // $('#question_toolbar .q_indicator div').eq(currentQuestion - 2).addClass('active');
      }else{
        // $('nav#main').removeClass('fadeOut');
        $('ul#social_nav, li#link_about').removeClass('fadeOut');
        // $('#question_toolbar .back').removeClass('active');
        $('#question_toolbar, #question_next').removeClass('active');
      }

      gsap.killTweensOf('#questions_slide_container');
      gsap.to('#questions_slide_container', {'left':((currentQuestion-1) * -100 + "%"), duration:1, ease:"power3.inOut"});


      function swapBg(num){
        setBackground(num);
        questionSwitchBg();
      }

      // BG1 - Muslim
      // BG2 - White Man
      // BG3 - Black Woman
      // BG4 - White WOMAN
      // BG5 - White Woman BG

      function switchIndicator(num){
        $('#question_toolbar .q_indicator div').removeClass('active');
        $('#question_toolbar .q_indicator div').eq(num).addClass('active');
      }
      //question specific actions
      switch(currentQuestion){
        case 1:

          swapBg(4);
          //switchIndicator(0);
          // $('#backgrounds .bg1').removeClass('half_opacity');
          g1_tween();
          break;
        case 2: // AGE
          // if(animDir==1){
            // $('#backgrounds .bg1 .bg').removeClass('alt_bg');
            swapBg(2);
            switchIndicator(0);
                // }
          g2_tween();
        break;
        // case 3:
        // if(animDir==-1){
        //   swapBg(2);
        //   switchIndicator(0);
        // }
        // break;
        case 3: // GENDER
          // if(animDir==1){
            swapBg(3);
            switchIndicator(1);
          // }
          g3_tween();
        break;
        // case 5:
        //   if(animDir==-1){
        //     swapBg(3);
        //     switchIndicator(1);
        //   }
        // break;
        case 4: // LOCATION
          // if(animDir==1){
            swapBg(4);
            switchIndicator(2);
          // }
          g4_tween();
        break;
        // case 7:
        //   if(animDir==-1){
        //     swapBg(4);
        //     switchIndicator(2);
        //   }
        // break;
        case 5: // ETHNICITY
            swapBg(1);
            switchIndicator(3);

          g5_tween();
        break;
        // case 9:
        //   if(animDir==-1){
        //     swapBg(5);
        //     switchIndicator(3);
        //   }
        // break;
        default: // QUESTIONS COMPLETE - SHOW RESULTS
          $('#backgrounds .bg4 .bg').addClass('alt_bg');
          swapBg(4);
          // $('#backgrounds .bg1').addClass('half_opacity');
          $('#question_toolbar, #question_next').removeClass('active');
          g6_tween(function(){
            getResults();
          });
      }

    }


    function verifyQuestion(){

      console.log('verifying question ' + currentQuestion);
      switch(currentQuestion){
        case 1:
          return true;
        case 2: // AGE
          if(isNaN($('#input_age').val()) || $('#input_age').val() == ""){
            return false;
          }else{
            queryParams.age = $('#input_age').val();
            return true;
          }
        break;
        // case 3:
        //   return true;
        case 3: // GENDER
          if($('#question_gender .choices p.active')[0]){
            // queryParams.gender = $('#question_gender .choices p.active').text();
            queryParams.gender = $('#question_gender .choices p.active').data('val');
            return true;
          }else{
            return false;
          }
        break;
        // case 5:
        //   return true;
        case 4: // LOCATION
          let state = findState($('#input_location').val());
          console.log(state);
          if(!state){
            return false;
          }else{
            queryParams.state = state;
            return true;
          }
        break;
        // case 7:
        //   return true;
        case 5: // ETHNICITY
        if($('#question_ethnicity .choices p.active')[0]){
          // queryParams.ethnicity = $('#question_ethnicity .choices p.active').text();
          queryParams.ethnicity = $('#question_ethnicity .choices p.active').data('val');
          return true;
        }else{
          return false;
        }
        break;
        // case 9:
        //   return true;
      }
    }

    function findState(string){
      for(n=0;n<stateAbbreviations.length;n++){
        if(string.includes(stateAbbreviations[n])){
          return stateAbbreviations[n];
        }
      }
      return false;
    }

    function cleanURL(){
      window.history.replaceState({}, '', '/');
      // setOGTags();
    }

    function resetQuestions(){
      console.log('reset questions');
      currentQuestion = 1;
      $('input').val('');
      $('.question .choices p').removeClass('active blurBack');
      $('#link_goto_questions').text('RECALCULATE MY PRESS VALUE');
      $('#backgrounds .bg4 .bg').removeClass('alt_bg');
      gsap.set('#backgrounds div', {x:0, y:0});
      gsap.set('#questions_slide_container', {'left':0});
    }

    // function removeFromInput(input, string){
    //   if(input.val().includes(string)){
    //     input.val(input.val().replace(string, ''));
    //   }
    // }



    // QUESTIONS FETCH RESULTS TEMPLATE  **************************************************************************

    function getResults(){
      processData();

      var template = $('#results_template').html();
      var rendered = Mustache.render(template, resultObj);
      $('#results').replaceWith(rendered);

      //let subDirectory = window.location.hostname + "/" + resultObj.sharePath;

      window.history.pushState({}, '', resultObj.sharePath);

      imagesLoaded( $('#results'), { background: true }, function( instance ) {
        // sendShareImage(function(){
          // console.log('share image generated / sent to server');
          console.log('show results');

          showResultTransition(function(){
            initResultsScrollTriggers();
          });

        // });
      });

    }


    // CREATE & SAVE SHARE IMAGE + GET UNIQUE URL **************************************************************************

    var startNum = 0.1;
    let numText;

    var bgCount = 0;
    let bgClass;

    let pathArray = [];

    function shareStep(){

      bgCount++;

      if(bgCount > 4){
        bgCount = 1;
      }

      bgClass = 'bg' + bgCount;

      if(startNum < 10){
        startNum += 0.01;

        if(startNum > 9.99){
          numText = startNum.toFixed(1);
          startNum = 10;
          // console.log('set fixed 1 ' + startNum + " " + numText);
        }else{
          numText = startNum.toFixed(2);
          // console.log('set fixed 2 ' + startNum + " " + numText);
        }
      }else{
        startNum += 0.1;
        numText = startNum.toFixed(1);
      }

      // $('#social_share .number').html(returnSocialShareImageTags(numText));
      // $('#social_share .percent').text(numText);
      // $('#social_share').attr('class', bgClass);

      $('#social_share_vertical .number').html(returnSocialShareImageTags(numText));
      $('#social_share_vertical .percent').text(numText);
      $('#social_share_vertical').attr('class', bgClass);

      queryParams.randomString = numText.replace('.', '_');
      console.log(numText + "%" + " " + queryParams.randomString);

      pathArray.push("'" + queryParams.randomString + "'");

      // sendShareImage(function(){
        if(startNum<92.4){
          shareStep();
        }else{
          console.log(pathArray.toString());
        }
      // });
    }

  //shareStep();


    function sendShareImage(callback){
      console.log('SEND SHARE IMAGE');

      html2canvas(document.querySelector("#social_share_vertical"), {
        scale: 1
      }).then(function(canvas){

        var data = {
          randomString: queryParams.randomString,
          image: canvas.toDataURL()
        };

        fetch('/social', {
          method: 'POST', // or 'PUT'
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        })
        .then(function(response){
          // The API call was successful!
          return response.text();
        }).then(function(subDirectory){
          // Do something with data returned
          console.log('Success:', subDirectory);
          window.history.pushState({}, '', subDirectory);
          let shareImage = '/images/social/' + subDirectory + '.png';

          $('#download_share_image').attr('href', shareImage);
          $('#share_image_preview').attr('src', shareImage);

          callback();
        })
        .catch((error) => {
          callback();
          console.error('IMAGE SAVE FAILED - ', error);
        });


      });
    }

});

// $('#social_share').on('click', function(){
//   sendShareImage();
// });
