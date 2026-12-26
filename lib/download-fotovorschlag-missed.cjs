'use strict';

/**
 * node "./lib/download-fotovorschlag-missed.cjs"
 */

require('dotenv').config();

const fs = require("fs");
const path = require("path");
const yaml = require('js-yaml');

const _currentPath = __dirname;
const _rootPath = path.join(_currentPath, "../");
const _config = yaml.load(fs.readFileSync('./_config.yml', 'utf8'));

(async () => {

  const synFile = path.join(_rootPath, _config.static_dir, "photo-syn-fotovorschlag.json");
  let synJson;

  if (fs.existsSync(synFile)) {
    synJson = JSON.parse(fs.readFileSync(synFile));
  }

  let newSyn = false; // process imcomplete items
  for (let miss of synJson.missed) {
    if (miss.url.length > 0 && !miss.created) {
      newSyn = true;
      
      console.log("Get missed Fotovorschlag for " + miss.url);
      let apiUrl = miss.url.replace("@FotoVorschlag", "api/v1/statuses");

      const res = await fetch(apiUrl);
      if (!res.ok) throw new Error(`${res.status}: ${res.statusText}`);
      const toot = await res.json();

      miss.created = toot.created_at.split('T')[0];
      miss.topic = toot.content.match(/(?<=&#39;|').*?(?=&#39;|')/)?.[0] ?? null;

      const deeplAPI = `${_config.deepl_api_base_url}/v2/translate`;
      const deeplKey = process.env.DEEPL_API_KEY;
      const deeplOptions = {
        method: "POST",
        headers: {
          "Authorization": `DeepL-Auth-Key ${deeplKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: [`${miss.topic}`],
          target_lang: "EN"
        })
      }
      const resTrans = await fetch(deeplAPI, deeplOptions);
      if (!resTrans.ok) throw new Error(`${resTrans.status}: ${resTrans.statusText}`);
      const trans = await resTrans.json();
      miss.topic_en = trans.translations[0].text;

    }
    
  };

  //console.log(synJson.missed);
  if (newSyn === true) {
    fs.writeFileSync(synFile, JSON.stringify(synJson));
  }

})();