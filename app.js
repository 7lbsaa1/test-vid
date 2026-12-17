/* test-vid — Plyr setup for a single YouTube video. */
(function () {
  "use strict";

  var VIDEO_ID = "XTTSUDRf5TQ";
  var mount = document.getElementById("player");

  if (!mount) return;

  /* If the Plyr script did not load (blocked CDN, offline), fall back to a
     plain YouTube embed with the same privacy-friendly parameters so the page
     still plays the video. */
  function fallback() {
    if (!mount || mount.dataset.fallback === "on") return;
    mount.dataset.fallback = "on";
    var frame = document.createElement("iframe");
    frame.className = "player-fallback";
    frame.src =
      "https://www.youtube-nocookie.com/embed/" + VIDEO_ID +
      "?rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&hl=ar";
    frame.title = "أهو ده اللي صار — سيد درويش";
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    );
    mount.replaceWith(frame);
  }

  if (!window.Plyr) {
    fallback();
    return;
  }

  var player = new window.Plyr(mount, {
    controls: [
      "play-large",
      "restart",
      "play",
      "progress",
      "current-time",
      "duration",
      "mute",
      "volume",
      "settings",
      "pip",
      "fullscreen"
    ],
    settings: ["speed"],
    speed: { selected: 1, options: [0.75, 1, 1.25, 1.5] },
    keyboard: { focused: true, global: false },
    tooltips: { controls: true, seek: true },
    fullscreen: { enabled: true, fallback: true, iosNative: false },
    storage: { enabled: true, key: "plyr-test-vid" },
    /* YouTube embed parameters: no related videos, no annotations,
       no YouTube title/uploader chrome where it can be avoided, and the
       privacy-enhanced (no-cookie) host. */
    youtube: {
      noCookie: true,
      rel: 0,
      showinfo: 0,
      iv_load_policy: 3,
      modestbranding: 1,
      controls: 0,
      playsinline: 1,
      disablekb: 1,
      hl: "ar"
    },
    i18n: {
      restart: "إعادة",
      play: "تشغيل",
      pause: "إيقاف مؤقت",
      seek: "تقديم",
      seekLabel: "%d من %d",
      played: "تم التشغيل",
      currentTime: "الوقت الحالي",
      duration: "المدة",
      volume: "الصوت",
      mute: "كتم",
      unmute: "إلغاء الكتم",
      enableCaptions: "تشغيل الترجمة",
      disableCaptions: "إيقاف الترجمة",
      enterFullscreen: "ملء الشاشة",
      exitFullscreen: "إنهاء ملء الشاشة",
      frameTitle: "مشغل %s",
      captions: "الترجمة",
      settings: "إعدادات",
      pip: "صورة داخل صورة",
      menuBack: "رجوع",
      speed: "السرعة",
      normal: "عادي",
      quality: "الجودة",
      loop: "تكرار",
      start: "بداية",
      end: "نهاية",
      all: "الكل",
      reset: "إعادة ضبط",
      disabled: "معطّل",
      enabled: "مفعّل"
    }
  });

  /* Exposed for quick checks in devtools. */
  window.testVidPlayer = player;

  player.on("error", fallback);
})();
