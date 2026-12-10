const nationalNewsOutlets = ['new-york-times','washington-post','wall-street-journal','usa-today','ny-post','la-times','nbc','abc','cbs','fox','cnn','buzzfeed','huffpost','chicago-tribune','npr','business-insider','daily-news','forbes','yahoo-news','tampa-bay-times','houston-cronicle'];
const startVals = {
  stories: 17.38,
  impress: 90438600,
  social: 18208
}
const raceVals = {
  white:{
    stories: 1.507,
    impress: 1.437,
    social: 1.533
  },
  multi:{
    stories: 0.814,
    impress: 1.345,
    social: 0.346
  },
  asian:{
    stories: 0.657,
    impress: 0.721,
    social: 1.224
  },
  black:{
    stories: 0.638,
    impress: 0.646,
    social: 0.816
  },
  indian:{
    stories: 0.572,
    impress: 0.636,
    social: 0.3
  },
  hispanic:{
    stories: 0.503,
    impress: 0.405,
    social: 0.242
  },
  uncertain:{
    stories: 0.453,
    impress: 0.621,
    social: 0.305
  },
  pacific:{
    stories: 0.310,
    impress: 0.555,
    social: 0.087
  },
}
const genderVals = {
  female:{
    stories: 1.105,
    impress: 1.163,
    social: 1.204
  },
  male:{
    stories: 0.828,
    impress: 0.715,
    social: 0.691
  },
  non_binary:{
    stories: 0.31,
    impress: 0.024,
    social: 0.004,
  },
  not_defined:{
    stories: 1,
    impress: 1,
    social: 1,
  }
}
const ageVals = {
  child:{           // 0-17
    stories: 0.514,
    impress: 0.616,
    social: 0.429
  },
  young_adult:{      // 18-24
    stories: 2.555,
    impress: 2.345,
    social: 2.867
  },
  adult:{           // 25-44
    stories: 0.7,
    impress: 0.695,
    social: 0.749
  },
  mature:{           // 45-64
    stories: 0.639,
    impress: 0.65,
    social: 0.339
  },
  elderly:{           // 65+
    stories: 0.419,
    impress: 0.453,
    social: 0.334
  },
}
let regionVals = {
  east_north_central:{
    states:['IL','IN','MI','OH','WI'],
    outlets:['chicago-sun-times','wmaq-tv','wfld-tv','fox-8','cleveland-19-news','wls-tv','patch','kmov-com'],
    outletsComp:[],
    stories: 0.802,
    impress: 0.798,
    social: 0.774
  },
  east_south_central:{
    states:['AL','KY','MS','TN'],
    outlets:['al-com','whbq-tv','wtvf-tv','wdrb-41-louisville','star-telegram.com','abc7-kabc','abc-33-40', 'patch'],
    outletsComp:[],
    stories: 0.699,
    impress: 0.836,
    social: 0.466
  },
  middle_atlantic:{
    states:['NJ','NY','PA'],
    outlets:['wgrz-com','pennlive-com','trib-live','wnyw-tv','syracuse-com','abc7-kabc','news12', 'yahoo-entertainment'],
    outletsComp:[],
    stories: 0.893,
    impress: 1.003,
    social: 0.508
  },
  mountain:{
    states:['AZ','CO','ID','MT','NM','NV','UT','WY'],
    outlets:['the-arizona-republic','fox5vegas-com','lexington-herald-leader','kstu-tv','ksl-com','kgun-tv','abc15-arizona','wsls-tv'],
    outletsComp:[],
    stories: 1.219,
    impress: 1.334,
    social: 1.935
  },
  new_england:{
    states:['CT','MA','ME','NH','RI','VT'],
    outlets:['stamfordadvocate-com','masslive-com','the-boston-globe','kmov-com','boston-com','abc7-kabc','patch','necn'],
    outletsComp:[],
    stories: 1.111,
    impress: 1.126,
    social: 0.328
  },
  pacific:{
    states:['AK','CA','HI','OR','WA'],
    outlets:['ktvu-tv','ktla-tv','the-seattle-times','cbs-los-angeles','abc7-kabc','the-mercury-news','patch','kpix-tv'],
    outletsComp:[],
    stories: 1.105,
    impress: 1.154,
    social: 1.654
  },
  south_atlantic:{
    states:['DC','DE','FL','GA','MD','NC','SC','VA','WV'],
    outlets:['miami-herald-premium','cbs-baltimore','fox-35-orlando','the-charlotte-observer','orlando-sentinel','wyff-4-com','wsls-tv','wlos-abc-13'],
    outletsComp:[],
    stories: 1,
    impress: 1.039,
    social: 1.222
  },
  west_north_central:{
    states:['IA','KS','MN','MO','ND','NE','SD'],
    outlets:['fox2now-com','kctv-5','6abc-action-news','abc7-kabc','wate-tv','startribune-com','kstu-tv','kare11-com'],
    outletsComp:[],
    stories: 1.720,
    impress: 0.921,
    social: 0.525
  },
  west_south_central:{
    states:['AR','LA','OK','TX'],
    outlets:['kabb-fox-san-antonio','khou-com','kens5-com','wfaa-com','wcsc-tv','abc13-com','wvue-tv','the-news-and-observer'],
    outletsComp:[],
    stories: 0.734,
    impress: 0.720,
    social: 0.766
  },
}


const regionValArray = Object.keys(regionVals)
for (const key of regionValArray) {

  let incrementCount = 1;
  let localCount = 0;
  let nationalCount = 0;

  for(var n=0;n<28;n++){
    if(incrementCount < 3 && localCount < 8){
      regionVals[key].outletsComp.push(regionVals[key].outlets[localCount]);
      incrementCount++;
      localCount++;
    }else{
      regionVals[key].outletsComp.push(nationalNewsOutlets[nationalCount]);
      incrementCount = 1;
      nationalCount++;
    }
  }
  // console.log(key + " " + regionVals[key].outletsComp);
}


const articleLimits = [4728125,9456251,14184376,18912502,23640627,28368753,33096878,37825004,42553129,47281255,52009380,56737505,61465631,66193756,70921882,75650007,80378133,85106258,89834384,94562509,99290634,104018760,108746885,113475011,118203136,122931262,127659387,132387513,137115638,141843764,146571889,151300014,156028140,160756265,165484391,170212516,174940642,179668767,184396893,189125018,193853143,198581269,203309394,208037520,212765645,217493771,222221896,226950022,231678147,236406273,241134398,245862523,250590649,255318774,260046900,264775025,269503151,274231276,278959402,283687527,288415652,293143778,297871903,302600029,307328154,312056280,316784405,321512531,326240656,330968782,335696907,340425032,345153158,349881283,354609409,359337534,364065660,368793785,373521911,378250036,382978161,387706287,392434412,397162538,401890663,406618789,411346914,416075040,420803165,425531291,430259416,434987541,439715667,444443792,449171918,453900043,458628169,463356294,468084420,472812545];
const reachMultiplier = [100.00,99.50,99.00,98.50,98.00,97.50,97.00,96.50,96.00,95.50,95.00,94.50,94.00,93.50,93.00,92.50,92.00,91.50,91.00,90.50,90.00,89.50,89.00,88.50,88.00,87.50,87.00,86.50,86.00,85.50,85.00,84.50,84.00,83.50,83.00,82.50,82.00,81.50,81.00,80.50,80.00,79.50,79.00,78.50,78.00,77.50,77.00,76.50,76.00,75.50,75.00,74.50,74.00,73.50,73.00,72.50,72.00,71.50,71.00,70.50,70.00,69.50,69.00,68.50,68.00,67.50,67.00,66.50,66.00,65.50,65.00,64.50,64.00,63.50,63.00,62.50,62.00,61.50,61.00,60.50,60.00,59.50,59.00,58.50,58.00,57.50,57.00,56.50,56.00,55.50,55.00,54.50,54.00,53.50,53.00,52.50,52.00,51.50,51.00,50.50];


let resultObj;

function processData(){
  //console.log('CALCULATING');

  resultObj = {};

  let  stories = 0,
      impress = 0,
      social = 0,
      reach = 0,
      reachPercentUS = 0,
      reachPercentile = 0,
      newsCycle = 0,
      newsCycleArticles = 0,
      newsCyclePercentile = 0,
      newsArticlesPercentile = 0,
      outlets = 0,
      newsOutlets = returnRegion(queryParams.state).outletsComp,
      raceCompImpress = 0,
      ageCompImpress = 0,
      genderCompImpress = 0,
      ageCompPercentile = 0,
      raceCompPercentile = 0,
      genderCompPercentile = 0,
      combinedCompImpress = 0,
      ageComparison,
      raceComparison,
      genderComparison,
      locComparison,
      ageGroup = returnAgeGroup(queryParams.age);


  // if(ageGroup != "child" && ageGroup != "elderly"){
  //   if(queryParams.ethnicity == "white"){
  //     ageComparison = 'mature';
  //     raceComparison = 'hispanic';
  //     genderComparison = 'male';
  //     locComparison = 'TX';
  //   }else{
  //     ageComparison = 'young_adult';
  //     raceComparison = 'white';
  //     genderComparison = 'female';
  //     locComparison = 'NV';
  //   }
  // }else{
  //   ageComparison = ageGroup == 'young_adult' ? 'mature' : 'young_adult';
  //   raceComparison = queryParams.ethnicity == 'white' ? 'black' : 'white';
  //   genderComparison = queryParams.gender == 'female' ? 'male' : 'female';
  //   locComparison = "NY";
  // }

  // let ageComparison = ageGroup == 'young_adult' ? 'mature' : 'young_adult';
  // let raceComparison = queryParams.ethnicity == 'white' ? 'black' : 'white';
  // let genderComparison = queryParams.gender == 'female' ? 'male' : 'female';

  // STORIES ***************************************************
  stories = startVals.stories
          * raceVals[queryParams.ethnicity].stories
          * genderVals[queryParams.gender].stories
          * ageVals[ageGroup].stories
          * returnRegion(queryParams.state).stories;
  stories = Math.ceil(stories);

  resultObj.numStories = stories.toLocaleString();
  resultObj.storiesNoun = stories > 1 ? 'stories' : 'story';
  resultObj.storiesSubtext = returnArticleCopyline(stories);
  resultObj.numLocal = Math.round(stories * .666);
  resultObj.sizeLocal = returnStoryBubbleSize(resultObj.numLocal);
  resultObj.numNational = stories - resultObj.numLocal;
  resultObj.sizeNational = returnStoryBubbleSize(resultObj.numNational);



  // IMPRESSIONS ***************************************************
  impress = startVals.impress
         * raceVals[queryParams.ethnicity].impress
         * genderVals[queryParams.gender].impress
         * ageVals[ageGroup].impress
         * returnRegion(queryParams.state).impress;
   impress = Math.ceil(impress);
   resultObj.numImpress = impress.toLocaleString();



  // REACH ***************************************************
  reach = returnReach(impress);
  resultObj.numReach = reach.toLocaleString();



  // REACH PERCENTILE - used for bubbles etc.
  reachPercentile = ((reach - 286716)/(238770336 - 286716)).toFixed(4);
  resultObj.reachPercentile = reachPercentile;
  // console.log(reachPercentile);

   // REACH PERCENT OF POPULATION  - used for reach page ***************************************************
   reachPercentUS = reach / 258300000 * 100;
   if(reachPercentUS >= 10){
     resultObj.reachPercentUS = reachPercentUS.toFixed(1);
   }else{
     resultObj.reachPercentUS = reachPercentUS.toFixed(2);
   }


    // REACH MAP REVEAL ***************************************************
    if(reachPercentUS > 3){
      resultObj.sizeMapReveal = reachPercentUS.toFixed(0);
    }else{
      resultObj.sizeMapReveal = 3;
    }



    // REACH COMPARISON - YOU ***************************************************
    resultObj.sizeReachComp = convertPercentRange(14, 80, reachPercentile).toFixed(0);



   // OUTLETS ***************************************************
   outlets = Math.floor(stories/2);
   if(outlets > 26){
     outlets = 26;
   }
   if(outlets==0){
     outlets = 1;
   }
   resultObj.numOutlets = outlets;
   resultObj.outletsShowing = returnOutlets(0, outlets, newsOutlets);
   resultObj.outletsNotShowing = returnOutlets(outlets, 28, newsOutlets);

   // console.log(resultObj.outletsShowing);
   // console.log(resultObj.outletsNotShowing);






  // COMBINED COMPARISON ***************************************************


  if(reachPercentUS > 45){
      ageComparison = 'mature';
      raceComparison = 'hispanic';
      genderComparison = 'male';
      locComparison = 'TX';
    }else{
      ageComparison = 'young_adult';
      raceComparison = 'white';
      genderComparison = 'female';
      locComparison = 'NV';
  }


  // ETHNICITY COMPARISON ***************************************************
  resultObj.ethnicityComp = raceComparison;



  // GENDER COMPARISON ***************************************************
  resultObj.genderComp = genderComparison;


  // AGE COMPARISON ***************************************************
  resultObj.ageComp = ageComparison == 'young_adult' ? '22' : '50';


  // LOCATION COMPARISON ***************************************************
  switch(locComparison){
    case 'NV':
      resultObj.locComp = "Nevada";
      break;
    case 'TX':
      resultObj.locComp = "Texas";
      break;
    default:
      resultObj.locComp = "New York";
  }


  combinedCompImpress = startVals.impress
         * raceVals[raceComparison].impress
         * genderVals[genderComparison].impress
         * ageVals[ageComparison].impress
         * returnRegion(locComparison).impress;
   impress = Math.ceil(combinedCompImpress);

   reach = returnReach(impress);

   reachPercentUS = reach / 258300000 * 100;

   if(reachPercentUS >= 10){
     resultObj.compPercentUS = reachPercentUS.toFixed(1);
   }else{
     resultObj.compPercentUS = reachPercentUS.toFixed(2);
   }

   // COMPARISON REACH MAP REVEAL ***************************************************
   if(reachPercentUS > 3){
     resultObj.compSizeMapReveal = reachPercentUS.toFixed(0);
   }else{
     resultObj.compSizeMapReveal = 3;
   }






  // LEAST MOST GRAPH ***************************************************
   resultObj.dtSizeLeastMost = convertStoriesRange(14,69,stories).toFixed(0);
   resultObj.mobileSizeLeastMost = convertStoriesRange(14,55,stories).toFixed(0);
   resultObj.descLeastMost = returnDescLeastMost(reachPercentile * 100);


  // REAL CASE  ***************************************************
  // resultObj.realCase = returnRealCase(reachPercentile);

  resultObj.socialSharePercentImgTags = returnSocialShareImageTags(resultObj.reachPercentUS.toString());
  resultObj.sharePath = resultObj.reachPercentUS.replace('.', '_');


   // RETURN OBJECT ***************************************************
   // return resultObj;

}


function returnRegion(state){
  let tempObj = 'undefined';
  // let state = queryParams.state;
  $.each(regionVals, function() {
    if(this.states.includes(state)){
       // console.log('STATE FOUND');
       tempObj = this;
    }
  });
  if(tempObj == 'undefined'){
    // console.log('STATE UNDEFINED');
    tempObj = genderVals.not_defined;
  }
  return tempObj;
}


function returnReach(num){
  for(var n=0;n<articleLimits.length;n++){
    // console.log(n);
    if(num<=articleLimits[n]){
      // console.log('MULTIPLIER = ' + reachMultiplier[n]/100);
      return Math.ceil(num * (reachMultiplier[n]/100));
    }
  }
}

function returnAgeGroup(age){
  if(age<18){
    return 'child';
  }else if(age<25){
    return 'young_adult';
  }else if(age<45){
    return 'adult';
  }else if(age<65){
    return 'mature';
  }else{
    return 'elderly';
  }
}

function returnArticleCopyline(num){
  if(num<=8){
    return "The press would barely cover your story. In comparison, a missing White woman in her early 20s would usually be covered in over 120 <span class='keep_together'>news stories.</span>";
  }else if(num<=16){
    return "The press coverage of your story would be quite low. In comparison, a missing White woman in her early 20s would usually be covered in over 120 <span class='keep_together'>news stories.</span>";
  }else if(num<=30){
    return "The press coverage of your story would be below average. In comparison, a missing White woman in her early 20s would usually be covered in over 120 <span class='keep_together'>news stories.</span>";
  }else if(num<=58){
    return "The press coverage of your story would be around average. In comparison, a missing White woman in her early 20s would usually be covered in over 120 <span class='keep_together'>news stories.</span>";
  }else if(num<=100){
    return "You would receive an above average amount of press coverage. In comparison, an elderly Hispanic male would be covered in five news stories <span class='keep_together'>or less.</span>";
  }else{
    return "It looks like you would dominate news headlines. In comparison, an elderly Hispanic male would be covered in five news stories <span class='keep_together'>or less.</span>";
  }
}


function returnOutlets(start, max, newsOutlets){
  let outletsArr = [];
  for(var n=start;n<max;n++){
    outletsArr.push({
      outletBgClass: newsOutlets[n]
    });
  }
  return outletsArr;
}

function returnStoryBubbleSize(num){
  let percent = '';
  percent = (num / 90).toFixed(4);
  return Math.ceil(convertPercentRange(20, 100, percent));
}


function returnDescLeastMost(num){
  if(num <= 10){
    return "If you went missing, the American news media would barely cover your story. ";
  }else if(num <= 20){
    return "If you went missing, the American news media wouldn’t give your story much coverage.";
  }else if(num <= 30){
    return "If you went missing, the American news media wouldn’t give your story much coverage.";
  }else if(num <= 40){
    return "If you went missing, the American news media wouldn’t give your story much coverage.";
  }else if(num <= 50){
    return "If you went missing, you would receive an average amount of coverage by the press.";
  }else if(num <= 60){
    return "If you went missing, you would receive an average amount of coverage by the press.";
  }else if(num <= 80){
    return "If you went missing, the American news media would consider you very press-worthy.";
  }else{
    return "If you went missing, the American news media would consider you very press-worthy.";
  }
}


function convertPercentRange(min, max, percent){
  let range = max-min;
  return min+(percent * range);
}

function convertStoriesRange(min, max, stories){
  let percent = stories / 128;
  let range = max-min;
  return min+(percent * range);
}

function returnSocialShareImageTags(num){
  let arr = num.split('');
  let str = '';
  for(var n=0;n<arr.length;n++){
    if(arr[n] == '.'){
      arr[n] = 'dot';
    }
    str = str + "<img src='images/numbers/num_" + arr[n] + ".png'>";
  }
  str = str + "<img src='images/numbers/num_percent.png'>";
  return str;
}
