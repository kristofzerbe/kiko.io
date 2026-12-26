const log = require('hexo-log')({ debug: false, silent: false });
const { magenta, red } = require('chalk');
const path = require('path');
const fs = require('hexo-fs');
const front = require('hexo-front-matter');
const { getHelpers, getMD, updateMDField, slugify, getShortDec } = require("../../lib/tools.cjs");

const SynCollector_Fotovorschlag = require("../../lib/syn-collector-fotovorschlag.cjs").SynCollector_Fotovorschlag;

const _helpers = getHelpers(hexo);
const _rootDir = hexo.source_dir.replace("source", "");

hexo.on('generateBefore', function() {
  log.info("Getting Dynamic Page " + magenta("PHOTOS") + " ...");

  const config = this.config;

  const cameraUnknown = "-Unknown-";
  const cameras = [
    { model: "NIKON D500",        camera: "Nikon D500" },
    { model: "NIKON D7000",       camera: "Nikon D7000" },
    { model: "NIKON D90",         camera: "Nikon D90" },
    { model: "D90",               camera: "Nikon D90" },
    { model: "F301",              camera: "Nikon F301/501" },
    { model: "F501",              camera: "Nikon F301/501" },
    { model: "E775",              camera: "Nikon E775" },
    { model: "E2500",             camera: "Nikon E2500" },
    { model: "PENTAX Optio M40",  camera: "Pentax M40" },
    { model: "OpticFilm 7500i",   camera: cameraUnknown },
    { model: "HTC One S",         camera: "HTC One S" },
    { model: "Canon EOS 6D",      camera: "Canon EOS 6D" },
    { model: "H8314",             camera: "Sony H8314" },
    { model: "F5321",             camera: "Sony F5321" },
    { model: "Pixel 6",           camera: "Google Pixel 6/6a" },
    { model: "Pixel 6a",          camera: "Google Pixel 6/6a" },
    { model: "Pixel 8",           camera: "Google Pixel 8" },
    { model: "Pixel 9a",          camera: "Google Pixel 9a" }
  ]

  let pages = {};

  // get photos
  let pHero = getHeroPhoto();
  let pPool = getUnusedPhotos("pool", config.pool_dir);
  let pShed = getUnusedPhotos("shed", config.shed_dir);
  let pReserve = getUnusedPhotos("reserve", config.reserve_dir);
  let pPostPages = getPostAndPagePhotos();
  let pDrafts = getDraftPagePhotos();
  let pContentOnly = getContentOnlyPagePhotos();
  let pDynamic = getDynamicPagePhotos();
  let pAnything = getAnythingPagePhotos();
  let pNotes = getNotesPhotos();

  let photos = [...pHero, ...pPool, ...pReserve, ...pPostPages, ...pDrafts, ...pContentOnly, ...pDynamic, ...pAnything, ...pNotes] // ...pShed
    .filter(p => (p.name)) //filter out all without photo name
    .sort((a, b) => a.key.localeCompare(b.key));
  
  //NOT USED... let newestPhotoDate = new Date(Math.max(...photos.map(p => new Date(p.date))));

  let photosPublic = [...photos, ...pShed];

  let boxesFile = path.join(_rootDir, config.static_dir, "photo-boxes.json");
  if (!fs.existsSync(boxesFile)) { log.warn("Error loading " + red(boxesFile)); }
  let boxesJson = JSON.parse(fs.readFileSync(boxesFile));

  let potdFile = path.join(_rootDir, config.static_dir, "photo-of-the-day.json");
  if (!fs.existsSync(potdFile)) { log.warn("Error loading " + red(potdFile)); }
  let potdJson = JSON.parse(fs.readFileSync(potdFile));

  let linksFV = [];

  // Set Camera (Product) and Year for stats
  // & Collect Fotovorschlag Links
  // & Get Foto-of-the-Day Date
  photosPublic.forEach((p) => {
    const cam = cameras.find(c => c.model === p.meta?.Model);
    p.meta.custom.camera = cam ? cam.camera : p.meta?.Model ?? cameraUnknown;
    p.meta.custom.year = new Date(p.meta?.DateTimeOriginal ?? p.meta?.DateCreated).getFullYear();
    //if (!cam) { console.log(p.meta.custom.year + ", " + p.meta.custom.name + " .. " + p.meta.custom.camera + " >>> " + p.meta?.Make + "/" + p.meta?.Model); }

    const linkFV = p.meta?.custom?.links?.find(l => l.site === "mastodon" && l.title === "Fotovorschlag" && l.url.length > 0);
    if (linkFV) { 
      linkFV.key = p.key;
      linksFV.push(linkFV); 
    }

    const potd = potdJson.find(i => i.key === p.key);
    if (potd) { p.meta.custom.potd = potd.date; }

  });


  // PHOTOS page -------------------------------------------------------------------------
  let page = { name: "photos" };
  let mdPage = path.join("_dynamic", page.name + ".md");
  page = getMD(hexo, mdPage, page);
  page.items = photos.sort((a,b) => _helpers.moment(a.meta?.DateTimeOriginal ?? a.meta?.DateCreated).diff(b.meta?.DateTimeOriginal ?? b.meta?.DateCreated)).reverse();;
  pages.photos = page;

  // PHOTO SHED page -------------------------------------------------------------------------
  let shed = { name: "photos-shed" };
  let mdShed = path.join("_dynamic", shed.name + ".md");
  shed = getMD(hexo, mdShed, shed);
  shed.items = pShed.sort((a,b) => _helpers.moment(a.meta?.DateTimeOriginal ?? a.meta?.DateCreated).diff(b.meta?.DateTimeOriginal ?? b.meta?.DateCreated)).reverse();
  shed.content = shed.content.replace("{% photo.count %}", pShed.length);
  pages.photoshed = shed;

  // PHOTO MAP page ----------------------------------------------------------------------
  let map = { name: "photos-map" };
  let mdMap = path.join("_dynamic", map.name + ".md");
  map = getMD(hexo, mdMap, map);

  let coordinates = {};
  let photomapCount = 0;
  photosPublic.forEach((obj) => {
    if (obj.meta?.latitude && obj.meta?.longitude) {
      let latlng = getShortDec(obj.meta.latitude) + "|" + getShortDec(obj.meta.longitude);
      if (!coordinates.hasOwnProperty(latlng)) {
        coordinates[latlng] = {
          latitude: obj.meta.latitude,
          longitude: obj.meta.longitude,
          photos: []
        };
      }
      if (!coordinates[latlng].photos.find(p => p.name === obj.key)) {
        photomapCount++;
        coordinates[latlng].photos.push({
          name: obj.key,
          title: obj.name,
          year: new Date(obj.meta?.DateTimeOriginal).toLocaleString('en-GB', {year:"numeric"})
        });
      }
    }
  });
  map.coordinates = Object.keys(coordinates).map((key) => {
    return coordinates[key];
  }).sort((a,b) => (a.latlng > b.latlng) ? 1 : ((b.latlng > a.latlng) ? -1 : 0));

  map.content = map.content.replace("{% photo.count %}", photomapCount);

  pages.photomap = map;

  // PHOTO BOXES page -------------------------------------------------------------------
  let boxesItems = boxesJson
    .filter((b) => b.title.length > 0)
    .map((box) => {
      box.key = slugify(box.title);
      box.photos = [];
      box.posts = [];
      return box;
    })
    //.sort((x, y) => x.period.localeCompare(y.period))
    //.reverse();

  // (join photos)
  let photoboxCount = 0;
  photosPublic.forEach((p) => {
    let box = boxesItems.find(b => b.title === p.meta.custom.box);
    if (box) {
      photoboxCount++;
      box.photos.push(p);
    }
  });

  boxesItems.forEach((b) => {

    // (set period and box photo sort)
    b.photos = b.photos.sort((x, y) => new Date(y.meta.DateTimeOriginal) - new Date(x.meta.DateTimeOriginal)); //sort for getting first photo
    b.sortPhotos = "ASC";
    if (b.period.includes("|")) {
      let period = b.period.split("|");
      b.periodStart = period[0];
      b.periodEnd = period[1];

      if (b.periodEnd?.length === 0) {
        let latestDate = new Date(b.photos[0].meta.DateTimeOriginal);
        b.periodEnd = latestDate.toISOString().split('T')[0];
        b.periodString = "since " + b.periodStart;
        b.sortPhotos = "DESC";
      } else {
        b.periodString = b.periodStart + " to " + b.periodEnd;
      }
    } else {
      b.periodStart = b.period;
      b.periodEnd = b.period;
      b.periodString = b.period;
    }

    // (set cover)
    b.coverPhoto = b.photos.find(p => p.key === b.cover);

    // (add posts and their asset photos)
    if (b.post_assets !== undefined && b.post_assets.length > 0) {
      b.post_assets.forEach(pa => {
        const { post, assets } = getPostAssetPhotos(pa, b.title);
        if (post) b.posts.push(post);
        b.photos.push(...assets);

        assets.forEach(asset => {
          pages["asset-" + asset.key] = asset;
        });
      });
    }

    // (final sorting)
    if (b.sortPhotos === "DESC") {
      b.photos = b.photos.sort((x, y) => new Date(y.meta.DateTimeOriginal) - new Date(x.meta.DateTimeOriginal));
    } else {
      b.photos = b.photos.sort((x, y) => new Date(x.meta.DateTimeOriginal) - new Date(y.meta.DateTimeOriginal));
    }

  });

  // -----
  let boxes = { name: "photos-boxes" };
  let mdBoxes = path.join("_dynamic", boxes.name + ".md");
  boxes = getMD(hexo, mdBoxes, boxes);
  boxes.items = boxesItems
    .sort((x, y) => x.periodEnd.localeCompare(y.periodEnd))
    .reverse();
  boxes.content = boxes.content
    .replace("{% photo.count %}", photoboxCount)
    .replace("{% box.count %}", boxes.items.length);

  pages.photoboxes = boxes;

  // PHOTO BOX pages -------------------------------------------------------------------
  let boxTemplate = { name: "photos-box" };
  let mdBox = path.join("_dynamic", boxTemplate.name + ".md");
  boxTemplate = getMD(hexo, mdBox, boxTemplate);

  boxesItems.forEach(box => {
    box = {...boxTemplate, ...box};
    box.path = path.join(config.photo_dir, "boxes", box.key, "index.html");
    box.slug = box.key;
    box.permalink = "/" + config.photo_dir + "/boxes/" + box.key;

    pages["photosbox-" + box.key] = box;
  });

  // PHOTOS SELECTED page --------------------------------------------------------------
  let selected = { name: "photos-selected" };
  let mdSelected = path.join("_dynamic", selected.name + ".md");
  selected = getMD(hexo, mdSelected, selected);
  pages.photosselected = selected;

  // PHOTOS MORE page ------------------------------------------------------------------
  let more = { name: "photos-more" };
  let mdMore = path.join("_dynamic", more.name + ".md");
  more = getMD(hexo, mdMore, more);
  pages.photosmore = more;
  pages.photosmore.items = [];

  // PHOTOS Fotovorschlag page ------------------------------------------------------------------
  const synCollectorFV = new SynCollector_Fotovorschlag(hexo, linksFV);
  let fvJson = synCollectorFV.getNewFromToot();
  // -----
  let fvItems = [];
  fvJson.syndications.forEach((fvs) => {
    let fvPhoto = photosPublic.find(p => p.key === fvs.key);
    if (fvPhoto) {
      const fvPhotoClone = JSON.parse(JSON.stringify(fvPhoto));
      fvPhotoClone.fotovorschlag = fvs;
      fvItems.push(fvPhotoClone);
      // console.log(fvPhotoClone);
    }
  });
  let fvMissing = fvJson.missed.map(entry => ({ key: null, name: "- Missed -", fotovorschlag: entry }));
  // -----
  let fv = { name: "photos-fotovorschlag" };
  let mdFV = path.join("_dynamic", fv.name + ".md");
  fv = getMD(hexo, mdFV, fv);
  fv.content = fv.content.replace("{% items.count %}", fvItems.length);
  // Merge fvJson.missing with empty photo object and sort
  fv.items = [...fvItems, ...fvMissing].sort((x, y) => new Date(y.fotovorschlag.created) - new Date(x.fotovorschlag.created));
  fv.dates = fvJson.syndications.map(s => s.created);
  pages.photosfv = fv;
  pages.photosmore.items.push(fv);

  // PHOTO (OF THE DAY) page -----------------------------------------------------------
  let photoDay = { name: "photo-day" };
  let mdPhotoDay = path.join("_dynamic", photoDay.name + ".md");
  photoDay = getMD(hexo, mdPhotoDay, photoDay);
 
  const tday = new Date();
  const tdayF = tday.toISOString().split('T')[0];
  photoDay.updated = tdayF;
  const yday = new Date()
  yday.setDate(yday.getDate() - 1);
  const ydayF = yday.toISOString().split('T')[0];
  //----
  potdTday = potdJson.find(e => e.date === tdayF);
  potdYday = potdJson.find(e => e.date === ydayF);

  if (potdTday) {
    // done for today
    photoDay.photo = photosPublic.find(p => p.key === potdTday.key);
    photoDay.origin = potdTday.origin;
  } else {
    // get for today, from yesterday's Fotovorschlag or random
    const fvYday = fvJson.syndications.find(f => f.created === ydayF);
    if (fvYday) {
      photoDay.photo = photosPublic.find(p => p.key === fvYday.key);
      photoDay.origin = "Fotovorschlag";
    } else {
      do {
        photoDay.photo = photosPublic[Math.floor(Math.random() * photosPublic.length)];
        photoDay.origin = "random";
      } while (potdJson.some((e) => e.key === photoDay.photo.key));        
    }
    potdJson.push({
      "date": tdayF,
      "key": photoDay.photo.key,
      "origin": photoDay.origin
    });
    fs.writeFileSync(potdFile, JSON.stringify(potdJson));
  }
  photoDay.prev = photosPublic.find(p => p.key === potdYday.key);

  // console.log(">>> " + photoDay.photo?.key + " -> " + photoDay.prev?.key);
  pages.photoday = photoDay;
  pages.photosmore.items.push(photoDay);
  

  // individual PHOTO pages ------------------------------------------------------------
  let photoPages = photosPublic
    .filter(p => (p.name)) //filter out all without photo name

  photoPages.forEach(photo => {
    photo.photograph = page.photograph;
    photo.title = "Photo " + photo.name;
    photo.path = path.join(config.photo_dir, photo.key, "index.html");
    photo.slug = photo.key;
    photo.permalink = "/" + config.photo_dir + "/" + photo.key;
    photo.photo = true;

    if (photo.meta.ObjectName) {
      photo.hasCustomName = false;
    } else {
      photo.hasCustomName = !photo.meta.custom.file.startsWith(photo.meta.custom.name)
    }

    if (photo.meta.custom.links) {
      photo.syndication = photo.meta.custom.links
        .filter(l => l.url.length > 0)
        .map(l => { 
          return { site: l.site.charAt(0).toUpperCase() + l.site.slice(1), url: l.url }
      });
    }
    
    if (photo.meta.custom.box) {
      photo.boxlink = "/" + path.join(config.photo_dir, "boxes", slugify(photo.meta.custom.box));
    }

    if (photo.article && photo.article.date > new Date(photo.date)) {
      photo.updated = photo.article.date;
    }

    pages["photo-" + photo.key] = photo;
  });

  // -----------------------------------------------------------------------------------

  let dyn = {...hexo.locals.get('dynamic'), ...pages};
  hexo.locals.set('dynamic', dyn);
});

/** ================================================================================= */

function getHeroPhoto() {
  const config = hexo.config;

  let photoDir = path.join(_rootDir, config.static_dir, config.photo_dir);

  let key = config.hero.file.replace(".jpg", "");

  let metaFile = path.join(photoDir, "meta" , key + ".json");
  let metaCreationDate, meta;
  if (fs.existsSync(metaFile)) {
    metaCreationDate = fs.statSync(metaFile).birthtime;
    meta = JSON.parse(fs.readFileSync(metaFile));
  }

  let entry = {
    key: key,
    status: "used",
    type: "start",
    file: config.hero.file,
    name: meta?.ObjectName || config.hero.name,
    article: {
      title: "Start",
      url: "/index.html"
    },
    pathMobile: "/" + path.join(config.photo_dir, "mobile", config.hero.file).replace(/\134/g,"/"),
    pathNormal: "/" + path.join(config.photo_dir, "normal", config.hero.file).replace(/\134/g,"/"),
    date: metaCreationDate,
    meta: meta
  };

  log.info("-> " + magenta("1") + " hero photo");
  return [entry];
}

/** ================================================================================= */

function getUnusedPhotos(type, dir) {
  const config = hexo.config;

  var unusedDir = path.join(_rootDir, config.static_dir, dir);

  let unused = fs
    .readdirSync(unusedDir)
    .filter(entry => fs.statSync(path.join(unusedDir, entry)).isDirectory())
    .filter(entry => fs.readdirSync(path.join(unusedDir, entry)).length !== 0) // filter out empty folders
    .map(entry => ({ key: entry, status: "unused", type: type, file: null }));

  unused.forEach(entry => {

    let metaFile = path.join(unusedDir, entry.key, "meta.json");
    let metaCreationDate, meta;
    if (fs.existsSync(metaFile)) {
      metaCreationDate = fs.statSync(metaFile).birthtime;
      meta = JSON.parse(fs.readFileSync(metaFile));
    }

    entry.file = entry.key + ".jpg";
    entry.name = meta?.ObjectName || meta?.custom.name || entry.key;
    entry.article = null;
    entry.pathMobile = "/" + path.join(dir, entry.key, "mobile.jpg").replace(/\134/g,"/");
    entry.pathNormal = "/" + path.join(dir, entry.key, "normal.jpg").replace(/\134/g,"/");
    entry.date = metaCreationDate;
    entry.meta = meta;
  });

  log.info("-> " + magenta(unused.length) + " " + type + " photos");
  return unused;
}

/** ================================================================================= */

function getPostAndPagePhotos() {
  const config = hexo.config;
  const locals = hexo.locals;

  var photoDir = path.join(_rootDir, config.static_dir, config.photo_dir, "mobile");
  var metaDir = path.join(_rootDir, config.static_dir, config.photo_dir, "meta");

  let used = fs
    .readdirSync(photoDir)
    .map(entry => ({ key: null, status: "used", file: entry }));
//console.log(JSON.stringify(used) + "\n ----------------------------------");

  let postsAndPages = [...locals.get("posts").data, ...locals.get("pages").data]
    .filter(p => { return !p.isLocale; })
    .map(fm => {
      if (fm.photograph && !fm.photograph.keepOutOfView) {
        return {
          title: fm.title,
          subTitle: fm.subtitle,
          date: fm.date,
          path: fm.path,
          layout: fm.layout,
          photographFile: fm.photograph.file,
          photographName: fm.photograph.name,
          hidden: fm.hidden
        };
      }
    });
//console.log(JSON.stringify(postsAndPages) + "\n ----------------------------------");

  used.forEach(entry => {

    entry.key = entry.file.replace(".jpg", "");

    let metaFile = path.join(metaDir, entry.key + ".json");
    let metaCreationDate, meta;
    if (fs.existsSync(metaFile)) {
      metaCreationDate = fs.statSync(metaFile).birthtime;
      meta = JSON.parse(fs.readFileSync(metaFile));
    }

    let post = postsAndPages.find(p => (p && p.photographFile === entry.file))
    if (post) {
      entry.name = meta?.ObjectName || post.photographName || meta?.custom?.name;
      entry.type = post.layout;

      entry.article = {
        date: post.date,
        title: post.title,
        subtitle: post.subTitle,
        hidden: post.hidden
      };

      let url = post.path.replace("/index.html", ""); // for posts und archives
      if (post.layout == "page") {
        //console.log(entry.article.title + " >>> " + url);
        url = url.replaceAll("/", "").replace(".html", ""); // for archives + other pages
      }
      entry.article.url = "/" + url;
    }

    entry.pathMobile = "/" + path.join(config.photo_dir, "mobile", entry.file).replace(/\134/g,"/");
    entry.pathNormal = "/" + path.join(config.photo_dir, "normal", entry.file).replace(/\134/g,"/");
    entry.date = metaCreationDate;
    entry.meta = meta;

  });
//console.log(JSON.stringify(used) + "\n ----------------------------------");

  log.info("-> " + magenta(used.length) + " used photos in posts and pages");
  // console.log(used);
  return used;
}

/** ================================================================================= */

function getDraftPagePhotos() {
  const config = hexo.config;

  var draftDir = path.join(_rootDir, config.source_dir, "_drafts");
  var metaDir = path.join(_rootDir, config.static_dir, config.photo_dir, "meta");

  let drafts = fs.readdirSync(draftDir)
    .filter(entry => fs.statSync(path.join(draftDir, entry)).isFile())
    .reduce((used, file) => {

      //console.log("DRAFT: " + file);

      const mdSource = path.join(draftDir, file);
      const md = fs.readFileSync(mdSource);

      let fm = front.parse(md);

      if (fm.photograph && !fm.photograph.keepOutOfView && !fm.isLocale) {

        let key = fm.photograph.file.replace(".jpg", "");

        let metaFile = path.join(metaDir, key + ".json");
        let metaCreationDate, meta;
        if (fs.existsSync(metaFile)) {
          metaCreationDate = fs.statSync(metaFile).birthtime;
          meta = JSON.parse(fs.readFileSync(metaFile));
        }

        let entry = {
          key: key,
          status: "used",
          type: "draft",
          file: fm.photograph.file,
          name: meta?.ObjectName || fm.photograph.name || meta?.custom?.name,
          article: {
            date: fm.date,
            title: fm.title,
            subtitle: fm.subTitle,
            url: fm.permalink
          },
          pathMobile: "/" + path.join(config.photo_dir, "mobile", fm.photograph.file).replace(/\134/g,"/"),
          pathNormal: "/" + path.join(config.photo_dir, "normal", fm.photograph.file).replace(/\134/g,"/"),
          date: metaCreationDate
        };

        //console.log("ENTRY: " + JSON.stringify(entry, null, 4));

        entry.meta = meta;

        used.push(entry);
      }
      return used;
    }, []);

    log.info("-> " + magenta(drafts.length) + " used photos in drafts");
    return drafts;
}

/** ================================================================================= */

function getContentOnlyPagePhotos() {
  const config = hexo.config;

  var contentOnlyDir = path.join(_rootDir, config.source_dir, "_content-only");
  var metaDir = path.join(_rootDir, config.static_dir, config.photo_dir, "meta");

  let contentOnly = fs.readdirSync(contentOnlyDir)
    .reduce((used, file) => {

      const mdSource = path.join(contentOnlyDir, file);
      const md = fs.readFileSync(mdSource);
      let fm = front.parse(md);

      if (fm.photograph && !fm.photograph.keepOutOfView) {

        let key = fm.photograph.file.replace(".jpg", "");

        let metaFile = path.join(metaDir, key + ".json");
        let metaCreationDate, meta;
        if (fs.existsSync(metaFile)) {
          metaCreationDate = fs.statSync(metaFile).birthtime;
          meta = JSON.parse(fs.readFileSync(metaFile));
        }

        let entry = {
          key: key,
          status: "used",
          type: "page",
          file: fm.photograph.file,
          name: meta?.ObjectName || fm.photograph.name || meta?.custom?.name,
          article: {
            date: fm.date,
            title: fm.title,
            subtitle: fm.subTitle,
            url: fm.permalink
          },
          pathMobile: "/" + path.join(config.photo_dir, "mobile", fm.photograph.file).replace(/\134/g,"/"),
          pathNormal: "/" + path.join(config.photo_dir, "normal", fm.photograph.file).replace(/\134/g,"/"),
          date: metaCreationDate,
          meta: meta
        };

        used.push(entry);
      }
      return used;
    }, []);
  
  log.info("-> " + magenta(contentOnly.length) + " used photos in content only pages");
  return contentOnly;
}

/** ================================================================================= */

function getDynamicPagePhotos() {
  const config = hexo.config;

  var dynamicDir = path.join(_rootDir, config.source_dir, "_dynamic");
  var metaDir = path.join(_rootDir, config.static_dir, config.photo_dir, "meta");

  let dynamic = fs.readdirSync(dynamicDir)
    .reduce((used, file) => {

      const mdSource = path.join(dynamicDir, file);
      const md = fs.readFileSync(mdSource);
      let fm = front.parse(md);

      if (fm.photograph && !fm.photograph.keepOutOfView) {

        let key = fm.photograph.file.replace(".jpg", "");

        let metaFile = path.join(metaDir, key + ".json");
        let metaCreationDate, meta;
        if (fs.existsSync(metaFile)) {
          metaCreationDate = fs.statSync(metaFile).birthtime;
          meta = JSON.parse(fs.readFileSync(metaFile));
        }

        let entry = {
          key: key,
          status: "used",
          type: "dynamic",
          file: fm.photograph.file,
          name: meta?.ObjectName || fm.photograph.name || meta?.custom?.name,
          article: {
            date: fm.date,
            title: fm.title,
            subtitle: fm.subTitle,
            url: fm.permalink
          },
          pathMobile: "/" + path.join(config.photo_dir, "mobile", fm.photograph.file).replace(/\134/g,"/"),
          pathNormal: "/" + path.join(config.photo_dir, "normal", fm.photograph.file).replace(/\134/g,"/"),
          date: metaCreationDate,
          meta: meta
        };

        used.push(entry);
      }
      return used;
    }, []);

  log.info("-> " + magenta(dynamic.length) + " used photos in dynamic pages");
  return dynamic;
}

/** ================================================================================= */

function getAnythingPagePhotos() {
  const config = hexo.config;

  var anythingDir = path.join(_rootDir, config.source_dir, "_anything/");
  var metaDir = path.join(_rootDir, config.static_dir, config.photo_dir, "meta");

  let used = [];

  fs.readdirSync(anythingDir)
    .filter(entry => fs.statSync(path.join(anythingDir, entry)).isDirectory())
    .forEach(dir => {

      let itemDir = path.join(anythingDir, dir);
      fs.readdirSync(itemDir)
        .filter(entry => fs.statSync(path.join(itemDir, entry)).isFile())
        .forEach(file => {

          const mdSource = path.join(itemDir, file);
          const md = fs.readFileSync(mdSource);

          let fm = front.parse(md);
          if (fm.photograph && !fm.photograph.keepOutOfView) {

            let key = fm.photograph.file.replace(".jpg", "");

            if (!used.some(e => e.key === key)) {

              let metaFile = path.join(metaDir, key + ".json");
              let metaCreationDate, meta;
              if (fs.existsSync(metaFile)) {
                metaCreationDate = fs.statSync(metaFile).birthtime;
                meta = JSON.parse(fs.readFileSync(metaFile));
              }

              let entry = {
                key: key,
                status: "used",
                type: "anything",
                file: fm.photograph.file,
                name: meta?.ObjectName || fm.photograph.name || meta?.custom?.name,
                article: {
                  date: fm.date,
                  title: fm.title,
                  subtitle: fm.subTitle,
                  url: fm.permalink
                },
                pathMobile: "/" + path.join(config.photo_dir, "mobile", fm.photograph.file).replace(/\134/g,"/"),
                pathNormal: "/" + path.join(config.photo_dir, "normal", fm.photograph.file).replace(/\134/g,"/"),
                date: metaCreationDate,
                meta: meta
              };

              used.push(entry);
            }
          }
        });

    });

  log.info("-> " + magenta(used.length) + " used photos in anything pages");
  return used;
}

/** ================================================================================= */

function getNotesPhotos() {
  const config = hexo.config;

  var notesDir = path.join(_rootDir, config.source_dir, "_notes");
  var metaDir = path.join(_rootDir, config.static_dir, config.photo_dir, "meta");

  let notes = fs.readdirSync(notesDir)
    .filter(entry => fs.statSync(path.join(notesDir, entry)).isDirectory())
    .reduce((used, dir) => {

      let currentYear = new Date().getFullYear();
      if (dir <= currentYear) { // only this year and earlier are generated

        const mdSource = path.join(notesDir, dir, "index.md");
        const md = fs.readFileSync(mdSource);
        let fm = front.parse(md);

        if (fm.photograph) {

          let key = fm.photograph.file.replace(".jpg", "");

          let metaFile = path.join(metaDir, key + ".json");
          let metaCreationDate, meta;
          if (fs.existsSync(metaFile)) {
            metaCreationDate = fs.statSync(metaFile).birthtime;
            meta = JSON.parse(fs.readFileSync(metaFile));
          }

          let entry = {
            key: key,
            status: "used",
            type: "notes",
            file: fm.photograph.file,
            name: meta?.ObjectName || fm.photograph.name || meta?.custom?.name,
            article: {
              date: fm.date,
              title: fm.title + " " + dir,
              url: "/notes/" + dir
            },
            pathMobile: "/" + path.join(config.photo_dir, "mobile", fm.photograph.file).replace(/\134/g,"/"),
            pathNormal: "/" + path.join(config.photo_dir, "normal", fm.photograph.file).replace(/\134/g,"/"),
            date: metaCreationDate,
            meta: meta
          };

          used.push(entry);
        }
      }

      return used;

    }, []);

    log.info("-> " + magenta(notes.length) + " used photos in notes");
    return notes;
}

/** ================================================================================= */

function getPostAssetPhotos(postAssetString, boxTitle) {
  const config = hexo.config;
  const locals = hexo.locals;

  let assets = [];

  const postAsset = {};
  [postAsset.year, postAsset.slug, postAsset.filter] = postAssetString.split("/");

  const post = locals.get("posts").data.find(p => p.slug === postAsset.slug && !p.hidden);

  const assetDir = path.join(_rootDir, config.source_dir, "_posts", postAsset.year, postAsset.slug);
  fs.readdirSync(assetDir)
    .filter(file => {
      const ext = path.extname(file).toLowerCase();
      return (ext === ".jpg") || (ext === ".jpeg")
    })
    .filter(file => {
      if (postAsset.filter) {
        const regex = new RegExp(postAsset.filter + path.extname(file), "g");
        return file.match(regex);
      } else {
        return true;
      }
    })
    .forEach(file => {
      const filepath = path.join(assetDir, file);
      const filedate = fs.statSync(filepath).birthtime;
      const filename = path.basename(file, path.extname(file));
      const fileurl = "/" + path.join("post", postAsset.slug, file).replace(/\134/g,"/")
      //console.log(fileurl + " ... " + filename  + " ... " + filedate);

      let metaFile = path.join(assetDir, filename + ".json");
      // console.log(metaFile);
      if (fs.existsSync(metaFile)) {
        let meta = JSON.parse(fs.readFileSync(metaFile));
        meta.custom.box = boxTitle;
        meta.custom.featured.title = post?.title;
        meta.custom.featured.slug = postAsset.slug;

        let entry = {
          key: filename,
          status: "unused",
          type: "asset",
          file: file,
          name: meta?.ObjectName || meta?.custom?.name || filename,
          article: null,
          pathMobile: fileurl,
          pathNormal: fileurl,
          date: filedate,
          meta: meta,
          boxlink: "/" + path.join(config.photo_dir, "boxes", slugify(boxTitle)),
          photo: true,
          title: null,
          slug: null,
          path: null,
          permalink: null
        };

        assets.push(entry)
      }
    });

  log.info("-> " + magenta(assets.length) + " asset photos in " + magenta(post?.slug ?? assetDir));
  return { post, assets };
}