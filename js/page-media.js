/*
 * PAGE MEDIA — images and YouTube videos for each page.
 * ---------------------------------------------------------------
 * HOW TO EDIT (admin team)
 *  - Add / change an image : put the link in  img: "..."
 *  - Remove an image       : make it  img: ""
 *  - Add a YouTube video   : paste any YouTube link in  youtube: "..."
 *                            (watch, youtu.be or shorts links all work)
 *  - Remove a video        : make it  youtube: ""
 *  - If a slot has no image AND no video, it is hidden on the page.
 *
 * FIELDS
 *  img         Image link. Local files: "images/name.jpg".
 *              Wikimedia Commons: "https://commons.wikimedia.org/wiki/Special:FilePath/FILE_NAME.jpg?width=900"
 *  fit         "contain" for diagrams (shows the whole picture). Leave out for photos.
 *  alt_en      Short description of the image (for screen readers).
 *  caption_en / caption_ta   Caption shown under the image (English / Tamil).
 *  credit / credit_url       Photo credit and link to the source page.
 *  youtube     YouTube link (optional).
 *  video_label_en / video_label_ta   Text on the "Watch video" button (optional).
 *
 * Keep the commas and quotes exactly as they are. Slot names (e.g. "hero")
 * must match data-slot="..." in the page HTML.
 */
window.PAGE_MEDIA = {

  /* ============ soil-health-recovery.html ============ */
  "soil-health-recovery": {

    "hero": {
      img: "https://commons.wikimedia.org/wiki/Special:FilePath/Soil_Health_(20240512-USDA-KLS-0001).jpg?width=1200",
      alt_en: "A farmer holding a clump of healthy soil with an earthworm",
      caption_en: "Healthy soil is alive — dark, crumbly and full of earthworms.",
      caption_ta: "ஆரோக்கியமான மண் உயிருள்ளது — கருமையாக, பொலபொலவென்று, மண்புழுக்கள் நிறைந்ததாக இருக்கும்.",
      credit: "USDA / Wikimedia Commons",
      credit_url: "https://commons.wikimedia.org/wiki/File:Soil_Health_(20240512-USDA-KLS-0001).jpg",
      youtube: ""
    },

    "sampling": {
      img: "https://commons.wikimedia.org/wiki/Special:FilePath/Soil.png",
      alt_en: "Taking a soil sample in a farm field",
      caption_en: "Collecting a soil sample from the top 15 cm of the field.",
      caption_ta: "வயலின் மேல் 15 செ.மீ. மண்ணிலிருந்து மாதிரி சேகரித்தல்.",
      credit: "USDA NRCS / Wikimedia Commons",
      credit_url: "https://commons.wikimedia.org/wiki/File:Soil.png",
      youtube: "",
      video_label_en: "Watch: how to collect a soil sample",
      video_label_ta: "வீடியோ: மண் மாதிரி எடுப்பது எப்படி"
    },

    "sampling-pattern": {
      img: "images/soil-sampling-zigzag.svg",
      fit: "contain",
      alt_en: "Diagram: zig-zag sampling points across a field, V-cut 15 cm deep, mixed in a bucket",
      caption_en: "Walk in a zig-zag, take 5–10 V-cut samples 15 cm deep, mix them, and send about 500 g.",
      caption_ta: "வளைந்து வளைந்து நடந்து, 15 செ.மீ. ஆழத்தில் 5–10 இடங்களில் 'V' வடிவில் மண் எடுத்து, கலந்து, சுமார் 500 கிராம் அனுப்பவும்.",
      youtube: ""
    },

    "soil-report": {
      img: "https://commons.wikimedia.org/wiki/Special:FilePath/Soil_fertility_analysis_1_Scooping_samples.jpg?width=900",
      alt_en: "Soil samples being measured in a soil testing laboratory",
      caption_en: "In the laboratory, each sample is analysed and the results are given as a soil test report or Soil Health Card.",
      caption_ta: "ஆய்வகத்தில் ஒவ்வொரு மாதிரியும் பரிசோதிக்கப்பட்டு, முடிவுகள் மண் பரிசோதனை அறிக்கையாக அல்லது மண் வள அட்டையாக வழங்கப்படும்.",
      credit: "Wikimedia Commons",
      credit_url: "https://commons.wikimedia.org/wiki/File:Soil_fertility_analysis_1_Scooping_samples.jpg",
      youtube: "",
      video_label_en: "Watch: how to read a Soil Health Card",
      video_label_ta: "வீடியோ: மண் வள அட்டையைப் படிப்பது எப்படி"
    },

    "ph-scale": {
      img: "images/soil-ph-scale.svg",
      fit: "contain",
      alt_en: "pH scale from strongly acidic (4) to strongly alkaline (9), with 6 to 7 marked as ideal",
      caption_en: "Most crops grow best between pH 6.0 and 7.0.",
      caption_ta: "பெரும்பாலான பயிர்கள் pH 6.0 – 7.0 இடையே சிறப்பாக வளரும்.",
      youtube: ""
    },

    "salty-soil": {
      img: "https://commons.wikimedia.org/wiki/Special:FilePath/Salinity.jpg",
      alt_en: "White salt deposits on the surface of salt-affected soil",
      caption_en: "White salt crust on the surface is a visible sign of salty soil.",
      caption_ta: "மண்ணின் மேற்பரப்பில் படியும் வெள்ளை உப்புப் படலம் உவர் மண்ணின் அறிகுறி.",
      credit: "Wikimedia Commons",
      credit_url: "https://commons.wikimedia.org/wiki/File:Salinity.jpg",
      youtube: ""
    },

    "organic-carbon": {
      img: "",
      alt_en: "",
      caption_en: "Healthy dark soil compared with pale, depleted soil.",
      caption_ta: "கருமையான வளமான மண்ணும், வெளிறிய வளமிழந்த மண்ணும் — ஒப்பீடு.",
      youtube: ""
    },

    "progress": {
      img: "https://commons.wikimedia.org/wiki/Special:FilePath/Douglas_County,_SD,_Soil_Structure_on_April_27,_2015_(17207379368).jpg",
      alt_en: "Crumbly soil structure with earthworms and root channels",
      caption_en: "Signs of recovery: crumbly soil, root channels and earthworms.",
      caption_ta: "மீட்சியின் அறிகுறிகள்: பொலபொலப்பான மண், வேர்த் துளைகள், மண்புழுக்கள்.",
      credit: "USDA NRCS / Wikimedia Commons",
      credit_url: "https://commons.wikimedia.org/wiki/File:Douglas_County,_SD,_Soil_Structure_on_April_27,_2015_(17207379368).jpg",
      youtube: ""
    }
  }

  ,

  /* ============ crops-water-management.html ============ */
  "crops-water-management": {

    "hero": {
      img: "images/awd-paddy-infographic.jpg",
      fit: "contain",
      alt_en: "Infographic: Alternate Wetting and Drying (AWD) in rice — how it works, water tube design, installation, how to read the tube, crop stage timeline",
      caption_en: "Alternate Wetting and Drying (AWD) in rice — save water, reduce methane, get stronger rice.",
      caption_ta: "நெல்லில் மாற்று நனைத்தல் & உலர்த்துதல் (AWD) — நீர் சேமிப்பு, குறைந்த மீத்தேன், வலுவான நெல்.",
      youtube: "https://www.youtube.com/watch?v=1JEexKtJowM",
      video_label_en: "Watch: AWD in Hindi",
      video_label_ta: "வீடியோ: AWD (ஹிந்தி)"
    }
  },

  /* ============ fertilizer-green-manure.html ============ */
  "fertilizer-green-manure": {

    "multi-grain": {
      img: "images/multigrain-cover-crop-seeds.jpg",
      fit: "contain",
      alt_en: "Chart: 20 seeds for multi-grain cover cropping in five groups — pulses, cereals, oilseeds, green manure crops and spices — 100 kg per acre",
      caption_en: "Multi-grain cover cropping: 20 seeds in five groups, sown at 100 kg per acre.",
      caption_ta: "பலதானிய விதைப்பு: ஐந்து வகைகளில் 20 விதைகள், ஏக்கருக்கு 100 கிலோ.",
      youtube: "https://youtu.be/A8hNCevSTOE",
      video_label_en: "Watch: multi-grain sowing",
      video_label_ta: "வீடியோ: பலதானிய விதைப்பு"
    },

    "green-manure": {
      img: "https://commons.wikimedia.org/wiki/Special:FilePath/Sunn_Hemp_Cover_Crop.jpg?width=900",
      alt_en: "A dense green manure crop of sunn hemp",
      caption_en: "A green manure crop ready to be cut and ploughed in at first flowering.",
      caption_ta: "முதல் பூ வரும் நேரத்தில் வெட்டி மடக்கி உழத் தயாரான பசுந்தாள் பயிர்.",
      credit: "Wikimedia Commons",
      credit_url: "https://commons.wikimedia.org/wiki/File:Sunn_Hemp_Cover_Crop.jpg",
      youtube: "",
      video_label_en: "Watch: ploughing in green manure",
      video_label_ta: "வீடியோ: பசுந்தாள் உரத்தை மடக்கி உழுதல்"
    },

    "three-course": {
      img: "images/green-manure-three-course.svg",
      fit: "contain",
      alt_en: "Timeline: first course 19 days, second course 40 days, third course 90 days, each cut and ploughed in",
      caption_en: "Three courses, each grown longer than the last, rebuild badly damaged land within a year.",
      caption_ta: "ஒவ்வொரு முறையும் முன்பை விட நீண்ட நாள் வளர்க்கும் மூன்று சுற்றுகள் — ஓராண்டுக்குள் சேதமடைந்த நிலத்தை மீட்கும்.",
      youtube: ""
    },

    "jeevamrutha": {
      img: "",
      alt_en: "",
      caption_en: "Preparing Jeevamrutha in a drum.",
      caption_ta: "டிரம்மில் ஜீவாமிர்தம் தயாரித்தல்.",
      youtube: "",
      video_label_en: "Watch: how to prepare Jeevamrutha",
      video_label_ta: "வீடியோ: ஜீவாமிர்தம் தயாரிப்பது எப்படி"
    },

    "mulch": {
      img: "https://commons.wikimedia.org/wiki/Special:FilePath/Rodale_Farm_Garden_Mulched_with_Straw.JPG?width=900",
      alt_en: "Garden beds covered with straw mulch",
      caption_en: "Straw mulch keeps the soil covered, moist and protected.",
      caption_ta: "வைக்கோல் மூடாக்கு மண்ணை மூடி, ஈரமாகவும் பாதுகாப்பாகவும் வைக்கிறது.",
      credit: "Wikimedia Commons",
      credit_url: "https://commons.wikimedia.org/wiki/File:Rodale_Farm_Garden_Mulched_with_Straw.JPG",
      youtube: ""
    }
  }
  ,
  /* ============ paddy-cultivation-guide.html ============
     DUMMY image + YouTube link for each stage — replace img and youtube with real ones. */
  "paddy-cultivation-guide": {
    "land-prep": {
      img: "images/placeholder-stage.svg",
      fit: "contain",
      alt_en: "Land preparation — image coming soon",
      caption_en: "Land preparation — replace with a real photo.",
      caption_ta: "நிலம் தயாரிப்பு — உண்மையான படத்தை இங்கே மாற்றவும்.",
      youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    },

    "nursery": {
      img: "images/placeholder-stage.svg",
      fit: "contain",
      alt_en: "Nursery preparation — image coming soon",
      caption_en: "Nursery preparation — replace with a real photo.",
      caption_ta: "நாற்றங்கால் தயாரிப்பு — உண்மையான படத்தை இங்கே மாற்றவும்.",
      youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    },

    "transplanting": {
      img: "images/placeholder-stage.svg",
      fit: "contain",
      alt_en: "Transplanting — image coming soon",
      caption_en: "Transplanting — replace with a real photo.",
      caption_ta: "நடவு — உண்மையான படத்தை இங்கே மாற்றவும்.",
      youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    },

    "tillering": {
      img: "images/placeholder-stage.svg",
      fit: "contain",
      alt_en: "Tillering & weed control — image coming soon",
      caption_en: "Tillering & weed control — replace with a real photo.",
      caption_ta: "தூர் கட்டுதல் & களை கட்டுப்பாடு — உண்மையான படத்தை இங்கே மாற்றவும்.",
      youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    },

    "panicle": {
      img: "images/placeholder-stage.svg",
      fit: "contain",
      alt_en: "Panicle initiation — image coming soon",
      caption_en: "Panicle initiation — replace with a real photo.",
      caption_ta: "கதிர் உருவாகும் நிலை — உண்மையான படத்தை இங்கே மாற்றவும்.",
      youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    },

    "flowering": {
      img: "images/placeholder-stage.svg",
      fit: "contain",
      alt_en: "Booting & flowering — image coming soon",
      caption_en: "Booting & flowering — replace with a real photo.",
      caption_ta: "பொதி & பூக்கும் நிலை — உண்மையான படத்தை இங்கே மாற்றவும்.",
      youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    },

    "grain-filling": {
      img: "images/placeholder-stage.svg",
      fit: "contain",
      alt_en: "Grain filling & ripening — image coming soon",
      caption_en: "Grain filling & ripening — replace with a real photo.",
      caption_ta: "மணி பிடித்தல் & முதிர்ச்சி — உண்மையான படத்தை இங்கே மாற்றவும்.",
      youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    },

    "harvest": {
      img: "images/placeholder-stage.svg",
      fit: "contain",
      alt_en: "Harvest & storage — image coming soon",
      caption_en: "Harvest & storage — replace with a real photo.",
      caption_ta: "அறுவடை & சேமிப்பு — உண்மையான படத்தை இங்கே மாற்றவும்.",
      youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    }
  }


  /* Add other pages below, e.g.
  ,
  "page-file-name": {
    "hero": { img: "", caption_en: "", caption_ta: "", youtube: "" }
  }
  */
};
