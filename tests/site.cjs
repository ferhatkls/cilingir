const { chromium } = require("playwright-core"),
  paths = Object.keys(
    require("../.next/prerender-manifest.json").routes,
  ).filter((x) => !x.startsWith("/_"));
(async () => {
  let b = await chromium.launch({ channel: "chrome" });
  for (let w of [1440, 390]) {
    await Promise.all(
      paths.map(async (path, i) => {
        let p = await b.newPage({
          viewport: { width: w, height: 850 },
          deviceScaleFactor: w === 390 ? 0.8 : 0.6,
          isMobile: w === 390,
        });
        p.on("pageerror", (e) => {
          process.exitCode = 1;
          console.error(e.message);
        });
        let r = await p.goto("http://127.0.0.1:3217" + path, {
          waitUntil: "domcontentloaded",
        });
        await p.waitForSelector("section.show");
        if (w === 390 && !i) {
          await p.click(".menu");
          await p.waitForSelector("nav.open");
          await p.click(".menu");
        }
        await p.evaluate(() =>
          document.querySelectorAll("details").forEach((d) => (d.open = true)),
        );
        for (let j = 0; j < 30; j++) {
          if (
            await p.evaluate(() => {
              scrollBy(0, 540);
              return scrollY + innerHeight >= document.body.scrollHeight - 1;
            })
          )
            break;
          await p.waitForTimeout(250);
        }
        await p.waitForTimeout(700);
        let data = await p.evaluate(
          (paths) => [
            document.body.scrollWidth - innerWidth,
            [...document.images].filter((i) => !i.naturalWidth).length,
            document.querySelectorAll("section:not(.show)").length,
            [...document.links].filter(
              (a) =>
                !paths.includes(a.pathname) ||
                (a.hash &&
                  a.pathname === location.pathname &&
                  !document.querySelector(a.hash)),
            ).length,
            document.querySelectorAll('a[href^="/iletisim"]').length,
          ],
          paths,
        );
        if (!r.ok() || data.slice(0, 4).some(Boolean) || !data[4])
          process.exitCode = 1;
        console.log(w, path, r.status(), ...data.slice(0, 5));
        await p.close();
      }),
    );
  }
  await b.close();
})();
