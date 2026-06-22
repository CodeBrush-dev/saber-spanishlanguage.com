// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.saber-spanishlanguage.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.saber-spanishlanguage.com/","title_tag":"Spanish language classes San Diego | Saber Cultural Center","meta_description":"Spanish language classes in San Diego with cultural workshops, immersion trips, and interactive lessons. Learn Spanish and Latin American culture at Saber."},{"page_url":"https://www.saber-spanishlanguage.com/cutural-trips-to-mexico","title_tag":"Spanish immersion trips San Diego | Saber Cultural Center","meta_description":"Join Spanish immersion trips from San Diego to Mexico. Practice Spanish daily with classes, tours, cooking classes, and cultural workshops in small groups."},{"page_url":"https://www.saber-spanishlanguage.com/pricing-plans/classes-and-rates","title_tag":"Spanish language programs San Diego | Saber Cultural Center","meta_description":"Spanish language programs in San Diego: small group, private lessons, and corporate classes. Interactive Spanish lessons with cultural activities and fair rates."},{"page_url":"https://www.saber-spanishlanguage.com/about-5","title_tag":"Spanish cultural center San Diego | Saber Language","meta_description":"Learn about Saber, a Spanish cultural center in San Diego offering immersive, interactive Spanish classes with a focus on real culture and communication."},{"page_url":"https://www.saber-spanishlanguage.com/contact","title_tag":"Spanish classes for adults San Diego | Contact Saber","meta_description":"Contact Saber in San Diego to ask about Spanish classes for adults, private Spanish lessons, immersion trips, and cultural workshops. Connect and start today."},{"page_url":"https://www.saber-spanishlanguage.com/book-online","title_tag":"Private Spanish lessons San Diego | Book with Saber","meta_description":"Book private Spanish lessons in San Diego or online with Saber. Schedule interactive, one-on-one Spanish sessions tailored to your goals and availability."}],"keywords":["Spanish language classes San Diego","Spanish immersion trips San Diego","Cultural workshops San Diego","Learn Spanish online San Diego","Spanish classes for adults San Diego","Private Spanish lessons San Diego","Spanish cooking classes San Diego","Interactive Spanish lessons San Diego","Spanish language programs San Diego","Spanish cultural center San Diego"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.saber-spanishlanguage.com/#organization",
  "name": "Saber, Spanish Language Cultural Center",
  "url": "https://www.saber-spanishlanguage.com/",
  "logo": "https://static.wixstatic.com/media/11f672_067b0d5275ff4afe802e9dbbc464c0bf%7Emv2.jpeg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/11f672_067b0d5275ff4afe802e9dbbc464c0bf%7Emv2.jpeg",
  "description": "Saber, Spanish Language Cultural Center offers immersive Spanish language courses, corporate Spanish programs, cultural activities, and language immersion adventures in Mexico and Latin America.",
  "email": "mailto:rosalilia.gutierrez@gmail.com",
  "telephone": "+1-619-736-2977",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "4455 Murphy Canyon Rd., Suite 100",
    "addressLocality": "San Diego",
    "addressRegion": "CA",
    "postalCode": "92123",
    "addressCountry": "US"
  },
  "sameAs": [],
  "founder": {
    "@type": "Person",
    "name": "Rosa Lilia Gutiérrez",
    "email": "mailto:rosalilia.gutierrez@gmail.com",
    "telephone": "+1-619-736-2977",
    "description": "Founder of Saber, Spanish Language Cultural Center, with a background in Tourism Administration and advanced degrees in teaching Spanish as a second language."
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "In-person one-on-one Spanish lesson",
      "description": "In-person one-on-one Spanish lessons at home or office using a communicative approach so students speak Spanish from the first session.",
      "price": "70",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "url": "https://www.saber-spanishlanguage.com/pricing-plans/classes-and-rates"
    },
    {
      "@type": "Offer",
      "name": "10-hour Spanish lessons package",
      "description": "Package of 10 hours of Spanish classes, valid for 8 weeks.",
      "price": "668",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "url": "https://www.saber-spanishlanguage.com/pricing-plans/classes-and-rates"
    }
  ],
  "hasCourse": [
    {
      "@type": "Course",
      "name": "In Person Spanish Lessons",
      "description": "Small group, semi-private, and one-on-one in-person Spanish lessons with a communicative approach, focused on conversation and cultural understanding.",
      "provider": {
        "@type": "Organization",
        "name": "Saber, Spanish Language Cultural Center",
        "sameAs": "https://www.saber-spanishlanguage.com/"
      }
    },
    {
      "@type": "Course",
      "name": "Online One-on-One Spanish Sessions",
      "description": "Live, private online Spanish sessions tailored to the student’s goals and level, emphasizing active speaking and real conversation practice.",
      "provider": {
        "@type": "Organization",
        "name": "Saber, Spanish Language Cultural Center",
        "sameAs": "https://www.saber-spanishlanguage.com/"
      }
    },
    {
      "@type": "Course",
      "name": "Corporate Spanish Programs",
      "description": "Spanish language and cultural programs designed for organizations to improve communication with Spanish-speaking communities, including specialized Medical and Legal Spanish.",
      "provider": {
        "@type": "Organization",
        "name": "Saber, Spanish Language Cultural Center",
        "sameAs": "https://www.saber-spanishlanguage.com/"
      }
    }
  ],
  "event": [
    {
      "@type": "Event",
      "name": "Oaxaca - Art and Color: Spanish Immersion Program",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "eventStatus": "https://schema.org/EventScheduled",
      "startDate": "2026-11-14",
      "endDate": "2026-11-22",
      "description": "Spanish immersion program in Oaxaca for students with A2 proficiency or higher. Includes 15 hours of group Spanish lessons, accommodation, breakfast, transportation, tickets, and cultural activities such as cooking classes, alebrijes workshop, and a Mexican music concert.",
      "location": {
        "@type": "Place",
        "name": "Oaxaca City",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Oaxaca",
          "addressCountry": "MX"
        }
      },
      "maximumAttendeeCapacity": 7,
      "offers": {
        "@type": "Offer",
        "price": "1950.00",
        "priceCurrency": "USD",
        "availability": "https://schema.org/LimitedAvailability",
        "url": "https://www.saber-spanishlanguage.com/cutural-trips-to-mexico"
      },
      "organizer": {
        "@type": "Organization",
        "name": "Saber, Spanish Language Cultural Center",
        "url": "https://www.saber-spanishlanguage.com/"
      }
    }
  ],
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Lauren Steege"
      },
      "reviewBody": "Thank you, Rosa Lilia, for being an excellent teacher and boosting my confidence with speaking Spanish. I am also starting to understand my fiancé’s family’s conversations better as well. I am excited to continue to advance my Spanish speaking skills and one day be fluent! ¡Muchas gracias!",
      "name": "Amazing Learning Experience"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Judith A."
      },
      "reviewBody": "After my experience with Rosy through her Spanish Book Club and my participation in several trips with her to Baja, I decided to take regular Spanish lessons from her. Rosy is an excellent teacher and my classes have been interesting and exciting at the same time. She combines conversation practice and listening and writing activities with games. She is patient and responsive, and will take the time necessary to assure students are successful with the lesson.",
      "name": "Rosy cares about her students"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Irina Gorokhov"
      },
      "reviewBody": "When we started, my husband and I didn't have any knowledge of the Spanish language, and now, we are able to have a conversation, read original books by Latin-American authors and understand spoken and written language very well. Rosy is very kind and talented teacher. Her classes are fun, entertaining and diverse, something we are looking forward each week.",
      "name": "From Zero to Fluency"
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
