(function () {
  "use strict";
  var D = document,
    W = window,
    root = D.documentElement;
  function $(s, r) {
    return (r || D).querySelector(s);
  }
  function $$(s, r) {
    return Array.prototype.slice.call((r || D).querySelectorAll(s));
  }
  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }
  var reduce = !!(W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches);
  (root.classList.add("js"), reduce && root.classList.add("rm"));
  var hxHold = !/#\/(shop|p\/)/.test(location.hash);
  W.addEventListener("hashchange", function () {
    /#\/(shop|p\/)/.test(location.hash) && hxWarm(D);
  });
  var inrF = null;
  try {
    inrF = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
  } catch {}
  var inr = function (n) {
    return "₹" + (inrF ? inrF.format(Math.round(n)) : Math.round(n).toLocaleString("en-IN"));
  };
  function hxWarm(root2) {
    if (root2) {
      for (
        var l = root2.querySelectorAll ? root2.querySelectorAll("img[data-src]") : [], i = 0;
        i < l.length;
        i++
      ) {
        var u = l[i].getAttribute("data-src");
        u && (l[i].removeAttribute("data-src"), l[i].setAttribute("src", u));
      }
      for (
        var x = root2.querySelectorAll ? root2.querySelectorAll("[data-xs]") : [], j = 0;
        j < x.length;
        j++
      )
        (x[j].style.setProperty("--src", x[j].getAttribute("data-xs")), x[j].removeAttribute("data-xs"));
    }
  }
  function hxDrip() {
    var im = document.querySelector("img[data-src]");
    if (!im) {
      var xe = document.querySelector("[data-xs]");
      xe && (hxWarm(xe.parentNode), setTimeout(hxDrip, 90));
      return;
    }
    var u = im.getAttribute("data-src");
    (im.removeAttribute("data-src"), im.setAttribute("src", u));
    var xs = im.closest ? im.closest(".cu") : null;
    xs &&
      xs.getAttribute("data-xs") &&
      (xs.style.setProperty("--src", xs.getAttribute("data-xs")), xs.removeAttribute("data-xs"));
    try {
      im.decode &&
        im.decode().then(
          function () {},
          function () {},
        );
    } catch {}
    setTimeout(hxDrip, 90);
  }
  function hxDripStart() {
    setTimeout(function () {
      (
        window.requestIdleCallback ||
        function (f) {
          f();
        }
      )(hxDrip);
    }, 500);
  }
  document.readyState === "complete"
    ? hxDripStart()
    : window.addEventListener("load", hxDripStart, { once: !0 });

  // Shop categories. Product records reference these IDs in their c arrays.
  var CATS = [
      {
        id: "whey",
        n: "Whey & Isolate",
        t: ["Whey &", "Isolate."],
        l: "Whey and isolate for every day of training.",
        img: ["premium-gold-whey", "gold-whey-isolate", "nitra-isolate"],
        lead: "premium-gold-whey",
      },
      {
        id: "benchmark",
        n: "Benchmark Series",
        t: ["Benchmark", "Series."],
        l: "Clean Protein, Nitra Edge and Benchmark Creatine.",
        img: ["clean-performance", "clean-whey", "clean-isolate"],
        lead: "clean-performance",
      },
      {
        id: "creatine",
        n: "Creatine",
        t: ["", "Creatine."],
        l: "Micronized creatine monohydrate, unflavoured.",
        img: ["creatine"],
        lead: "creatine",
      },
      {
        id: "pre",
        n: "Pre-Workout",
        t: ["Pre-", "Workout."],
        l: "Karnage, Karnage Black and Freak.",
        img: ["karnage", "karnage-black", "freak"],
        lead: "karnage",
      },
      {
        id: "gainers",
        n: "Mass Gainers",
        t: ["Mass", "Gainers."],
        l: "Mass gainers for adding size.",
        img: ["mamoth-gainer", "real-mass-gainer"],
        lead: "mamoth-gainer",
      },
      {
        id: "fizzy",
        n: "Fizzy & Clear",
        t: ["Fizzy &", "Clear."],
        l: "Light, juice-style protein. Both are sold out right now.",
        img: ["fizzy-whey", "frotein"],
        lead: "fizzy-whey",
      },
      {
        id: "stacks",
        n: "Stacks",
        t: ["The", "Stacks."],
        l: "A protein and a pre-workout, priced together.",
        img: ["premium-gold-whey", "freak"],
        lead: "premium-gold-whey-freak",
      },
    ],
    CUT = {
      "clean-isolate": { w: 656, h: 999, a: "#c98a5a" },
      "clean-performance": { w: 636, h: 994, a: "#c98a5a" },
      "clean-whey": { w: 656, h: 995, a: "#c98a5a" },
      creatine: { w: 996, h: 859, a: "#9db4c9" },
      "benchmark-creatine": { w: 578, h: 580, a: "#e4dccb" },
      "fizzy-whey": { w: 591, h: 993, a: "#e2662c" },
      frotein: { w: 520, h: 994, a: "#f2a516" },
      freak: { w: 823, h: 933, a: "#d94a3c" },
      "gold-whey-isolate": { w: 608, h: 1031, a: "#d9b266" },
      "premium-gold-whey": { w: 611, h: 1016, a: "#e0be62" },
      "impact-whey": { w: 782, h: 1010, a: "#aab6c4" },
      karnage: { w: 622, h: 994, a: "#e2472b" },
      "karnage-black": { w: 668, h: 943, a: "#8f72d6" },
      "mamoth-gainer": { w: 616, h: 1e3, a: "#d9283a" },
      "nitra-edge": { w: 630, h: 998, a: "#5278dc" },
      "nitra-isolate": { w: 612, h: 1006, a: "#4474dc" },
      "nitric-whey": { w: 584, h: 986, a: "#e23c2e" },
      "purely-whey": { w: 695, h: 994, a: "#f0d83a" },
      "real-mass-gainer": { w: 616, h: 994, a: "#dc6a3c" },
    },
    catById = {};
  CATS.forEach(function (c) {
    catById[c.id] = c;
  });

  // Catalogue fields include n (name), p (price in INR), m (MRP), fl (flavours),
  // flx (sold-out flavours), so (sold out), and img (filename without .webp).
  var NOTE = "Full nutrition information, ingredients and batch details are on the back of the real pack.",
    P = [
      {
        id: "premium-gold-whey",
        off: "premium-gold-whey-protein-1",
        n: "Premium Gold Whey",
        t: "Premium Gold Whey Protein | 25g Protein | Informed Choice",
        c: ["whey"],
        p: 1699,
        m: 2699,
        r: 5,
        avg: 4.75,
        rv: 1858,
        img: "premium-gold-whey",
        d: "25 g protein · 11 g EAAs · 0 g added sugar",
        pack: "1 kg",
        mark: "Informed Choice",
        lead: "A 1 kg tub of whey protein powder. Ultra filtered and fast absorbing, made with clean ingredients. The pack carries the Informed Choice mark: regularly tested for banned substances.",
        rows: [
          ["Protein", "25 g"],
          ["EAAs", "11 g"],
          ["Added sugar", "0 g"],
        ],
        cl: ["Ultra filtered. Fast absorbing.", "Made with clean ingredients."],
        fl: [
          "Belgian Chocolate",
          "Double Rich Chocolate",
          "Cafe Latte",
          "Vanilla Creme",
          "Strawberry Milkshake",
          "Smooth Banana Cream",
          "Cookie & Cream",
          "Rocky Road",
          "Mango Magic",
          "Malai Kulfi",
        ],
        flx: ["Smooth Banana Cream", "Rocky Road"],
        emi: "Pay ₹1 now, then ₹566 a month for 3 months. 0% EMI on UPI.",
        lab: 7,
        dist: [1541, 200, 88, 19, 10],
        pair: ["creatine", "freak", "karnage"],
      },
      {
        id: "karnage",
        off: "karnage",
        n: "Karnage",
        t: "Karnage",
        c: ["pre"],
        p: 1199,
        m: 1999,
        r: 5,
        rv: 1010,
        img: "karnage",
        d: "King of pre-workouts",
        lead: "The pre-workout the pack calls the king of pre-workouts. Pick a flavour below. The full label is on the official store.",
        cl: ["King of pre-workouts"],
        fl: ["Sex on the Beach", "Watermelon Lime", "Arctic Blast"],
        pair: ["premium-gold-whey", "creatine", "freak"],
      },
      {
        id: "nitra-isolate",
        off: "nitra-isolate-whey-protein",
        n: "Nitra Isolate",
        t: "Nitra Isolate Whey Protein | 32g Isolate Protein",
        c: ["whey"],
        p: 1899,
        m: 2999,
        r: 5,
        rv: 394,
        img: "nitra-isolate",
        d: "32 g protein · 10 g EAAs",
        pack: "1 kg",
        lead: "100% whey protein isolate. Ultra filtered, pure and fast absorbing, made with clean ingredients.",
        rows: [
          ["Protein", "32 g"],
          ["EAAs", "10 g"],
          ["Added sugar", "0 g"],
        ],
        cl: [
          "100% whey protein isolate",
          "Ultra filtered. Pure and fast absorbing.",
          "Made with clean ingredients.",
        ],
        fl: [
          "Rich Chocolate",
          "Chocolate Hazelnut",
          "Strawberry",
          "Malai Kulfi",
          "Cafe Latte",
          "Chocolate Brownie",
        ],
        pair: ["creatine", "freak", "karnage-black"],
      },
      {
        id: "gold-whey-isolate",
        off: "gold-whey-isolate",
        n: "Gold Whey Isolate",
        t: "Gold Whey Isolate | 33g Isolate Protein",
        c: ["whey"],
        p: 2099,
        m: 3549,
        r: 4.5,
        rv: 98,
        img: "gold-whey-isolate",
        d: "33 g protein · 11 g EAAs",
        pack: "1 kg",
        lead: "Isolate protein powder. Ultra filtered and fast absorbing, made with clean ingredients.",
        rows: [
          ["Protein", "33 g"],
          ["EAAs", "11 g"],
          ["BCAA", "5 g"],
        ],
        cl: ["Ultra filtered. Fast absorbing.", "Made with clean ingredients."],
        fl: ["Rich Chocolate", "Arabica Coffee", "Albion Strawberry", "Belgian Chocolate"],
        pair: ["creatine", "freak", "karnage"],
      },
      {
        id: "creatine",
        off: "creatine-1",
        n: "Creatine",
        t: "Creatine | 100% Premium Creatine Monohydrate",
        c: ["creatine"],
        p: 199,
        m: 325,
        r: 5,
        rv: 670,
        img: "creatine",
        d: "3 g per serving · 33 servings",
        pack: "102 g",
        lead: "100% premium creatine monohydrate. Micronized for superior mixability. Unflavoured.",
        rows: [
          ["Creatine", "3 g"],
          ["Servings", "33"],
        ],
        cl: ["Micronized", "Superior mixability", "Unflavoured"],
        emi: "Pay ₹99 now, then pay the rest in 2 EMIs.",
        pair: ["premium-gold-whey", "nitra-isolate", "karnage"],
      },
      {
        id: "karnage-black",
        off: "karnage-black",
        n: "Karnage Black",
        t: "Karnage Black",
        c: ["pre"],
        p: 1499,
        m: 2299,
        r: 5,
        rv: 520,
        img: "karnage-black",
        d: "The end of pre-workouts",
        lead: "Karnage in black. The pack calls it the end of pre-workouts. Pick a flavour below. The full label is on the official store.",
        cl: ["The end of pre-workouts"],
        fl: ["Tiger's Blood", "Arctic Blast", "Sex on the Beach"],
        pair: ["premium-gold-whey", "creatine", "freak"],
      },
      {
        id: "nitric-whey",
        off: "nitric-whey-protein",
        n: "Nitric Whey",
        t: "Nitric Whey Protein",
        c: ["whey"],
        p: 2999,
        m: 4199,
        r: 5,
        rv: 552,
        img: "nitric-whey",
        d: "27 g protein · 12 g EAAs",
        lead: "Whey protein isolate as the primary source. Rich chocolate.",
        rows: [
          ["Protein", "27 g"],
          ["EAAs", "12 g"],
          ["Glutamine", "4.4 g"],
        ],
        cl: ["Whey protein isolate as the primary source", "Rich chocolate"],
        fl: ["Rich Chocolate", "Cafe Latte"],
        pair: ["creatine", "freak", "karnage"],
      },
      {
        id: "clean-performance",
        off: "clean-protein-performance-whey",
        n: "Clean Performance Whey",
        t: "Clean Protein | Performance Whey",
        c: ["benchmark", "whey"],
        p: 3499,
        m: 3599,
        r: 4.5,
        rv: 34,
        img: "clean-performance",
        d: "25 g protein · 8 natural ingredients",
        pack: "1 kg",
        mark: "Benchmark Series",
        lead: "Benchmark Series. 25 g of protein from 8 natural ingredients only, in rich chocolate. For muscle support and recovery.",
        rows: [
          ["Protein", "25 g"],
          ["Natural ingredients", "8"],
          ["Servings", "27"],
        ],
        cl: ["Rich chocolate", "For muscle support and recovery"],
        fl: ["Rich Chocolate", "Malai Kulfi"],
        pair: ["creatine", "karnage-black", "freak"],
      },
      {
        id: "freak",
        off: "freak",
        n: "Freak",
        t: "Freak | High Stim Pre-Workout",
        c: ["pre"],
        p: 475,
        m: 649,
        r: 5,
        rv: 195,
        img: "freak",
        d: "High-stim pre-workout · 16 servings",
        lead: "A high-stim pre-workout. Murder your workout. 16 servings.",
        rows: [["Servings", "16"]],
        cl: ["High-stim pre-workout"],
        fl: ["Sex on the Beach", "Tiger's Blood", "Strawberry Kiwi"],
        emi: "Pay ₹1 now, then pay the rest in 2 EMIs.",
        pair: ["premium-gold-whey", "nitra-isolate", "gold-whey-isolate"],
      },
      {
        id: "real-mass-gainer",
        off: "real-mass-gainer",
        n: "Real Mass Gainer",
        t: "Real Mass Gainer",
        c: ["gainers"],
        p: 729,
        m: 1199,
        r: 5,
        rv: 251,
        img: "real-mass-gainer",
        d: "High-protein mass gainer",
        lead: "A high-protein muscle mass gainer.",
        cl: ["High-protein muscle mass gainer"],
        fl: [
          "Chocolate",
          "Double Rich Chocolate",
          "Chocolate Peanut Butter",
          "Cookie and Cream",
          "Malai Kulfi",
        ],
        flx: ["Double Rich Chocolate", "Chocolate Peanut Butter", "Cookie and Cream", "Malai Kulfi"],
        pair: ["creatine", "mamoth-gainer"],
      },
      {
        id: "mamoth-gainer",
        off: "mamoth-gainer",
        n: "Mamoth Gainer",
        t: "Mamoth Gainer",
        c: ["gainers"],
        p: 899,
        m: 1549,
        r: 5,
        rv: 331,
        img: "mamoth-gainer",
        d: "Mass gainer",
        lead: "A mass gainer for adding size. Full label on the official store.",
        cl: ["Mass gainer"],
        fl: ["Belgian Chocolate", "Cookie & Cream", "Cafe Latte"],
        pair: ["creatine", "real-mass-gainer"],
      },
      {
        id: "impact-whey",
        off: "impact-whey-clean-recovery-better-absorption-everyday-performance-copy",
        n: "Impact Whey",
        t: "Impact Whey | Clean Recovery | Better Absorption | Everyday Performance",
        c: ["whey"],
        p: 1149,
        m: 1799,
        r: 5,
        img: "impact-whey",
        d: "Recovery · Performance · Endurance",
        lead: "Whey protein concentrate with whey protein isolate and ProHydrolase enzyme. Blind tested and third-party certified.",
        cl: [
          "Whey protein concentrate + isolate",
          "ProHydrolase enzyme",
          "Blind tested and third-party certified",
        ],
        fl: ["Belgian Chocolate", "Malai Kulfi", "Cookie & Cream"],
        pair: ["creatine", "freak", "karnage"],
      },
      {
        id: "purely-whey",
        off: "purely-whey",
        n: "Purely Whey",
        t: "Purely Whey",
        c: ["whey"],
        p: 999,
        m: 1599,
        r: 5,
        rv: 88,
        img: "purely-whey",
        d: "All killer, no filler",
        lead: "All killer, no filler. Full label on the official store.",
        cl: ["All killer, no filler"],
        fl: ["Unflavoured", "Cookie & Cream", "Double Rich Chocolate"],
        flx: ["Unflavoured", "Cookie & Cream"],
        pair: ["creatine", "freak", "karnage"],
      },
      {
        id: "benchmark-creatine",
        off: "benchmark-creatine",
        n: "Benchmark Creatine",
        t: "Benchmark Creatine Monohydrate",
        c: ["creatine", "benchmark"],
        p: 325,
        m: 649,
        r: 5,
        img: "benchmark-creatine",
        d: "Micronized · 33 servings",
        mark: "Benchmark Series",
        lead: "Micronized creatine monohydrate, unflavoured. 3 g per serving, 33 servings.",
        rows: [
          ["Creatine", "3 g"],
          ["Servings", "33"],
        ],
        cl: ["Micronized", "Unflavoured"],
        note: "The photograph is an AI render of the pack, so label text in it is not the real label.",
        pair: ["premium-gold-whey", "nitra-isolate", "karnage-black"],
      },
      {
        id: "nitra-edge",
        off: "clean-nitra-edge",
        n: "Nitra Edge",
        t: "Nitra Edge | Clean Protein",
        c: ["benchmark", "whey"],
        p: 3799,
        m: 3849,
        r: 4.5,
        rv: 15,
        img: "nitra-edge",
        d: "32 g protein · 3 g creatine",
        pack: "1 kg",
        mark: "Benchmark Series",
        lead: "Benchmark Series. 32 g of protein and 3 g of creatine, with a bromelain enzyme.",
        rows: [
          ["Protein", "32 g"],
          ["Creatine", "3 g"],
        ],
        cl: ["Personal best", "With bromelain enzyme"],
        fl: ["Rich Chocolate", "Malai Kulfi"],
        pair: ["creatine", "karnage-black", "freak"],
      },
      {
        id: "clean-isolate",
        off: "clean-protein-100-isolate",
        n: "Clean Isolate 100%",
        t: "Clean Protein | 100% Isolate",
        c: ["benchmark", "whey"],
        p: 5999,
        m: 6149,
        r: 4.5,
        rv: 20,
        img: "clean-isolate",
        d: "29 g protein · 6 natural ingredients",
        pack: "1 kg",
        mark: "Benchmark Series",
        lead: "Benchmark Series. Ultra pure, fast absorbing isolate: 29 g of protein from 6 natural ingredients, in rich chocolate.",
        rows: [
          ["Protein", "29 g"],
          ["Natural ingredients", "6"],
        ],
        cl: ["Ultra pure, fast absorbing protein", "Rich chocolate"],
        pair: ["creatine", "karnage-black", "freak"],
      },
      {
        id: "clean-whey",
        off: "clean-protein-100-whey",
        n: "Clean Whey 100%",
        t: "Clean Protein | 100% Whey",
        c: ["benchmark", "whey"],
        p: 4499,
        m: 4749,
        r: 4.5,
        rv: 19,
        img: "clean-whey",
        d: "27 g protein · 7 natural ingredients",
        pack: "1 kg",
        mark: "Benchmark Series",
        lead: "Benchmark Series. 27 g of protein from 7 natural ingredients, in rich chocolate.",
        rows: [
          ["Protein", "27 g"],
          ["Natural ingredients", "7"],
        ],
        cl: ["Rich chocolate"],
        fl: ["Rich Chocolate", "Malai Kulfi"],
        pair: ["creatine", "karnage-black", "freak"],
      },
      {
        id: "gold-whey-isolate-freak",
        off: "gold-whey-isolate-freak",
        n: "Gold Whey Isolate + Freak",
        t: "Gold Whey Isolate + Freak",
        c: ["stacks"],
        p: 2349,
        m: 4198,
        r: 5,
        img: ["gold-whey-isolate", "freak"],
        d: "Isolate with a high-stim pre-workout",
        lead: "Two products in one order: Gold Whey Isolate and Freak.",
        stack: ["gold-whey-isolate", "freak"],
        pair: ["creatine", "karnage"],
      },
      {
        id: "premium-gold-whey-freak",
        off: "premium-gold-whey-belgian-chocolate-creatine-unflavoured-copy",
        n: "Premium Gold Whey + Freak",
        t: "Premium Gold Whey + Freak",
        c: ["stacks"],
        p: 1999,
        m: 3348,
        r: 5,
        img: ["premium-gold-whey", "freak"],
        d: "Whey with a high-stim pre-workout",
        lead: "Two products in one order: Premium Gold Whey and Freak.",
        stack: ["premium-gold-whey", "freak"],
        pair: ["creatine", "karnage"],
      },
      {
        id: "nitra-isolate-freak",
        off: "nitra-isolate-freak",
        n: "Nitra Isolate + Freak",
        t: "Nitra Isolate + Freak",
        c: ["stacks"],
        p: 2149,
        m: 3648,
        r: 5,
        img: ["nitra-isolate", "freak"],
        d: "Isolate with a high-stim pre-workout",
        lead: "Two products in one order: Nitra Isolate and Freak.",
        stack: ["nitra-isolate", "freak"],
        pair: ["creatine", "karnage"],
      },
      {
        id: "fizzy-whey",
        off: "fizzy-whey",
        n: "Fizzy Whey",
        t: "Fizzy Whey | Cola",
        c: ["fizzy"],
        p: 1899,
        m: 2349,
        r: 5,
        rv: 8,
        so: 1,
        img: "fizzy-whey",
        d: "Sparkling protein · Cola",
        lead: "A light, crisp and sparkling protein and electrolyte drink. Cola, 80% clean isolate.",
        cl: ["Light, crisp and sparkling", "Protein and electrolyte drink", "Cola"],
        pair: ["premium-gold-whey", "nitra-isolate"],
      },
      {
        id: "frotein",
        off: "proteins-frotien",
        n: "Frotein",
        t: "Frotein | Mango Orange",
        c: ["fizzy"],
        p: 1399,
        m: 0,
        r: 5,
        rv: 63,
        so: 1,
        img: "frotein",
        d: "Juicy whey · Mango orange",
        lead: "Refreshingly delicious juicy whey. Mango orange flavour.",
        cl: ["Refreshingly delicious juicy whey", "Mango orange"],
        pair: ["premium-gold-whey", "nitra-isolate"],
      },
    ],
    byId = {};
  P.forEach(function (p, i) {
    ((byId[p.id] = p), (p.i = i), (p.pc = p.m > p.p ? Math.round(((p.m - p.p) / p.m) * 100) : 0));
  });
  var FLC = {
      "belgian chocolate": ["#663b29", "#e2a468"],
      "double rich chocolate": ["#602831", "#cf7358"],
      "rich chocolate": ["#69394c", "#c98a58"],
      chocolate: ["#6c4439", "#d6a273"],
      "chocolate hazelnut": ["#6d4113", "#e3b16d"],
      "chocolate brownie": ["#4c3026", "#b5683e"],
      "chocolate peanut butter": ["#745415", "#f0c776"],
      "cafe latte": ["#625245", "#f1dcc0"],
      "arabica coffee": ["#473b28", "#b98a5c"],
      "vanilla cream": ["#776434", "#fff6df"],
      "strawberry milkshake": ["#873f5d", "#ffd0de"],
      strawberry: ["#90363c", "#ff8fa9"],
      "albion strawberry": ["#8a3348", "#ff8da5"],
      "strawberry kiwi": ["#753968", "#a8d94f"],
      "smooth banana cream": ["#656900", "#fff3ad"],
      "cookie and cream": ["#395172", "#e9e0cc"],
      "rocky road": ["#583463", "#d89c6c"],
      "mango magic": ["#794900", "#ffd36a"],
      "malai kulfi": ["#1c6048", "#f3e7c6"],
      "sex on the beach": ["#984424", "#ff7aa4"],
      "watermelon lime": ["#8c2f4d", "#a4d84f"],
      "arctic blast": ["#185f81", "#aef0ff"],
      "tigers blood": ["#7c2526", "#ff7a93"],
      unflavoured: ["#e4e2de", "#ffffff"],
    },
    PCOL = {
      creatine: ["#2d4e79", "#9db4c9"],
      "benchmark-creatine": ["#695526", "#f4eee0"],
      "clean-isolate": ["#814626", "#f0b98c"],
      "gold-whey-isolate-freak": ["#6b5115", "#d94a3c"],
      "premium-gold-whey-freak": ["#76541c", "#d94a3c"],
      "nitra-isolate-freak": ["#2b4880", "#d94a3c"],
      "fizzy-whey": ["#904018", "#ffb48a"],
      frotein: ["#865903", "#ffd98a"],
    },
    FLM = {
      "belgian chocolate": "chunks",
      "double rich chocolate": "chunks",
      "rich chocolate": "chunks",
      chocolate: "chunks",
      "chocolate hazelnut": "hazel",
      "chocolate brownie": "chunks",
      "chocolate peanut butter": "peanut",
      "cafe latte": "latte",
      "arabica coffee": "beans",
      "vanilla cream": "vanilla",
      "strawberry milkshake": "berries",
      strawberry: "berries",
      "albion strawberry": "berries",
      "strawberry kiwi": "kiwi",
      "smooth banana cream": "banana",
      "cookie and cream": "crumbs",
      "rocky road": "rocky",
      "mango magic": "mango",
      "malai kulfi": "pista",
      "sex on the beach": "tropical",
      "watermelon lime": "melon",
      "arctic blast": "ice",
      "tigers blood": "tiger",
      unflavoured: "",
    },
    PM = {
      creatine: "hex",
      "benchmark-creatine": "hex",
      "clean-isolate": "drops",
      "gold-whey-isolate-freak": "hex",
      "premium-gold-whey-freak": "hex",
      "nitra-isolate-freak": "hex",
      "fizzy-whey": "bubbles",
      frotein: "citrus",
    },
    MAKER =
      "Made in India. Manufactured and packed by BigMuscles Nutrition Private Limited, Plot No. 23, Sector 27C, Faridabad, Haryana 121003. FSSAI Lic. No. 1082399900199.",
    INFO = {
      "premium-gold-whey": {
        k: "n",
        sv: "37 g (about 1 scoop)",
        r: [
          ["Energy", "136.2 kcal"],
          ["Protein", "25 g"],
          ["Essential amino acids (EAAs)", "11 g"],
          ["Carbohydrates", "5 g"],
          ["Total fat", "1.8 g"],
          ["Added sugar", "0 g"],
        ],
        ing: "Whey Protein Isolate, Whey Protein Concentrate, Whey Protein Powder, Cocoa Powder, Natural Flavour, Plant-Based Stevia, Himalayan Salt, Bromelain Digestive Enzyme.",
        ingn: "The page describes the blend as 85% whey-based ingredients.",
        milk: 1,
        how: [
          "Mix 1 scoop (37 g) with 250 to 300 ml of cold water or milk.",
          "Shake well and drink straight away.",
          "The page suggests 1 serving a day, or as directed by your nutritionist or dietitian.",
        ],
        faq: [
          [
            "Is it suitable for vegetarians?",
            "Yes. The page calls it a vegetarian protein supplement made from milk-derived whey protein.",
          ],
          [
            "Does it contain added sugar or artificial sweeteners?",
            "No added sugar (0 g per serving). The page says it is sweetened with plant-based stevia, not artificial sweeteners.",
          ],
          [
            "Does it have a digestive enzyme?",
            "Yes. It contains bromelain, a digestive enzyme that comes from pineapple.",
          ],
        ],
        test: "The page says every batch is tested by independent NABL-accredited laboratories for quality, purity and safety, and shows 7 tests passed.",
        sz: {
          now: "1 kg",
          all: ["1 kg", "2 kg"],
          nt: "The 2 kg tub is not listed in Cafe Latte or Vanilla Creme.",
        },
      },
      karnage: {
        k: "s",
        sv: "1 scoop (5 g)",
        per: "Per serving",
        sp: "60 servings in the 300 g pack",
        r: [
          ["L-Citrulline DL-Malate", "2,200 mg"],
          ["Beta-Alanine", "1,000 mg"],
          ["L-Arginine", "600 mg"],
          ["L-Tyrosine", "550 mg"],
          ["Betaine Anhydrous", "250 mg"],
          ["Taurine", "150 mg"],
          ["Caffeine Anhydrous", "100 mg"],
          ["L-Theanine", "25 mg"],
          ["Green Tea Extract", "15 mg"],
          ["Black Pepper Extract", "1.5 mg"],
        ],
        oth: "Natural flavours, food colour, anti-caking agent and acidity regulators. The page gives no amounts or names for these.",
        how: [
          "Mix 1 full scoop (5 g) with 150 ml of cold water and take it 15 to 20 minutes before training.",
          "Athletes who tolerate it well can use 2 scoops (10 g) for very intense sessions.",
          "If it is your first time, start with half a scoop (2.5 g) and build up.",
          "Take it on an empty stomach, avoid heavy meals and dairy beforehand, and drink plenty of water.",
        ],
        faq: [
          [
            "How does it affect energy?",
            "The page says many pre-workouts rely on heavy stimulants, while Karnage uses a balanced formula meant to give steady energy without jitters or a crash.",
          ],
          [
            "Will it build muscle without training?",
            "No. The page says it supports your training but does not replace it: building muscle still takes exercise and proper nutrition.",
          ],
          [
            "How does it help in the gym?",
            "The page says it can improve focus, endurance and power output for weightlifters, athletes and HIIT training.",
          ],
          [
            "Which ingredients matter most?",
            "The page names caffeine, beta-alanine and citrulline malate as the best-researched ones. All three are in the formula: 100 mg caffeine, 1,000 mg beta-alanine and 2,200 mg L-citrulline DL-malate per serving.",
          ],
        ],
        sz: { now: "300 g, 60 servings", all: ["300 g, 60 servings"] },
      },
      "karnage-black": {
        k: "s",
        sv: "1 scoop (14 g)",
        per: "Per serving",
        r: [
          ["L-Citrulline", "7,000 mg"],
          ["Beta-Alanine", "1,500 mg"],
          ["L-Tyrosine", "1,000 mg"],
          ["Betaine Anhydrous", "1,000 mg"],
          ["L-Taurine", "1,000 mg"],
          ["Natural Caffeine", "150 mg"],
          ["L-Theanine", "100 mg"],
        ],
        rn: "The page says there are no proprietary blends: every dose is listed.",
        oth: "The page prints no list of other ingredients.",
        free: "The page says it is gluten-free, soy-free and sugar-free.",
        how: [
          "Mix 1 scoop (14 g) with 150 ml of cold water.",
          "Take it 20 to 30 minutes before your workout.",
          "Beginners should start with half a scoop to see how they tolerate it.",
        ],
        warn: "The page says it is not for beginners who are sensitive to stimulants, people who avoid caffeine, or late-night workouts.",
        sz: { now: "420 g", all: ["420 g"] },
      },
      "nitra-isolate": {
        k: "n",
        sv: "1 scoop (46 g)",
        r: [
          ["Protein", "32 g"],
          ["Essential amino acids (EAAs)", "10 g"],
          ["BCAAs", "5.2 g"],
          ["Added sugar", "0 g"],
        ],
        ing: "Protein Blend (80%) [Whey Protein Isolate, Whey Protein Concentrate, Whey Powder, Milk Solids], Cocoa Powder, Natural Flavour, Plant-Based Sweetener (Stevia), Himalayan Salt and Bromelain (Digestive Enzyme).",
        milk: 1,
        how: [
          "Mix 1 scoop (46 g) with 300 to 350 ml of cold water in a shaker cup.",
          "Shake well and drink after training or whenever you want a protein boost.",
          "Use it as part of a balanced diet and an active lifestyle.",
        ],
        test: "The page says every batch goes through 7 third-party tests at independent NABL-accredited laboratories.",
        sz: { now: "1 kg", all: ["1 kg", "2 kg"] },
      },
      "gold-whey-isolate": {
        k: "n",
        sv: "45 g",
        r: [["Protein", "33 g"]],
        rn: "The page prints the protein figure only.",
        ing: "Whey Protein Isolate, Milk Solids, Cocoa Powder*, Natural Flavour, Monk Fruit Powder, Himalayan Salt, Bromelain Digestive Enzyme.",
        ingn: "* Applicable to chocolate flavour.",
        al: "The formula contains milk and is intended for adults.",
        test: "The page says every batch goes through 7 third-party tests at independent NABL-accredited laboratories.",
        sz: { now: "1 kg", all: ["1 kg", "2 kg"] },
      },
      creatine: {
        k: "s",
        sv: "1 scoop (3 to 5 g)",
        ing: "100% creatine monohydrate.",
        how: [
          "Mix 1 scoop (3 to 5 g) with 200 to 250 ml of water or a drink you like.",
          "Take it once a day, preferably after your workout.",
        ],
        test: "The page says it is tested for quality and purity and micronized for better solubility.",
        sz: {
          now: "102 g",
          all: ["102 g", "155 g", "257 g"],
          nt: "The 155 g and 257 g packs are sold out on the official store right now.",
        },
      },
      "nitric-whey": {
        k: "n",
        sv: "35 g",
        r: [
          ["Protein", "27 g"],
          ["BCAAs", "5.5 g"],
          ["Sugar", "Sugar-free"],
        ],
        rn: "The page gives glutamine as 4 g in one place and 4.4 g in another, so it is not in this table. The front of the pack says 4.4 g.",
        ing: "Protein blend (85%): whey protein isolate and whey peptides. Cocoa powder, natural and nature-identical flavouring (rich chocolate), stabiliser cellulose gum (INS 468), emulsifiers xanthan gum (INS 415) and carrageenan (INS 407), sweeteners sucralose (INS 955) and acesulfame potassium (INS 950), salt, ProHydrolase enzyme technology (protease), L-arginine.",
        milk: 1,
        free: "The page says it is gluten-free, soy-free and vegetarian.",
        how: [
          "Best taste: mix with 150 ml of water and drink within 15 minutes.",
          "Best mixability: add the water first, then the powder, and shake in a large shaker.",
          "Best digestion: start with half a scoop a day for the first 5 days.",
          "Best results: have 1 to 2 shakes a day, one right after your workout.",
        ],
        faq: [
          [
            "How many scoops a day?",
            "It depends on your goals. The page generally advises 1 to 2 scoops a day with a balanced diet and exercise.",
          ],
          [
            "Is whey protein isolate worth taking?",
            "The page says it helps with muscle building, recovery and overall health, thanks to fast absorption and its amino acids.",
          ],
          [
            "Are there any drawbacks?",
            "The page names possible digestive trouble for people with lactose intolerance, a higher price, and some nutrient loss during filtration, and suggests weighing your own needs.",
          ],
          [
            "Is isolate better than ordinary whey?",
            "The page describes isolate as higher in protein per serving, faster absorbing, and lower in lactose, fat and carbohydrate.",
          ],
          [
            "Can I take it every day?",
            "The page says daily use is safe, and describes protein powder as an easily digested form of the protein found in foods like milk, eggs and peas.",
          ],
        ],
        sz: { now: "1 kg", all: ["1 kg", "2 kg"] },
      },
      "clean-performance": {
        k: "n",
        r: [
          ["Protein", "25 g"],
          ["BCAAs", "5.5 g"],
        ],
        rn: "The page does not give the weight of a serving.",
        ing: "Whey Isolate, Whey Protein Concentrate (Instantized), Whey Powder, Cocoa Powder, Bromelain (Digestive Enzyme), Natural Flavour, Himalayan Pink Salt, MonkFruit.",
        milk: 1,
        free: "The page lists it as free from gluten and soy.",
        sz: { now: "1 kg", all: ["1 kg", "2 kg"] },
      },
      "clean-whey": {
        k: "n",
        r: [["Protein", "27 g"]],
        rn: "The page does not give the weight of a serving.",
        ing: "Whey Protein Blend (Whey Protein Concentrate + Whey Protein Isolate), Alkalized Cocoa Powder, Natural Flavour, Himalayan Pink Salt, Bromelain (Digestive Enzyme), Monk Fruit.",
        milk: 1,
        free: "The page lists it as free from gluten and soy.",
        sz: { now: "1 kg", all: ["1 kg", "2 kg"] },
      },
      "nitra-edge": {
        k: "n",
        sv: "1 scoop (45 g)",
        r: [
          ["Protein", "32 g"],
          ["Creatine monohydrate", "3 g"],
        ],
        ing: "Whey Protein Isolate, Whey Protein Concentrate, Whey Powder, Creatine Monohydrate, Natural Cocoa Powder, Bromelain (Digestive Enzyme), Natural Flavour, Sweetener (Stevia/Monk Fruit), Himalayan Pink Salt.",
        milk: 1,
        how: [
          "Add 1 scoop (45 g) to 250 to 300 ml of water or milk.",
          "Shake for 30 seconds.",
          "Drink it after your workout.",
          "Use it daily for best results.",
        ],
        sz: { now: "1 kg", all: ["1 kg", "2 kg"] },
      },
      "clean-isolate": {
        k: "n",
        r: [["Protein", "29 g"]],
        rn: "The page does not give the weight of a serving.",
        ing: "Whey Protein Isolate (90%), Alkalized Cocoa Powder, Natural Flavour, Himalayan Pink Salt, Bromelain (Digestive Enzyme), Monk Fruit.",
        milk: 1,
        free: "The page lists it as free from gluten and soy.",
        how: [
          "The page suggests using it any time: after a workout, between meals, as a morning shake or as a night refill.",
        ],
        sz: { now: "1 kg", all: ["1 kg", "2 kg"] },
      },
      freak: {
        k: "s",
        per: "Amount listed on the page",
        r: [
          ["L-Citrulline DL-Malate", "5,000 mg"],
          ["Beta-Alanine", "1,600 mg"],
          ["Creatine Monohydrate", "1,800 mg"],
          ["Electrolyte Blend", "850 mg"],
          ["L-Arginine", "600 mg"],
          ["L-Tyrosine", "600 mg"],
          ["Caffeine Anhydrous", "300 mg"],
          ["Taurine", "300 mg"],
          ["Betaine Anhydrous", "300 mg"],
          ["Himalayan Rock Salt", "200 mg"],
          ["L-Theanine", "50 mg"],
          ["Green Tea Extract", "30 mg"],
          ["Niacin", "18 mg"],
          ["Black Pepper Extract", "3 mg"],
        ],
        rn: "The page lists these amounts without a serving weight.",
        oth: "Natural and nature-identical flavours, acidity regulator (INS 330), sweetener sucralose (INS 955), anti-caking agents (INS 552, INS 551), permitted food colour (INS 124).",
        how: [
          "Mix 1 scoop with 200 to 250 ml of cold water.",
          "Take it 15 to 30 minutes before your workout.",
          "If you are new to pre-workouts, start with half a scoop to see how you tolerate it.",
        ],
        sz: { now: "16 servings", all: ["16 servings", "30 servings", "60 servings"] },
      },
      "real-mass-gainer": {
        k: "n",
        ing: "Maltodextrin, Protein Blend (Skimmed Milk Powder, Soya Protein Isolate, Whey Protein Concentrate, Milk Protein Concentrate, Whey Protein Isolate), Starch, Whole Milk Powder, Sucrose, Cocoa Powder, BCAA (Branched-Chain Amino Acids), L-Glutamine, Sucralose, Preservative (E211), Thickener (INS 415), Natural & Nature-Identical Flavouring Substances.",
        al: "Contains milk, wheat, and soy allergens.",
        how: [
          "Mix 1 serving (1 scoop) with 300 ml of cold water or milk in a shaker.",
          "Shake for 10 to 15 seconds until it dissolves, then drink straight away.",
          "Milk instead of water gives more calories and a creamier shake.",
        ],
        faq: [
          [
            "What is a mass gainer?",
            "A supplement that combines carbohydrates, protein, vitamins, calories and healthy fats to support muscle gain, mainly for people who train but are not gaining mass.",
          ],
          [
            "How is it different from whey protein?",
            "A mass gainer gives more calories, from added carbohydrates and fats. Both aim to support recovery and muscle growth.",
          ],
          [
            "Who can benefit?",
            "Athletes, bodybuilders and fitness enthusiasts who want to bulk up, build strength or improve endurance.",
          ],
          ["Is it suitable for beginners?", "The page says yes, at every fitness level."],
        ],
        sz: { now: "1 kg", all: ["1 kg", "1.5 kg", "3 kg"] },
      },
      "mamoth-gainer": {
        k: "n",
        per: "Each serving, as the page states",
        r: [
          ["Carbohydrates", "170 g"],
          ["Protein", "60 g"],
          ["Creatine monohydrate", "3 g"],
          ["L-Glutamine", "4.5 g"],
        ],
        rn: "The page does not give the weight of a serving.",
        ing: "Multi-Phase Protein Matrix (Whey Protein Concentrate, Whey Protein Isolate, Milk Protein Isolate, Whey Protein Hydrolysate), Cocoa Powder (Processed with Alkali), Carb Complex (Maltodextrin, Sucrose, Starch), Whole Milk Powder, Skimmed Milk Powder, Creatine Monohydrate, L-Glutamine, Vitamin & Mineral Blend, Gum Blend (Cellulose Gum, Xanthan Gum, Carrageenan), Natural & Nature Identical Flavours, Sodium Chloride, Sucralose and Digestive Enzymes (Amylase, Protease, Lactase).",
        milk: 1,
        free: "The page lists it as free from gluten.",
        how: [
          "Add 1 scoop to 200 ml of cold water, whole milk or a drink you like and mix well.",
          "For faster gains the page suggests 3 servings a day.",
          "On workout days: 1 serving after each meal and 1 straight after your workout.",
          "Milk gives a thicker, creamier, higher-calorie shake.",
        ],
        sz: { all: ["1 kg", "2 kg", "3 kg"] },
      },
      "impact-whey": {
        k: "n",
        sv: "1 scoop (45 g)",
        r: [["Protein", "24 g"]],
        ing: "Whey Protein Concentrate, Whey Protein Isolate, Whey Powder, Cocoa Powder, Natural & Nature Identical Flavour, ProHydrolase® Enzyme Technology (Protease), Natural Sweetener (Stevia), Salt.",
        milk: 1,
        how: [
          "Add 1 scoop (45 g) to 250 to 300 ml of water or milk.",
          "Shake for 30 seconds.",
          "Drink it after your workout, between meals, or whenever you need protein.",
          "Use it daily for best results.",
        ],
        sz: { now: "1 kg", all: ["1 kg"] },
      },
      "purely-whey": {
        k: "n",
        ing: "Advanced whey protein isolate and whey protein concentrate blend. The page prints nothing more.",
        milk: 1,
        sz: { now: "1 kg", all: ["1 kg"] },
      },
      "benchmark-creatine": {
        k: "s",
        sv: "1 scoop",
        sp: "33 or 83 servings, by pack",
        r: [
          ["Creatine monohydrate", "3 g"],
          ["Energy, unflavoured", "9 kcal"],
          ["Energy, flavoured", "21 kcal"],
          ["Sugar", "0 g"],
          ["Fat", "0 g"],
        ],
        rn: "The page does not give the weight of a scoop.",
        how: [
          "Add 1 scoop to 200 to 250 ml of cold water or a drink you like.",
          "Mix well and take it daily, before or after a workout or at any time of day.",
          "Keep it up every day, rest days included, for best results.",
        ],
        test: "The page lists cGMP certified, HACCP certified, FSSAI compliant and third-party lab tested.",
        sz: { now: "33 servings", all: ["33 servings", "83 servings"] },
      },
      "fizzy-whey": {
        k: "n",
        sv: "1 scoop",
        sp: "40 scoops in the pack",
        r: [
          ["Energy", "120 kcal"],
          ["Protein", "24 g"],
          ["Added sugar", "0 g"],
        ],
        rn: "The page gives fat as 0.6 g in one place and over 2 g in another, so it is left out of this table.",
        ing: "Hydrolysed whey protein isolate, natural and nature-identical flavours, L-arginine, sodium bicarbonate and magnesium bicarbonate, sodium chloride, acidity regulator (INS 330), sweeteners (INS 955, INS 950), antifoaming agent (INS 990a), permitted food colour (varies by flavour).",
        milk: 1,
        how: [
          "Mix 1 scoop with 300 ml of cold water.",
          "For a lighter drink, use 2 scoops with 600 ml of water.",
          "Stir or shake for 10 to 15 seconds in a shaker.",
        ],
        test: "The page says the Clean Label Project (UK) certified it for purity, after testing for heavy metals, pesticides and plasticisers.",
        sz: { now: "40 scoops", all: ["40 scoops"] },
      },
      frotein: {
        k: "n",
        sv: "34 g",
        r: [
          ["Protein", "26 g"],
          ["Essential amino acids (EAAs)", "15 g"],
          ["Glutamine", "6 g"],
          ["BCAAs", "5.5 g"],
          ["Sugar", "0 g"],
        ],
        ing: "Whey Protein Concentrate, Whey Protein Isolate, Hydrolysed Whey Protein. Nature-identical whey-powder flavouring, citric acid, malic acid, sucralose (INS 955), preservative E211.",
        al: "Contains milk.",
        free: "The page also says it is 100% vegetarian, gluten-free and soy-free.",
        how: [
          "Mix 1 heaping scoop in 300 ml of water in a shaker.",
          "Shake for about 10 to 15 seconds.",
          "Take 1 to 2 servings at any time of day, to suit your protein goals.",
        ],
        sz: { all: ["500 g", "1 kg", "2 kg"] },
      },
    },
    STACKS = {
      "premium-gold-whey-freak": [
        ["premium-gold-whey", "Belgian Chocolate", "1 kg"],
        ["freak", "SOB (Sex on the Beach)", "16 servings"],
      ],
      "gold-whey-isolate-freak": [
        ["gold-whey-isolate", "Rich Chocolate", "1 kg"],
        ["freak", "SOB (Sex on the Beach)", "16 servings"],
      ],
      "nitra-isolate-freak": [
        ["nitra-isolate", "Rich Chocolate", "1 kg"],
        ["freak", "SOB (Sex on the Beach)", "16 servings"],
      ],
    },
    bag = [];
  try {
    var sv = JSON.parse(localStorage.getItem("bm-bag3") || "[]");
    Array.isArray(sv) &&
      sv.forEach(function (l) {
        l &&
          byId[l.id] &&
          !byId[l.id].so &&
          l.q > 0 &&
          bag.push({ k: l.id + "|" + (l.o || ""), id: l.id, o: l.o || "", q: Math.min(l.q | 0, 20) });
      });
  } catch {}

  // Bag persistence and quantity controls
  function saveBag() {
    try {
      localStorage.setItem("bm-bag3", JSON.stringify(bag));
    } catch {}
  }
  function bagCount() {
    return bag.reduce(function (n, l) {
      return n + l.q;
    }, 0);
  }
  function bagTotal() {
    return bag.reduce(function (t, l) {
      return t + byId[l.id].p * l.q;
    }, 0);
  }
  var elBagN = $("#bagN"),
    elBag = $("#bag"),
    elScrim = $("#scrim"),
    elItems = $("#bagItems"),
    toastEl = $("#toast"),
    toastT = 0,
    lastFocus = null,
    EXT_ICON = '<svg class="ext" aria-hidden="true"><use href="#i-ext"/></svg>';
  function markExt(scope) {
    $$('a[target="_blank"]:not([data-ext])', scope || D).forEach(function (a) {
      (a.setAttribute("data-ext", "1"),
        !a.classList.contains("btn") &&
          !a.querySelector("svg, .ext") &&
          !a.matches(".lnk[data-quiet]") &&
          a.insertAdjacentHTML("beforeend", EXT_ICON),
        a.querySelector(".sr") ||
          a.insertAdjacentHTML("beforeend", '<span class="sr"> (opens in a new tab)</span>'));
    });
  }
  function toast(msg) {
    ((toastEl.textContent = msg),
      toastEl.classList.add("on"),
      clearTimeout(toastT),
      (toastT = setTimeout(function () {
        toastEl.classList.remove("on");
      }, 2800)));
  }
  function renderBag(pop) {
    var n = bagCount();
    if (
      ((elBagN.textContent = n),
      elBagN.classList.toggle("has", n > 0),
      pop && (elBagN.classList.remove("pop"), elBagN.offsetWidth, elBagN.classList.add("pop")),
      ($("#bagC").textContent = n ? "(" + n + ")" : ""),
      ($("#bagT2").textContent = inr(bagTotal())),
      ($("#checkout").disabled = !n),
      elBag.classList.toggle("is-empty", !n),
      !bag.length)
    ) {
      var shown2 = elBag.classList.contains("on");
      elItems.innerHTML =
        '<div class="none"><svg class="ic" aria-hidden="true"><use href="#i-bag"/></svg><p>Your bag is empty.</p></div>' +
        (shown2 ? '<p class="pk__h">Best sellers</p>' : "") +
        '<ul class="pk">' +
        (shown2 ? ["premium-gold-whey", "nitra-isolate", "karnage"] : [])
          .map(function (id) {
            var q = byId[id];
            return q
              ? '<li><a href="#/p/' +
                  q.id +
                  '"><span class="th">' +
                  plate(q, !1, !1) +
                  '</span><span class="tx"><b>' +
                  esc(q.n) +
                  '</b><span class="s">' +
                  esc(q.d) +
                  '</span></span><span class="p">' +
                  inr(q.p) +
                  "</span></a></li>"
              : "";
          })
          .join("") +
        '</ul><a class="btn ghost none-b" href="#/shop">Browse the shop</a>';
      return;
    }
    elItems.innerHTML = bag
      .map(function (l) {
        var p = byId[l.id];
        return (
          '<div class="it" data-k="' +
          esc(l.k) +
          '"><span class="th">' +
          plate(p, !1, !1) +
          '</span><div class="tx"><b>' +
          esc(p.n) +
          '</b><span class="s">' +
          esc(l.o || p.d) +
          '</span></div><div class="p">' +
          inr(p.p * l.q) +
          '</div><div class="ctl"><div class="qty" role="group" aria-label="Quantity for ' +
          esc(p.n) +
          '"><button type="button" data-q="-1" aria-label="One less">−</button><output>' +
          l.q +
          '</output><button type="button" data-q="1" aria-label="One more">+</button></div><button class="rm" type="button" data-rm="1" aria-label="Remove ' +
          esc(p.n) +
          ' from the bag">Remove</button></div></div>'
        );
      })
      .join("");
  }
  function syncScrim() {
    var sh = $("#sheet");
    elScrim.classList.toggle("on", elBag.classList.contains("on") || !!(sh && sh.classList.contains("on")));
  }
  function openBag() {
    (closeAll(!0),
      (lastFocus = D.activeElement),
      elBag.classList.add("on"),
      elBag.setAttribute("aria-hidden", "false"),
      syncScrim(),
      bag.length || renderBag(),
      setTimeout(function () {
        var x = $("#bagX");
        x && x.focus();
      }, 60));
  }
  function closeBag(quiet) {
    elBag.classList.contains("on") &&
      (elBag.classList.remove("on"),
      elBag.setAttribute("aria-hidden", "true"),
      syncScrim(),
      closeCo(!1),
      !quiet && lastFocus && lastFocus.focus && lastFocus.focus());
  }
  function addToBag(id, o, q) {
    var p = byId[id];
    if (!(!p || p.so)) {
      ((o = o || ""), (q = q || 1));
      var k = id + "|" + o,
        l = bag.filter(function (x) {
          return x.k === k;
        })[0];
      (l ? (l.q = Math.min(20, l.q + q)) : bag.push({ k, id, o, q }), saveBag(), renderBag(!0), openBag());
    }
  }
  (D.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest) {
      var a = t.closest("[data-add]");
      if (a) {
        (e.preventDefault(), addToBag(a.getAttribute("data-add")));
        return;
      }
      var q = t.closest("[data-q],[data-rm]");
      if (q && elItems.contains(q)) {
        var k = q.closest(".it").getAttribute("data-k"),
          l = bag.filter(function (x) {
            return x.k === k;
          })[0];
        if (!l) return;
        (q.hasAttribute("data-rm") ? (l.q = 0) : (l.q = Math.min(20, l.q + +q.getAttribute("data-q"))),
          (bag = bag.filter(function (x) {
            return x.q > 0;
          })),
          saveBag(),
          renderBag());
        return;
      }
      if (t.closest(".none-b")) {
        closeBag(!0);
        return;
      }
      if (t.closest("[data-bag-close],[data-co-x]")) {
        closeBag();
        return;
      }
      if (t.closest("[data-co-back]")) {
        closeCo(!0);
        return;
      }
      if (t.closest("[data-co-go]")) {
        ((coStep = 1), (coBody.innerHTML = coHTML()));
        var hd = $("#coT", coBody);
        hd && hd.focus();
        return;
      }
      if (t.closest("[data-co-shop]")) {
        var same = location.hash === "#/shop";
        (closeBag(!same), same || (location.hash = "#/shop"));
        return;
      }
    }
  }),
    $("#bagOpen").addEventListener("click", openBag),
    $("#bagX").addEventListener("click", function () {
      closeBag();
    }),
    elScrim.addEventListener("click", function () {
      closeAll();
    }));

  // Checkout preview. No order or payment is submitted.
  var elCo = $("#bagCo"),
    coBody = $("#coBody"),
    coStep = 0;
  function coHTML() {
    if (coStep === 1)
      return (
        '<div class="co__done"><span class="co__ok">' +
        ico("check") +
        '</span><h2 id="coT" tabindex="-1">Demo complete</h2><p>No order was placed and nothing was charged. In the live build, the secure Shopify checkout takes over from here.</p><div class="co__acts"><button class="btn" type="button" data-co-shop>Keep shopping</button><a class="link" href="https://www.bigmusclesnutrition.com/" target="_blank" rel="noopener"><span>Open the official store</span></a></div></div>'
      );
    var n = bagCount(),
      lines = bag
        .map(function (l) {
          var q = byId[l.id];
          return (
            '<li><span class="th">' +
            plate(q, !1, !1) +
            '</span><span class="tx"><b>' +
            esc(q.n) +
            '</b><span class="s">' +
            esc(l.o || q.d) +
            " · Qty " +
            l.q +
            '</span></span><span class="p">' +
            inr(q.p * l.q) +
            "</span></li>"
          );
        })
        .join("");
    return (
      '<h2 class="co__t" id="coT" tabindex="-1">Checkout <small>preview</small></h2><div class="co__scroll"><ul class="co__list" aria-label="Your order">' +
      lines +
      '</ul><dl class="co__tot"><div><dt>Subtotal · ' +
      n +
      (n === 1 ? " item" : " items") +
      "</dt><dd>" +
      inr(bagTotal()) +
      '</dd></div><div><dt>Taxes</dt><dd>Included</dd></div><div><dt>Shipping</dt><dd>Calculated at checkout</dd></div></dl><div class="co__demo">' +
      ico("lock") +
      '<div><b>Demo checkout</b><p>This is a design concept. No payment is taken and no details are asked for here. The live build opens the secure Shopify checkout at this step.</p></div></div></div><div class="co__acts"><button class="btn" type="button" data-co-go>Continue (demo)</button></div>'
    );
  }
  function setCo(on) {
    (elBag.classList.toggle("co-on", on),
      elCo.setAttribute("aria-hidden", on ? "false" : "true"),
      $$("#bag > header, #bag > .items, #bag > footer").forEach(function (e) {
        on ? e.setAttribute("inert", "") : e.removeAttribute("inert");
      }));
  }
  function openCo() {
    bag.length &&
      ((coStep = 0),
      (coBody.innerHTML = coHTML()),
      setCo(!0),
      setTimeout(function () {
        var b = $("[data-co-go]", elCo);
        b && b.focus();
      }, 60));
  }
  function closeCo(focusBack) {
    elBag.classList.contains("co-on") &&
      (setCo(!1),
      (coStep = 0),
      focusBack &&
        setTimeout(function () {
          var c = $("#checkout");
          c && c.focus();
        }, 60));
  }
  ($("#checkout").addEventListener("click", openCo),
    D.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        layerOpen() && (e.preventDefault(), closeAll());
        return;
      }
      if (e.key === "Tab") {
        var sr = $("#srch"),
          layer = elBag.classList.contains("on")
            ? elBag.classList.contains("co-on")
              ? elCo
              : elBag
            : sr && sr.classList.contains("on")
              ? sr
              : null;
        if (layer) {
          var f = $$("button,a[href],input", layer).filter(function (el) {
            return !el.disabled && el.offsetParent !== null;
          });
          if (f.length) {
            var first = f[0],
              last2 = f[f.length - 1];
            e.shiftKey && D.activeElement === first
              ? (e.preventDefault(), last2.focus())
              : !e.shiftKey && D.activeElement === last2 && (e.preventDefault(), first.focus());
          }
        }
      }
    }),
    renderBag());

  // Homepage scroll animations and colour transitions
  var seqs = [];
  function hxSm(p, a, b) {
    var t = clamp((p - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }
  var FR = new Map();
  function fr(el) {
    var r = FR.get(el);
    return (r || ((r = el.getBoundingClientRect()), FR.set(el, r)), r);
  }
  function hxLch(hex) {
    var v = parseInt(hex.slice(1), 16),
      lin = function (c) {
        return ((c /= 255), c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
      },
      r = lin((v >> 16) & 255),
      g = lin((v >> 8) & 255),
      b = lin(v & 255),
      l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b),
      m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b),
      s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b),
      A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      Math.sqrt(A * A + B * B),
      Math.atan2(B, A),
    ];
  }
  function hxRgb(L, C, h) {
    for (
      var gam = function (x) {
          return (
            (x = clamp(x, 0, 1)),
            (x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 0.4166666666666667) - 0.055) * 255
          );
        },
        k = 0;
      k < 28;
      k++
    ) {
      var A = C * Math.cos(h),
        B = C * Math.sin(h),
        l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3),
        m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3),
        s = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3),
        r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        b = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
      if (r > -0.001 && r < 1.001 && g > -0.001 && g < 1.001 && b > -0.001 && b < 1.001)
        return [gam(r), gam(g), gam(b)];
      C *= 0.93;
    }
    var n = gam(L);
    return [n, n, n];
  }
  function hxCols(h, C) {
    var f = function (L, k) {
      return (
        "rgb(" +
        hxRgb(L, C * k, h)
          .map(Math.round)
          .join(",") +
        ")"
      );
    };
    return { c0: f(0.52, 0.92), c1: f(0.48, 1), c2: f(0.31, 0.8) };
  }
  var HX_CAT = {
    whey: [76, 0.105],
    benchmark: [190, 0.075],
    creatine: [258, 0.125],
    pre: [27, 0.14],
    gainers: [128, 0.095],
    fizzy: [52, 0.135],
    stacks: [300, 0.105],
  };
  function hxCatCols(c) {
    var o = HX_CAT[c.id] || [60, 0.1];
    return hxCols((o[0] * Math.PI) / 180, o[1]);
  }
  var HX_GHOST = {
      whey: "Whey",
      benchmark: "Benchmark",
      creatine: "Creatine",
      pre: "Pre-workout",
      gainers: "Gainers",
      fizzy: "Fizzy",
      stacks: "Stacks",
    },
    HX_PGHOST = {
      "premium-gold-whey": "Gold",
      "nitra-isolate": "Nitra",
      "gold-whey-isolate": "Isolate",
      "nitric-whey": "Nitric",
      "clean-performance": "Performance",
      "impact-whey": "Impact",
      "purely-whey": "Purely",
      "nitra-edge": "Edge",
      "clean-isolate": "Isolate",
      "clean-whey": "Whey",
      "real-mass-gainer": "Real Mass",
      "mamoth-gainer": "Mamoth",
      "benchmark-creatine": "Benchmark",
      creatine: "Creatine",
      karnage: "Karnage",
      "karnage-black": "Black",
      freak: "Freak",
      "fizzy-whey": "Fizzy",
      frotein: "Frotein",
      "premium-gold-whey-freak": "Premium",
      "gold-whey-isolate-freak": "Isolate",
      "nitra-isolate-freak": "Nitra",
    };
  function hxProdCols(p) {
    var f = firstOpt(p),
      hex = (f && isPlain(f)) || !flCol(p, f) ? (CUT[pnames(p)[0]] || {}).a || "#d9b872" : flCol(p, f)[0],
      o = hxLch(hex);
    return hxCols(o[2], clamp(o[1] * 0.62, 0.05, 0.125));
  }
  function Hero(el) {
    var me = this;
    ((this.el = el),
      (this.pin = $(".hero__pin", el)),
      (this.img = $(".hero__img", el)),
      (this.dim = $(".hero__dim", el)),
      (this.lock = $(".hero__lock", el)),
      (this.cue = $(".hero__cue", el)),
      (this.beat = $(".beat", el)),
      (this.act = $(".hero__act", el)),
      (this.live = root.classList.contains("js") && !root.classList.contains("rm")),
      (this.p = -1),
      (this.vis = !1),
      (this.run = 0),
      (this.on = 0));
    var minP = Math.round(
      P.reduce(function (a, p) {
        return Math.min(a, p.p);
      }, 1e9),
    ).toLocaleString("en-IN");
    ($$('[data-n="count"]').forEach(function (n) {
      n.textContent = P.length;
    }),
      $$('[data-n="min"]').forEach(function (m) {
        m.textContent = minP;
      }),
      this.layout(),
      this.act &&
        this.act.addEventListener("focusin", function () {
          !me.live ||
            me.on > 0.5 ||
            me.run <= 0 ||
            W.scrollTo({
              top: (W.pageYOffset || 0) + el.getBoundingClientRect().top + me.run * 0.62,
              behavior: "instant",
            });
        }));
  }
  ((Hero.prototype.layout = function () {
    ((this.p = -1), (this.run = this.live ? this.el.offsetHeight - this.pin.offsetHeight : 0));
  }),
    (Hero.prototype.step = function () {
      if (this.live) {
        var r = fr(this.el),
          vh = W.innerHeight || 800;
        if (((this.vis = r.bottom > -vh * 0.25 && r.top < vh * 1.25), !!this.vis)) {
          var p = this.run > 0 ? clamp(-r.top / this.run, 0, 1) : 0;
          if (!(Math.abs(p - this.p) < 4e-4)) {
            this.p = p;
            var t = hxSm(p, 0.04, 0.3),
              on = hxSm(p, 0.26, 0.5),
              s = this.beat.style;
            ((this.lock.style.opacity = (1 - t).toFixed(3)),
              (this.lock.style.transform =
                "translate3d(0," + (-t * 46).toFixed(1) + "px,0) scale(" + (1 - t * 0.05).toFixed(4) + ")"),
              (this.dim.style.opacity = (hxSm(p, 0.04, 0.34) * 0.62).toFixed(3)),
              this.img.style.setProperty("--sc", (1 + p * 0.1).toFixed(4)),
              this.img.style.setProperty("--ty", (-p * 2).toFixed(2) + "%"),
              this.cue && (this.cue.style.opacity = (1 - hxSm(p, 0, 0.05)).toFixed(3)),
              (s.opacity = on.toFixed(3)),
              (s.transform = "translate3d(0," + ((1 - on) * 34).toFixed(1) + "px,0)"),
              (this.on = on),
              this.act && (this.act.style.pointerEvents = on > 0.5 ? "auto" : "none"));
          }
        }
      }
    }));
  var HX_REDUCE = reduce,
    SC_HOLD = 0.2;
  function Showcase(el) {
    var me = this;
    ((this.el = el),
      (this.pinEl = $(".sc__pin", el)),
      (this.inn = $(".sc__in", el)),
      (this.track = $("#scTrack", el)),
      (this.rail = $("#scRail", el)),
      (this.stage = $("#scStage", el)),
      (this.chips = $("#scChips", el)),
      (this.no = $("#scNo", el)),
      (this.nm = $("#scName", el)),
      (this.ds = $("#scDesc", el)),
      (this.cta = $("#scCta", el)),
      (this.live = $("#scLive", el)),
      (this.prev = $("#scPrev", el)),
      (this.next = $("#scNext", el)),
      (this.bg = $(".sc__bg", el)),
      (this.ls = []),
      (this.items = CATS.map(function (c) {
        return {
          k: c.id,
          name: c.n,
          lines: HX_GHOST[c.id] || c.n,
          desc: c.l,
          imgs: c.img,
          n: count(c.id),
          cols: hxCatCols(c),
        };
      })),
      (this.slides = []),
      (this.idx = 0),
      (this.pos = 0),
      (this.ci0 = -1),
      (this.ci1 = -1),
      (this.f = -1),
      (this.vis = !1),
      (this.dirty = !0),
      (this.snap = !0),
      (this.pinned = !1),
      (this.run = 0),
      (this.sw = 0),
      (this.sl = 0),
      (this.mt = 0),
      (this.moved = !1),
      (this.anchor = -1),
      (this.lastU = -1),
      (this.lastMove = 0),
      (this.touch = !1),
      (this.reanchor = !1),
      (this.auto = 0),
      el.style.setProperty("--n", this.items.length),
      this.chipsHTML(),
      this.build(),
      this.layout(!0),
      this.track.addEventListener("keydown", function (e) {
        var k = e.key,
          n = me.items.length;
        k === "ArrowRight"
          ? (e.preventDefault(), me.go(me.idx + 1))
          : k === "ArrowLeft"
            ? (e.preventDefault(), me.go(me.idx - 1))
            : k === "Home"
              ? (e.preventDefault(), me.go(0))
              : k === "End" && (e.preventDefault(), me.go(n - 1));
      }),
      this.track.addEventListener(
        "scroll",
        function () {
          ((me.sl = me.track.scrollLeft), (me.dirty = !0), me.pinned && me.sl && (me.track.scrollLeft = 0));
        },
        { passive: !0 },
      ),
      W.addEventListener(
        "touchstart",
        function () {
          ((me.touch = !0), (me.arr = !1), me.lock ? (me.release = !0) : (me.reanchor = !0), (me.auto = 0));
        },
        { passive: !0 },
      ),
      W.addEventListener(
        "wheel",
        function (e) {
          var now = performance.now();
          me.auto = 0;
          var wprev = me.wheelT || 0;
          if (
            ((me.wheelT = now),
            now - wprev > 160 && (me.arr = !1),
            !(!me.pinned || me.anchor < 0 || e.ctrlKey || me.touch))
          ) {
            if (!me.eng) {
              me.arr = !0;
              return;
            }
            if (me.arr) {
              e.preventDefault();
              return;
            }
            var dy =
              e.deltaMode === 1
                ? e.deltaY * 16
                : e.deltaMode === 2
                  ? e.deltaY * (W.innerHeight || 800)
                  : e.deltaY;
            if (!(Math.abs(e.deltaX) > Math.abs(dy) || !dy)) {
              var n = me.items.length,
                a = me.anchor,
                dir = dy > 0 ? 1 : -1;
              if ((dir > 0 && a >= n - 1) || (dir < 0 && a <= 0)) {
                me.wdir = 0;
                return;
              }
              e.preventDefault();
              var ab = Math.abs(dy),
                gap = now - (me.wlast || 0);
              ((me.wlast = now),
                (gap > 160 || dir !== me.wdir) && ((me.wdec = 0), (me.wprev = 0)),
                (me.wdec = gap < 28 && ab <= (me.wprev || 0) * 1.02 ? (me.wdec || 0) + 1 : 0),
                (me.wprev = ab),
                dir !== me.wdir && (me.wcool = 0),
                (me.wdir = dir),
                now >= (me.wcool || 0) && me.wdec < 3 && ((me.wcool = now + 420), me.go(a + dir, !0)));
            }
          }
        },
        { passive: !1 },
      ),
      W.addEventListener(
        "touchend",
        function () {
          me.touch = !1;
        },
        { passive: !0 },
      ),
      W.addEventListener(
        "touchcancel",
        function () {
          me.touch = !1;
        },
        { passive: !0 },
      ),
      this.prev.addEventListener("click", function () {
        me.go(me.idx - 1);
      }),
      this.next.addEventListener("click", function () {
        me.go(me.idx + 1);
      }));
    var sx = 0,
      sy = 0,
      id = -1;
    this.stage.addEventListener("pointerdown", function (e) {
      e.button || ((id = e.pointerId), (sx = e.clientX), (sy = e.clientY), (me.moved = !1));
    });
    var end = function (e) {
      if (e.pointerId === id && ((id = -1), e.type !== "pointercancel")) {
        var dx = e.clientX - sx,
          dy = e.clientY - sy;
        Math.abs(dx) > 44 &&
          Math.abs(dx) > Math.abs(dy) * 1.6 &&
          ((me.moved = !0),
          me.go(me.idx + (dx < 0 ? 1 : -1)),
          setTimeout(function () {
            me.moved = !1;
          }, 80));
      }
    };
    (this.stage.addEventListener("pointerup", end),
      this.stage.addEventListener("pointercancel", end),
      el.addEventListener(
        "click",
        function (e) {
          me.moved && (e.preventDefault(), e.stopPropagation(), (me.moved = !1));
        },
        !0,
      ));
  }
  Showcase.prototype.chipsHTML = function () {
    var h = CATS.map(function (c) {
      return (
        '<a class="sc__chip" href="#/shop/' +
        c.id +
        '" data-k="' +
        c.id +
        '">' +
        esc(c.n) +
        " <small>" +
        count(c.id) +
        "</small></a>"
      );
    }).join("");
    ((this.chips.innerHTML =
      '<div class="sc__cin">' +
      h +
      '<a class="sc__chip" href="#/shop" data-k="all">All <small>' +
      P.length +
      "</small></a></div>"),
      (this.cin = this.chips.firstChild));
    var me = this;
    (this.chips.addEventListener("scroll", function () {
      me.chips.scrollLeft = 0;
    }),
      this.chips.addEventListener("focusin", function (e) {
        var c = e.target.closest && e.target.closest(".sc__chip");
        c && me.centre(c);
      }));
  };
  function hxFan(names) {
    var ars = names.slice(0, 3).map(function (nm) {
        var c = CUT[nm] || { w: 1, h: 1 };
        return c.w / c.h;
      }),
      k = ars.length,
      o;
    k === 1
      ? (o = [{ i: 0, s: 1, r: 0, z: 2, y: 0 }])
      : k === 2
        ? (o = [
            { i: 0, s: 1, r: -3, z: 2, y: 0 },
            { i: 1, s: 0.96, r: 3, z: 1, y: -0.012 },
          ])
        : (o = [
            { i: 1, s: 0.88, r: -4, z: 1, y: -0.022 },
            { i: 0, s: 1, r: 0, z: 3, y: 0 },
            { i: 2, s: 0.88, r: 4, z: 1, y: -0.022 },
          ]);
    var ov = k === 2 ? 0.08 : 0.36,
      lo = 1e9,
      hi = -1e9;
    o.forEach(function (q, j) {
      ((q.w = ars[q.i] * q.s), (q.x = j ? o[j - 1].x + ((o[j - 1].w + q.w) / 2) * (1 - ov) : 0));
      var lean = Math.sin((Math.abs(q.r) * Math.PI) / 180) * q.s;
      ((lo = Math.min(lo, q.x - q.w / 2 - (q.r < 0 ? lean : 0))),
        (hi = Math.max(hi, q.x + q.w / 2 + (q.r > 0 ? lean : 0))));
    });
    var mid = (lo + hi) / 2;
    return {
      fw: Math.max(hi - lo, 1.28),
      packs: o.map(function (q) {
        return { i: q.i, ar: ars[q.i], x: q.x - mid, y: q.y, s: q.s, r: q.r, z: q.z };
      }),
    };
  }
  ((Showcase.prototype.slideHTML = function (it, i, n) {
    var imgs = it.imgs,
      fan = hxFan(imgs),
      packs = fan.packs
        .map(function (q) {
          var nm = imgs[q.i],
            c = CUT[nm] || { w: 1, h: 1 };
          return (
            '<span class="sc__pack" style="--ar:' +
            q.ar.toFixed(4) +
            ";--x:" +
            q.x.toFixed(4) +
            ";--y:" +
            q.y +
            ";--s:" +
            q.s +
            ";--r:" +
            q.r +
            ";--z:" +
            q.z +
            '"><img ' +
            (i > 1 ? "data-src" : "src") +
            '="' +
            cutSrc(nm) +
            '" width="' +
            c.w +
            '" height="' +
            c.h +
            '" alt="" decoding="async"' +
            (i > 1 ? ' fetchpriority="low"' : "") +
            ' draggable="false"></span>'
          );
        })
        .join(""),
      words = it.lines.split(" "),
      lines = it.lines.split("|");
    if (lines.length === 1 && it.lines.length > 11 && words.length > 1)
      for (var best = 1e9, s = 1; s < words.length; s++) {
        var A = words.slice(0, s).join(" "),
          B = words.slice(s).join(" "),
          d = Math.abs(A.length - B.length);
        d < best && ((best = d), (lines = [A, B]));
      }
    var ghost = lines
        .map(function (t) {
          return "<span>" + esc(t) + "</span>";
        })
        .join(""),
      label = i + 1 + " of " + n + ": " + it.name;
    return (
      '<div class="sc__slide" role="group" aria-roledescription="slide" aria-label="' +
      esc(label) +
      '" data-i="' +
      i +
      '"><div class="sc__ghost" aria-hidden="true">' +
      ghost +
      '</div><div class="sc__packs" style="--fw:' +
      fan.fw.toFixed(4) +
      '">' +
      packs +
      '</div><a class="sc__open" href="#/shop/' +
      it.k +
      '" tabindex="-1" aria-label="' +
      esc(it.name + ", " + it.n + " products. View them.") +
      '"></a></div>'
    );
  }),
    (Showcase.prototype.build = function () {
      var n = this.items.length,
        me = this;
      ((this.rail.innerHTML = this.items
        .map(function (it, i) {
          return me.slideHTML(it, i, n);
        })
        .join("")),
        $$(".sc__l", this.bg).forEach(function (e) {
          e.remove();
        }));
      var gr = this.bg.firstChild;
      ((this.ls = this.items.map(function (it) {
        var e = document.createElement("i");
        return (
          (e.className = "sc__l"),
          (e.style.background =
            "radial-gradient(125% 66% at 50% 8%," +
            it.cols.c0 +
            " 0%," +
            it.cols.c1 +
            " 46%," +
            it.cols.c2 +
            " 100%)"),
          (e.style.opacity = "0"),
          me.bg.insertBefore(e, gr),
          e
        );
      })),
        (this.slides = $$(".sc__slide", this.rail).map(function (s) {
          return { el: s, ghost: $(".sc__ghost", s), packs: $(".sc__packs", s), open: $(".sc__open", s) };
        })),
        this.paint(0, !0),
        this.commit(!0));
      var im = $$("img[src]", this.rail),
        k = 0,
        dec = function () {
          var e = im[k++];
          if (e)
            try {
              (e.decode ? e.decode() : Promise.resolve()).then(
                function () {
                  setTimeout(dec, 60);
                },
                function () {
                  setTimeout(dec, 60);
                },
              );
            } catch {
              setTimeout(dec, 60);
            }
        };
      setTimeout(dec, 1200);
    }),
    (Showcase.prototype.fit = function () {
      var w = this.track.clientWidth,
        h = this.stage.clientHeight;
      !w ||
        !h ||
        this.slides.forEach(function (s) {
          var g = s.ghost,
            sp = g.children,
            mx = 1;
          g.style.setProperty("--gs", "100px");
          for (var i = 0; i < sp.length; i++) mx = Math.max(mx, sp[i].getBoundingClientRect().width);
          g.style.setProperty(
            "--gs",
            Math.min((w * 0.97 * 100) / mx, (h * 0.56) / (sp.length * 0.84), 440).toFixed(1) + "px",
          );
        });
    }),
    (Showcase.prototype.layout = function (force) {
      var w = this.track.clientWidth;
      if (w) {
        this.el.classList.remove("sc--flow");
        var live = root.classList.contains("js") && !root.classList.contains("rm"),
          pinned = live && W.getComputedStyle(this.pinEl).position === "sticky";
        pinned &&
          this.inn.scrollHeight > this.pinEl.clientHeight + 2 &&
          (this.el.classList.add("sc--flow"), (pinned = !1));
        var was = this.pinned;
        ((this.pinned = pinned),
          (this.run = pinned ? this.el.offsetHeight - this.pinEl.offsetHeight : 0),
          (w = this.track.clientWidth),
          (force || pinned !== was || Math.abs(w - this.sw) > 1) &&
            (this.fit(),
            this.fitName(),
            pinned ||
              (this.slides.forEach(function (q) {
                ((q.on = void 0),
                  (q.el.style.visibility = ""),
                  (q.el.style.transform = ""),
                  (q.ghost.style.opacity = ""),
                  (q.ghost.style.transform = ""),
                  (q.packs.style.opacity = ""),
                  (q.packs.style.transform = ""));
              }),
              (this.track.scrollLeft = this.idx * w),
              (this.sl = this.idx * w)),
            (this.sw = w),
            (this.dirty = !0),
            (this.snap = !0),
            (this.f = -1)));
      }
    }),
    (Showcase.prototype.fitName = function () {
      var el = this.nm,
        w = el.clientWidth;
      if (w) {
        var keep = el.textContent,
          base = 0;
        ((el.style.fontSize = ""),
          (base = parseFloat(W.getComputedStyle(el).fontSize)),
          this.items.forEach(function (it) {
            ((el.textContent = it.name), (it.fs = ""));
            var sw = el.scrollWidth;
            sw > w + 0.5 && (it.fs = Math.max(20, (base * w) / sw - 0.5).toFixed(1) + "px");
          }),
          (el.textContent = keep),
          (el.style.fontSize = this.items[this.idx].fs || ""));
      }
    }),
    (Showcase.prototype.go = function (i, inst) {
      var n = this.items.length,
        b = HX_REDUCE || inst ? "auto" : "smooth";
      if (((i = clamp(i, 0, n - 1)), this.pinned)) {
        ((this.anchor = i),
          (this.lock = !1),
          (this.arr = !1),
          (this.lastU = i),
          (this.auto = performance.now() + 150));
        var top = (W.pageYOffset || 0) + this.el.getBoundingClientRect().top + this.run * (i / (n - 1));
        try {
          W.scrollTo({ top, left: 0, behavior: "instant" });
        } catch {
          W.scrollTo(0, top);
        }
      } else {
        var w = this.track.clientWidth || 1;
        try {
          this.track.scrollTo({ left: i * w, behavior: b });
        } catch {
          this.track.scrollLeft = i * w;
        }
      }
    }),
    (Showcase.prototype.map = function (p) {
      var n = this.items.length,
        u = clamp(p, 0, 1) * (n - 1),
        i = Math.min(Math.floor(u), n - 2),
        f = u - i,
        h = SC_HOLD / 2,
        g = clamp((f - h) / (1 - 2 * h), 0, 1);
      return ((g = g * g * (3 - 2 * g)), i + g);
    }),
    (Showcase.prototype.paint = function (pos, force) {
      var n = this.items.length,
        i0 = clamp(Math.floor(pos), 0, n - 1),
        i1 = Math.min(i0 + 1, n - 1),
        f = i1 === i0 ? 0 : clamp(pos - i0, 0, 1);
      if (
        (HX_REDUCE && (f = Math.round(f)),
        (force || i0 !== this.ci0 || i1 !== this.ci1) &&
          (this.ci0 >= 0 &&
            this.ls[this.ci0] &&
            this.ci0 !== i0 &&
            this.ci0 !== i1 &&
            (this.ls[this.ci0].style.opacity = "0"),
          this.ci1 >= 0 &&
            this.ls[this.ci1] &&
            this.ci1 !== i0 &&
            this.ci1 !== i1 &&
            (this.ls[this.ci1].style.opacity = "0"),
          (this.ls[i0].style.opacity = "1"),
          (this.ci0 = i0),
          (this.ci1 = i1),
          (this.f = -1)),
        i1 !== i0 &&
          (force || Math.abs(f - this.f) > 0.001) &&
          ((this.f = f), (this.ls[i1].style.opacity = f.toFixed(3))),
        !!this.pinned)
      )
        for (var i = 0; i < n; i++) {
          var d = i - pos,
            sl = this.slides[i],
            show = Math.abs(d) < 0.999;
          if (
            (show !== sl.on && ((sl.on = show), (sl.el.style.visibility = show ? "visible" : "hidden")),
            !!show)
          ) {
            sl.el.style.transform = "translate3d(" + (d * 100).toFixed(3) + "%,0,0)";
            var a = Math.min(1, Math.abs(d));
            ((sl.ghost.style.opacity = clamp(1 - Math.abs(d) * 1.25, 0, 1).toFixed(3)),
              HX_REDUCE ||
                ((sl.ghost.style.transform = "translate3d(" + (d * -16).toFixed(2) + "%,0,0)"),
                (sl.packs.style.transform =
                  "translate3d(" + (d * -5).toFixed(2) + "%,0,0) scale(" + (1 - a * 0.1).toFixed(4) + ")"),
                (sl.packs.style.opacity = (1 - a * 0.4).toFixed(3))));
          }
        }
    }),
    (Showcase.prototype.setIdx = function (i) {
      if (i !== this.idx) {
        this.idx = i;
        for (var wi = i - 1; wi <= i + 1; wi++) this.slides[wi] && hxWarm(this.slides[wi].el);
        var me = this;
        (clearTimeout(this.mt),
          (this.mt = setTimeout(
            function () {
              me.commit(!1);
            },
            HX_REDUCE ? 0 : 90,
          )));
      }
    }),
    (Showcase.prototype.chipX = function (on) {
      var c = this.chips,
        aw = c.clientWidth,
        cw = this.cin.offsetWidth;
      if (!this.cpw || this.cpa !== aw) {
        var cs = W.getComputedStyle(c);
        ((this.cpw = [parseFloat(cs.paddingLeft) || 0, parseFloat(cs.paddingRight) || 0]), (this.cpa = aw));
      }
      var pl = this.cpw[0],
        pr = this.cpw[1];
      if (cw + pl + pr <= aw + 1) return 0;
      var x = aw / 2 - (pl + on.offsetLeft + on.offsetWidth / 2);
      return Math.round(clamp(x, aw - pl - pr - cw, 0));
    }),
    (Showcase.prototype.centre = function (on) {
      this.cin.style.transform = "translate3d(" + this.chipX(on) + "px,0,0)";
    }),
    (Showcase.prototype.commit = function (quiet) {
      var it = this.items[this.idx],
        n = this.items.length,
        i = this.idx,
        me = this,
        pad = function (x2) {
          return (x2 < 10 ? "0" : "") + x2;
        };
      this.cb ||
        ((this.cta.innerHTML =
          '<a class="btn" href="#"><span></span> <svg aria-hidden="true"><use href="#i-arrow"/></svg></a><a class="link" href="#/shop"><span>All products</span></a>'),
        (this.cb = this.cta.firstChild),
        (this.cbt = this.cb.firstChild),
        (this.chipEls = $$(".sc__chip", this.chips)));
      var on = null,
        x = 0;
      (this.chipEls.forEach(function (b) {
        b.getAttribute("data-k") === it.k && (on = b);
      }),
        on && (x = this.chipX(on)),
        (this.no.textContent = pad(i + 1) + " / " + pad(n) + " · Categories"),
        (this.nm.textContent = it.name),
        (this.nm.style.fontSize = it.fs || ""),
        (this.ds.textContent = it.desc),
        this.cb.setAttribute("href", "#/shop/" + it.k),
        (this.cbt.textContent = "View " + it.n + " product" + (it.n === 1 ? "" : "s")),
        this.prev.setAttribute("aria-disabled", i <= 0 ? "true" : "false"),
        this.next.setAttribute("aria-disabled", i >= n - 1 ? "true" : "false"),
        this.slides.forEach(function (s, j) {
          s.open.tabIndex = j === i ? 0 : -1;
        }),
        this.chipEls.forEach(function (b) {
          b.setAttribute("aria-current", b === on ? "true" : "false");
        }),
        on && (this.cin.style.transform = "translate3d(" + x + "px,0,0)"),
        quiet ||
          (this.live.textContent = it.name + ", " + it.n + " products. " + (i + 1) + " of " + n + "."));
    }),
    (Showcase.prototype.step = function (now, dt) {
      var r = fr(this.el),
        vh = W.innerHeight || 800,
        py = W.pageYOffset || 0,
        mv = Math.abs(py - (this.pY === void 0 ? py : this.pY)) > 1.5;
      this.pY = py;
      var vis = r.bottom > -vh * 0.3 && r.top < vh * 1.3;
      (vis && !this.vis && (this.snap = !0), (this.vis = vis));
      var on = vis && this.pinned && r.top < vh * 0.5 && r.bottom > vh * 0.5;
      if ((on !== this.on && ((this.on = on), root.classList.toggle("sc-on", on)), !(!vis || !this.sw))) {
        var pos;
        if (this.pinned) {
          var n = this.items.length,
            uu = this.run > 0 ? (-r.top / this.run) * (n - 1) : 0,
            u = clamp(uu, 0, n - 1);
          if (r.top <= vh * 0.5 && r.bottom >= vh * 0.5 && this.run > 0) {
            (this.anchor < 0 && (this.arr = mv || this.touch || now - (this.wheelT || 0) < 200),
              (this.eng = r.top <= 1 && r.bottom >= vh - 1),
              !this.eng && (mv || this.touch)
                ? (this.arr = !0)
                : this.arr && !mv && !this.touch && now - (this.wheelT || 0) >= 200 && (this.arr = !1),
              (this.anchor < 0 || this.reanchor) &&
                ((this.anchor = Math.round(u)),
                (this.reanchor = !1),
                (this.lastU = uu),
                (this.lastMove = now),
                (this.lock = !1)));
            var pageY = function (i) {
                return (W.pageYOffset || 0) + r.top + (me.run * i) / (n - 1);
              },
              me = this,
              out = !this.lock && ((this.anchor >= n - 1 && uu > n - 1) || (this.anchor <= 0 && uu < 0));
            if (
              (!this.lock &&
                !out &&
                !this.touch &&
                Math.abs(uu - this.anchor) > 1.6 &&
                ((this.anchor = Math.round(u)), (this.lastU = uu)),
              this.arr &&
                ((this.anchor <= 0 && uu > 5e-4) || (this.anchor >= n - 1 && uu < n - 1 - 5e-4)) &&
                (W.scrollTo({ top: pageY(this.anchor), left: 0, behavior: "instant" }),
                (this.lastU = this.anchor),
                (this.lastMove = now),
                (uu = this.anchor)),
              this.release &&
                ((this.release = !1),
                this.lock &&
                  (Math.abs(uu - this.anchor) > 0.003 &&
                    W.scrollTo({ top: pageY(this.anchor), left: 0, behavior: "instant" }),
                  (this.lastU = this.anchor),
                  (this.lock = !1),
                  (uu = this.anchor))),
              now >= this.auto)
            ) {
              Math.abs(uu - this.lastU) > 5e-4 && ((this.lastU = uu), (this.lastMove = now));
              var dd = uu - this.anchor;
              if (!this.lock && !out && !this.arr && Math.abs(dd) > 0.08) {
                var nx = this.anchor + (dd > 0 ? 1 : -1);
                nx >= 0 &&
                  nx <= n - 1 &&
                  ((this.anchor = nx),
                  (this.dir = dd > 0 ? 1 : -1),
                  (this.lock = !0),
                  (this.lockT = now),
                  (this.lastMove = now));
              } else if (
                this.lock &&
                (this.touch || now - (this.wheelT || 0) < 200) &&
                now - this.lockT > 320 &&
                dd * this.dir > 0.35
              ) {
                var n2 = this.anchor + this.dir;
                n2 >= 0 && n2 <= n - 1 && ((this.anchor = n2), (this.lockT = now));
              }
              if (this.lock)
                if (
                  (!this.touch &&
                    now - (this.wheelT || 0) >= 200 &&
                    Math.abs(uu - this.anchor) > 0.003 &&
                    (W.scrollTo({ top: pageY(this.anchor), left: 0, behavior: "instant" }),
                    (this.lastU = this.anchor),
                    (this.lastMove = now),
                    (uu = this.anchor)),
                  uu > n - 1 + 0.02 || uu < -0.02)
                ) {
                  var ed = uu > 0 ? n - 1 : 0;
                  (W.scrollTo({ top: pageY(ed), left: 0, behavior: "instant" }),
                    (this.lastU = ed),
                    (this.lastMove = now));
                } else
                  !this.touch &&
                    now - this.lastMove > 140 &&
                    (Math.abs(uu - this.anchor) > 0.003 &&
                      W.scrollTo({ top: pageY(this.anchor), left: 0, behavior: "instant" }),
                    (this.lastU = this.anchor),
                    (this.lock = !1),
                    (this.auto = now + 150));
            }
            u = out ? u : this.anchor;
          } else ((this.anchor = -1), (this.lock = !1));
          var tg = this.map(u / (n - 1)),
            d = tg - this.pos;
          pos =
            this.snap || HX_REDUCE || Math.abs(d) < 6e-4
              ? tg
              : this.pos + d * (1 - Math.exp(-(dt || 16) / 120));
        } else pos = this.sl / this.sw;
        if (this.dirty || this.snap || Math.abs(pos - this.pos) > 2e-5) {
          ((this.pos = pos), (this.dirty = !1), (this.snap = !1), this.paint(pos, !1));
          var cur = clamp(Math.round(pos), 0, this.items.length - 1);
          cur !== this.idx && this.setIdx(cur);
        }
      }
    }));
  var HX_WG = [
    [0.2, 0.36],
    [0.62, 0.78],
  ];
  function hxWU(p) {
    for (var u = 0, i = 0; i < HX_WG.length; i++) {
      var a = HX_WG[i][0],
        b = HX_WG[i][1];
      if (p >= b) u = i + 1;
      else if (p > a) {
        var t = (p - a) / (b - a);
        return [i + t * t * t * (t * (t * 6 - 15) + 10), Math.sin(Math.PI * t)];
      } else break;
    }
    return [u, 0];
  }
  function Women(el) {
    ((this.el = el),
      (this.pin = $(".wm__pin", el)),
      (this.stage = $(".wm__stage", el)),
      (this.words = $$(".wm__w", el)),
      (this.fig = $(".wm__fig", el)),
      (this.cut = $(".wm__cut", el)),
      (this.blocks = $$(".wm__b:not(.wm__b--x)", el)),
      (this.mores = this.blocks.map(function (b) {
        return $(".wm__more", b);
      })),
      (this.dots = $$(".wm__prog i", el)),
      (this.cta = $(".wm__end .wm__cta", el)),
      (this.end = $(".wm__end", el)),
      (this.copy = $(".wm__copy", el)),
      (this.wz = 0.04),
      (this.fit = 99),
      (this.gone = !1),
      (this.wasGone = !1),
      (this.live = !1),
      (this.set = !1),
      (this.vis = !1),
      (this.p = -1),
      (this.cur = -1),
      (this.stride = 0),
      (this.fh = 0),
      this.layout());
    var self = this;
    this.cta &&
      this.cta.addEventListener("focusin", function () {
        if (!(!self.live || self.cur === self.blocks.length - 1)) {
          var r = self.el.getBoundingClientRect(),
            run = r.height - self.pin.offsetHeight;
          run > 0 && W.scrollTo({ top: (W.pageYOffset || 0) + r.top + run * 0.97, behavior: "instant" });
        }
      });
  }
  var WM_TALL = W.matchMedia ? W.matchMedia("(min-height:380px)") : null;
  ((Women.prototype.layout = function () {
    var was = this.live;
    if (
      ((this.live =
        root.classList.contains("js") && !root.classList.contains("rm") && (!WM_TALL || WM_TALL.matches)),
      (this.p = -1),
      !this.live)
    ) {
      was && this.still();
      return;
    }
    ((this.stride = Math.max(320, this.stage.clientWidth) * 1.15), (this.fh = this.fig.offsetHeight));
    var z = parseFloat(W.getComputedStyle(this.stage).getPropertyValue("--wz"));
    if (((this.wz = isNaN(z) ? 0.04 : z), (this.fit = 99), this.end && this.copy && this.fh)) {
      var cr = this.copy.getBoundingClientRect(),
        fr2 = this.fig.getBoundingClientRect();
      cr.left < fr2.right &&
        cr.right > fr2.left &&
        (this.fit = clamp((cr.bottom - this.end.offsetHeight - 16 - fr2.top) / this.fh, 0, 1.2));
    }
    this.gone = this.fit < 0.5;
  }),
    (Women.prototype.still = function () {
      var i;
      for (i = 0; i < this.words.length; i++) this.words[i].style.transform = "";
      for (i = 0; i < this.blocks.length; i++)
        ((this.blocks[i].style.opacity = ""),
          (this.blocks[i].style.transform = ""),
          this.mores[i] && (this.mores[i].style.pointerEvents = ""));
      for (i = 0; i < this.dots.length; i++) this.dots[i].classList.remove("on");
      ((this.cut.style.transform = ""),
        (this.fig.style.opacity = ""),
        this.fig.style.removeProperty("--ss"),
        this.fig.style.removeProperty("--so"),
        this.cta && (this.cta.style.pointerEvents = ""),
        this.el.classList.remove("is-set"),
        (this.set = !1),
        (this.cur = -1),
        (this.wasGone = !1));
    }),
    (Women.prototype.step = function () {
      var r = fr(this.el),
        vh = W.innerHeight || 800;
      if (((this.vis = r.bottom > -vh * 0.25 && r.top < vh * 1.25), !(!this.vis || !this.live))) {
        var run = r.height - this.pin.offsetHeight,
          p = run > 0 ? clamp(-r.top / run, 0, 1) : 0;
        if (!(Math.abs(p - this.p) < 3e-4)) {
          this.p = p;
          var ug = hxWU(p),
            u = ug[0],
            hop = ug[1],
            k,
            i;
          for (k = 0; k < this.words.length; k++)
            this.words[k].style.transform =
              "translate3d(" + ((u - k) * this.stride).toFixed(1) + "px,-50%,0)";
          var lift = (hop * 0.018 + p * 0.012) * (this.fh || 600),
            ex = clamp(u - (this.blocks.length - 2), 0, 1),
            back = ex * Math.max(0, 1 + this.wz - Math.max(this.fit, 0.5));
          ((this.gone !== this.wasGone || this.gone) &&
            ((this.fig.style.opacity = this.gone ? (1 - ex).toFixed(3) : ""), (this.wasGone = this.gone)),
            (this.cut.style.transform =
              "translate3d(0," +
              (-lift).toFixed(1) +
              "px,0) scale(" +
              (1 + p * this.wz - back).toFixed(4) +
              ")"),
            this.fig.style.setProperty("--ss", (1 - hop * 0.16 - p * 0.05).toFixed(3)),
            this.fig.style.setProperty("--so", (1 - hop * 0.35).toFixed(3)));
          var cur = 0;
          for (i = 0; i < this.blocks.length; i++) {
            var d = Math.abs(u - i),
              o = hxSm(d, 0.36, 0.07),
              y = (u > i ? -1 : 1) * (1 - o) * 8,
              s = this.blocks[i].style;
            ((s.opacity = o.toFixed(3)),
              (s.transform = "translate3d(0," + y.toFixed(1) + "px,0)"),
              this.mores[i] && (this.mores[i].style.pointerEvents = o > 0.6 ? "auto" : "none"),
              d < 0.5 && (cur = i));
          }
          if (cur !== this.cur) {
            this.cur = cur;
            for (var q = 0; q < this.dots.length; q++) this.dots[q].classList.toggle("on", q === cur);
          }
          (this.cta && (this.cta.style.pointerEvents = u > this.blocks.length - 1.38 ? "" : "none"),
            this.set || ((this.set = !0), this.el.classList.add("is-set")));
        }
      }
    }));
  var homeBooted = !1;
  function bootHome() {
    if (!homeBooted) {
      homeBooted = !0;
      var h = $(".hero"),
        s = $("#showcase"),
        w = $("#women");
      (h && seqs.push(new Hero(h)), s && seqs.push(new Showcase(s)), w && seqs.push(new Women(w)));
    }
  }
  function parkHome() {
    seqs.forEach(function (s) {
      s.vis = !1;
    });
  }
  var scenes = $$(".cs"),
    rvs = $$(".rvs");
  if ("IntersectionObserver" in W && !reduce) {
    var io = new IntersectionObserver(
      function (en) {
        en.forEach(function (e) {
          e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target));
        });
      },
      { threshold: 0.16 },
    );
    scenes.forEach(function (s) {
      io.observe(s);
    });
    var io2 = new IntersectionObserver(
      function (en) {
        en.forEach(function (e) {
          e.isIntersecting && (e.target.classList.add("in"), io2.unobserve(e.target));
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    rvs.forEach(function (s) {
      io2.observe(s);
    });
  } else
    scenes.concat(rvs).forEach(function (s) {
      s.classList.add("in");
    });
  var topbar = $("#topbar"),
    navLinks = $$("[data-nav]"),
    navMap = [
      ["top", "home"],
      ["showcase", "home"],
      ["best", "shop"],
      ["women", "home"],
      ["standard", "standard"],
      ["promise", "standard"],
      ["range", "shop"],
      ["authenticate", "verify"],
    ],
    curNav = "";
  navMap.forEach(function (m) {
    m[2] = D.getElementById(m[0]);
  });
  var dockEl = $(".dock"),
    dockY = 0,
    dockShown = !1,
    darkScenes = $$('[data-hdr="lt"]'),
    frHome = darkScenes.concat(
      navMap
        .map(function (m) {
          return m[2];
        })
        .filter(Boolean),
      scenes,
    );
  function chrome(y, vh) {
    if (dockEl) {
      var dd = y - dockY;
      y < 120
        ? (dockEl.classList.contains("hide") && dockEl.classList.remove("hide"), (dockY = y))
        : Math.abs(dd) > 10 && (dockEl.classList.toggle("hide", dd > 0), (dockY = y));
    }
    topbar.classList.toggle("solid", y > 40 || view !== "home");
    var lt = !1;
    if (view === "home")
      for (var q = 0; q < darkScenes.length; q++) {
        var dr = fr(darkScenes[q]);
        if (dr.top <= 30 && dr.bottom > 30) {
          lt = !0;
          break;
        }
      }
    topbar.classList.toggle("lt", lt);
    var key = "home";
    view !== "home"
      ? (key = "shop")
      : navMap.forEach(function (m) {
          m[2] && fr(m[2]).top <= vh * 0.4 && (key = m[1]);
        });
    var shown2 = !!dockEl && view !== "pdp" && !dockEl.classList.contains("hide");
    if (key !== curNav) {
      var travel = curNav !== "" && dockShown && shown2;
      ((curNav = key),
        navLinks.forEach(function (a) {
          a.closest(".dock") ||
            a.classList.toggle("on", a.getAttribute("data-nav") === key && key !== "home");
        }),
        dockLens.go(key, travel));
    }
    dockShown = shown2;
  }
  var last = 0;
  function loop(now) {
    var dt = Math.min(64, now - (last || now));
    last = now;
    var y = W.pageYOffset || root.scrollTop,
      vh = W.innerHeight || 800,
      k;
    if ((FR.clear(), view === "home")) {
      for (k = 0; k < frHome.length; k++) fr(frHome[k]);
      for (k = 0; k < seqs.length; k++) fr(seqs[k].el);
    }
    (chrome(y, vh),
      view === "home" &&
        seqs.forEach(function (s) {
          s.step(now, dt);
        }),
      !reduce &&
        view === "home" &&
        scenes.forEach(function (s) {
          var r = fr(s);
          if (!(r.bottom < -40 || r.top > vh + 40)) {
            var p = (r.top + r.height / 2 - vh / 2) / vh;
            s.style.setProperty("--py", (clamp(p, -1, 1) * -34).toFixed(1) + "px");
          }
        }),
      fxStep(now, dt),
      W.requestAnimationFrame(loop));
  }
  W.requestAnimationFrame(loop);
  var rt = 0;
  function relayout() {
    (clearTimeout(rt),
      (rt = setTimeout(function () {
        view === "home" &&
          seqs.forEach(function (s) {
            s.layout(!1);
          });
      }, 120)));
  }
  (W.addEventListener("resize", relayout),
    W.addEventListener("orientationchange", relayout),
    D.fonts &&
      D.fonts.ready &&
      D.fonts.ready.then(function () {
        view === "home" &&
          seqs.forEach(function (s) {
            s.layout(!0);
          });
      }));
  var dockLens = (function () {
      var dock = $(".dock"),
        ul = dock && $("ul", dock),
        links = ul ? $$("a", ul) : [],
        keys = links.map(function (a) {
          return a.getAttribute("data-nav");
        });
      if (!ul || !links.length) return { go: function () {} };
      var K = 300,
        ZETA = 0.74,
        KL = 520,
        ZL = 0.82,
        BEND = 15,
        BEVEL = 13,
        MAG = 1.16,
        SPLIT = 0.24,
        GROW = 0.07,
        STRETCH = 1 / 1700,
        PAD = 12,
        C = 2 * ZETA * Math.sqrt(K),
        CL = 2 * ZL * Math.sqrt(KL),
        STEP = 1 / 240,
        cv = null,
        gl = null,
        prog = null,
        U = {},
        tex = null,
        okGL = null,
        ink = null,
        box = { w: 0, h: 0, dpr: 1 },
        rects = [],
        col = { blk: [0.043, 0.043, 0.047], wht: [1, 1, 1], drk: [0.043, 0.043, 0.047] },
        S2 = {
          x: 0,
          v: 0,
          tx: 0,
          l: 0,
          lv: 0,
          lt: 0,
          to: 0,
          dir: 1,
          run: !1,
          raf: 0,
          last: 0,
          acc: 0,
          lo: 0,
          hi: 0,
          vw: 0,
        },
        VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",
        FS = [
          "#ifdef GL_FRAGMENT_PRECISION_HIGH",
          "precision highp float;",
          "#else",
          "precision mediump float;",
          "#endif",
          "uniform sampler2D uInk;uniform vec2 uCss;uniform float uDpr;",
          "uniform vec4 uBox;",
          "uniform vec4 uShape;",
          "uniform vec4 uOpt;",
          "uniform vec3 uBlk;uniform vec3 uWht;uniform vec3 uDrk;uniform float uDir;",
          "float sdb(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}",
          "void main(){",
          "  vec2 px=vec2(gl_FragCoord.x,uCss.y*uDpr-gl_FragCoord.y)/uDpr;",
          "  float r=uShape.x,lean=uShape.y,lift=uShape.z,gls=uShape.w;",
          "  vec2 hb=uBox.zw,p=px-uBox.xy;p.x-=lean*p.y;",
          "  float sd=sdb(p,hb,r);",
          "  float cov=clamp(.5-sd*uDpr,0.,1.);",
          "  float sdS=sdb(p-vec2(0.,5.*lift),hb,r);",
          "  float shA=.17*lift*(1.-smoothstep(-3.,13.,sdS));",
          "  vec2 e=vec2(.6,0.);",
          "  vec2 n=vec2(sdb(p+e.xy,hb,r)-sdb(p-e.xy,hb,r),sdb(p+e.yx,hb,r)-sdb(p-e.yx,hb,r));n/=max(length(n),1e-4);",
          "  float dd=max(-sd,0.);",
          "  float s=clamp(1.-dd/uOpt.z,0.,1.);",
          "  float m=uOpt.y*lift*s*s;",
          "  vec2 base=uBox.xy+(px-uBox.xy)/mix(1.,uOpt.x,lift);",
          "  float aR=texture2D(uInk,(base+n*m*(1.+uOpt.w))/uCss).a;",
          "  float aG=texture2D(uInk,(base+n*m)/uCss).a;",
          "  float aB=texture2D(uInk,(base+n*m*(1.-uOpt.w))/uCss).a;",
          "  float vy=clamp(p.y/hb.y*.5+.5,0.,1.);",
          "  vec3 glassBody=mix(vec3(.972,.974,.98),vec3(.905,.91,.925),vy);",
          "  float u=clamp(p.x*uDir/hb.x*.5+.5,0.,1.);",
          "  float edge=mix(1.35,-.35,gls);",
          "  float mk=smoothstep(edge-.2,edge+.2,u);",
          "  vec3 body=mix(uBlk,glassBody,mk);",
          "  vec3 inkC=mix(uWht,uDrk,mk);",
          "  vec3 c=mix(body,inkC,vec3(aR,aG,aB));",
          "  c*=1.-.14*gls*(1.-smoothstep(0.,7.,dd));",
          "  vec2 L=normalize(vec2(-.5,-.86));float t=dot(n,L);",
          "  float arc=pow(max(t,0.),2.)+.55*pow(max(-t,0.),3.);",
          "  float line=exp(-dd*dd/2.);",
          "  c=mix(c,vec3(1.),clamp(arc*line*1.15,0.,1.)*gls);",
          "  float fr=exp(-pow(dd-2.4,2.)/3.2)*clamp(arc*.9+.12,0.,1.)*gls*lift;",
          "  float hue=clamp(dd/6.,0.,1.);",
          "  vec3 spec=vec3(.5+.5*cos(6.2832*(hue*.75+vec3(0.,.33,.67))));",
          "  c=mix(c,spec,fr*.55);",
          "  vec3 sh=vec3(.03,.03,.04);",
          "  float a=cov+shA*(1.-cov);",
          "  gl_FragColor=vec4(c*cov+sh*shA*(1.-cov),a);",
          "}",
        ].join(`
`);
      function hex(s, d) {
        s = String(s || "").trim();
        var m;
        return (m = s.match(/^#([0-9a-f]{3})$/i))
          ? [
              parseInt(m[1][0] + m[1][0], 16) / 255,
              parseInt(m[1][1] + m[1][1], 16) / 255,
              parseInt(m[1][2] + m[1][2], 16) / 255,
            ]
          : (m = s.match(/^#([0-9a-f]{6})$/i))
            ? [
                parseInt(m[1].slice(0, 2), 16) / 255,
                parseInt(m[1].slice(2, 4), 16) / 255,
                parseInt(m[1].slice(4, 6), 16) / 255,
              ]
            : (m = s.match(/^rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/))
              ? [m[1] / 255, m[2] / 255, m[3] / 255]
              : d;
      }
      function shader(type, src) {
        var s = gl.createShader(type);
        return (
          gl.shaderSource(s, src),
          gl.compileShader(s),
          gl.getShaderParameter(s, gl.COMPILE_STATUS)
            ? s
            : (W.__BM_TEST && console.log("lens shader: " + gl.getShaderInfoLog(s)), null)
        );
      }
      function setup() {
        if (okGL !== null) return okGL;
        okGL = !1;
        try {
          if (!W.WebGLRenderingContext || !W.Path2D) return !1;
          if (
            ((cv = D.createElement("canvas")),
            (cv.className = "lg"),
            cv.setAttribute("aria-hidden", "true"),
            (gl = cv.getContext("webgl", {
              alpha: !0,
              premultipliedAlpha: !0,
              antialias: !1,
              depth: !1,
              stencil: !1,
            })),
            !gl)
          )
            return ((cv = null), !1);
          var vs = shader(gl.VERTEX_SHADER, VS),
            fs = shader(gl.FRAGMENT_SHADER, FS);
          if (
            !vs ||
            !fs ||
            ((prog = gl.createProgram()),
            gl.attachShader(prog, vs),
            gl.attachShader(prog, fs),
            gl.linkProgram(prog),
            !gl.getProgramParameter(prog, gl.LINK_STATUS))
          )
            return ((cv = gl = null), !1);
          (gl.useProgram(prog),
            ["uInk", "uCss", "uDpr", "uBox", "uShape", "uOpt", "uBlk", "uWht", "uDrk", "uDir"].forEach(
              function (n) {
                U[n] = gl.getUniformLocation(prog, n);
              },
            ));
          var b = gl.createBuffer();
          (gl.bindBuffer(gl.ARRAY_BUFFER, b),
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW));
          var la = gl.getAttribLocation(prog, "a");
          (gl.enableVertexAttribArray(la),
            gl.vertexAttribPointer(la, 2, gl.FLOAT, !1, 0, 0),
            (tex = gl.createTexture()),
            gl.bindTexture(gl.TEXTURE_2D, tex),
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR),
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR),
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE),
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE),
            gl.uniform1i(U.uInk, 0),
            gl.disable(gl.BLEND),
            cv.addEventListener("webglcontextlost", function (e) {
              (e.preventDefault(), (okGL = !1), stop(!0));
            }),
            dock.appendChild(cv),
            (okGL = !0));
        } catch {
          okGL = !1;
        }
        return okGL;
      }
      function domOn() {
        for (var i = 0; i < links.length; i++) if (links[i].classList.contains("on")) return i;
        return -1;
      }
      function setOn(i, instant) {
        links.forEach(function (a, k) {
          var want = k === i;
          a.classList.contains("on") !== want &&
            (instant
              ? ((a.style.transition = "none"),
                a.classList.toggle("on", want),
                a.offsetWidth,
                (a.style.transition = ""))
              : a.classList.toggle("on", want));
        });
      }
      function measure() {
        var ur = ul.getBoundingClientRect(),
          dr = dock.getBoundingClientRect();
        if (!ur.width || !ur.height) return !1;
        var dpr = Math.min(W.devicePixelRatio || 1, 3),
          w = ur.width + 2 * PAD,
          h = ur.height + 2 * PAD;
        ((cv.style.left = ur.left - dr.left - PAD + "px"),
          (cv.style.top = ur.top - dr.top - PAD + "px"),
          (cv.style.width = w + "px"),
          (cv.style.height = h + "px"));
        var pw = Math.round(w * dpr),
          ph = Math.round(h * dpr);
        ((cv.width !== pw || cv.height !== ph) && ((cv.width = pw), (cv.height = ph)),
          (box.w = w),
          (box.h = h),
          (box.dpr = dpr),
          (S2.vw = W.innerWidth));
        var cr = cv.getBoundingClientRect(),
          fl = function (v) {
            return Math.floor(v * dpr + 0.001) / dpr;
          },
          ce = function (v) {
            return Math.ceil(v * dpr - 0.001) / dpr;
          };
        ((rects = links.map(function (a) {
          var r = a.getBoundingClientRect();
          return { x: r.left - cr.left, y: r.top - cr.top, w: r.width, h: r.height };
        })),
          (S2.lo = rects[0].x + rects[0].w / 2 - 6),
          (S2.hi = rects[rects.length - 1].x + rects[rects.length - 1].w / 2 + 6));
        var cs = getComputedStyle(ul);
        ((col.blk = hex(cs.getPropertyValue("--fg"), col.blk)),
          (col.wht = hex(cs.getPropertyValue("--bg"), col.wht)),
          (col.drk = col.blk),
          ink || (ink = D.createElement("canvas")),
          (ink.width = pw),
          (ink.height = ph));
        var c = ink.getContext("2d");
        return (
          c.setTransform(dpr, 0, 0, dpr, 0, 0),
          c.clearRect(0, 0, w, h),
          (c.fillStyle = "#fff"),
          (c.strokeStyle = "#fff"),
          links.forEach(function (a) {
            var sv2 = $("svg", a),
              use = sv2 && $("use", sv2),
              sym = use && D.getElementById((use.getAttribute("href") || "").slice(1));
            if (sv2 && sym) {
              var sr = sv2.getBoundingClientRect(),
                vb = (sym.getAttribute("viewBox") || "0 0 24 24").split(/\s+/).map(Number),
                k = sr.width / (vb[2] || 24);
              (c.save(),
                c.translate(ce(sr.left) - cr.left, fl(sr.top) - cr.top),
                c.scale(k, k),
                (c.lineWidth = parseFloat(getComputedStyle(sv2).strokeWidth) || 1.5),
                (c.lineCap = "round"),
                (c.lineJoin = "round"),
                $$("path", sym).forEach(function (p) {
                  c.stroke(new Path2D(p.getAttribute("d")));
                }),
                c.restore());
            }
            var tn = a.lastChild;
            if (!(!tn || tn.nodeType !== 3)) {
              var acs = getComputedStyle(a),
                rg = D.createRange();
              rg.selectNodeContents(tn);
              var tr = rg.getBoundingClientRect(),
                txt = tn.nodeValue.trim().toUpperCase(),
                ls = parseFloat(acs.letterSpacing) || 0;
              ((c.font = acs.fontWeight + " " + acs.fontSize + " " + acs.fontFamily),
                (c.textBaseline = "alphabetic"));
              var asc = 0;
              try {
                asc = c.measureText("M").fontBoundingBoxAscent || 0;
              } catch {}
              asc = asc ? Math.round(asc) : parseFloat(acs.fontSize) * 0.8;
              for (var x = tr.left - cr.left, y = fl(tr.top + asc) - cr.top, i = 0; i < txt.length; i++)
                (c.fillText(txt[i], x, y), (x += c.measureText(txt[i]).width + ls));
            }
          }),
          gl.bindTexture(gl.TEXTURE_2D, tex),
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !1),
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1),
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, ink),
          gl.viewport(0, 0, pw, ph),
          gl.uniform2f(U.uCss, w, h),
          gl.uniform1f(U.uDpr, dpr),
          gl.uniform3fv(U.uBlk, col.blk),
          gl.uniform3fv(U.uWht, col.wht),
          gl.uniform3fv(U.uDrk, col.drk),
          gl.uniform4f(U.uOpt, MAG, BEND, BEVEL, SPLIT),
          !0
        );
      }
      function cx(i) {
        return rects[i].x + rects[i].w / 2;
      }
      function smooth(a, b, x) {
        var t = clamp((x - a) / (b - a), 0, 1);
        return t * t * (3 - 2 * t);
      }
      function draw() {
        var r0 = rects[S2.to],
          l = clamp(S2.l, 0, 1),
          st = clamp(Math.abs(S2.v) * STRETCH, 0, 0.42),
          w = r0.w * (1 + GROW * l) * (1 + st),
          h = r0.h * (1 + GROW * 0.85 * l) * (1 - st * 0.3),
          rad = Math.min(h / 2, 3 + 12 * smooth(0, 0.7, l)),
          cy = r0.y + r0.h / 2,
          lean = clamp(S2.v * 5e-5, -0.04, 0.04);
        (gl.clearColor(0, 0, 0, 0),
          gl.clear(gl.COLOR_BUFFER_BIT),
          gl.uniform4f(U.uBox, S2.x, cy, w / 2, h / 2),
          gl.uniform4f(U.uShape, rad, lean, l, smooth(0.2, 0.6, l)),
          gl.uniform1f(U.uDir, S2.dir),
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4));
      }
      function tick(now) {
        if (S2.run) {
          var dt = Math.min(0.05, (now - (S2.last || now)) / 1e3 || 0.016);
          for (S2.last = now, S2.acc += dt; S2.acc >= STEP; )
            ((S2.acc -= STEP),
              (S2.v += (-K * (S2.x - S2.tx) - C * S2.v) * STEP),
              (S2.x += S2.v * STEP),
              S2.x < S2.lo
                ? ((S2.x = S2.lo), (S2.v = Math.max(S2.v, 0)))
                : S2.x > S2.hi && ((S2.x = S2.hi), (S2.v = Math.min(S2.v, 0))),
              (S2.lv += (-KL * (S2.l - S2.lt) - CL * S2.lv) * STEP),
              (S2.l += S2.lv * STEP));
          var d = Math.abs(S2.tx - S2.x),
            sp = Math.abs(S2.v);
          if (
            ((S2.lt = d > 5 || sp > 70 ? 1 : 0), draw(), d < 0.4 && sp < 8 && S2.l < 0.012 && S2.lt === 0)
          ) {
            finish();
            return;
          }
          W.__BM_MANUAL || (S2.raf = W.requestAnimationFrame(tick));
        }
      }
      function begin(from, to) {
        if (!setup() || !measure()) {
          setOn(to, !1);
          return;
        }
        ((S2.to = to),
          (S2.dir = to > from ? 1 : -1),
          (S2.x = cx(from)),
          (S2.v = 0),
          (S2.tx = cx(to)),
          (S2.l = 0),
          (S2.lv = 0),
          (S2.lt = 1),
          (S2.acc = 0),
          (S2.last = 0),
          (S2.run = !0),
          draw(),
          cv.classList.add("on"),
          setOn(-1, !0),
          W.__BM_MANUAL || (S2.raf = W.requestAnimationFrame(tick)));
      }
      function finish() {
        ((S2.run = !1),
          W.cancelAnimationFrame(S2.raf),
          (S2.x = S2.tx),
          (S2.l = 0),
          draw(),
          setOn(S2.to, !0),
          cv && cv.classList.remove("on"));
      }
      function stop(quick) {
        S2.run &&
          ((S2.run = !1),
          W.cancelAnimationFrame(S2.raf),
          setOn(S2.to, !0),
          cv &&
            (quick && (cv.style.transition = "none"),
            cv.classList.remove("on"),
            quick && (cv.offsetWidth, (cv.style.transition = ""))));
      }
      function can() {
        return !reduce && ul.offsetWidth > 0 && !D.hidden && !dock.classList.contains("hide");
      }
      (W.addEventListener("resize", function () {
        S2.run && W.innerWidth !== S2.vw && stop(!0);
      }),
        D.addEventListener("visibilitychange", function () {
          D.hidden && stop(!0);
        }));
      var api = {
        go: function (key, animate) {
          var to = keys.indexOf(key);
          if (to < 0) {
            (stop(!0), setOn(-1, !1));
            return;
          }
          if (S2.run) {
            if (!animate || !can()) {
              (stop(!0), (S2.to = to), setOn(to, !0));
              return;
            }
            ((S2.to = to), rects[to] && ((S2.tx = cx(to)), (S2.dir = S2.tx >= S2.x ? 1 : -1)));
            return;
          }
          var from = domOn();
          if (from !== to) {
            if (!animate || from < 0 || !can()) {
              setOn(to, !1);
              return;
            }
            begin(from, to);
          }
        },
      };
      if (
        (W.__BM_TEST &&
          (api.pose = function (o) {
            return !setup() || !measure()
              ? !1
              : (stop(!0),
                (S2.to = o.to),
                (S2.x = o.x != null ? o.x : cx(o.to)),
                (S2.v = o.v || 0),
                (S2.l = o.l),
                (S2.lt = o.l),
                (cv.style.transition = "none"),
                cv.classList.add("on"),
                setOn(-1, !0),
                draw(),
                !0);
          }),
        W.__BM_TEST)
      ) {
        var clk = 0;
        ((api.advance = function (n) {
          for (var i = 0; i < n && S2.run; i++) tick((clk += 1e3 / 60));
          return { run: S2.run, x: S2.x, l: S2.l, v: S2.v };
        }),
          (api.state = function () {
            return { run: S2.run, x: S2.x, v: S2.v, l: S2.l, to: S2.to, on: domOn() };
          }));
      }
      return (
        W.__BM_TEST &&
          (api.unpose = function () {
            cv && cv.classList.remove("on");
          }),
        W.__BM_TEST &&
          (api.cx = function (i) {
            return rects[i] ? cx(i) : null;
          }),
        W.__BM_TEST && (W.__bmLens = api),
        api
      );
    })(),
    fxList = [],
    fxHot = null,
    depthEls = [],
    depthY = -1,
    depthDirty = !0,
    ring = null,
    homeRing = null,
    fxPrune = 0,
    coarse = !!(W.matchMedia && W.matchMedia("(hover:none)").matches);
  W.location.protocol === "file:" && root.classList.add("nofile");
  function tiltState(el) {
    return el._fx || (el._fx = { x: 0, y: 0, tx: 0, ty: 0, hot: !1, st: el.querySelector(".stg") || el });
  }
  function tiltOn(el) {
    var s = tiltState(el);
    ((s.hot = !0), el.classList.add("hot"), fxList.indexOf(el) < 0 && fxList.push(el));
  }
  function tiltOff(el) {
    var s = tiltState(el);
    ((s.hot = !1), (s.tx = 0), (s.ty = 0), el.classList.remove("hot"));
  }
  function tiltAim(el, e) {
    var s = tiltState(el),
      r = s.st.getBoundingClientRect();
    ((s.tx = clamp(((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1, -1, 1)),
      (s.ty = clamp(((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1, -1, 1)));
  }
  (D.addEventListener(
    "pointermove",
    function (e) {
      if (!(reduce || e.pointerType === "touch")) {
        var t = e.target,
          el = t && t.closest ? t.closest("[data-tilt]") : null;
        (el !== fxHot && (fxHot && tiltOff(fxHot), (fxHot = el), el && tiltOn(el)), el && tiltAim(el, e));
      }
    },
    { passive: !0 },
  ),
    root.addEventListener("mouseleave", function () {
      fxHot && (tiltOff(fxHot), (fxHot = null));
    }));
  var depthIO =
    "IntersectionObserver" in W && !reduce
      ? new IntersectionObserver(
          function (en) {
            en.forEach(function (e) {
              var i = depthEls.indexOf(e.target);
              e.isIntersecting
                ? (i < 0 && depthEls.push(e.target), (depthDirty = !0))
                : i > -1 && (depthEls.splice(i, 1), e.target.style.removeProperty("--sy"));
            });
          },
          { rootMargin: "140px 0px" },
        )
      : null;
  function fxScan(host) {
    depthIO &&
      $$("[data-tilt]", host || D).forEach(function (el) {
        depthIO.observe(el);
      });
  }
  function Ring(host, onActive) {
    var self = this;
    ((this.host = host),
      (this.el = $(".ring", host)),
      (this.items = $$(".ri", host)),
      (this.words = $$(".sr-w", host)),
      (this.n = this.items.length),
      (this.onActive = onActive),
      (this.pos = 0),
      (this.target = 0),
      (this.act = -1),
      (this.vis = !0),
      (this.over = !1),
      (this.focus = !1),
      (this.drag = null),
      (this.supp = 0),
      (this.px = 0),
      (this.pxT = 0),
      (this.lastMove = performance.now()),
      (this.wheelT = 0),
      (this.w = 1),
      (this.h = 1),
      (this.stepPx = 140),
      this.measure(),
      this.place(),
      this.sync(),
      W.requestAnimationFrame(function () {
        (self.measure(), self.place());
      }));
    var el = this.el;
    (el.addEventListener("pointerenter", function (e) {
      e.pointerType === "mouse" && (self.over = !0);
    }),
      el.addEventListener("pointerleave", function (e) {
        e.pointerType === "mouse" && (self.over = !1);
      }),
      el.addEventListener("focusin", function () {
        self.focus = !0;
      }),
      el.addEventListener("focusout", function () {
        self.focus = !1;
      }),
      el.addEventListener("pointerdown", function (e) {
        e.button ||
          (self.drag = {
            x: e.clientX,
            y: e.clientY,
            p: self.pos,
            id: e.pointerId,
            moved: !1,
            vx: 0,
            lx: e.clientX,
            lt: e.timeStamp,
          });
      }),
      el.addEventListener("pointermove", function (e) {
        var d = self.drag;
        if (!(!d || e.pointerId !== d.id)) {
          var dx = e.clientX - d.x;
          if (!d.moved) {
            if (Math.abs(dx) < 7) return;
            if (e.pointerType === "touch" && Math.abs(e.clientY - d.y) > Math.abs(dx)) {
              self.drag = null;
              return;
            }
            d.moved = !0;
            try {
              el.setPointerCapture(e.pointerId);
            } catch {}
            el.classList.add("drag");
          }
          var dt = Math.max(1, e.timeStamp - d.lt);
          ((d.vx = d.vx * 0.6 + ((e.clientX - d.lx) / dt) * 0.4),
            (d.lx = e.clientX),
            (d.lt = e.timeStamp),
            (self.pos = d.p - dx / self.stepPx),
            (self.target = self.pos),
            (self.lastMove = e.timeStamp),
            self.place(),
            self.sync());
        }
      }));
    function end(e) {
      var d = self.drag;
      !d ||
        (e && e.pointerId !== d.id) ||
        ((self.drag = null),
        el.classList.remove("drag"),
        d.moved &&
          ((self.supp = 1),
          setTimeout(function () {
            self.supp = 0;
          }, 80),
          (self.target = Math.round(self.pos + clamp(((-d.vx * 1e3) / self.stepPx) * 0.2, -2, 2))),
          (self.lastMove = performance.now()),
          reduce && ((self.pos = self.target), self.place(), self.sync())));
    }
    (el.addEventListener("pointerup", end),
      el.addEventListener("pointercancel", end),
      el.addEventListener("click", function (e) {
        var a = e.target.closest ? e.target.closest(".ri") : null;
        if (a) {
          if (self.supp) {
            e.preventDefault();
            return;
          }
          var i = self.items.indexOf(a);
          i !== self.act && (e.preventDefault(), self.go(i));
        }
      }),
      el.addEventListener("keydown", function (e) {
        e.key === "ArrowRight"
          ? (e.preventDefault(), self.by(1))
          : e.key === "ArrowLeft" && (e.preventDefault(), self.by(-1));
      }),
      el.addEventListener(
        "wheel",
        function (e) {
          if (!(Math.abs(e.deltaX) <= Math.abs(e.deltaY))) {
            e.preventDefault();
            var t = performance.now();
            t - self.wheelT < 380 ||
              (Math.abs(e.deltaX) > 8 && ((self.wheelT = t), self.by(e.deltaX > 0 ? 1 : -1)));
          }
        },
        { passive: !1 },
      ),
      host.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest("[data-ring]") : null;
        b && self.by(+b.getAttribute("data-ring"));
      }),
      host.addEventListener(
        "pointermove",
        function (e) {
          if (!(e.pointerType !== "mouse" || reduce)) {
            var r = host.getBoundingClientRect();
            self.pxT = clamp(((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1, -1, 1);
          }
        },
        { passive: !0 },
      ),
      host.addEventListener("pointerleave", function () {
        self.pxT = 0;
      }),
      "IntersectionObserver" in W &&
        ((this.io = new IntersectionObserver(function (en) {
          self.vis = en[0].isIntersecting;
        })),
        this.io.observe(host)));
  }
  ((Ring.prototype.destroy = function () {
    this.io && this.io.disconnect();
  }),
    (Ring.prototype.measure = function () {
      ((this.w = this.el.clientWidth || 1),
        (this.h = this.el.clientHeight || 1),
        (this.stepPx = Math.max(120, Math.min(this.h * 0.6, this.w * 0.34))));
    }),
    (Ring.prototype.place = function () {
      var n = this.n,
        H = this.h,
        i,
        d,
        ad,
        x,
        sc,
        op,
        lift,
        it,
        wd;
      for (i = 0; i < n; i++)
        ((d = i - this.pos),
          (d -= n * Math.round(d / n)),
          (ad = Math.abs(d)),
          (x = (d < 0 ? -1 : 1) * this.stepPx * (ad <= 1 ? ad : 1 + (ad - 1) * 0.74)),
          (sc = Math.max(0.3, 1 - 0.3 * Math.min(ad, 2.3))),
          (lift = (1 - sc) * H * 0.2),
          (op = ad > 2.7 ? 0 : clamp(1 - Math.max(0, ad - 0.6) * 0.44, 0, 1)),
          (it = this.items[i]),
          (it.style.transform =
            "translateX(-50%) translate3d(" +
            x.toFixed(1) +
            "px," +
            (-lift).toFixed(1) +
            "px,0) scale(" +
            sc.toFixed(3) +
            ")"),
          (it.style.opacity = op.toFixed(3)),
          (it.style.zIndex = String(100 - Math.round(ad * 10))),
          (it.style.visibility = op < 0.01 ? "hidden" : "visible"),
          it.style.setProperty("--g", clamp(1 - ad, 0, 1).toFixed(3)),
          (wd = this.words[i]),
          wd &&
            ((wd.style.transform = "translateX(-50%) translate3d(" + (x * 1.55).toFixed(1) + "px,0,0)"),
            (wd.style.opacity = clamp(1 - ad * 1.15, 0, 1).toFixed(3))));
    }),
    (Ring.prototype.sync = function () {
      var i = ((Math.round(this.pos) % this.n) + this.n) % this.n;
      i !== this.act &&
        ((this.act = i),
        this.items.forEach(function (it, k) {
          it.tabIndex = k === i ? 0 : -1;
        }),
        this.onActive(i, this));
    }),
    (Ring.prototype.go = function (i) {
      var d = i - this.target;
      ((d -= this.n * Math.round(d / this.n)), (this.target += d), this.moved());
    }),
    (Ring.prototype.by = function (k) {
      ((this.target = Math.round(this.target) + k), this.moved());
    }),
    (Ring.prototype.moved = function () {
      ((this.lastMove = performance.now()),
        reduce && ((this.pos = this.target), this.place(), this.sync()));
    }),
    (Ring.prototype.step = function (now, dt) {
      if (!(!this.vis && !this.drag)) {
        if (!this.drag) {
          var diff = this.target - this.pos;
          (Math.abs(diff) > 5e-4 &&
            ((this.pos += diff * (1 - Math.exp(-dt / 125))),
            Math.abs(this.target - this.pos) < 8e-4 && (this.pos = this.target),
            this.place(),
            this.sync()),
            !reduce &&
              !this.over &&
              !this.focus &&
              !D.hidden &&
              now - this.lastMove > 5200 &&
              ((this.target = Math.round(this.target) + 1), (this.lastMove = now)));
        }
        var dp = this.pxT - this.px;
        Math.abs(dp) > 0.001 &&
          ((this.px += dp * (1 - Math.exp(-dt / 170))),
          this.host.style.setProperty("--px", this.px.toFixed(3)));
      }
    }));
  function fxStep(now, dt) {
    var i,
      el,
      s,
      k = 1 - Math.exp(-dt / 85);
    for (i = fxList.length - 1; i >= 0; i--) {
      if (((el = fxList[i]), (s = el._fx), !el.isConnected)) {
        fxList.splice(i, 1);
        continue;
      }
      if (
        ((s.x += (s.tx - s.x) * k),
        (s.y += (s.ty - s.y) * k),
        !s.hot && Math.abs(s.x) < 0.003 && Math.abs(s.y) < 0.003)
      ) {
        ((s.x = s.y = 0),
          el.style.removeProperty("--tx"),
          el.style.removeProperty("--ty"),
          el.style.removeProperty("--mx"),
          el.style.removeProperty("--my"),
          fxList.splice(i, 1));
        continue;
      }
      (el.style.setProperty("--tx", s.x.toFixed(3)),
        el.style.setProperty("--ty", s.y.toFixed(3)),
        el.style.setProperty("--mx", ((s.x + 1) * 50).toFixed(1) + "%"),
        el.style.setProperty("--my", ((s.y + 1) * 50).toFixed(1) + "%"));
    }
    var y = W.pageYOffset || root.scrollTop;
    if (depthEls.length && (y !== depthY || depthDirty)) {
      ((depthY = y), (depthDirty = !1));
      var vh = W.innerHeight || 800,
        rs = [],
        r;
      for (i = 0; i < depthEls.length; i++) rs.push(depthEls[i].getBoundingClientRect());
      for (i = 0; i < depthEls.length; i++)
        ((r = rs[i]),
          depthEls[i].style.setProperty(
            "--sy",
            clamp((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2), -1, 1).toFixed(3),
          ));
    }
    (ring && ring.step(now, dt),
      homeRing && homeRing.step(now, dt),
      ++fxPrune > 240 &&
        ((fxPrune = 0),
        (depthEls = depthEls.filter(function (e) {
          return e.isConnected;
        }))));
  }
  var fxRt = 0;
  (W.addEventListener("resize", function () {
    (clearTimeout(fxRt),
      (fxRt = setTimeout(function () {
        (ring && (ring.measure(), ring.place()),
          homeRing && (homeRing.measure(), homeRing.place()),
          (depthDirty = !0));
      }, 140)));
  }),
    D.fonts &&
      D.fonts.ready &&
      D.fonts.ready.then(function () {
        (ring && (ring.measure(), ring.place()), homeRing && (homeRing.measure(), homeRing.place()));
      }),
    D.addEventListener("bm:home", function () {
      homeRing && (homeRing.measure(), homeRing.place());
    }));
  var MT_K = ' fill="#000" fill-opacity=".3"';
  function mtRep(n, f) {
    var o = "",
      i;
    for (i = 0; i < n; i++) o += f(i);
    return o;
  }
  var MT_SYM = {
      crumbA:
        '<path d="M-36-4L-26-22-8-18 6-32 26-24 36-4 28 10 34 26 12 32-6 22-24 32-36 14Z" fill="#000" fill-opacity=".38" stroke="#000" stroke-opacity=".38" stroke-width="3" stroke-linejoin="round"/><g fill="currentColor" fill-opacity=".3"><circle cx="-13" cy="-5" r="2.8"/><circle cx="9" cy="5" r="2.3"/><circle cx="-3" cy="17" r="2.1"/><circle cx="17" cy="-12" r="2"/></g>',
      crumbB:
        '<path d="M-32-20L-8-32 16-26 34-10 28 12 32 28 4 34-16 24-34 26-30 4Z" fill="#000" fill-opacity=".38" stroke="#000" stroke-opacity=".38" stroke-width="3" stroke-linejoin="round"/><g fill="currentColor" fill-opacity=".3"><circle cx="-13" cy="-5" r="2.8"/><circle cx="9" cy="5" r="2.3"/><circle cx="-3" cy="17" r="2.1"/><circle cx="17" cy="-12" r="2"/></g>',
      crumbC:
        '<path d="M-24-8L-8-28 14-20 26 0 12 22-14 22Z" fill="#000" fill-opacity=".38" stroke="#000" stroke-opacity=".38" stroke-width="3" stroke-linejoin="round"/><g fill="currentColor" fill-opacity=".3"><circle cx="-6" cy="-4" r="2.4"/><circle cx="8" cy="8" r="2"/></g>',
      crumbL:
        '<path d="M-32-2Q-26-26-4-26Q20-30 30-10Q38 12 16 24Q-8 34-26 20Q-36 10-32-2Z" fill="currentColor" fill-opacity=".66"/><path d="M-22-4Q-16-18 0-18" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>',
      speck: '<circle r="7" fill="currentColor" fill-opacity=".62"/>',
      chunk:
        '<rect x="-28" y="-28" width="56" height="56" rx="7" fill="#000" fill-opacity=".38"/><path d="M-24 22V-24H22" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-15" y="-15" width="30" height="30" rx="3" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="3"/>',
      chunkB:
        '<rect x="-42" y="-24" width="84" height="48" rx="7" fill="#000" fill-opacity=".38"/><path d="M-38 20V-20H38" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-32" y="-14" width="28" height="28" rx="3" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="3"/><rect x="4" y="-14" width="28" height="28" rx="3" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="3"/>',
      shave:
        '<path d="M-36 10Q-24-30 8-26Q32-22 36 8Q18-8 0-4Q-20 0-36 10Z" fill="#000" fill-opacity=".38" stroke="currentColor" stroke-opacity=".34" stroke-width="3" stroke-linejoin="round"/>',
      bean:
        '<ellipse rx="25" ry="36"' +
        MT_K +
        '/><path d="M0-33C-13-14 13 14 0 33" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>',
      hazel:
        '<circle r="30"' +
        MT_K +
        '/><path d="M-19-17Q0-33 19-17Q0-9-19-17Z" fill="currentColor" fill-opacity=".45"/><circle cx="-10" cy="7" r="4" fill="currentColor" fill-opacity=".3"/>',
      peanut:
        '<path d="M0-37C-20-37-25-15-15-5C-27 6-22 37 0 37C22 37 27 6 15-5C25-15 20-37 0-37Z"' +
        MT_K +
        '/><g fill="currentColor" fill-opacity=".34"><circle cx="-8" cy="-20" r="2.4"/><circle cx="7" cy="-12" r="2.4"/><circle cx="-6" cy="16" r="2.4"/><circle cx="9" cy="24" r="2.4"/></g>',
      marsh:
        '<rect x="-26" y="-26" width="52" height="52" rx="17" fill="currentColor" fill-opacity=".4"/><rect x="-17" y="-17" width="34" height="34" rx="11" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="3"/>',
      berry:
        '<path d="M0 38C-30 16-38-8-22-24-10-34 0-26 0-26S10-34 22-24C38-8 30 16 0 38Z" fill="currentColor" fill-opacity=".48"/><path d="M-15-28 0-18 15-28 5-37 0-30-5-37Z"' +
        MT_K +
        "/><g" +
        MT_K +
        '><circle cx="-10" cy="-6" r="2.4"/><circle cx="8" cy="-8" r="2.4"/><circle cx="-2" cy="6" r="2.4"/><circle cx="-12" cy="12" r="2.4"/><circle cx="9" cy="14" r="2.4"/><circle cx="0" cy="24" r="2.4"/></g>',
      kiwi:
        '<circle r="34" fill="currentColor" fill-opacity=".2"/><circle r="34" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="5"/><circle r="8" fill="currentColor" fill-opacity=".5"/>' +
        mtRep(10, function (i) {
          return '<ellipse cy="-19" rx="2.2" ry="4" transform="rotate(' + i * 36 + ')"' + MT_K + "/>";
        }),
      lime:
        '<circle r="34" fill="currentColor" fill-opacity=".2"/><circle r="34" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="4"/>' +
        mtRep(8, function (i) {
          return (
            '<path d="M0 0V-29" transform="rotate(' +
            i * 45 +
            ')" stroke="currentColor" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>'
          );
        }),
      melon:
        '<path d="M-40-14A40 40 0 0 0 40-14Z" fill="currentColor" fill-opacity=".34"/><path d="M-40-14A40 40 0 0 0 40-14" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="7" stroke-linecap="round"/><g' +
        MT_K +
        '><ellipse cx="-16" cy="4" rx="2.6" ry="4.4" transform="rotate(-20 -16 4)"/><ellipse cx="0" cy="12" rx="2.6" ry="4.4"/><ellipse cx="16" cy="4" rx="2.6" ry="4.4" transform="rotate(20 16 4)"/><ellipse cx="-4" cy="-2" rx="2.6" ry="4.4"/></g>',
      banana:
        '<circle r="31" fill="currentColor" fill-opacity=".26"/><circle r="31" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="4"/><circle r="11" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-width="2.5"/>' +
        mtRep(5, function (i) {
          return '<circle cy="-20" r="2.2" transform="rotate(' + i * 72 + ')"' + MT_K + "/>";
        }),
      sparkle:
        '<path d="M0-42Q3-5 42 0Q3 5 0 42Q-3 5-42 0Q-3-5 0-42Z" fill="currentColor" fill-opacity=".6"/>',
      pista:
        '<ellipse rx="17" ry="24" fill="currentColor" fill-opacity=".36"/><path d="M0-22C-6-6-6 6 0 22" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>',
      flake:
        '<path d="M0-38V38M-33-19L33 19M-33 19L33-19" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/>',
      shard:
        '<path d="M0-40L24 16-16 32Z" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-opacity=".5" stroke-width="3" stroke-linejoin="round"/>',
      bubble:
        '<circle r="30" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-opacity=".46" stroke-width="3"/><path d="M-17-12A22 22 0 0 1-4-23" fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>',
      claw: mtRep(3, function (i) {
        return (
          '<path d="M-26-40Q-10-10-24 40Q0-6-14-40Z" transform="translate(' +
          (i * 24 - 24) +
          " " +
          (i === 1 ? -4 : 0) +
          ')"' +
          MT_K +
          "/>"
        );
      }),
      flower:
        mtRep(5, function (i) {
          return (
            '<ellipse cy="-17" rx="9" ry="17" transform="rotate(' +
            i * 72 +
            ')" fill="currentColor" fill-opacity=".36"/>'
          );
        }) +
        '<circle r="5"' +
        MT_K +
        "/>",
      hexa: '<path d="M0-38 33-19V19L0 38-33 19V-19Z" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="3" stroke-linejoin="round"/>',
      drop: '<path d="M0-40C16-14 28-2 28 14A28 28 0 0 1-28 14C-28-2-16-14 0-40Z" fill="currentColor" fill-opacity=".4"/><path d="M-14 8A15 15 0 0 0-6 22" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/>',
      leaf: '<path d="M-38 22Q-22-34 38-38 34 20-38 22Z" fill="currentColor" fill-opacity=".34"/><path d="M-34 20Q0-6 30-32" fill="none" stroke="#000" stroke-opacity=".26" stroke-width="3"/>',
    },
    MT_SZ = {
      crumbA: [52, 84],
      crumbB: [52, 84],
      crumbC: [40, 64],
      crumbL: [46, 76],
      speck: [9, 18],
      chunk: [46, 72],
      chunkB: [62, 94],
      shave: [52, 84],
      bean: [46, 72],
      hazel: [44, 68],
      peanut: [46, 72],
      marsh: [42, 64],
      berry: [46, 74],
      kiwi: [50, 78],
      lime: [48, 76],
      melon: [58, 90],
      banana: [48, 72],
      sparkle: [24, 54],
      pista: [40, 62],
      flake: [42, 66],
      shard: [40, 64],
      bubble: [28, 72],
      claw: [60, 90],
      flower: [44, 68],
      hexa: [46, 82],
      drop: [42, 66],
      leaf: [54, 88],
    },
    MT_FAM = {
      crumbs: {
        n: 16,
        el: [
          ["crumbA", 3],
          ["crumbB", 3],
          ["crumbC", 2],
          ["crumbL", 4],
          ["speck", 3],
        ],
      },
      chunks: {
        n: 14,
        el: [
          ["chunk", 4],
          ["chunkB", 2],
          ["shave", 3],
          ["speck", 1],
        ],
      },
      hazel: {
        n: 14,
        el: [
          ["hazel", 5],
          ["chunk", 2],
          ["shave", 2],
          ["speck", 1],
        ],
      },
      peanut: {
        n: 14,
        el: [
          ["peanut", 5],
          ["chunk", 2],
          ["shave", 2],
          ["speck", 1],
        ],
      },
      rocky: {
        n: 14,
        el: [
          ["marsh", 4],
          ["hazel", 2],
          ["chunk", 3],
          ["speck", 1],
        ],
      },
      beans: {
        n: 14,
        el: [
          ["bean", 6],
          ["speck", 1],
        ],
      },
      latte: {
        n: 14,
        el: [
          ["bean", 4],
          ["bubble", 3],
          ["speck", 2],
        ],
      },
      vanilla: {
        n: 18,
        el: [
          ["flower", 3],
          ["speck", 7],
          ["sparkle", 2],
        ],
      },
      berries: {
        n: 14,
        el: [
          ["berry", 5],
          ["speck", 3],
        ],
      },
      kiwi: {
        n: 14,
        el: [
          ["kiwi", 4],
          ["berry", 2],
          ["speck", 3],
        ],
      },
      banana: {
        n: 14,
        el: [
          ["banana", 5],
          ["speck", 3],
          ["sparkle", 1],
        ],
      },
      mango: {
        n: 14,
        el: [
          ["leaf", 4],
          ["sparkle", 4],
          ["lime", 2],
        ],
      },
      pista: {
        n: 18,
        el: [
          ["pista", 8],
          ["sparkle", 2],
          ["speck", 4],
        ],
      },
      tropical: {
        n: 14,
        el: [
          ["bubble", 5],
          ["lime", 2],
          ["sparkle", 2],
          ["leaf", 1],
        ],
      },
      melon: {
        n: 14,
        el: [
          ["melon", 4],
          ["lime", 3],
          ["speck", 2],
        ],
      },
      ice: {
        n: 14,
        el: [
          ["flake", 5],
          ["shard", 4],
          ["sparkle", 2],
        ],
      },
      tiger: {
        n: 14,
        el: [
          ["berry", 3],
          ["drop", 3],
          ["melon", 2],
          ["speck", 2],
        ],
      },
      hex: {
        n: 14,
        el: [
          ["hexa", 6],
          ["speck", 1],
        ],
      },
      drops: {
        n: 14,
        el: [
          ["drop", 6],
          ["bubble", 2],
        ],
      },
      bubbles: { n: 16, el: [["bubble", 7]] },
      citrus: {
        n: 12,
        el: [
          ["lime", 5],
          ["leaf", 2],
          ["sparkle", 1],
        ],
      },
    },
    mtN = 0,
    mtReady = !1;
  function mtRand(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 1831565813) >>> 0;
      var t = a;
      return (
        (t = Math.imul(t ^ (t >>> 15), t | 1)),
        (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
        ((t ^ (t >>> 14)) >>> 0) / 4294967296
      );
    };
  }
  function mtPlace(fam, T, k, seed, share) {
    var d = MT_FAM[fam],
      rnd = mtRand(seed),
      pool = [],
      out = [],
      n = Math.max(4, Math.round(d.n * share)),
      i,
      j,
      t;
    for (
      d.el.forEach(function (e) {
        for (var w = 0; w < e[1]; w++) pool.push(e[0]);
      }),
        i = 0;
      i < n;
      i++
    ) {
      var key = pool[Math.floor(rnd() * pool.length)],
        sz = MT_SZ[key],
        s = (sz[0] + rnd() * (sz[1] - sz[0])) * k,
        ok = !1,
        x = 0,
        y = 0;
      for (t = 0; t < 50 && !ok; t++)
        for (x = rnd() * T, y = rnd() * T, ok = !0, j = 0; j < out.length; j++) {
          var dx = Math.abs(x - out[j].x),
            dy = Math.abs(y - out[j].y);
          if (
            ((dx = Math.min(dx, T - dx)),
            (dy = Math.min(dy, T - dy)),
            Math.sqrt(dx * dx + dy * dy) < (s + out[j].s) * 0.62)
          ) {
            ok = !1;
            break;
          }
        }
      ok && out.push({ k: key, s, x, y, r: Math.round(rnd() * 360) });
    }
    return out;
  }
  function mtSVG(fam, T, k, seed, share, cls) {
    var id = "mtp" + mtN++,
      g = "";
    return (
      mtPlace(fam, T, k, seed, share).forEach(function (e) {
        var xs = [0],
          ys = [0],
          m = e.s * 0.75;
        (e.x < m ? xs.push(T) : e.x > T - m && xs.push(-T),
          e.y < m ? ys.push(T) : e.y > T - m && ys.push(-T),
          xs.forEach(function (ox) {
            ys.forEach(function (oy) {
              g +=
                '<use href="#mt-' +
                e.k +
                '" x="' +
                (-e.s / 2).toFixed(1) +
                '" y="' +
                (-e.s / 2).toFixed(1) +
                '" width="' +
                e.s.toFixed(1) +
                '" height="' +
                e.s.toFixed(1) +
                '" transform="translate(' +
                (e.x + ox).toFixed(1) +
                " " +
                (e.y + oy).toFixed(1) +
                ") rotate(" +
                e.r +
                ')"/>';
            });
          }));
      }),
      '<svg class="pfx__v pfx__v--' +
        cls +
        '" width="100%" height="100%" aria-hidden="true" focusable="false"><defs><pattern id="' +
        id +
        '" width="' +
        T +
        '" height="' +
        T +
        '" patternUnits="userSpaceOnUse">' +
        g +
        '</pattern></defs><rect width="100%" height="100%" fill="url(#' +
        id +
        ')"/></svg>'
    );
  }
  function mtMarkup(fam) {
    var seed = 7,
      i;
    for (i = 0; i < fam.length; i++) seed = (seed * 31 + fam.charCodeAt(i)) >>> 0;
    return (
      mtReady ||
        ((mtReady = !0),
        D.body.insertAdjacentHTML(
          "beforeend",
          '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
            Object.keys(MT_SYM)
              .map(function (key) {
                return (
                  '<symbol id="mt-' +
                  key +
                  '" viewBox="-50 -50 100 100" overflow="visible">' +
                  MT_SYM[key] +
                  "</symbol>"
                );
              })
              .join("") +
            "</defs></svg>",
        )),
      mtSVG(fam, 400, 1, seed, 1, "a") + mtSVG(fam, 640, 2, seed + 11, 0.4, "b")
    );
  }
  function mtHTML() {
    return '<i class="pfx" aria-hidden="true" data-f=""><i class="pfx__g"></i><i class="pfx__s"></i><i class="pfx__s"></i></i>';
  }
  function mtPaint(p, opt, t, instant) {
    var host = pdpEl ? $(".pfx", pdpEl) : null;
    if (host) {
      var plain = isPlain(opt),
        fam = plain ? "" : FLM[flKey(opt)] || PM[p.id] || "",
        pg = t.bg,
        ink = hexRGB(flCol(p, opt)[1]).map(function (v, i) {
          return Math.round(v * 0.78 + pg[i] * 0.22);
        });
      if (
        (instant && host.classList.add("nofx"),
        setNums(["--sr", "--sg", "--sb"], ink),
        host.classList.toggle("off", plain),
        host.getAttribute("data-f") !== fam)
      ) {
        host.setAttribute("data-f", fam);
        var sl = host.querySelectorAll(".pfx__s"),
          on = sl[0].classList.contains("on") ? sl[0] : sl[1].classList.contains("on") ? sl[1] : null,
          nx = on === sl[0] ? sl[1] : sl[0];
        (fam && (nx.innerHTML = mtMarkup(fam)),
          nx.classList.toggle("on", !!fam),
          on && on.classList.remove("on"));
      }
      instant && (host.offsetWidth, host.classList.remove("nofx"));
    }
  }
  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function ico(n, c) {
    return '<svg class="ic' + (c ? " " + c : "") + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
  }
  function num(n) {
    return n.toLocaleString("en-IN");
  }
  function count(cid) {
    return P.filter(function (p) {
      return p.c.indexOf(cid) > -1;
    }).length;
  }
  function hex2rgb(h) {
    var v = parseInt(h.slice(1), 16);
    return (v >> 16) + "," + ((v >> 8) & 255) + "," + (v & 255);
  }
  function pnames(p) {
    return Array.isArray(p.img) ? p.img : [p.img];
  }
  function accOf(n) {
    return hex2rgb((CUT[n] || {}).a || "#d9b872");
  }
  function cutSrc(n) {
    return "assets/cut/" + n + ".webp";
  }
  function cutCss(n) {
    if (!cutCss.b) {
      cutCss.b = "assets/cut/";
      try {
        cutCss.b = new URL("assets/cut/", D.baseURI).href;
      } catch {}
    }
    return cutCss.b + n + ".webp";
  }
  function zpOf(n, i) {
    return ([[46], [30, 58], [64, 34, 40]][n - 1] || [40])[i] || 40;
  }
  function hsOf(a) {
    return Math.min(1, 0.8 / a);
  }
  function cutsHTML(p, eager, alt, canv) {
    var arr = pnames(p),
      n = arr.length;
    return arr
      .map(function (nm, i) {
        var c = CUT[nm] || { w: 1, h: 1 },
          a = c.w / c.h;
        return (
          '<span class="cu"' +
          (hxHold
            ? ' data-xs="url(' + cutCss(nm) + ')" style="'
            : ' style="--src:url(' + cutCss(nm) + ");") +
          "--zp:" +
          zpOf(n, i) +
          'px"><span class="cu__b" style="--asp:' +
          a.toFixed(4) +
          ";--hs:" +
          hsOf(a).toFixed(3) +
          '"><i class="cu__sh"></i><span class="cu__p"><img ' +
          (hxHold ? "data-src" : "src") +
          '="' +
          cutSrc(nm) +
          '" width="' +
          c.w +
          '" height="' +
          c.h +
          '" alt="' +
          (n === 1 && alt !== !1 ? esc(p.n) + " pack" : "") +
          '" ' +
          (eager ? 'fetchpriority="high"' : 'fetchpriority="low"') +
          ' decoding="async">' +
          (canv ? '<canvas class="tt" aria-hidden="true"></canvas>' : "") +
          "</span></span></span>"
        );
      })
      .join("");
  }
  function plate(p, eager, alt, cls) {
    var arr = pnames(p);
    return (
      '<span class="stg stg-' +
      arr.length +
      (cls ? " " + cls : "") +
      '" style="--acc:' +
      accOf(arr[0]) +
      '"><span class="stg__t">' +
      cutsHTML(p, eager, alt) +
      '</span><i class="stg__gl"></i></span>'
    );
  }
  function stars(r) {
    return (
      '<span class="stars" style="--r:' + r + '" role="img" aria-label="Rated ' + r + ' out of 5"></span>'
    );
  }
  function priceHTML(p) {
    return (
      '<div class="pr"><b>' + inr(p.p) + "</b>" + (p.m > p.p ? "<s>" + inr(p.m) + "</s>" : "") + "</div>"
    );
  }
  function badgeHTML(p) {
    return p.so ? '<i class="bdg so">Sold out</i>' : p.pc >= 10 ? '<i class="bdg">−' + p.pc + "%</i>" : "";
  }
  function pad2(i) {
    return ("0" + (i + 1)).slice(-2);
  }
  function card(p, i, big) {
    var act = p.so
      ? '<span class="soldtxt">Sold out</span>'
      : p.fl
        ? '<a class="qa" href="#/p/' +
          p.id +
          '" aria-label="Choose a flavour for ' +
          esc(p.n) +
          '">' +
          ico("arrow") +
          "</a>"
        : '<button class="qa" type="button" data-add="' +
          p.id +
          '" aria-label="Add ' +
          esc(p.n) +
          ' to bag">' +
          ico("plus") +
          "</button>";
    return (
      '<article class="card' +
      (p.so ? " so" : "") +
      '" data-id="' +
      p.id +
      '" data-tilt style="--i:' +
      Math.min(i || 0, 12) +
      '"><div class="plw">' +
      badgeHTML(p) +
      '<a href="#/p/' +
      p.id +
      '" tabindex="-1" aria-hidden="true">' +
      plate(p, !1, !1) +
      '</a></div><div class="meta"><p class="cat">' +
      esc(catById[p.c[0]].n) +
      '</p><h3><a href="#/p/' +
      p.id +
      '">' +
      esc(p.n) +
      '</a></h3><p class="desc">' +
      esc(p.d) +
      "</p>" +
      (p.rv ? '<p class="rate">' + stars(p.avg || p.r) + "<span>(" + num(p.rv) + ")</span></p>" : "") +
      '<div class="buy">' +
      priceHTML(p) +
      (big === !0 && !p.so ? "" : act) +
      "</div>" +
      (big === !0 && !p.so
        ? p.fl
          ? '<a class="btn sm ghost qb" href="#/p/' + p.id + '">Choose flavour</a>'
          : '<button class="btn sm ghost qb" type="button" data-add="' + p.id + '">Add to bag</button>'
        : "") +
      "</div></article>"
    );
  }
  function tilesHTML() {
    return (
      CATS.map(function (c, i) {
        return (
          '<a class="ct" href="#/shop/' +
          c.id +
          '" data-tilt style="--acc:' +
          accOf(c.img[0]) +
          '">' +
          plate({ img: c.img, n: c.n }, !1, !1) +
          '<span class="ct__row"><span class="ct__n">' +
          pad2(i) +
          '</span><span class="ct__t">' +
          esc(c.n) +
          '</span><span class="ct__c">' +
          count(c.id) +
          "</span>" +
          ico("arrow", "ct__a") +
          "</span></a>"
        );
      }).join("") +
      '<a class="ct ct--all" href="#/shop" data-tilt><span class="ct__big">' +
      P.length +
      '</span><span class="ct__row"><span class="ct__t">All products</span>' +
      ico("arrow", "ct__a") +
      "</span></a>"
    );
  }

  // Shop filters, sorting, and product grid
  var S = { cat: "all", sort: "featured", stock: !1 },
    SORTS = [
      ["featured", "Featured"],
      ["best", "Most reviewed"],
      ["plh", "Price: low to high"],
      ["phl", "Price: high to low"],
      ["save", "Biggest saving"],
    ],
    shopEl = $("#shop"),
    pdpEl = $("#pdp"),
    TITLE0 = D.title,
    RING_IDS = [
      "premium-gold-whey",
      "karnage",
      "nitra-isolate",
      "creatine",
      "karnage-black",
      "gold-whey-isolate",
      "freak",
      "mamoth-gainer",
      "nitric-whey",
      "clean-performance",
    ],
    RING_CUR = RING_IDS,
    JUMP = "";
  function catIds(cid) {
    return P.filter(function (p) {
      return p.c.indexOf(cid) > -1;
    })
      .sort(function (x, y) {
        return !!x.so != !!y.so ? (x.so ? 1 : -1) : x.i - y.i;
      })
      .map(function (p) {
        return p.id;
      });
  }
  function heroHTML(home, ids, c) {
    ids = ids || RING_IDS;
    var items = ids.map(function (id) {
        return byId[id];
      }),
      hx = home ? "h2" : "h1",
      from = inr(
        Math.min.apply(
          null,
          items.map(function (q) {
            return q.p;
          }),
        ),
      ),
      head = c
        ? '<nav class="crumb sh3__crumb" aria-label="Breadcrumb"><a href="#/shop">Shop</a><i>/</i><span aria-current="page">' +
          esc(c.n) +
          '</span></nav><h1 class="h1 sh-h1" tabindex="-1">' +
          (c.t[0] ? esc(c.t[0]) + " " : "") +
          "<em>" +
          esc(c.t[1]) +
          "</em></h1>"
        : '<p class="eyebrow sh3__eb">The showroom</p><' +
          hx +
          ' class="h1 sh-h1"' +
          (home ? "" : ' tabindex="-1"') +
          ">Shop the <em>range.</em></" +
          hx +
          ">" +
          (home
            ? ""
            : '<button class="link sh3__skip" type="button" data-scroll="#shBody"><span>View all ' +
              P.length +
              " products</span>" +
              ico("down") +
              "</button>"),
      meta = c
        ? "<li><b>" + items.length + "</b>Products</li><li><b>" + from + "</b>From</li>"
        : "<li><b>" +
          P.length +
          "</b>Products</li><li><b>" +
          CATS.length +
          "</b>Collections</li><li><b>" +
          from +
          "</b>From</li>";
    return (
      '<section class="sh3' +
      (home ? " sh3--home" : "") +
      (c ? " sh3--cat" : "") +
      '" id="' +
      (home ? "homeShowroom" : "showroom") +
      '" aria-label="' +
      (c ? esc(c.n) + " products" : "Featured products") +
      '"><div class="sh3__bg" aria-hidden="true"></div><i class="sh3__floor" aria-hidden="true"></i><div class="sh3__words" aria-hidden="true">' +
      items
        .map(function (p) {
          return '<span class="sr-w">' + esc(p.n) + "</span>";
        })
        .join("") +
      '</div><div class="wrap sh3__top"><div class="sh3__tt">' +
      head +
      '</div><ul class="sh-meta sh3__meta">' +
      meta +
      '</ul></div><div class="ring" id="' +
      (home ? "homeRing" : "ring") +
      '" role="group" aria-roledescription="carousel" aria-label="' +
      (c ? esc(c.n) + " products" : "Featured products") +
      '. Use the left and right arrow keys to turn the ring." tabindex="0"><div class="sr-plat" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      items
        .map(function (p) {
          var nm = pnames(p)[0],
            cu = CUT[nm] || { w: 1, h: 1 },
            a = cu.w / cu.h;
          return (
            '<a class="ri" href="#/p/' +
            p.id +
            '" tabindex="-1" draggable="false" aria-label="' +
            esc(p.n) +
            ", " +
            inr(p.p) +
            '" style="--asp:' +
            a.toFixed(4) +
            ";--hs:" +
            hsOf(a).toFixed(3) +
            ";--acc:" +
            accOf(nm) +
            ";--src:url(" +
            cutCss(nm) +
            ')"><img ' +
            (hxHold ? "data-src" : "src") +
            '="' +
            cutSrc(nm) +
            '" width="' +
            cu.w +
            '" height="' +
            cu.h +
            '" alt="" draggable="false" decoding="async"></a>'
          );
        })
        .join("") +
      '</div><div class="wrap sr-info"><div class="sr-t" aria-live="off" aria-atomic="true"></div><div class="sr-ctl"><button class="sr-arr prev" type="button" data-ring="-1" aria-label="Previous product">' +
      ico("arrow") +
      '</button><span class="sr-cnt" aria-hidden="true"><b>01</b> / ' +
      pad2(items.length - 1) +
      '</span><button class="sr-arr next" type="button" data-ring="1" aria-label="Next product">' +
      ico("arrow") +
      '</button></div><div class="sr-buy"></div></div>' +
      (c
        ? '<div class="wrap sh3__all"><a class="link" href="#/shop" data-jump="grid"><span>View all ' +
          P.length +
          " products</span>" +
          ico("arrow") +
          "</a></div>"
        : "") +
      "</section>"
    );
  }
  function onRingActive(i, r) {
    var p = byId[RING_CUR[i]],
      cat = catById[p.c[0]],
      t = $(".sr-t", r.host),
      first = !t.firstChild;
    ((t.innerHTML =
      '<p class="cat">' +
      esc(cat.n) +
      (p.mark && p.mark !== cat.n ? " · " + esc(p.mark) : "") +
      '</p><p class="nm"><a href="#/p/' +
      p.id +
      '">' +
      esc(p.n) +
      '</a></p><p class="ds">' +
      esc(p.d) +
      "</p>"),
      ($(".sr-buy", r.host).innerHTML =
        priceHTML(p) + '<a class="btn" href="#/p/' + p.id + '">View product ' + ico("arrow") + "</a>"),
      ($(".sr-cnt b", r.host).textContent = pad2(i)),
      !first && !reduce && (t.classList.remove("swap"), t.offsetWidth, t.classList.add("swap")));
  }
  function catHeadHTML(c) {
    return (
      '<section class="sh-cat"><div class="wrap sh-cat__g"><div class="sh-cat__t"><nav class="crumb" aria-label="Breadcrumb"><a href="#/shop">Shop</a><i>/</i><span aria-current="page">' +
      esc(c.n) +
      '</span></nav><h1 class="h1 sh-h1 sm" tabindex="-1">' +
      (c.t[0] ? esc(c.t[0]) + " " : "") +
      "<em>" +
      esc(c.t[1]) +
      '</em></h1><p class="lede">' +
      esc(c.l) +
      '</p></div><div class="sh-cat__s" aria-hidden="true" data-tilt>' +
      plate({ img: c.img, n: c.n }, !1, !1, "stg-wide") +
      "</div></div></section>"
    );
  }
  function buildShop() {
    shopEl.innerHTML =
      '<div id="shTop"></div><div id="fbarS"></div><div class="fbar" id="fbar"><div class="wrap fbar__in"><div class="chips" id="shChips" role="group" aria-label="Category"></div><button class="sortbtn" id="sortBtn" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="sheet">' +
      ico("sliders") +
      '<span>Sort</span></button></div></div><div class="wrap" id="shBody"><div class="rh"><p id="rcount" aria-live="polite"></p><button class="lnk" id="rclear" type="button" data-reset hidden>Clear filters</button></div><h2 class="sr">Products</h2><div class="pgrid" id="shGrid"></div><aside class="more"><p>Amino acids, wellness and accessories are on the official store.</p><a class="btn ghost" href="https://www.bigmusclesnutrition.com/" target="_blank" rel="noopener">Open the official store ' +
      ico("arrow") +
      '</a></aside></div><section class="cats" id="shCats" aria-label="Collections"><div class="wrap"><div class="cats__h"><div><p class="eyebrow">Collections</p><h2 class="sec-h">Shop by <em>collection.</em></h2></div></div><div class="cat-grid" id="shTiles">' +
      tilesHTML() +
      "</div></div></section>";
  }
  function filtered() {
    var key = {
      featured: function (p) {
        return p.i;
      },
      best: function (p) {
        return -(p.rv || 0);
      },
      plh: function (p) {
        return p.p;
      },
      phl: function (p) {
        return -p.p;
      },
      save: function (p) {
        return -p.pc;
      },
    }[S.sort];
    return P.filter(function (p) {
      return (S.cat === "all" || p.c.indexOf(S.cat) > -1) && (!S.stock || !p.so);
    }).sort(function (x, y) {
      return !!x.so != !!y.so ? (x.so ? 1 : -1) : key(x) - key(y) || x.i - y.i;
    });
  }
  function renderChips() {
    var host = $("#shChips");
    host.innerHTML = [["all", "All"]]
      .concat(
        CATS.map(function (c) {
          return [c.id, c.n];
        }),
      )
      .map(function (a) {
        return (
          '<button class="chip' +
          (a[0] === S.cat ? " on" : "") +
          '" type="button" data-cat="' +
          a[0] +
          '" aria-pressed="' +
          (a[0] === S.cat) +
          '">' +
          esc(a[1]) +
          " <small>" +
          (a[0] === "all" ? P.length : count(a[0])) +
          "</small></button>"
        );
      })
      .join("");
    var on = $(".chip.on", host);
    on && (host.scrollLeft = Math.max(0, on.offsetLeft - 24));
  }
  function renderGrid() {
    var a = filtered(),
      c = S.cat === "all" ? null : catById[S.cat];
    (($("#shGrid").innerHTML = a.length
      ? a.map(card).join("")
      : '<div class="empty"><p>Nothing matches these filters.</p><button class="btn" type="button" data-reset>Show everything</button></div>'),
      ($("#rcount").innerHTML =
        "<b>" +
        a.length +
        "</b> " +
        (a.length === 1 ? "product" : "products") +
        (c ? " · " + esc(c.n) : "") +
        (S.stock ? " · In stock" : "")),
      ($("#rclear").hidden = !(S.stock || S.sort !== "featured")));
    var sn = $("#sheetN");
    sn && (sn.textContent = a.length);
    var sb = $("#sortBtn span");
    (sb &&
      (sb.textContent =
        S.sort === "featured" && !S.stock
          ? "Sort"
          : "Sort · " +
            SORTS.filter(function (s) {
              return s[0] === S.sort;
            })[0][1]),
      $$('#sheet input[name="sort"]').forEach(function (r) {
        r.checked = r.value === S.sort;
      }));
    var so = $("#stockOnly");
    (so && (so.checked = S.stock), fxScan($("#shGrid")), markExt($("#shGrid")));
  }
  function renderShop(cat) {
    S.cat = cat === "all" || catById[cat] ? cat : "all";
    var c = catById[S.cat];
    (ring && (ring.destroy(), (ring = null)),
      (RING_CUR = S.cat === "all" ? RING_IDS : catIds(S.cat)),
      ($("#shTop").innerHTML = heroHTML(!1, RING_CUR, S.cat === "all" ? null : c)));
    var host = $("#showroom");
    ring = new Ring(host, onRingActive);
    var live = $(".sr-t", host);
    (host.addEventListener("focusin", function () {
      live.setAttribute("aria-live", "polite");
    }),
      host.addEventListener("focusout", function () {
        live.setAttribute("aria-live", "off");
      }),
      ($("#shCats").hidden = S.cat !== "all"),
      renderChips(),
      renderGrid(),
      fxScan($("#shTop")));
  }
  var sheet = D.createElement("div");
  ((sheet.className = "sheet"),
    (sheet.id = "sheet"),
    sheet.setAttribute("role", "dialog"),
    sheet.setAttribute("aria-label", "Sort and filter"),
    sheet.setAttribute("aria-hidden", "true"),
    (sheet.innerHTML =
      '<div class="sheet__h"><h2>Sort &amp; filter</h2><button class="x" type="button" data-sheet-x aria-label="Close">' +
      ico("x") +
      '</button></div><div class="opts" role="radiogroup" aria-label="Sort by">' +
      SORTS.map(function (s) {
        return (
          '<label class="opt"><input type="radio" name="sort" value="' +
          s[0] +
          '"><span>' +
          s[1] +
          "</span></label>"
        );
      }).join("") +
      '</div><label class="sw"><input type="checkbox" id="stockOnly"><span class="trk" aria-hidden="true"></span><span>In stock only</span></label><button class="btn" type="button" data-sheet-x>Show <span id="sheetN">0</span> products</button>'),
    D.body.appendChild(sheet));
  function openSheet() {
    (closeAll(!0), sheet.classList.add("on"), sheet.setAttribute("aria-hidden", "false"), syncScrim());
    var sb = $("#sortBtn");
    (sb && sb.setAttribute("aria-expanded", "true"),
      setTimeout(function () {
        var r = $('input[name="sort"]:checked', sheet);
        r && r.focus();
      }, 60));
  }
  function closeSheet(quiet) {
    if (sheet.classList.contains("on")) {
      (sheet.classList.remove("on"), sheet.setAttribute("aria-hidden", "true"), syncScrim());
      var sb = $("#sortBtn");
      sb && (sb.setAttribute("aria-expanded", "false"), quiet || sb.focus());
    }
  }

  // Product detail page and flavour selection
  var pdp = { id: "", opt: "", q: 1 };
  function firstOpt(p) {
    return (
      (p.fl &&
        p.fl.filter(function (f) {
          return !(p.flx && p.flx.indexOf(f) > -1);
        })[0]) ||
      ""
    );
  }
  function flSlug(f) {
    return flKey(f).replace(/ /g, "-");
  }
  function isOut(p, f) {
    return !!(p.so || (p.flx && f && p.flx.indexOf(f) > -1));
  }
  function isPlain(f) {
    return flKey(f) === "unflavoured";
  }
  function optFromSlug(p, w) {
    if (!p.fl || !w) return "";
    w = flSlug(String(w).replace(/[-_+]+/g, " "));
    for (var i = 0; i < p.fl.length; i++) if (flSlug(p.fl[i]) === w) return p.fl[i];
    return "";
  }
  function qry(s) {
    var o = {};
    return (
      s &&
        s.split("&").forEach(function (kv) {
          var i = kv.indexOf("="),
            k = i < 0 ? kv : kv.slice(0, i),
            v = i < 0 ? "" : kv.slice(i + 1);
          try {
            o[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, " "));
          } catch {}
        }),
      o
    );
  }
  function pdStage(p) {
    var arr = pnames(p);
    return (
      '<div class="pf stg-' + arr.length + '"><span class="pf__t">' + cutsHTML(p, !0, !0) + "</span></div>"
    );
  }
  var fxOn = !1,
    tone = null,
    LMIN = 0.34,
    LMAX = 0.5,
    CMAX = 0.13,
    cs0 = getComputedStyle(root),
    cssN = function (n, d) {
      var v = parseFloat(cs0.getPropertyValue(n));
      return isFinite(v) ? v : d;
    },
    WAVE = cssN("--wave-ms", 750),
    EDGE = cssN("--edge", 9),
    EASE = (cs0.getPropertyValue("--wave-ease").match(/[\d.]+/g) || []).map(Number);
  EASE.length !== 4 && (EASE = [0.45, 0.05, 0.2, 1]);
  function flKey(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/creme/g, "cream")
      .replace(/unflavored/g, "unflavoured")
      .replace(/[^a-z0-9 ]+/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function flCol(p, f) {
    var c = f ? FLC[flKey(f)] : null;
    if ((c || (c = PCOL[p.id]), !c)) {
      var a = (CUT[pnames(p)[0]] || {}).a || "#d9b872";
      c = [a, a];
    }
    return c;
  }
  function hexRGB(h) {
    var v = parseInt(h.slice(1), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }
  function toHSL(c) {
    var r = c[0] / 255,
      g = c[1] / 255,
      b = c[2] / 255,
      mx = Math.max(r, g, b),
      mn = Math.min(r, g, b),
      l = (mx + mn) / 2,
      d = mx - mn,
      h = 0,
      s = 0;
    return (
      d &&
        ((s = d / (1 - Math.abs(2 * l - 1))),
        (h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4),
        (h *= 60)),
      [h, s, l]
    );
  }
  function fromHSL(h, s, l) {
    var a = s * Math.min(l, 1 - l),
      f = function (n) {
        var k = (n + h / 30) % 12;
        return Math.round((l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255);
      };
    return [f(0), f(8), f(4)];
  }
  function relLum(c) {
    var f = function (v) {
      return ((v /= 255), v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    };
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  }
  function contrast(a, b) {
    var x = relLum(a),
      y = relLum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function toOK(c) {
    var f = function (v) {
        return ((v /= 255), v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
      },
      r = f(c[0]),
      g = f(c[1]),
      b = f(c[2]),
      l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b),
      m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b),
      q = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b),
      L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * q,
      A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * q,
      B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * q;
    return [L, Math.sqrt(A * A + B * B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
  }
  function fromOK(L, C, h) {
    for (var rgb, k = 0; ; ) {
      var A = C * Math.cos((h * Math.PI) / 180),
        B = C * Math.sin((h * Math.PI) / 180),
        l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3),
        m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3),
        q = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3);
      if (
        ((rgb = [
          4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * q,
          -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * q,
          -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * q,
        ]),
        (rgb[0] >= -5e-4 &&
          rgb[0] <= 1.0005 &&
          rgb[1] >= -5e-4 &&
          rgb[1] <= 1.0005 &&
          rgb[2] >= -5e-4 &&
          rgb[2] <= 1.0005) ||
          C <= 0 ||
          k++ > 80)
      )
        break;
      C -= 0.002;
    }
    return rgb.map(function (v) {
      return (
        (v = clamp(v, 0, 1)),
        Math.floor(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055) + 0.5)
      );
    });
  }
  function flatTone(hex) {
    for (
      var o = toOK(hexRGB(hex)),
        L = clamp(o[0], LMIN, LMAX),
        C = Math.min(o[1], CMAX),
        c = fromOK(L, C, o[2]),
        n = 0,
        hs = toHSL(c),
        ts = clamp(hs[1] * 0.75, 0.15, 0.6),
        fg,
        soft;
      (fg = fromHSL(hs[0], ts, 0.94)),
        (soft = [0, 1, 2].map(function (k) {
          return fg[k] * 0.86 + c[k] * 0.14;
        })),
        !((contrast(c, fg) >= 4.8 && contrast(c, soft) >= 4.55) || n++ > 90);

    )
      ((L -= 0.005), (c = fromOK(L, C, o[2])));
    return { bg: c, fg };
  }
  function setNums(names, c) {
    for (var i = 0; i < 3; i++) root.style.setProperty(names[i], c[i]);
  }
  var themeT = 0;
  function setTheme(c, wait) {
    var m = $('meta[name="theme-color"]');
    if (m) {
      clearTimeout(themeT);
      var put = function () {
        m.setAttribute("content", c ? "rgb(" + c.join(",") + ")" : "#ffffff");
      };
      wait ? (themeT = setTimeout(put, wait)) : put();
    }
  }
  var PLAIN = { bg: [255, 255, 255], fg: [11, 11, 12], light: !0 };
  function paintPD(p, opt, cut, wait) {
    var t = isPlain(opt) ? PLAIN : flatTone(flCol(p, opt)[0]),
      instant = cut || !tone;
    (instant && root.classList.add("notx"),
      setNums(["--pr", "--pg", "--pb"], t.bg),
      setNums(["--tr", "--tg", "--tb"], t.fg),
      root.classList.toggle("pd-light", !!t.light),
      instant && (root.offsetWidth, root.classList.remove("notx")),
      (tone = t),
      (fxOn = !0),
      mtPaint(p, opt, t, instant),
      setTheme(t.bg, wait));
  }
  function unpaintPD() {
    fxOn && ((fxOn = !1), (tone = null), root.classList.remove("pd-light"), setTheme(null));
  }
  var RISE = 200,
    nameAn = null;
  function bez(x1, y1, x2, y2, y) {
    var lo = 0,
      hi = 1,
      s = 0.5,
      a,
      i;
    for (i = 0; i < 28; i++)
      ((s = (lo + hi) / 2),
        (a = 1 - s),
        3 * a * a * s * y1 + 3 * a * s * s * y2 + s * s * s < y ? (lo = s) : (hi = s));
    return ((a = 1 - s), 3 * a * a * s * x1 + 3 * a * s * s * x2 + s * s * s);
  }
  function frontDelay(el) {
    var r = el.getBoundingClientRect(),
      vw = root.clientWidth || W.innerWidth,
      vh = W.innerHeight,
      t = clamp(1 - (r.left + r.width / 2 + (r.top + r.height / 2)) / (vw + vh), 0, 1);
    return Math.round(
      WAVE * bez(EASE[0], EASE[1], EASE[2], EASE[3], clamp((t * 100 + EDGE / 2) / (101 + EDGE), 0, 1)),
    );
  }
  function waveClock() {
    try {
      var a = root.getAnimations({ subtree: !0 }),
        i;
      for (i = 0; i < a.length; i++) if (a[i].animationName === "pf-wave") return a[i].currentTime || 0;
    } catch {}
    return 0;
  }
  function nameRise(atFront) {
    var el = $("#flName");
    !el ||
      reduce ||
      !el.animate ||
      (nameAn && nameAn.cancel(),
      (nameAn = el.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: RISE,
          delay: atFront ? Math.max(0, frontDelay(el) - waveClock()) : 0,
          easing: "cubic-bezier(.2,.7,.2,1)",
          fill: "backwards",
        },
      )));
  }
  var wave = null,
    shown = "";
  function setName(opt, animate) {
    var fc = flCol(byId[pdp.id], opt),
      fn = $("#flName");
    fn &&
      ((fn.textContent = opt + (isOut(byId[pdp.id], opt) ? " · Sold out" : "")),
      fn.style.setProperty("--a", hexRGB(fc[0]).join(",")),
      fn.style.setProperty("--b", hexRGB(fc[1]).join(",")),
      animate && nameRise(!1));
  }
  function showFlavour(opt, carried) {
    (paintPD(byId[pdp.id], opt, carried, carried ? Math.round(WAVE * 0.6) : 0), (shown = opt));
  }
  function chipAt(x, y) {
    var l = $$(".pill:not([disabled])", pdpEl),
      i,
      r;
    for (i = 0; i < l.length; i++)
      if (((r = l[i].getBoundingClientRect()), x >= r.left && x <= r.right && y >= r.top && y <= r.bottom))
        return l[i];
    return null;
  }
  var waveQ = !1;
  function queueWave() {
    waveQ ||
      ((waveQ = !0),
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          ((waveQ = !1), view === "pdp" && tone && !wave && pdp.opt !== shown && runWave());
        });
      }));
  }
  function runWave() {
    var tr = null,
      pf = $(".pf", pdpEl);
    (root.classList.add("vt-wipe"), pf && (pf.style.viewTransitionName = ""));
    try {
      tr = D.startViewTransition(function () {
        showFlavour(pdp.opt, !0);
      });
    } catch {
      tr = null;
    }
    if (!tr) {
      (root.classList.remove("vt-wipe"), showFlavour(pdp.opt, !1), nameRise(!1));
      return;
    }
    ((wave = tr),
      tr.ready.then(
        function () {
          nameRise(!0);
        },
        function () {},
      ));
    var done = function () {
      (wave === tr && (wave = null), root.classList.remove("vt-wipe"));
      var pf2 = $(".pf", pdpEl);
      (pf2 && view === "pdp" && !$("[data-vt]") && (pf2.style.viewTransitionName = "pimg"),
        view === "pdp" && tone && pdp.opt !== shown && runWave());
    };
    (tr.finished.then(done, done),
      tr.ready.catch(function () {}),
      tr.updateCallbackDone.catch(function () {}));
  }
  function buyHTML(p) {
    if (isOut(p, pdp.opt)) {
      var alt = p.fl
        ? p.fl.filter(function (f) {
            return !isOut(p, f);
          })[0]
        : "";
      return (
        '<div class="buyrow out" id="buyrow"><p class="soldnote">' +
        (p.so ? "Sold out right now." : "Sold out in this flavour.") +
        "</p>" +
        (alt
          ? '<button class="lnk notif" type="button" data-notify>Notify me</button><button class="btn buy" type="button" data-opt="' +
            esc(alt) +
            '">Switch to ' +
            esc(alt) +
            "</button>"
          : '<button class="btn buy" type="button" data-notify>Notify me</button>') +
        "</div>"
      );
    }
    return (
      '<div class="buyrow" id="buyrow"><div class="qtyb" role="group" aria-label="Quantity"><button type="button" data-pq="-1" aria-label="One less">−</button><output id="pqv">' +
      pdp.q +
      '</output><button type="button" data-pq="1" aria-label="One more">+</button></div><button class="btn ghost add" type="button" data-padd>Add to bag</button><button class="btn buy" type="button" data-pbuy>Buy now ' +
      ico("arrow") +
      "</button></div>"
    );
  }
  function assureHTML(p) {
    var row = function (ic, b, t, attrs, tag) {
      return (
        "<li><" +
        tag +
        " " +
        attrs +
        ">" +
        ico(ic) +
        "<span><b>" +
        b +
        "</b>" +
        t +
        "</span></" +
        tag +
        "></li>"
      );
    };
    return (
      '<ul class="assure" aria-label="Before you buy">' +
      row("truck", "Dispatch in 24–48 hours", "On normal working days.", 'class="as"', "div") +
      row(
        "box",
        "Packs cannot be returned",
        "Damaged or wrong? Tell us within 24 hours.",
        'class="as as--b" type="button" data-scroll="#dlvT"',
        "button",
      ) +
      row(
        "shield",
        "Lab-tested batches",
        "Read the reports.",
        'class="as as--b" href="https://www.bigmusclesnutrition.com/pages/lab-reports" target="_blank" rel="noopener"',
        "a",
      ) +
      row(
        "scan",
        "Authenticate your pack",
        "Check it on the official page.",
        'class="as as--b" href="https://www.bigmusclesnutrition.com/pages/authenticate-products" target="_blank" rel="noopener"',
        "a",
      ) +
      "</ul>"
    );
  }
  function perServHTML(p) {
    if (!p.rows || p.stack) return "";
    var sv2 = 0,
      pr = "";
    if (
      (p.rows.forEach(function (r) {
        (r[0] === "Servings" && (sv2 = parseFloat(r[1])), r[0] === "Protein" && (pr = r[1]));
      }),
      !(sv2 > 0))
    ) {
      var spm = /^(\d+) (?:servings|scoops) in /.exec((INFO[p.id] || {}).sp || "");
      spm && (sv2 = +spm[1]);
    }
    return !(sv2 > 0) || !(p.p > 0)
      ? ""
      : '<p class="pb__s"><b>' +
          inr(p.p / sv2) +
          "</b> a serving" +
          (pr ? " · " + esc(pr) + " protein a serving" : "") +
          "</p>";
  }
  function sbHTML(p) {
    var out = isOut(p, pdp.opt),
      c = p.fl && pdp.opt ? flCol(p, pdp.opt) : null,
      fl = c
        ? '<button class="sbar__f" type="button" data-scroll=".opt-h" aria-label="Flavour: ' +
          esc(pdp.opt) +
          (out ? ", sold out" : "") +
          '. Choose another"><i class="fsw" style="--a:' +
          hexRGB(c[0]) +
          ";--b:" +
          hexRGB(c[1]) +
          '"></i><span>' +
          (out ? "Sold out · " : "") +
          esc(pdp.opt) +
          "</span>" +
          ico("down") +
          "</button>"
        : "",
      price =
        '<div class="sbar__p"><b>' +
        inr(p.p) +
        "</b>" +
        (p.m > p.p ? "<s>" + inr(p.m) + "</s>" : "") +
        "</div>",
      alt =
        out && p.fl
          ? p.fl.filter(function (f) {
              return !isOut(p, f);
            })[0]
          : "",
      acts = out
        ? '<div class="sbar__a">' +
          (alt
            ? '<button class="btn" type="button" data-opt="' +
              esc(alt) +
              '" aria-label="Switch to ' +
              esc(alt) +
              '"><span class="sbar__m">Switch flavour</span><span class="sbar__d">Switch to ' +
              esc(alt) +
              "</span></button>"
            : '<button class="btn" type="button" data-notify>Notify me</button>') +
          "</div>"
        : '<div class="sbar__a"><button class="btn sbar__m" type="button" data-padd>Add to bag</button><button class="btn ghost sbar__d" type="button" data-padd>Add to bag</button><button class="btn sbar__d" type="button" data-pbuy>Buy now ' +
          ico("arrow") +
          "</button></div>";
    return '<div class="sbar__in"><div class="sbar__t">' + price + fl + "</div>" + acts + "</div>";
  }
  function refreshBuy() {
    var p = byId[pdp.id],
      slot = $("#buyslot", pdpEl),
      sb = $("#sbar");
    (slot && (slot.innerHTML = buyHTML(p)), sb && (sb.innerHTML = sbHTML(p)));
  }
  function syncURL() {
    var p = byId[pdp.id];
    if (!(!p || !p.fl || !pdp.opt)) {
      var h = "#/p/" + p.id + "?flavour=" + flSlug(pdp.opt);
      if (location.hash !== h)
        try {
          history.replaceState(null, "", h);
        } catch {}
    }
  }
  function sizeHTML(p) {
    if (p.stack) {
      var parts = STACKS[p.id] || [],
        sum = parts.reduce(function (t, c) {
          return t + byId[c[0]].p;
        }, 0);
      return (
        '<div class="opt-h szrow"><span>In this order</span><b>' +
        parts.length +
        ' products</b></div><ul class="stk">' +
        parts
          .map(function (c) {
            var q = byId[c[0]];
            return (
              '<li><a href="#/p/' +
              q.id +
              '"><span><b>' +
              esc(q.n) +
              "</b><small>" +
              esc(c[1]) +
              " · " +
              esc(c[2]) +
              "</small></span><i>" +
              inr(q.p) +
              "</i></a></li>"
            );
          })
          .join("") +
        '</ul><p class="sznote">Bought separately: ' +
        inr(sum) +
        ". This stack: " +
        inr(p.p) +
        ".</p>"
      );
    }
    var f = INFO[p.id] || {},
      z = f.sz || (p.pack ? { now: p.pack, all: [p.pack] } : null);
    if (!z) return "";
    var more = z.now
      ? z.all.filter(function (x) {
          return x !== z.now;
        })
      : [];
    return (
      '<div class="opt-h szrow"><span>' +
      (z.now ? "Size" : "Sizes") +
      "</span><b>" +
      esc(z.now || z.all.join(" · ")) +
      "</b></div>" +
      (more.length || z.nt
        ? '<p class="sznote">' +
          (more.length
            ? "Also made in " +
              esc(more.join(", ")) +
              ': find it on the <a class="lnk" href="https://www.bigmusclesnutrition.com/products/' +
              p.off +
              '" target="_blank" rel="noopener">official store</a>. '
            : "") +
          (z.nt ? esc(z.nt) : "") +
          "</p>"
        : "")
    );
  }
  function fKey(l) {
    return (
      (l = String(l).toLowerCase()),
      /eaa/.test(l)
        ? "eaa"
        : /bcaa/.test(l)
          ? "bcaa"
          : /sugar/.test(l)
            ? "sugar"
            : /protein/.test(l)
              ? "protein"
              : /creatine/.test(l)
                ? "creatine"
                : /glutamine/.test(l)
                  ? "glutamine"
                  : /serving/.test(l)
                    ? "servings"
                    : l
    );
  }
  function nfHTML(p, f, x) {
    var supp = f.k === "s",
      title = supp ? "Supplement facts" : "Nutrition facts",
      rows = f.r || [],
      front = !1,
      h;
    if (
      (!rows.length && p.rows && ((rows = p.rows), (front = !0)),
      (h =
        '<section class="nf" id="nutr' +
        x +
        '" aria-labelledby="nfT' +
        x +
        '"><h3 id="nfT' +
        x +
        '">' +
        title +
        '</h3><div class="r8"></div>'),
      f.sv && (h += '<p class="nf__s"><span>Serving size</span><b>' + esc(f.sv) + "</b></p>"),
      f.sp && (h += '<p class="nf__s"><span>Servings per pack</span><b>' + esc(f.sp) + "</b></p>"),
      rows.length
        ? ((h +=
            '<table class="nf__t"><caption class="sr">' +
            title +
            " for " +
            esc(p.n) +
            '</caption><thead><tr><th scope="col">' +
            esc(front ? "On the front of the pack" : f.per || "Per serving") +
            '</th><th scope="col"><span class="sr">Amount</span></th></tr></thead><tbody>' +
            rows
              .map(function (r) {
                return '<tr><th scope="row">' + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>";
              })
              .join("") +
            "</tbody></table>"),
          front &&
            (h +=
              '<p class="nf__n">The official page does not print a full ' +
              (supp ? "supplement" : "nutrition") +
              " panel for this product. These are the claims on the front of the pack.</p>"))
        : (h +=
            '<p class="nf__n nf__none">The official page does not print a ' +
            (supp ? "supplement" : "nutrition") +
            " panel for this product. The full panel is on the back of the real pack.</p>"),
      f.rn && (h += '<p class="nf__n">' + esc(f.rn) + "</p>"),
      !front && p.rows)
    ) {
      var have = {};
      (rows.forEach(function (r) {
        have[fKey(r[0])] = 1;
      }),
        f.sp && (have.servings = 1));
      var extra = p.rows.filter(function (r) {
        return !have[fKey(r[0])];
      });
      extra.length &&
        (h +=
          '<div class="nf__f"><h4>Also on the front of the pack</h4><ul>' +
          extra
            .map(function (r) {
              return "<li><span>" + esc(r[0]) + "</span><b>" + esc(r[1]) + "</b></li>";
            })
            .join("") +
          "</ul></div>");
    }
    return h + "</section>";
  }
  function ingHTML(f, x) {
    var h =
      '<section class="ing" id="ingr' +
      x +
      '" aria-labelledby="ingT' +
      x +
      '"><h3 id="ingT' +
      x +
      '">Ingredients</h3>';
    return (
      f.ing
        ? (h += "<p>" + esc(f.ing) + "</p>" + (f.ingn ? '<p class="note">' + esc(f.ingn) + "</p>" : ""))
        : f.oth
          ? (h +=
              "<p>The active ingredients and their amounts are in the supplement facts.</p><p><b>Other ingredients.</b> " +
              esc(f.oth) +
              "</p>")
          : (h +=
              '<p class="note">The official page does not print an ingredient list for this product. It is on the back of the real pack.</p>'),
      h + "</section>"
    );
  }
  function algHTML(f, x) {
    var h =
      '<section class="alg" id="alg' +
      x +
      '" aria-labelledby="algT' +
      x +
      '"><h3 id="algT' +
      x +
      '">Allergen information</h3>';
    return (
      f.al
        ? (h +=
            '<p class="alg__s">' +
            esc(f.al) +
            '</p><p class="note">As printed on the official product page.</p>')
        : (h +=
            "<p>The official page does not print an allergen statement." +
            (f.milk ? " The ingredients include whey or milk, which come from milk." : "") +
            '</p><p class="note">If you have an allergy, check the allergen line on the pack before you buy.</p>'),
      f.free && (h += "<p>" + esc(f.free) + "</p>"),
      h + "</section>"
    );
  }
  function howHTML(f, x) {
    return f.how
      ? '<section class="how" id="how' +
          x +
          '" aria-labelledby="howT' +
          x +
          '"><h3 id="howT' +
          x +
          '">How to take it</h3><ol>' +
          f.how
            .map(function (t) {
              return "<li>" + esc(t) + "</li>";
            })
            .join("") +
          "</ol>" +
          (f.warn ? '<p class="note"><b>Who should skip it.</b> ' + esc(f.warn) + "</p>" : "") +
          "</section>"
      : "";
  }
  function faqItems(p, comps) {
    var out = [],
      f = comps[0].f;
    if (p.stack) {
      var sum = comps.reduce(function (t, c) {
        return t + c.q.p;
      }, 0);
      (out.push([
        "What is in this stack?",
        "Two products in one order: " +
          comps
            .map(function (c) {
              return c.q.n + " (" + c.fl + ", " + c.sz + ")";
            })
            .join(" and ") +
          ".",
      ]),
        out.push([
          "Is it cheaper than buying them separately?",
          "Bought separately the two cost " + inr(sum) + ". This stack costs " + inr(p.p) + ".",
        ]));
    } else {
      ((f.faq || []).forEach(function (q) {
        out.push(q);
      }),
        f.sv &&
          f.r &&
          f.r.length &&
          out.push([
            "What is in one serving?",
            "One serving is " +
              f.sv +
              ". " +
              f.r
                .slice(0, 4)
                .map(function (r) {
                  return r[0] + " " + r[1];
                })
                .join(", ") +
              ".",
          ]),
        f.how && out.push(["How do I take it?", f.how.join(" ")]));
      var bits = [],
        z = f.sz;
      if (p.fl) {
        var gone = p.fl.filter(function (x) {
          return isOut(p, x);
        });
        bits.push(
          "Flavours: " +
            p.fl.join(", ") +
            "." +
            (gone.length ? " Sold out right now: " + gone.join(", ") + "." : ""),
        );
      } else p.so && bits.push("Sold out right now.");
      (z &&
        z.all &&
        bits.push("Sizes on the official store: " + z.all.join(", ") + "." + (z.nt ? " " + z.nt : "")),
        bits.length &&
          out.push([
            p.fl && z
              ? "Which sizes and flavours does it come in?"
              : p.fl
                ? "Which flavours does it come in?"
                : "Which sizes does it come in?",
            bits.join(" "),
          ]),
        f.test && out.push(["Is it lab tested?", f.test]));
    }
    return (out.push(["Who makes it?", MAKER]), out);
  }
  function infoHTML(p) {
    var comps = p.stack
        ? (STACKS[p.id] || []).map(function (c) {
            return { q: byId[c[0]], f: INFO[c[0]] || {}, fl: c[1], sz: c[2] };
          })
        : [{ q: p, f: INFO[p.id] || {} }],
      multi = comps.length > 1,
      nav = [],
      body = "";
    return (
      comps.forEach(function (c, i) {
        var x = multi ? "-" + (i + 1) : "";
        (multi &&
          ((body +=
            '<h3 class="pinfo__c" id="comp' +
            x +
            '">' +
            esc(c.q.n) +
            "<small>" +
            esc(c.fl) +
            " · " +
            esc(c.sz) +
            "</small></h3>"),
          nav.push([c.q.n, "#comp" + x])),
          (body +=
            '<div class="pinfo__g">' +
            nfHTML(c.q, c.f, x) +
            '<div class="pinfo__r">' +
            ingHTML(c.f, x) +
            algHTML(c.f, x) +
            howHTML(c.f, x) +
            "</div></div>"),
          multi ||
            (nav.push(["Facts", "#nutr"], ["Ingredients", "#ingr"], ["Allergens", "#alg"]),
            c.f.how && nav.push(["How to take", "#how"])));
      }),
      nav.push(["Questions", "#faq"]),
      '<section class="pinfo" id="info" aria-labelledby="infoT"><div class="pinfo__sheet"><header class="pinfo__h"><div><p class="eyebrow">Product information</p><h2 class="sec-h" id="infoT">What is <em>inside.</em></h2></div><nav class="pinfo__n" aria-label="Jump to">' +
        nav
          .map(function (n) {
            return '<button type="button" data-scroll="' + n[1] + '">' + esc(n[0]) + "</button>";
          })
          .join("") +
        "</nav></header>" +
        body +
        '<section class="faq" id="faq" aria-labelledby="faqT"><h3 id="faqT">Questions</h3><div class="faq__l">' +
        faqItems(p, comps)
          .map(function (q) {
            return (
              '<details class="q"><summary><span>' +
              esc(q[0]) +
              '</span><i class="pm" aria-hidden="true"></i></summary><div class="a"><p>' +
              esc(q[1]) +
              "</p></div></details>"
            );
          })
          .join("") +
        '</div></section><footer class="pinfo__f"><p>' +
        esc(MAKER) +
        "</p><p>Read from the official product pages on 16 Nov 2026. " +
        esc(NOTE) +
        (p.note ? " " + esc(p.note) : "") +
        "</p></footer></div></section>"
    );
  }
  function renderPDP(p, want) {
    pdp = { id: p.id, opt: optFromSlug(p, want) || firstOpt(p), q: 1 };
    var cat = catById[p.c[0]],
      save = p.m > p.p ? p.m - p.p : 0,
      h = "";
    if (
      ((h +=
        '<div class="wrap"><nav class="crumb" aria-label="Breadcrumb"><a href="#/shop">Shop</a><i>/</i><a href="#/shop/' +
        cat.id +
        '">' +
        esc(cat.n) +
        '</a><i>/</i><span aria-current="page">' +
        esc(p.n) +
        '</span></nav><div class="pp">'),
      (h +=
        '<div class="pp__g"><div class="plw">' +
        mtHTML() +
        badgeHTML(p) +
        pdStage(p) +
        '</div></div><div class="pp__i">'),
      (h +=
        '<p class="eyebrow">' +
        esc(cat.n) +
        (p.mark && p.mark !== cat.n ? " · " + esc(p.mark) : "") +
        '</p><h1 tabindex="-1">' +
        esc(p.n) +
        "</h1>"),
      (h += '<p class="pp__d">' + esc(p.d) + "</p>"),
      p.rv &&
        (h +=
          '<button class="rate pp__rate" type="button" data-scroll="#reviews">' +
          stars(p.avg || p.r) +
          "<span>" +
          num(p.rv) +
          " reviews</span></button>"),
      (h +=
        '<div class="pb"><div class="pb__p"><b>' +
        inr(p.p) +
        "</b>" +
        (p.m > p.p ? "<s>" + inr(p.m) + "</s>" : "") +
        (save ? '<i class="save">Save ' + inr(save) + (p.pc >= 5 ? " · " + p.pc + "%" : "") + "</i>" : "") +
        '</div><p class="pb__t">Inclusive of all taxes. Shipping is calculated at checkout.</p>' +
        perServHTML(p) +
        "</div>"),
      p.emi && (h += '<p class="emi">' + ico("card") + "<span>" + esc(p.emi) + "</span></p>"),
      p.fl)
    ) {
      var c0 = flCol(p, pdp.opt);
      h +=
        '<div class="opt-h"><span id="flLbl">Flavour</span><b id="flName" style="--a:' +
        hexRGB(c0[0]) +
        ";--b:" +
        hexRGB(c0[1]) +
        '">' +
        esc(pdp.opt) +
        (isOut(p, pdp.opt) ? " · Sold out" : "") +
        '</b></div><div class="pills" role="radiogroup" aria-labelledby="flLbl">' +
        p.fl
          .filter(function (f) {
            return !isOut(p, f);
          })
          .concat(
            p.fl.filter(function (f) {
              return isOut(p, f);
            }),
          )
          .map(function (f) {
            var out = isOut(p, f),
              c = flCol(p, f);
            return (
              '<button class="pill' +
              (out ? " out" : "") +
              '" type="button" role="radio" data-opt="' +
              esc(f) +
              '" aria-checked="' +
              (f === pdp.opt) +
              '" style="--a:' +
              hexRGB(c[0]) +
              ";--b:" +
              hexRGB(c[1]) +
              '"' +
              (out ? ' aria-label="' + esc(f) + ', sold out"' : "") +
              '><i class="fsw" aria-hidden="true"></i><span class="pn"><span class="nm">' +
              esc(f) +
              "</span>" +
              (out ? "<em>Notify me</em>" : "") +
              "</span>" +
              ico("check", "ck") +
              "</button>"
            );
          })
          .join("") +
        "</div>";
    }
    if (
      ((h += sizeHTML(p)),
      (h += '<div id="buyslot">' + buyHTML(p) + "</div>"),
      (h += assureHTML(p)),
      (h += '<p class="pp__l">' + esc(p.lead) + "</p>"),
      (h +=
        '<section class="dlv" aria-labelledby="dlvT"><h2 class="dlv__h" id="dlvT">Delivery and returns</h2><details class="q"><summary><span>Delivery</span><i class="pm" aria-hidden="true"></i></summary><div class="a"><p>We try to dispatch every order within 24 to 48 hours on normal working days, and aim to dispatch all orders within 3 to 5 days of the order date. Nothing is sent on Sundays or holidays. Orders travel with Blue Dart, Amazon ATS, Ecom Express, Xpressbees or Delhivery.</p></div></details><details class="q"><summary><span>Returns and damaged packs</span><i class="pm" aria-hidden="true"></i></summary><div class="a"><p>Supplements cannot be returned, because of their hygiene, health and consumable nature. If a pack arrives damaged, tampered with or wrong, email support within 24 hours of delivery with an unboxing video, photos of the product and its packaging, the invoice and the batch number. Expect a reply within 48 to 72 hours.</p></div></details><details class="q"><summary><span>Cancelling an order</span><i class="pm" aria-hidden="true"></i></summary><div class="a"><p>An order can be cancelled only before it is dispatched, and a valid reason is needed. Once it has been dispatched it cannot be cancelled.</p></div></details><details class="q"><summary><span>Talk to the team</span><i class="pm" aria-hidden="true"></i></summary><div class="a"><p>Call <a class="lnk" href="tel:+918882200500">+91 8882 200 500</a>, message on <a class="lnk" href="https://wa.me/919289914511" target="_blank" rel="noopener">WhatsApp</a>, or email <a class="lnk" href="mailto:support@bigmusclesnutrition.com">support@bigmusclesnutrition.com</a> about an order.</p></div></details><p class="dlv__n">Delivery, returns and support are handled by the official BigMuscles Nutrition store. Full text: <a class="lnk" href="https://www.bigmusclesnutrition.com/pages/delivery-policy" target="_blank" rel="noopener">delivery policy</a> and <a class="lnk" href="https://www.bigmusclesnutrition.com/pages/return-and-refunds" target="_blank" rel="noopener">returns and refunds</a>.</p></section>'),
      p.lab &&
        (h +=
          '<section class="lab" aria-label="Lab tests"><b>' +
          p.lab +
          "</b><div><h2>Tests passed</h2><p>Every batch of Premium Gold Whey is tested through " +
          p.lab +
          ' third-party tests.</p></div><a class="lnk" href="https://www.bigmusclesnutrition.com/pages/lab-reports" target="_blank" rel="noopener">View test results</a></section>'),
      p.rv)
    ) {
      var bars = "";
      if (p.dist) {
        var tot = p.dist.reduce(function (a, b) {
          return a + b;
        }, 0);
        bars =
          '<ul class="bars">' +
          p.dist
            .map(function (n, i) {
              return (
                "<li><span>" +
                (5 - i) +
                '</span><i><u style="width:' +
                ((n / tot) * 100).toFixed(1) +
                '%"></u></i><em>' +
                num(n) +
                "</em></li>"
              );
            })
            .join("") +
          "</ul>";
      }
      h +=
        '<section class="rev" id="reviews"><h2>Reviews</h2><div class="rev__top">' +
        (p.avg ? "<b>" + p.avg + "</b>" : "") +
        stars(p.avg || p.r) +
        "<span>" +
        num(p.rv) +
        " reviews</span></div>" +
        bars +
        '<a class="lnk" href="https://www.bigmusclesnutrition.com/products/' +
        p.off +
        '" target="_blank" rel="noopener">Read the reviews on the official store</a></section>';
    }
    ((h +=
      '<p class="offl"><a class="lnk" href="https://www.bigmusclesnutrition.com/products/' +
      p.off +
      '" target="_blank" rel="noopener">View this product on the official store</a></p>'),
      (h += "</div></div>"),
      (h += infoHTML(p)));
    var pairs = (p.pair || [])
      .map(function (id) {
        return byId[id];
      })
      .filter(function (q) {
        return q && !q.so && q.id !== p.id;
      })
      .slice(0, 3);
    (pairs.length &&
      (h +=
        '<section class="pair" aria-labelledby="pairT"><p class="eyebrow">Pairs well</p><h2 class="sec-h" id="pairT">Pair it <em>with.</em></h2><div class="pgrid">' +
        pairs
          .map(function (q, i) {
            return card(q, i).replace(" data-tilt", "");
          })
          .join("") +
        "</div></section>"),
      (h += "</div>"),
      (pdpEl.innerHTML = h),
      paintPD(p, pdp.opt, fxOn && vtOn),
      (shown = pdp.opt));
    var pf = $(".pf", pdpEl);
    (pf && vtOn && (pf.style.viewTransitionName = "pimg"), markExt(pdpEl), syncURL());
    var sb = $("#sbar");
    ((sb.innerHTML = sbHTML(p)), sb.classList.add("off"), sbarSync());
  }
  function sbarSync() {
    var sb = $("#sbar"),
      slot = $("#buyslot", pdpEl);
    if (!(!sb || !slot || view !== "pdp")) {
      var r = slot.getBoundingClientRect(),
        vh = W.innerHeight || 800,
        was = sb.classList.contains("off"),
        bh = sb.offsetHeight || 80,
        hd = 60,
        seen;
      (was ? (seen = r.bottom > hd + 16 && r.top < vh - 36) : (seen = r.top >= hd && r.bottom <= vh - bh),
        sb.classList.toggle("off", seen));
    }
  }
  var sbT = 0;
  (W.addEventListener(
    "scroll",
    function () {
      view !== "pdp" ||
        sbT ||
        (sbT = W.requestAnimationFrame(function () {
          ((sbT = 0), sbarSync());
        }));
    },
    { passive: !0 },
  ),
    W.addEventListener("resize", sbarSync));

  // Product search
  var srchEl = D.createElement("div");
  ((srchEl.className = "srch"),
    (srchEl.id = "srch"),
    srchEl.setAttribute("role", "dialog"),
    srchEl.setAttribute("aria-modal", "true"),
    srchEl.setAttribute("aria-label", "Search the range"),
    srchEl.setAttribute("aria-hidden", "true"),
    (srchEl.innerHTML =
      '<div class="srch__in"><div class="srch__top"><p class="eyebrow">Search the range</p><button class="x" type="button" data-srch-x aria-label="Close search">' +
      ico("x") +
      '</button></div><div class="srch__bar">' +
      ico("search") +
      '<input id="srchQ" type="search" autocomplete="off" spellcheck="false" placeholder="Whey, creatine, Karnage" aria-label="Search products"></div><div class="srch__res" id="srchRes" aria-live="polite"></div></div>'),
    D.body.appendChild(srchEl));
  function srchRows(a) {
    return (
      '<ul class="srch__list">' +
      a
        .map(function (p) {
          return (
            '<li><a href="#/p/' +
            p.id +
            '"><span class="plw">' +
            plate(p, !1, !1) +
            '</span><span class="t"><b>' +
            esc(p.n) +
            "</b><small>" +
            esc(catById[p.c[0]].n) +
            (p.so ? " · Sold out" : "") +
            '</small></span><span class="p">' +
            inr(p.p) +
            "</span></a></li>"
          );
        })
        .join("") +
      "</ul>"
    );
  }
  function srchCats() {
    return (
      '<div class="srch__cats">' +
      CATS.map(function (c) {
        return '<a class="chip" href="#/shop/' + c.id + '">' + esc(c.n) + "</a>";
      }).join("") +
      "</div>"
    );
  }
  function renderSearch(q) {
    q = q.trim().toLowerCase();
    var host = $("#srchRes");
    if (!q) {
      host.innerHTML =
        '<p class="srch__h">Browse by category</p>' +
        srchCats() +
        '<p class="srch__h">Popular</p>' +
        srchRows(
          ["premium-gold-whey", "karnage", "creatine", "nitra-isolate"].map(function (id) {
            return byId[id];
          }),
        );
      return;
    }
    var toks = q.split(/\s+/),
      res = P.filter(function (p) {
        var hay = (
          p.n +
          " " +
          p.t +
          " " +
          p.c
            .map(function (c) {
              return catById[c].n;
            })
            .join(" ")
        ).toLowerCase();
        return toks.every(function (t) {
          return hay.indexOf(t) > -1;
        });
      });
    host.innerHTML = res.length
      ? '<p class="srch__h">' +
        res.length +
        (res.length === 1 ? " result" : " results") +
        "</p>" +
        srchRows(res.slice(0, 8))
      : '<p class="srch__none">Nothing called “' + esc(q) + "”. Try a category instead.</p>" + srchCats();
  }
  function openSearch() {
    (closeAll(!0),
      srchEl.classList.add("on"),
      srchEl.setAttribute("aria-hidden", "false"),
      root.classList.add("lock"));
    var i = $("#srchQ");
    ((i.value = ""),
      renderSearch(""),
      setTimeout(function () {
        i.focus();
      }, 80));
  }
  function closeSearch(quiet) {
    if (
      srchEl.classList.contains("on") &&
      (srchEl.classList.remove("on"),
      srchEl.setAttribute("aria-hidden", "true"),
      root.classList.remove("lock"),
      !quiet)
    ) {
      var b = $("#searchOpen");
      b && b.focus();
    }
  }
  var mega = $("#mega"),
    hm = $(".hasmega"),
    megaOpen = !1,
    megaT = 0,
    megaFeat = "";
  function megaFeatHTML(p) {
    return (
      '<span class="plw">' +
      plate(p, !1, !1) +
      '</span><span class="mega__ft"><span class="cat">Featured</span><b>' +
      esc(p.n) +
      '</b><span class="pr"><b>' +
      inr(p.p) +
      "</b>" +
      (p.m > p.p ? "<s>" + inr(p.m) + "</s>" : "") +
      '</span><span class="go">View product ' +
      ico("arrow") +
      "</span></span>"
    );
  }
  function megaShow(id) {
    var f = $(".mega__f", mega),
      p = byId[id];
    !f ||
      !p ||
      megaFeat === id ||
      ((megaFeat = id),
      f.setAttribute("href", "#/p/" + id),
      (f.innerHTML = megaFeatHTML(p)),
      f.classList.remove("fresh"),
      f.offsetWidth,
      reduce || f.classList.add("fresh"));
  }
  (function () {
    var f = byId["premium-gold-whey"];
    ((megaFeat = f.id),
      (mega.innerHTML =
        '<div class="wrap mega__in"><div class="mega__c"><p class="mega__h">Categories</p><ul>' +
        CATS.map(function (c, i) {
          return (
            '<li><a href="#/shop/' +
            c.id +
            '" data-lead="' +
            c.lead +
            '"><span class="n">' +
            pad2(i) +
            '</span><span class="t">' +
            esc(c.n) +
            '</span><span class="k">' +
            count(c.id) +
            "</span></a></li>"
          );
        }).join("") +
        '</ul></div><div class="mega__q"><p class="mega__h">Browse</p><ul><li><a href="#/shop">All products</a></li><li><a href="#/shop" data-quick="best">Most reviewed</a></li><li><a href="#/shop" data-quick="save">Biggest savings</a></li><li><a href="https://www.bigmusclesnutrition.com/" target="_blank" rel="noopener">Official store</a></li></ul></div><a class="mega__f" href="#/p/' +
        f.id +
        '">' +
        megaFeatHTML(f) +
        "</a></div>"));
    function lead(e) {
      var a = e.target.closest ? e.target.closest("a[data-lead]") : null;
      a &&
        ($$(".mega__c a.cur", mega).forEach(function (x) {
          x.classList.remove("cur");
        }),
        a.classList.add("cur"),
        megaShow(a.getAttribute("data-lead")));
    }
    (mega.addEventListener("pointerover", lead), mega.addEventListener("focusin", lead));
  })();
  var hmLink = $("a", hm);
  function openMega() {
    (clearTimeout(megaT),
      !megaOpen &&
        ((megaOpen = !0),
        mega.classList.add("on"),
        topbar.classList.add("mm"),
        hmLink.setAttribute("aria-expanded", "true")));
  }
  function closeMega() {
    (clearTimeout(megaT),
      megaOpen &&
        ((megaOpen = !1),
        mega.classList.remove("on"),
        topbar.classList.remove("mm"),
        hmLink.setAttribute("aria-expanded", "false")));
  }
  (hm.addEventListener("pointerenter", function (e) {
    e.pointerType === "mouse" && openMega();
  }),
    hm.addEventListener("pointerleave", function (e) {
      e.pointerType === "mouse" && (megaT = setTimeout(closeMega, 150));
    }),
    hm.addEventListener("focusin", openMega),
    hm.addEventListener("focusout", function (e) {
      hm.contains(e.relatedTarget) || closeMega();
    }));
  function layerOpen() {
    return (
      elBag.classList.contains("on") ||
      sheet.classList.contains("on") ||
      srchEl.classList.contains("on") ||
      megaOpen
    );
  }
  function closeAll(quiet) {
    var wasBag = elBag.classList.contains("on"),
      wasSheet = sheet.classList.contains("on"),
      wasSearch = srchEl.classList.contains("on");
    if ((closeBag(!0), closeSheet(!0), closeSearch(!0), closeMega(), !quiet)) {
      var back = wasBag ? lastFocus : wasSheet ? $("#sortBtn") : wasSearch ? $("#searchOpen") : null;
      back && back.focus && back.focus();
    }
  }

  // Hash routing and scroll restoration
  var view = "home",
    routeKey = "",
    memo = {},
    lastY = 0,
    firstRoute = !0,
    homeY = 0,
    vtOn = !!D.startViewTransition && !reduce;
  function clearVT() {
    $$("[data-vt]").forEach(function (e) {
      ((e.style.viewTransitionName = ""), e.removeAttribute("data-vt"));
    });
  }
  function tagVT(el) {
    clearVT();
    var pd0 = $("#pdp .pf");
    pd0 && (pd0.style.viewTransitionName = "");
    var t = $(".stg", el) || $("img", el);
    t && ((t.style.viewTransitionName = "pimg"), t.setAttribute("data-vt", "1"));
  }
  W.addEventListener(
    "scroll",
    function () {
      lastY = W.pageYOffset || root.scrollTop;
    },
    { passive: !0 },
  );
  function parse() {
    var h = location.hash || "",
      m;
    if ((m = h.match(/^#\/shop(?:\/([\w-]+))?\/?$/))) return { v: "shop", a: m[1] || "all", h };
    if ((m = h.match(/^#\/p\/([\w-]+)\/?(?:\?([^#]*))?$/))) {
      if (!byId[m[1]]) return { v: "shop", a: "all", h: "#/shop", nf: !0 };
      var q = qry(m[2]);
      return (
        !q.flavour && firstRoute && (q = qry((location.search || "").replace(/^\?/, ""))),
        { v: "pdp", a: m[1], h, q }
      );
    }
    return { v: "home", a: "", h };
  }
  function go(h, replace) {
    if (location.hash === h) {
      route();
      return;
    }
    if (replace) {
      try {
        history.replaceState(null, "", h);
      } catch {
        location.hash = h;
        return;
      }
      route();
    } else location.hash = h;
  }
  function route() {
    var r = parse(),
      prev = view,
      prevPid = pdp.id,
      barH = 60 + (parseFloat(W.getComputedStyle(topbar).paddingTop) || 0),
      stuck = !1;
    if (
      (routeKey ? (memo[routeKey] = lastY) : prev === "home" && r.v !== "home" && (homeY = lastY),
      prev === "shop" && r.v === "shop")
    ) {
      var fs = $("#fbarS");
      stuck = !!fs && fs.getBoundingClientRect().top <= barH + 1;
    }
    if (
      ((view = r.v),
      (routeKey = r.v === "home" ? "" : r.h),
      D.body.setAttribute("data-view", view),
      root.classList.toggle("on-pdp", view === "pdp"),
      view !== "pdp" && unpaintPD(),
      (shopEl.hidden = view !== "shop"),
      (pdpEl.hidden = view !== "pdp"),
      closeAll(!0),
      view === "shop")
    ) {
      if (
        (renderShop(r.a),
        (D.title = (S.cat === "all" ? "Shop" : catById[S.cat].n) + " · BigMuscles Nutrition"),
        vtOn && prev === "pdp" && prevPid)
      ) {
        var bk = $('.card[data-id="' + prevPid + '"] .stg', shopEl);
        bk && ((bk.style.viewTransitionName = "pimg"), bk.setAttribute("data-vt", "1"));
      }
    } else
      view === "pdp"
        ? (renderPDP(byId[r.a], r.q && r.q.flavour), (D.title = byId[r.a].n + " · BigMuscles Nutrition"))
        : (D.title = TITLE0);
    if (view !== "home") {
      var y = prev === "pdp" && view === "shop" && memo[routeKey] != null ? memo[routeKey] : 0;
      if (stuck) {
        var fs2 = $("#fbarS");
        fs2 && (y = Math.max(0, fs2.getBoundingClientRect().top + (W.pageYOffset || 0) - barH + 1));
      }
      if ((prev === "home" && parkHome(), W.scrollTo({ top: y, left: 0, behavior: "instant" }), JUMP)) {
        var jb = view === "shop" ? $(JUMP) : null;
        ((JUMP = ""),
          jb &&
            W.scrollTo({
              top: Math.max(0, jb.getBoundingClientRect().top + (W.pageYOffset || 0) - 90),
              left: 0,
              behavior: "instant",
            }));
      }
      if (!firstRoute) {
        var h1 = $("h1", view === "shop" ? shopEl : pdpEl);
        h1 && h1.focus({ preventScroll: !0 });
      }
    } else
      (bootHome(),
        prev !== "home" &&
          W.requestAnimationFrame(function () {
            (seqs.forEach(function (s) {
              s.layout(!0);
            }),
              D.dispatchEvent(new Event("bm:home")));
            var el = null;
            try {
              el = r.h.length > 1 && r.h !== "#top" ? $(r.h) : null;
            } catch {}
            W.scrollTo({
              top: el ? el.getBoundingClientRect().top + (W.pageYOffset || 0) : r.h === "" ? homeY : 0,
              left: 0,
              behavior: "instant",
            });
          }));
    if (r.nf) {
      try {
        history.replaceState(null, "", "#/shop");
      } catch {}
      setTimeout(function () {
        toast("That product link is not in this range, so you are seeing every product.");
      }, 450);
    }
    firstRoute = !1;
  }
  function navigate() {
    var r = parse();
    if (vtOn && !firstRoute && (r.v !== view || r.v === "pdp")) {
      (root.classList.remove("vt-wipe"), root.classList.add("vt-on"));
      var keepDock = !!dockEl && r.v !== "pdp" && view !== "pdp" && dockEl.offsetWidth > 0;
      keepDock && (dockEl.style.viewTransitionName = "dock");
      var tr = null;
      try {
        tr = D.startViewTransition(route);
      } catch {
        tr = null;
      }
      if (tr) {
        var done = function () {
          (root.classList.remove("vt-on"), clearVT(), keepDock && (dockEl.style.viewTransitionName = ""));
        };
        (tr.finished.then(done, done),
          tr.ready.catch(function () {}),
          tr.updateCallbackDone.catch(function () {}));
        return;
      }
      (root.classList.remove("vt-on"), keepDock && (dockEl.style.viewTransitionName = ""));
    }
    route();
  }
  W.addEventListener("hashchange", navigate);
  function scrollToEl(el, off) {
    el &&
      W.scrollTo({
        top: el.getBoundingClientRect().top + (W.pageYOffset || 0) - (off || 0),
        left: 0,
        behavior: reduce ? "auto" : "smooth",
      });
  }
  (D.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest) {
      if ((wave && t === root && (t = chipAt(e.clientX, e.clientY) || t), vtOn)) {
        var vc = t.closest(".card,.ri,.srch__list li,.mega__f,.ct"),
          pl = t.closest('a[href^="#/p/"],a[href^="#/shop"]');
        vc &&
          pl &&
          vc.contains(pl) &&
          !(vc.classList.contains("ri") && vc.tabIndex !== 0) &&
          !pl.hasAttribute("data-quick") &&
          tagVT(vc);
      }
      var a = t.closest('a[href^="#"]');
      if (a) {
        var h = a.getAttribute("href");
        if (h === "#main") {
          e.preventDefault();
          var mn = view === "home" ? $("#main") : view === "shop" ? shopEl : pdpEl;
          (mn.setAttribute("tabindex", "-1"), mn.focus());
          return;
        }
        if (h === "#top") {
          if ((e.preventDefault(), closeAll(!0), view === "home")) {
            W.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
            try {
              history.replaceState(null, "", "#top");
            } catch {}
          } else go("#top");
          return;
        }
        var qk = a.getAttribute("data-quick");
        if (qk) {
          (e.preventDefault(), (S.sort = qk), (S.stock = !1), go("#/shop"));
          return;
        }
        if (
          (a.hasAttribute("data-jump") && (JUMP = "#shBody"),
          view === "home" && h.length > 1 && h.charAt(1) !== "/")
        ) {
          var ht = null;
          try {
            ht = $(h);
          } catch {}
          if (ht && ht.id !== "main") {
            (e.preventDefault(), closeAll(!0));
            var y0 = W.pageYOffset || 0,
              y1 = Math.max(0, ht.getBoundingClientRect().top + y0);
            W.scrollTo({
              top: y1,
              left: 0,
              behavior: reduce || Math.abs(y1 - y0) > (W.innerHeight || 800) * 1.6 ? "instant" : "smooth",
            });
            try {
              history.replaceState(null, "", h);
            } catch {}
            return;
          }
        }
        if (h === location.hash && /^#\/(shop|p)/.test(h)) {
          (e.preventDefault(),
            closeAll(!0),
            view === "shop"
              ? scrollToEl($("#fbar"), 4)
              : W.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));
          return;
        }
      }
      var b = t.closest("[data-cat]");
      if (b) {
        go("#/shop" + (b.getAttribute("data-cat") === "all" ? "" : "/" + b.getAttribute("data-cat")), !0);
        return;
      }
      if (t.closest("[data-reset]")) {
        ((S.sort = "featured"), (S.stock = !1), renderGrid());
        return;
      }
      if (t.closest("#sortBtn")) {
        sheet.classList.contains("on") ? closeSheet() : openSheet();
        return;
      }
      if (t.closest("[data-sheet-x]")) {
        closeSheet();
        return;
      }
      if (t.closest("#searchOpen")) {
        openSearch();
        return;
      }
      if (t.closest("[data-srch-x]")) {
        closeSearch();
        return;
      }
      if (t.closest(".srch a")) {
        closeSearch(!0);
        return;
      }
      var sc = t.closest("[data-scroll]");
      if (sc) {
        scrollToEl($(sc.getAttribute("data-scroll")), 90);
        return;
      }
      var op = t.closest("[data-opt]");
      if (op) {
        if (op.getAttribute("data-opt") === pdp.opt) return;
        ((pdp.opt = op.getAttribute("data-opt")),
          $$(".pill", pdpEl).forEach(function (x) {
            x.setAttribute("aria-checked", x.getAttribute("data-opt") === pdp.opt ? "true" : "false");
          }),
          refreshBuy(),
          syncURL());
        var wavy = vtOn && tone;
        (setName(pdp.opt, !wavy), wavy ? wave || queueWave() : showFlavour(pdp.opt, !1));
        return;
      }
      var pq = t.closest("[data-pq]");
      if (pq) {
        pdp.q = clamp(pdp.q + +pq.getAttribute("data-pq"), 1, 10);
        var o = $("#pqv");
        o && (o.textContent = pdp.q);
        return;
      }
      if (t.closest("[data-padd]")) {
        addToBag(pdp.id, pdp.opt, pdp.q);
        return;
      }
      if (t.closest("[data-pbuy]")) {
        (addToBag(pdp.id, pdp.opt, pdp.q),
          toast("Demo only. The real build goes straight to the secure Shopify checkout."));
        return;
      }
      if (t.closest("[data-notify]")) {
        toast("Demo only. The real build adds a back-in-stock alert here.");
        return;
      }
    }
  }),
    D.addEventListener("change", function (e) {
      var t = e.target;
      t.name === "sort"
        ? ((S.sort = t.value), renderGrid())
        : t.id === "stockOnly" && ((S.stock = t.checked), renderGrid());
    }),
    $("#srchQ").addEventListener("input", function (e) {
      renderSearch(e.target.value);
    }),
    $("#srchQ").addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var f = $(".srch__list a", srchEl);
        f && (e.preventDefault(), (location.hash = f.getAttribute("href")), closeSearch(!0));
      } else if (e.key === "ArrowDown") {
        var g = $(".srch__list a", srchEl);
        g && (e.preventDefault(), g.focus());
      }
    }),
    srchEl.addEventListener("keydown", function (e) {
      if (!(e.target.tagName !== "A" || (e.key !== "ArrowDown" && e.key !== "ArrowUp"))) {
        var l = $$(".srch__list a", srchEl),
          i = l.indexOf(e.target);
        i < 0 ||
          (e.preventDefault(),
          e.key === "ArrowDown" ? (l[i + 1] || l[i]).focus() : (i ? l[i - 1] : $("#srchQ")).focus());
      }
    }),
    buildShop(),
    ($("#homeCats").innerHTML = tilesHTML()));

  // Homepage best sellers, in display order
  var BEST_IDS = [
    "premium-gold-whey",
    "nitra-isolate",
    "gold-whey-isolate",
    "karnage",
    "clean-performance",
    "creatine",
    "nitric-whey",
    "karnage-black",
  ];
  (($("#homeBest").innerHTML = BEST_IDS.map(function (id) {
    return byId[id];
  })
    .filter(function (p) {
      return p && !p.so;
    })
    .map(function (p, i) {
      return card(p, i, !0);
    })
    .join("")),
    (function () {
      var rl = $("#homeBest");
      if (rl) {
        var w = function () {
          (hxWarm(rl), rl.removeEventListener("scroll", w));
        };
        if ((rl.addEventListener("scroll", w, { passive: !0 }), "IntersectionObserver" in W)) {
          var io3 = new IntersectionObserver(
            function (es) {
              es.some(function (e) {
                return e.isIntersecting;
              }) && (hxWarm(rl), io3.disconnect());
            },
            { rootMargin: "1400px 0px" },
          );
          io3.observe(rl);
        }
      }
    })(),
    ($("#homeCount").textContent = P.length),
    $$(".rail").forEach(function (el) {
      var bar = D.createElement("div");
      ((bar.className = "rail-bar"),
        bar.setAttribute("aria-hidden", "true"),
        (bar.innerHTML = "<i></i>"),
        el.parentNode.insertBefore(bar, el.nextSibling));
      var th = bar.firstChild,
        gMax = 0,
        gVis = 1,
        gOk = !1;
      function geo() {
        ((gOk = !!(el.clientWidth && el.scrollWidth)),
          gOk &&
            ((gMax = el.scrollWidth - el.clientWidth),
            (gVis = Math.min(1, el.clientWidth / el.scrollWidth)),
            (th.style.width = (gVis * 100).toFixed(2) + "%")));
      }
      function mv() {
        gOk &&
          (th.style.transform =
            "translateX(" + (gMax > 0 ? (el.scrollLeft / gMax) * (100 / gVis - 100) : 0).toFixed(2) + "%)");
      }
      function upd() {
        (geo(), mv());
      }
      (el.addEventListener("scroll", mv, { passive: !0 }),
        W.addEventListener("resize", upd),
        D.addEventListener("bm:home", upd),
        W.addEventListener("load", upd),
        upd());
    }),
    fxScan($("#home")),
    (function () {
      var tk = $(".ticker");
      !tk ||
        !("IntersectionObserver" in W) ||
        new IntersectionObserver(
          function (es) {
            tk.classList.toggle("off", !es[es.length - 1].isIntersecting);
          },
          { rootMargin: "80px 0px" },
        ).observe(tk);
    })(),
    markExt(D),
    W.addEventListener(
      "error",
      function (e) {
        var im = e.target;
        if (!(!im || im.tagName !== "IMG" || im._again)) {
          var u = im.getAttribute("src");
          u &&
            ((im._again = 1),
            setTimeout(function () {
              (im.removeAttribute("src"), im.setAttribute("src", u));
            }, 700));
        }
      },
      !0,
    ));
  try {
    "scrollRestoration" in history && (history.scrollRestoration = "manual");
  } catch {}
  (route(),
    (hxHold = !1),
    (function () {
      var rl = $("#homeBest"),
        pv = $(".best__nav .rb--p"),
        nx = $(".best__nav .rb--n");
      if (!(!rl || !pv || !nx)) {
        var step = function () {
            var c = rl.firstElementChild;
            return c ? (c.offsetWidth + 18) * 2 : 300;
          },
          beh = function () {
            return W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth";
          },
          sync = function () {
            var m = rl.scrollWidth - rl.clientWidth;
            ((pv.disabled = rl.scrollLeft < 4), (nx.disabled = rl.scrollLeft > m - 4));
          };
        (pv.addEventListener("click", function () {
          rl.scrollBy({ left: -step(), behavior: beh() });
        }),
          nx.addEventListener("click", function () {
            rl.scrollBy({ left: step(), behavior: beh() });
          }),
          rl.addEventListener("scroll", sync, { passive: !0 }),
          W.addEventListener("resize", sync),
          D.addEventListener("bm:home", sync),
          W.addEventListener("load", sync),
          sync());
      }
    })(),
    (function () {
      var hc = $("#homeCats");
      if (!(!hc || !("IntersectionObserver" in W))) {
        var io22 = new IntersectionObserver(
          function (es) {
            es.some(function (e) {
              return e.isIntersecting;
            }) && (hxWarm(hc), io22.disconnect());
          },
          { rootMargin: "1400px 0px" },
        );
        io22.observe(hc);
      }
    })(),
    (function () {
      var box = $("#foil");
      if (!box) return;
      var cv = $("canvas", box),
        ctx = cv.getContext("2d", { willReadFrequently: !0 }),
        hint = $("#foilHint"),
        btn = $("#foilBtn"),
        done = !1,
        down = !1,
        lx = 0,
        ly = 0,
        n = 0,
        dpr = 1;
      function paint() {
        if (done) return;
        var r = box.getBoundingClientRect();
        dpr = Math.min(W.devicePixelRatio || 1, 2);
        var w = (cv.width = Math.round(r.width * dpr)),
          h = (cv.height = Math.round(r.height * dpr));
        ctx.globalCompositeOperation = "source-over";
        var g = ctx.createLinearGradient(0, 0, w, h);
        (g.addColorStop(0, "#85858b"),
          g.addColorStop(0.16, "#d8d8dd"),
          g.addColorStop(0.3, "#9d9da3"),
          g.addColorStop(0.46, "#f2f2f5"),
          g.addColorStop(0.62, "#a2a2a8"),
          g.addColorStop(0.8, "#d3d3d8"),
          g.addColorStop(1, "#797980"),
          (ctx.fillStyle = g),
          ctx.fillRect(0, 0, w, h));
        for (
          var seed = 7,
            rnd = function () {
              return ((seed = (seed * 16807) % 2147483647), seed / 2147483647);
            },
            y = 0;
          y < h;
          y += Math.max(1, Math.round(dpr))
        )
          ((ctx.fillStyle =
            rnd() > 0.5
              ? "rgba(255,255,255," + (rnd() * 0.07).toFixed(3) + ")"
              : "rgba(11,11,12," + (rnd() * 0.06).toFixed(3) + ")"),
            ctx.fillRect(0, y, w, Math.max(1, Math.round(dpr))));
        for (var k = 0; k < (w * h) / 70; k++)
          ((ctx.fillStyle =
            "rgba(" + (rnd() > 0.5 ? "255,255,255" : "11,11,12") + "," + (rnd() * 0.16).toFixed(3) + ")"),
            ctx.fillRect(rnd() * w, rnd() * h, dpr, dpr));
        var sh = ctx.createLinearGradient(w * 0.18, 0, w * 0.62, h);
        (sh.addColorStop(0, "rgba(255,255,255,0)"),
          sh.addColorStop(0.5, "rgba(255,255,255,.34)"),
          sh.addColorStop(1, "rgba(255,255,255,0)"),
          (ctx.fillStyle = sh),
          ctx.fillRect(0, 0, w, h),
          (ctx.strokeStyle = "rgba(11,11,12,.3)"),
          (ctx.lineWidth = dpr),
          ctx.strokeRect(10 * dpr, 10 * dpr, w - 20 * dpr, h - 20 * dpr),
          (ctx.strokeStyle = "rgba(255,255,255,.5)"),
          ctx.strokeRect(11 * dpr, 11 * dpr, w - 22 * dpr, h - 22 * dpr),
          (ctx.textAlign = "center"),
          (ctx.textBaseline = "middle"));
        var big = Math.round(Math.min(h * 0.2, w * 0.17)),
          sm = Math.max(9 * dpr, Math.round(Math.min(h * 0.052, w * 0.034)));
        function stamp(txt, x, yy, font, ls) {
          ctx.font = font;
          try {
            ctx.letterSpacing = ls;
          } catch {}
          ((ctx.fillStyle = "rgba(255,255,255,.62)"),
            ctx.fillText(txt, x + dpr, yy + dpr),
            (ctx.fillStyle = "rgba(24,24,28,.74)"),
            ctx.fillText(txt, x, yy));
        }
        (stamp(
          "SCRATCH",
          w / 2,
          h * 0.45,
          "800 " + big + 'px "Big Shoulders Display","Arial Narrow",sans-serif',
          big * 0.04 + "px",
        ),
          stamp(
            "TO CHECK THIS PACK",
            w / 2,
            h * 0.65,
            "600 " + sm + 'px "Instrument Sans",sans-serif',
            sm * 0.22 + "px",
          ));
        try {
          ctx.letterSpacing = "0px";
        } catch {}
      }
      function pos(e) {
        var r = cv.getBoundingClientRect();
        return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr];
      }
      function erase(x, y) {
        ((ctx.globalCompositeOperation = "destination-out"),
          (ctx.strokeStyle = "#000"),
          (ctx.lineCap = "round"),
          (ctx.lineWidth = 46 * dpr),
          ctx.beginPath(),
          ctx.moveTo(lx, ly),
          ctx.lineTo(x, y),
          ctx.stroke(),
          (lx = x),
          (ly = y),
          ++n % 8 === 0 && check());
      }
      function check() {
        for (
          var d = ctx.getImageData(0, 0, cv.width, cv.height).data, clear = 0, tot = 0, i = 3;
          i < d.length;
          i += 4 * 97
        )
          (tot++, d[i] < 40 && clear++);
        clear / tot > 0.5 && finish();
      }
      function finish() {
        if (!done) {
          ((done = !0),
            (cv.style.transition = "opacity .6s"),
            (cv.style.opacity = "0"),
            (cv.style.pointerEvents = "none"));
          var rv = $(".face", box);
          (rv && rv.removeAttribute("aria-hidden"),
            hint && (hint.style.opacity = "0"),
            btn && (btn.disabled = !0),
            setTimeout(function () {
              cv.style.display = "none";
            }, 650));
        }
      }
      (cv.addEventListener("pointerdown", function (e) {
        if (!done) {
          down = !0;
          var p = pos(e);
          ((lx = p[0]), (ly = p[1]));
          try {
            cv.setPointerCapture(e.pointerId);
          } catch {}
          (erase(lx + 0.1, ly), hint && (hint.style.opacity = "0"));
        }
      }),
        cv.addEventListener("pointermove", function (e) {
          if (!(!down || done)) {
            var p = pos(e);
            erase(p[0], p[1]);
          }
        }),
        ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) {
          cv.addEventListener(t, function () {
            down = !1;
          });
        }),
        btn && btn.addEventListener("click", finish),
        paint(),
        W.addEventListener("resize", function () {
          done || paint();
        }),
        D.addEventListener("bm:home", function () {
          done || paint();
        }),
        D.fonts && D.fonts.ready && D.fonts.ready.then(paint));
    })());
})();
