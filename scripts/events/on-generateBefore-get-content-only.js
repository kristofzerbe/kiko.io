const log = require('hexo-log')({ debug: false, silent: false });
const { magenta } = require('chalk');
const path = require('path');
const fs = require('hexo-fs');
const { getMD } = require("../../lib/tools.cjs");

hexo.on('generateBefore', function() {

  let contentOnlyDir = path.join(hexo.source_dir, "_content-only");

  let contentOnly = [];
  fs.readdirSync(contentOnlyDir)
    .filter(entry => fs.statSync(path.join(contentOnlyDir, entry)).isFile())
    .forEach(file => {
      let fileName = file.replace(".md", "");
      
      log.info("Getting Content Only Page " + magenta(fileName.toUpperCase()) + " ...");

      let page = { name: fileName };
      page = getMD(hexo, path.join("_content-only", file), page);

      contentOnly.push(page);
    });

    hexo.locals.set('contentOnly', contentOnly);
});