module.exports = function(grunt) {
  const sass = require('node-sass');

  grunt.initConfig({
    express: {
      options: {
        // Override defaults here
      },
      prod: {
        options: {
          script: 'app.js'
        }
      },
    },
    sass: {
      dist: {
        options: {
          implementation: sass,
          outputStyle: 'compressed',
          sourceMap: true
        },
        files: {
          'public/css/master.css' : 'src/sass/master.scss'
        }
      }
    },
    jshint: {
      options: {
        esversion: 6
      },
      beforeuglify: ['src/js/master.js', 'src/js/questions.js', 'src/js/animation.js'] /* check js for errors before compiling */
    },
    terser: {
      your_target: {
        options: {
          sourceMap: {
            url: "master.min.js.map",
            root: 'http://localhost/TBWA/CJR/PRESSWORTHY/www/'
            // root: '/Users/travisrobie/Documents/sites/TBWA/CJR/PRESSWORTHY/www/'
          }
        },
        files: {
          'public/js/master.min.js': ['src/js/master.js', 'src/js/calculation.js', 'src/js/questions.js', 'src/js/animation.js'] /* add more js files to array to combine */
        }
      }
    },
    concat: {
      options: {
        separator: '\n\n\n\n //- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - \n\n\n\n',
      },
      dist: {
        src: ['src/js/vendor/cash.min.js',
          'src/js/vendor/mustache.min.js',
          // 'src/js/vendor/js.cookie.min.js',
          'src/js/vendor/imagesloaded.pkgd.min.js',
          'src/js/vendor/gsap.min.js',
          'src/js/vendor/ScrollToPlugin.min.js',
          'src/js/vendor/ScrollTrigger.min.js',
          // 'src/js/vendor/grained.min.js',
          'src/js/vendor/swiper-bundle.min.js',
          'src/js/vendor/html2canvas.min.js'],
        dest: 'public/js/vendor_bundle.js',
      },
    },
    watch: {
      all: {
        files: ['public/**/*.*', '!public/images/social/*.*'],
        options: {
          livereload: true,
        }
      },
      css: {
        files: ['src/sass/**/*.scss'],
        tasks: ['sass']
      },
      js: {
        files: ['src/js/**/*.js'],
        tasks: ['jshint', 'terser']
      },
      express: {
        files:  [ 'app.js', 'templates/*.twig' ],
        tasks:  [ 'express:prod' ],
        options: {
          spawn: false,
          livereload: true
        },
      },
    }
  });
  grunt.loadNpmTasks('grunt-express-server');
  grunt.loadNpmTasks('grunt-contrib-watch');
  grunt.loadNpmTasks('grunt-contrib-jshint');
  grunt.loadNpmTasks('grunt-terser');
  grunt.loadNpmTasks('grunt-sass');
  grunt.loadNpmTasks('grunt-contrib-concat');
  grunt.registerTask('default', ['express','watch']);
  grunt.registerTask('vendor', ['concat']);
};
