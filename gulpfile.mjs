import fs from 'node:fs';
import path from 'node:path';
import gulp from 'gulp';
import i18n from 'gulp-html-i18n';
import zip from 'gulp-zip';

export function buildLocalize() {
  const dest = 'public/';
  const index = 'app/assets/test.html';

  return gulp.src(index)
    .pipe(i18n({
      langDir: 'app/assets/lang/',
      trace: true,
      createLangDirs: true
    }))
    .pipe(gulp.dest(dest));
}

// Zips each folder inside the presentation's MAIN folder into zipped/<folder>.zip
// (replaces gulp-foreach, which depended on the deprecated gulp-util)
export function zipDist(done) {
  const source = 'VIIV_DTG_FRANCHISE_RESISTANCE_TOOL_2017_MF1.0_V1.0_PRESENTATION/VIIV_DTG_FRANCHISE_RESISTANCE_TOOL_2017_MF1.0_V1.0_MAIN';
  const dest = 'zipped/';

  if (!fs.existsSync(source)) {
    console.log(`Nothing to zip: ${source} not found`);
    return done();
  }

  const folders = fs.readdirSync(source).filter((name) => fs.statSync(path.join(source, name)).isDirectory());
  const tasks = folders.map((name) => () =>
    gulp.src(`${name}/**`, { encoding: false })
      .pipe(zip(`${name}.zip`))
      .pipe(gulp.dest(dest))
  );

  return tasks.length ? gulp.parallel(...tasks)(done) : done();
}

gulp.task('build:localize', buildLocalize);
gulp.task('zip-dist', zipDist);
