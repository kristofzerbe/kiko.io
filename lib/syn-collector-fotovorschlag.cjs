require('dotenv').config();

const log = require('hexo-log')({ debug: false, silent: false });
const { magenta } = require('chalk');
const path = require('path');
const fs = require('hexo-fs');

let _hexo;
let _rootDir;
let _synFile;
let _synJson;
let _links;

class SynCollector_Fotovorschlag {
  
  constructor(hexo, links) {
    _hexo = hexo;
    _links = links;

    _rootDir = hexo.source_dir.replace("source", "");
    
    _synFile = path.join(_rootDir, _hexo.config.static_dir, "photo-syn-fotovorschlag.json");
    if (fs.existsSync(_synFile)) {
      _synJson = JSON.parse(fs.readFileSync(_synFile));
    }
  }

  process() {
    let newSyn = 0;

    _links.forEach(link => {
      let syn = _synJson.syndications.find(s => s.key === link.key && s.url === link.url);
      if (!syn) {
        log.info("Fotovorschlag NEW: " + magenta(link.key) + " @ " + link.url);

        const linkId = link.url.split("/").pop();

        const fvDir = path.join(_rootDir, _hexo.config.data_dir, _hexo.config.fotovorschlag.data_folder);
        const fvFiles = fs.readdirSync(fvDir).filter(file => file.includes(linkId));

        if (fvFiles.length === 1) {
          const fvFile = path.join(fvDir, fvFiles[0]);
          const fv = JSON.parse(fs.readFileSync(fvFile));

          syn = {...{"key": link.key}, ...fv};
          _synJson.syndications.push(syn);

          newSyn += 1;
        }
      }
    });

      if (newSyn > 0) {
        _synJson.syndications.sort((a,b) => Date.parse(b.created) - Date.parse(a.created));
        fs.writeFileSync(_synFile, JSON.stringify(_synJson));
        log.info("Fotovorschlag: +" + magenta(newSyn));
      }
  }

}
module.exports.SynCollector_Fotovorschlag = SynCollector_Fotovorschlag;