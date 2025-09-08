const { src, dest, series } = require('gulp');
const cleanCSS = require('gulp-clean-css');
const del = require('del');

function clean() {
  return del(['distri/**', '!distri']);
}

function css() {
  return src('css/*.css')
    .pipe(cleanCSS())
    .pipe(dest('distri/css'));
}

function copyHtml() {
  return src('index.html').pipe(dest('distri/'));
}

function copyJs() {
  return src('js/**').pipe(dest('distri/js'));
}

exports.build = series(clean, css, copyHtml, copyJs);