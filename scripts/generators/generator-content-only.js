const log = require('hexo-log')({ debug: false, silent: false });
const { magenta } = require('chalk');
const path = require('path');

hexo.extend.generator.register("content-only", async function(locals) {
  
  let result = [];

  locals.contentOnly.forEach(page => {
    log.info("Generating Content Only Page " + magenta(page.name.toUpperCase()) + " ...");

    result.push({
      data: page,
      path: path.join(page.permalink, "index.html"),
      layout: "content-only"
    });

  });

  return result;
});
