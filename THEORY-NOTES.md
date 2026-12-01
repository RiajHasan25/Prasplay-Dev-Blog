# Astro Theory Notes

---

## 1. React SPA-এর সমস্যা এবং Astro কেন দরকার

### React SPA কীভাবে page দেখায়?

একটি প্রচলিত client-rendered React SPA-তে server অনেক সময় প্রথমে প্রায় ফাঁকা HTML পাঠায়। HTML-এ একটি root element থাকে—যেমন `<div id="root"></div>`। এরপর browser-কে React ও application-এর JavaScript bundle download করতে হয়। JavaScript execute হওয়ার পর React component render করে screen-এ content দেখায়।

এর ফলে ধীর internet বা কম ক্ষমতার device-এ প্রথম content দেখতে দেরি হতে পারে। Search engine এবং social preview-এর জন্যও server থেকে meaningful HTML পাওয়া সুবিধাজনক।

তবে মনে রাখতে হবে, **React মানেই খারাপ SEO বা blank page নয়**। React-এর SSR/SSG পদ্ধতিও আছে। এখানে তুলনাটি মূলত একটি সাধারণ client-rendered SPA-এর সঙ্গে Astro-র server-first/static approach-এর।

### Astro কীভাবে সাহায্য করে?

Blog, documentation, portfolio বা landing page-এর বড় অংশই লেখা, ছবি, link এবং article। প্রতিটি text render করার জন্য browser-এ সম্পূর্ণ React runtime পাঠানো জরুরি নয়। Astro build time-এই HTML তৈরি করে দিতে পারে। Browser তখন তৈরি HTML সরাসরি দেখায়। কোনো নির্দিষ্ট অংশে interaction দরকার হলেই সেই অংশে JavaScript যোগ করা হয়।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/pages/index.astro:1-23` — Home page Astro template থেকে তৈরি।
- `src/pages/about.astro:1-18` — About page-এর content-ও Astro build/render করে।
- `src/pages/blog/index.astro:1-23` — Blog listing-এ post card-গুলো HTML হিসেবে render হয়।
- `src/pages/blog/[id].astro:19-32` — Article content Astro render করে; শুধু Like Button-এ React island ব্যবহার করা হয়েছে।

---

## 2. Server-First কী? রেস্টুরেন্টের উদাহরণ

**Server-First** মানে হলো page-এর HTML ও content তৈরির প্রধান কাজ browser-এর বদলে server/build environment-এ করা। Browser-কে যতটা সম্ভব তৈরি HTML পাঠানো হয়।

একটি রেস্টুরেন্ট কল্পনা করুন:

- **Kitchen = Server / Build environment:** এখানে খাবার রান্না ও প্রস্তুত হয়।
- **Ready food = Generated HTML:** খাবার আগে থেকেই তৈরি।
- **Customer table = Browser:** কাস্টমার শুধু খাবার পায়; টেবিলে বসে তাকে চুলা জ্বালিয়ে রান্না করতে হয় না।

এই প্রজেক্টে `npm run build` চালালে Astro page ও blog post-এর HTML আগে থেকেই তৈরি করে। Browser-এ page open হলে সেই ready HTML দেখা যায়।

Server-First মানে সব সময় static-ই হতে হবে এমন নয়। Astro চাইলে request আসার সময় server-এ page তৈরি করতে পারে—সেটি On-Demand Rendering, যা ১৮ নম্বর টপিকে আছে।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/pages/blog/[id].astro:7-16` — Build time-এ blog collection থেকে post list নিয়ে page তৈরি করার প্রস্তুতি।
- `src/pages/index.astro:6-23` — Home page-এর data ও template থেকে HTML তৈরি হয়।
- `package.json:8-12` — `build` script হলো production output তৈরির command।

---

## 3. By Default Zero JavaScript

Astro-র একটি গুরুত্বপূর্ণ default হলো: **সাধারণ `.astro` component থেকে browser-এ অকারণে JavaScript পাঠানো হয় না।**

`.astro` ফাইলের উপরের Component Script/Frontmatter-এ লেখা import, variable, array map, conditional expression ইত্যাদি server/build side-এ execute হয়। এগুলোর output HTML-এ বসে যায়। সেই server-side code browser-এ পাঠানো হয় না।

কিন্তু এর অর্থ এই নয় যে Astro project-এ কখনো JavaScript থাকবে না। আপনি `<script>` লিখতে পারেন, অথবা React/Vue/Svelte-এর মতো framework component-কে client directive দিয়ে hydrate করতে পারেন। অর্থাৎ JavaScript **ইচ্ছা করে এবং প্রয়োজন অনুযায়ী** পাঠানো হয়।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/pages/index.astro:1-23` — `site` import, `socials.map()` এবং conditional badge browser-এ JavaScript হিসেবে যায় না; তৈরি HTML যায়।
- `src/pages/blog/index.astro:6-8,14-21` — Collection sort ও `.map()` build/render সময়ে কাজ করে।
- `src/pages/blog/[id].astro:7-16` — Post collection resolve ও Markdown render server/build side-এ হয়।
- ব্যতিক্রম: `src/components/Header.astro:28-38`-এ Dark Mode-এর জন্য browser-side script আছে এবং `src/pages/blog/[id].astro:31`-এ React island আছে।

---

## 4. Islands Architecture — সমুদ্র ও দ্বীপের উদাহরণ

একটি page-কে বিশাল সমুদ্র ভাবুন। সমুদ্রের পানি হলো static HTML—যেখানে লেখা, navigation, article ও সাধারণ content আছে। সেই সমুদ্রের মাঝে ছোট ছোট দ্বীপ হলো interactive UI—যেমন Like Button, search box, carousel বা login widget।

Astro-তে পুরো page-কে JavaScript দিয়ে hydrate করতে হয় না। শুধু interactive দ্বীপটিকে browser-এ চালানোর জন্য JavaScript পাঠানো হয়। তাই page-এর বাকি অংশ হালকা HTML-ই থাকে।

একই Astro page-এ প্রয়োজন অনুসারে React, Vue বা Svelte island রাখা যায়। তবে প্রতিটি framework-এর runtime ও component bundle প্রয়োজনমতো load হবে।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/components/LikeButton.jsx:1-11` — React দিয়ে তৈরি interactive Like Button।
- `src/pages/blog/[id].astro:31` — `<LikeButton client:visible />` দিয়ে এটিকে island হিসেবে hydrate করা হয়েছে।
- একই ফাইলের `19-29` লাইনে article content Astro/HTML হিসেবে render হচ্ছে; পুরো article React component নয়।

---

## 5. Astro কখন ব্যবহার করব না — Dashboard / Chat App-এ Next.js কেন ভালো fit হতে পারে

Astro সবচেয়ে ভালো fit যখন website-এর প্রধান কাজ content দেখানো—যেমন blog, portfolio, documentation, marketing page বা product landing page।

একটি dashboard বা real-time chat application-এ প্রায় প্রতিটি অংশ interactive হতে পারে:

- filter, sorting, pagination এবং live data refresh;
- form state, modal, tabs, drag-and-drop;
- real-time message, notification ও optimistic UI;
- একাধিক component-এর মধ্যে shared client state।

এ ধরনের app-এ React-centric framework যেমন **Next.js** অনেক সময় বেশি স্বাভাবিক developer experience দেয়। কারণ UI-এর বড় অংশ React component ও client/server data flow-কে কেন্দ্র করে তৈরি করা যায়।

এটি কোনো কঠোর নিয়ম নয়—Astro দিয়েও interactive application বানানো সম্ভব। সিদ্ধান্ত নেবেন app-এর প্রধান কাজ দেখে। যদি অধিকাংশ screen-ই app-like ও interactive হয়, Next.js সাধারণত ভালো starting point; যদি content প্রধান হয় এবং অল্প কিছু interactive widget থাকে, Astro খুব কার্যকর।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- এটি মূলত Astro বেছে নেওয়ার architectural reason; কোনো dashboard/chat implementation এই repository-তে নেই।
- `src/pages/blog/[id].astro:19-32` দেখুন: পুরো post static/content-oriented, কেবল Like Button interactive।

---

## 6. `.astro` ফাইলের ২টি অংশ — Component Script ও Template

একটি `.astro` ফাইল সাধারণত দুইটি প্রধান অংশে ভাগ করা হয়:

### A. Component Script / Frontmatter

ফাইলের শুরুতে তিনটি dash (`---`) দিয়ে block শুরু হয় এবং পরের তিনটি dash দিয়ে শেষ হয়। এখানে লেখা যায়:

- import;
- JavaScript/TypeScript variable;
- data fetching;
- props গ্রহণ;
- server-side logic;
- `getStaticPaths()`-এর মতো build-time function।

এই block-এর code browser-এ সরাসরি পাঠানো হয় না।

### B. Template

দ্বিতীয় `---`-এর নিচে HTML-এর মতো markup লেখা হয়। এখানে Astro component, HTML tag, expression `{...}`, conditional rendering এবং array map ব্যবহার করা যায়। Expression-এর final result HTML-এ render হয়।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/pages/index.astro:1-4` — Frontmatter-এ `BaseLayout` ও `site` import করা হয়েছে; `6-23` হলো Template।
- `src/components/Header.astro:1-3` — Component Script; `5-15` হলো Header markup; `17-26` scoped style; `28-38` browser script।
- `src/pages/blog/[id].astro:1-17` — Import, `getStaticPaths()`, props এবং Markdown rendering প্রস্তুতি; `19-32` হলো Template।

---

## 7. File-Based Routing — `src/pages/`-এ ফাইল রাখলেই route হয়

Astro-তে আলাদা করে router configuration লিখতে হয় না। `src/pages/` ফোল্ডারের file/folder structure থেকেই URL তৈরি হয়।

| File path | URL |
| --- | --- |
| `src/pages/index.astro` | `/` |
| `src/pages/about.astro` | `/about` |
| `src/pages/blog/index.astro` | `/blog` |
| `src/pages/blog/[id].astro` | `/blog/:id` — dynamic route |
| `src/pages/404.astro` | Not Found page |

`index.astro` সংশ্লিষ্ট folder-এর root route তৈরি করে। আর `[id].astro`-এর square bracket বোঝায় URL-এর ওই অংশটি variable parameter।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/pages/index.astro:1-23` — Home route `/`।
- `src/pages/about.astro:1-18` — About route `/about`।
- `src/pages/blog/index.astro:1-23` — Blog route `/blog`।
- `src/pages/blog/[id].astro:1-32` — প্রতিটি blog post-এর dynamic route।
- `src/pages/404.astro:1-8` — Not Found page।

---

## 8. Component + Props

Component হলো UI-এর reusable অংশ। একই markup বারবার copy/paste না করে একবার component বানিয়ে বিভিন্ন জায়গায় ব্যবহার করা যায়।

**Props** হলো parent component থেকে child component-এ পাঠানো data। HTML attribute-এর মতো component ব্যবহার করার সময় prop পাঠানো যায়। `.astro` component-এ `Astro.props` থেকে তা পাওয়া যায়। TypeScript `interface Props` দিয়ে prop-এর নাম ও type নির্ধারণ করা যায়।

উদাহরণ হিসেবে PostCard একই component হলেও প্রতিটি post-এর `title`, `description`, `pubDate` ও `url` আলাদা হতে পারে। Footer-এ `name` এবং `brand` পাঠানো হয়।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/components/PostCard.astro:1-10` — চারটি prop-এর type ও destructuring।
- `src/pages/blog/index.astro:14-21` — প্রতিটি post-এর data PostCard-এ পাঠানো হচ্ছে।
- `src/components/Footer.astro:1-9` — `name` ও `brand` prop গ্রহণ করা হচ্ছে।
- `src/layouts/BaseLayout.astro:28` — Footer-এ `site.name` ও `site.brand` পাঠানো হচ্ছে।

---

## 9. Scoped Style

একটি `.astro` component-এর `<style>` block default-ভাবে scoped থাকে। অর্থাৎ ওই component-এর CSS selector এমনভাবে transform করা হয়, যাতে style সাধারণত সেই component-এর element-এ সীমাবদ্ধ থাকে। ফলে একটি component-এর `nav` selector অন্য component-এর `nav`-কে অনিচ্ছাকৃতভাবে style করে না।

Global style দরকার হলে আলাদা CSS file তৈরি করে layout বা entry component-এ import করা যায়।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/components/Header.astro:17-26` — Header-এর `nav`, `.links` ও `.logo`-এর scoped style।
- `src/layouts/BaseLayout.astro:1` — `global.css` import করা হয়েছে।
- `src/styles/global.css:1-106` — পুরো site-এর global color, typography, container, button, tag ও layout style।

---

## 10. Layout + Slot

Layout হলো page-এর common outer structure। যেমন সব page-এ একই Header, Footer, `<head>`, favicon, meta tag বা content container লাগতে পারে। প্রতিটি page-এ এগুলো copy/paste না করে একটি layout বানানো হয়।

`<slot />` হলো layout-এর content placeholder। যে page layout ব্যবহার করে, তার opening ও closing layout tag-এর মাঝখানে দেওয়া content slot-এর জায়গায় render হয়।

ছবির frame-এর উদাহরণ ভাবুন: frame একই থাকে, কিন্তু প্রতিবার ভেতরের ছবি বদলে যায়। Layout হলো frame, আর Slot হলো ছবির জায়গা।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/layouts/BaseLayout.astro:15-30` — HTML shell, head, Header, main, Slot এবং Footer।
- `src/pages/index.astro:6-23` — Home content BaseLayout-এর ভেতরে পাঠানো হয়েছে।
- `src/pages/about.astro:8-18` — About page একই layout ব্যবহার করছে।
- `src/pages/blog/index.astro:11-23` এবং `src/pages/blog/[id].astro:19-32` — Blog listing ও individual post একই layout ব্যবহার করছে।

---

## 11. Content Collections + Zod Schema — ভুল করলে Astro কীভাবে ধরে ফেলে

Blog post-এর মতো structured content গুছিয়ে রাখার জন্য Astro Content Collections ব্যবহার করা হয়। এখানে প্রতিটি Markdown file-এর:

- **Frontmatter**-এ metadata থাকে—যেমন title, description, date, tags;
- **Body**-তে মূল article থাকে।

Collection loader বলে দেয় কোন folder থেকে কোন pattern-এর file পড়তে হবে। Schema বলে দেয় প্রতিটি content entry-তে কোন field থাকবে এবং তার type কী হবে। এই project-এ Astro-র সঙ্গে থাকা Zod API (`astro/zod`) দিয়ে validation করা হয়েছে।

বর্তমান schema:

- `title`: string;
- `description`: string;
- `pubDate`: `z.coerce.date()` — date input-কে Date value-তে convert/validate করে;
- `tags`: string-এর array।

কোনো Markdown file-এ `description` missing থাকলে, `title` string না হলে, বা `tags` array না হলে schema validation error দেখাবে। এতে ভুল content production build পর্যন্ত গিয়ে নীরবে ভুল UI তৈরি করার আগেই ধরা পড়ে।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/content.config.ts:1-15` — `defineCollection`, `glob` loader, Zod schema ও exported `collections`।
- `src/data/blog/why-astro.md:1-6` — একটি blog post-এর frontmatter।
- `src/data/blog/islands.md:1-6` এবং `src/data/blog/markdown-tips.md:1-6` — একই schema মেনে অন্য post metadata।
- `src/pages/blog/index.astro:2,6-8` — `getCollection('blog')` দিয়ে post পড়া ও sort করা।

---

## 12. Dynamic Route + `getStaticPaths()`

ধরুন আপনার blog-এ ৫০টি post আছে। প্রতিটি post-এর জন্য আলাদা `.astro` file হাতে তৈরি করা অপ্রয়োজনীয়। এর বদলে একটি dynamic route file ব্যবহার করা যায়—যেমন `[id].astro`।

কিন্তু project যদি static build হয়, Astro-কে build time-এই জানতে হবে কোন কোন URL তৈরি করতে হবে। `getStaticPaths()` সেই URL-গুলোর তালিকা দেয়।

এই project-এ function-টি:

1. `getCollection('blog')` দিয়ে সব post আনে;
2. প্রতিটি post-এর জন্য একটি object return করে;
3. `params.id`-তে `post.id` বসায়—এটাই URL-এর dynamic অংশ;
4. `props.post`-এ post data পাঠায়;
5. Astro প্রতিটি returned path-এর জন্য আলাদা HTML page তৈরি করে।

`render(post)` Markdown body-কে render করার জন্য `Content` component দেয়।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/pages/blog/[id].astro:7-13` — `getStaticPaths()` ও প্রতিটি post-এর params/props।
- `src/pages/blog/[id].astro:15-16` — নির্দিষ্ট post props থেকে নেওয়া এবং Markdown content render করা।
- `src/pages/blog/index.astro:6-8,14-21` — listing থেকে dynamic post URL তৈরি করা।

---

## 13. Dark Mode — কেন React লাগেনি, সাধারণ `<script>` যথেষ্ট

এই Dark Mode-এর কাজ খুব ছোট:

1. HTML root element (`document.documentElement`) ধরা;
2. `localStorage` থেকে আগে save করা theme পড়া;
3. `data-theme` attribute-এ `dark` বা `light` বসানো;
4. Button click হলে theme toggle করা;
5. নতুন পছন্দ আবার `localStorage`-এ save করা।

CSS-এ `[data-theme="dark"]` selector থাকায় root element-এর theme বদলালেই CSS variable-এর value বদলে যায়। ফলে পুরো site-এর background, text, border ও accent color পাল্টে যায়।

এই ছোট DOM interaction-এর জন্য React state, component tree বা framework runtime দরকার নেই। Browser-এর native JavaScript-ই যথেষ্ট। তবে এটি browser-side JavaScript—Astro-র zero-JS default-এর ব্যতিক্রম, যা আমরা ইচ্ছা করে যোগ করেছি।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/components/Header.astro:12,28-38` — Theme toggle button, localStorage read/write এবং click handler।
- `src/styles/global.css:1-11` — Light theme-এর CSS variables।
- `src/styles/global.css:13-21` — Dark theme-এর CSS variables।

---

## 14. React Like Button Island + Client Directives

Like Button এমন একটি UI যার নিজের state আছে। কতবার Like করা হয়েছে তা মনে রাখতে হবে এবং click করলে সংখ্যা সঙ্গে সঙ্গে update করতে হবে। এ ধরনের local state-এর জন্য React সুবিধাজনক।

`LikeButton.jsx`-এ `useState(0)` দিয়ে শুরুতে likes-এর মান ০ রাখা হয়েছে। Button click হলে `setLikes(likes + 1)` চলে। কিন্তু শুধু React component import করলেই browser-এ interactivity চালু হয় না। Astro default-ভাবে framework component hydrate করে না। তাই Client Directive দিয়ে বলতে হয় কখন component-কে browser-এ activate করতে হবে। এই activate হওয়ার প্রক্রিয়াকে hydration বলে।

### Client Directive-গুলোর মানে

- **`client:load`** — page load হওয়ার সঙ্গে সঙ্গে component hydrate/load হবে। Above-the-fold বা সঙ্গে সঙ্গে interaction দরকার এমন UI-তে ব্যবহার করুন।
- **`client:idle`** — browser-এর প্রাথমিক কাজ শেষ হয়ে idle হলে hydrate হবে। জরুরি নয় এমন widget-এর জন্য।
- **`client:visible`** — component viewport-এ দৃশ্যমান হলে hydrate হবে। নিচে থাকা Like Button-এর জন্য এটি ভালো, কারণ user scroll না করলে এর JavaScript দরকার নেই।
- **`client:media="(min-width: 768px)"`** — media query match করলেই component hydrate হবে। উদাহরণ: শুধু বড় screen-এ দরকার এমন UI।
- **`client:only="react"`** — server-এ component render না করে শুধু browser-এ React দিয়ে render করবে। Framework name দিতে হয়। SSR HTML দরকার নেই এমন component-এ ব্যবহার করা যায়।

এই directive-গুলো React/Vue/Svelte-এর মতো supported framework component-এর জন্য। সাধারণ HTML tag বা সাধারণ `.astro` component-এ লিখে framework hydration পাওয়া যায় না।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/components/LikeButton.jsx:1-11` — React `useState` ও click handler।
- `astro.config.mjs:5,8-10` — `@astrojs/react` integration register করা হয়েছে।
- `src/pages/blog/[id].astro:4,31` — LikeButton import করে `client:visible` ব্যবহার করা হয়েছে।
- **এই project-এ `client:load`, `client:idle`, `client:media` ও `client:only` ব্যবহার করা হয়নি**; এগুলো বিকল্প directive হিসেবে শেখার জন্য।

---

## 15. Performance Check — Network tab-এ Home-এ React কেন নেই, Post-এ কেন আসে

সঠিকভাবে production behavior দেখতে শুধু development server-এর Network tab-এর ওপর নির্ভর করবেন না। Dev server HMR ও development tooling-এর জন্য অতিরিক্ত script যোগ করতে পারে। আগে build করুন, তারপর preview চালান:

```bash
npm run build
npm run preview
```

এরপর browser DevTools → Network → JS filter দিয়ে পরীক্ষা করুন।

### Home ও About page

Home/About page-এ React component নেই। তাই React runtime বা Like Button island-এর hydration bundle দরকার হয় না। Page-এর মূল content তৈরি HTML হিসেবে আসে।

### Individual Post page

Post page-এ Like Button আছে। সেটি `client:visible` হওয়ায় page-এর শুরুতে button viewport-এর বাইরে থাকলে তার hydration code তখনই load হওয়ার কথা নয়। Scroll করে button viewport-এ আনলে Astro island loader, React runtime এবং button-এর প্রয়োজনীয় code load/hydrate হয়।

### Dark Mode script নিয়ে সূক্ষ্ম বিষয়

এই project-এ Header-এর ভেতরে আলাদা Dark Mode `<script>` আছে। তাই “Home page-এ কোনো JavaScript-ই নেই”—এভাবে বলা পুরোপুরি নির্ভুল নয়। সঠিক বক্তব্য হলো: Home page-এ **React island/framework hydration নেই**; Dark Mode-এর ছোট browser script আছে। Build output ও bundling অনুযায়ী এটি inline code বা ছোট JS asset হিসেবে দেখা যেতে পারে।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `src/pages/index.astro:6-23` — Home page-এ React island নেই।
- `src/pages/about.astro:8-18` — About page-এ React island নেই।
- `src/pages/blog/[id].astro:31` — শুধু post page-এ React Like Button island।
- `src/components/Header.astro:28-38` — Dark Mode browser script সব page-এ থাকা Header-এর সঙ্গে যুক্ত।

---

## 16. Build — `npm run build` করলে `dist/`-এ কী তৈরি হয়

Development server হলো coding ও hot reload-এর জন্য। Production-এর জন্য Astro build process চালায়:

```bash
npm run build
```

Astro সাধারণ static build mode-এ page-গুলো render করে `dist/` folder-এ production output রাখে। এর মধ্যে সাধারণত থাকে:

- page অনুযায়ী generated `.html` file;
- CSS ও optimized/static assets;
- `public/` folder-এর copied asset, যেমন favicon;
- দরকারি client-side script এবং React island-এর generated bundle।

`src/`-এর `.astro`, `.jsx`, `.ts` বা Markdown source file 그대로 public output নয়। Build process সেগুলো process করে browser-এ পরিবেশনযোগ্য output বানায়। Dynamic route-এর `getStaticPaths()` যত path return করে, static build-এ তত post page তৈরি হয়।

Build পরীক্ষা করতে:

```bash
npm run build
npm run preview
```

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `package.json:8-12` — `build` ও `preview` script।
- `src/pages/blog/[id].astro:7-13` — কোন কোন blog URL build হবে তা নির্ধারণ করে।
- `.gitignore:1-7` — `dist/` ও `node_modules/` Git থেকে ignore করা হয়েছে।

---

## 17. Deploy — Git push করলে কীভাবে automatic live হয়

Astro build তৈরি করে; hosting provider সেই build internet-এ serve করে। Git-based deployment-এর flow সাধারণত এমন:

1. Local project-এ code update;
2. `git add` ও `git commit`;
3. configured branch-এ `git push`;
4. Git-connected hosting provider নতুন commit detect করে;
5. provider dependencies install করে;
6. `npm run build` চালায়;
7. নতুন `dist/` output publish করে;
8. একই public URL-এ নতুন version serve হয়।

**গুরুত্বপূর্ণ:** শুধু `git push` করলেই সব hosting-এ নিজে নিজে deploy হবে না। Repository, branch, build command এবং output directory আগে hosting provider-এ configure করতে হয়; automatic deployment enabled থাকতে হয়। Course walkthrough-এ Hostinger Git-connected deployment এই কাজ করেছিল।

### এই প্রজেক্টে কোথায় ব্যবহার হয়েছে

- `README.md:69-71` — Git-connected hosting provider, build command এবং `dist` output সম্পর্কে নির্দেশনা।
- `.gitignore:1-7` — Build output ও dependencies Git-এ commit না করার নিয়ম।
- **এই ZIP-এ কোনো নির্দিষ্ট Hostinger/GitHub Actions deployment workflow file নেই**; automatic deployment hosting dashboard-এর বাইরে configure করতে হবে।

---

## 18. Advanced Topics

এই চারটি topic Astro ecosystem-এর পরবর্তী ধাপ। **বর্তমান `pras_play` source code-এ এগুলো implement করা নেই।** এগুলো কী এবং কখন কাজে লাগে তা এখানে বোঝানো হলো।

### 18.1 On-Demand Rendering / SSR

Static generation-এ HTML build time-এ তৈরি হয়। On-Demand Rendering-এ user request এলে server তখন page render করে। Logged-in user-এর profile, cookie-based personalization বা frequently changing data দেখাতে এটি কাজে লাগে।

সাধারণভাবে server adapter যোগ করতে হয় এবং নির্দিষ্ট route-এ `export const prerender = false` দিতে হয়। পুরো project request-time rendering করতে `output: 'server'` configure করা যায়। Static page ও on-demand page একই project-এ মেশানোও সম্ভব।

**এই প্রজেক্টে কোথায় ব্যবহার হয়েছে:** সরাসরি ব্যবহার হয়নি। `src/pages/blog/[id].astro:7-13`-এ `getStaticPaths()` build-time static generation-এর উদাহরণ—এটি on-demand rendering-এর বিপরীত approach।

আরও পড়ুন: <https://docs.astro.build/en/guides/on-demand-rendering/>

### 18.2 Server Islands

Client Island browser-এ React/Vue/Svelte component hydrate করে। Server Island আলাদা ধারণা: page-এর প্রধান অংশ আগে render/দেখানো যায়, আর personalized বা dynamic server-rendered component পরে আলাদাভাবে fetch করে বসানো হয়।

উদাহরণ: page-এর article আগে দেখা যাবে, কিন্তু user-specific avatar বা live account summary পরে আসতে পারে। সাধারণত component-এ `server:defer` directive, fallback content এবং compatible server adapter দরকার হয়। এটি client React hydration-এর সমান নয়—এখানে component rendering server side-এ হয়।

**এই প্রজেক্টে কোথায় ব্যবহার হয়েছে:** ব্যবহার হয়নি। `src/pages/blog/[id].astro:31`-এর `client:visible` হলো browser-side React island; Server Island নয়।

আরও পড়ুন: <https://docs.astro.build/en/guides/server-islands/>

### 18.3 Astro Actions

Actions হলো client থেকে server-side function call করার type-safe পদ্ধতি। Form বা UI interaction থেকে data পাঠানো, Zod দিয়ে input validation করা, server-এ কাজ সম্পন্ন করা এবং standardized result/error ফেরত দেওয়া যায়। এতে অনেক ক্ষেত্রে আলাদা manual API endpoint ও fetch boilerplate কমে।

উদাহরণ: newsletter signup, comment submit, booking form বা database-এ নতুন record তৈরি। Action সাধারণত `src/actions/index.ts`-এ define করা হয় এবং `astro:actions` থেকে call করা যায়। Data validation-এর জন্য Zod ব্যবহার করা যায়।

**এই প্রজেক্টে কোথায় ব্যবহার হয়েছে:** ব্যবহার হয়নি; repository-তে `src/actions/` folder বা Action definition নেই। `src/content.config.ts:7-12`-এ Zod আছে, তবে সেটি Content Collection validation-এর জন্য—Astro Action নয়।

আরও পড়ুন: <https://docs.astro.build/en/guides/actions/>

### 18.4 View Transitions

View Transitions page navigation-এর সময় content change-কে smooth ও animated করতে সাহায্য করে। Normal full-page navigation-এর মতো abrupt refresh না দেখিয়ে পুরোনো ও নতুন page-এর মধ্যে transition করা যায়। Astro-তে shared layout/head-এ transition router component যোগ করে site-wide navigation transition চালু করা যায়; element-level transition directive দিয়েও animation control করা যায়।

এটি page-এর content বা data-fetching logic-এর বিকল্প নয়; মূলত navigation experience উন্নত করে। Browser support অনুযায়ী fallback behavior-ও বিবেচনা করতে হয়।

**এই প্রজেক্টে কোথায় ব্যবহার হয়েছে:** ব্যবহার হয়নি। `src/layouts/BaseLayout.astro:15-30` shared layout হওয়ায় ভবিষ্যতে transition feature যোগ করার সম্ভাব্য স্থান, কিন্তু বর্তমান কোডে View Transition component import করা নেই।

আরও পড়ুন: <https://docs.astro.build/en/guides/view-transitions/>

---