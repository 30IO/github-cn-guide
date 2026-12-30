(() => {
  if (document.getElementById("github-chinese-guide")) return;
  const host = document.createElement("div");
  host.id = "github-chinese-guide";
  const root = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = `
    :host { all:initial; color-scheme:light; --bg:#ffffff; --ink:#172234; --muted:#495b74;
      --line:#d6e1ef; --accent:#214b96; --wash:#eaf2ff; }
    @media (prefers-color-scheme:dark) {
      :host { color-scheme:dark; --bg:#171f2e; --ink:#eef4ff; --muted:#becce1;
        --line:#435471; --accent:#b6d0ff; --wash:#233755; }
    }
    * { box-sizing:border-box; }
    [hidden] { display:none !important; }
    button,input { font:inherit; }
    button { color:inherit; cursor:pointer; }
    button:focus-visible,input:focus-visible,summary:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
    .dock,.hint { position:fixed; z-index:2147483000; color:var(--ink);
      font:14px/1.55 Inter,"Microsoft YaHei",system-ui,sans-serif; }
    .project-shortcut { position:fixed; z-index:2147482998; padding:4px 10px; border:1px solid var(--line);
      border-radius:8px; background:var(--bg); color:var(--accent); box-shadow:0 3px 12px #101b381a;
      font:600 13px/1.55 Inter,"Microsoft YaHei",system-ui,sans-serif; }
    .project-form { display:grid; justify-items:start; gap:8px; margin-top:2px; }
    .dock { right:16px; bottom:16px; display:grid; justify-items:end; gap:9px; }
    .launch, .small { background:var(--bg); border:1px solid var(--line); color:var(--accent); }
    .launch { padding:8px 16px; border-radius:20px; font-weight:700; box-shadow:0 3px 18px #101b3825; }
    .launch[data-enabled="true"] { background:var(--wash); }
    .panel,.hint { background:var(--bg); border:1px solid var(--line); border-radius:14px;
      box-shadow:0 10px 36px #101b3830; }
    .panel { padding:14px; width:min(330px,calc(100vw - 32px)); max-height:min(440px,calc(100vh - 80px)); overflow:auto; }
    .hint { width:min(300px,calc(100vw - 20px)); max-height:calc(100vh - 20px); overflow:auto;
      padding:12px 14px; border-inline-start:3px solid var(--accent); }
    .hint[popover] { inset:auto; margin:0; }
    .hint.commit-message-hint { display:flex; align-items:center; gap:8px; width:max-content;
      padding:4px 8px; border-radius:8px; white-space:nowrap; }
    .commit-message-hint .header { display:contents; }
    .commit-message-hint h3, .hint.commit-message-hint p { font-size:13px; }
    .hint.commit-message-hint p { margin:0; }
    .commit-message-hint .close { order:1; padding:2px; }
    .header { display:flex; align-items:baseline; justify-content:space-between; gap:8px; }
    h2,h3,p { margin:0; overflow-wrap:anywhere; }
    h2,h3 { font-size:15px; }
    .help,.message,.english { color:var(--muted); font-size:13px; }
    .help,.message,.hint p { margin-top:6px; }
    .hint summary { cursor:pointer; color:var(--accent); margin-top:8px; }
    .small { border-radius:7px; padding:3px 7px; white-space:nowrap; }
    .close { border:0; background:none; color:var(--muted); line-height:1; padding:4px; }
    .search { width:100%; margin-top:10px; padding:7px 9px; border:1px solid var(--line);
      background:var(--bg); color:var(--ink); border-radius:8px; }
    .results { display:grid; gap:3px; }
    .result,.task,.panel-link { background:none; border:0; border-radius:7px; text-align:left; padding:7px 8px; }
    .result:hover,.result:focus-visible,.task:hover,.task:focus-visible,.panel-link:hover,.panel-link:focus-visible { background:var(--wash); }
    .panel-actions { display:flex; flex-wrap:wrap; align-items:center; gap:4px; margin-top:9px; }
    .feedback-link { margin-inline-start:auto; color:var(--accent); text-decoration:none; white-space:nowrap; }
    .feedback-link:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
    .result span,.task span { display:block; }
    .tasks { display:grid; gap:4px; margin:8px 0; }
    .tasks .task { border:1px solid var(--line); }
    .hint-action,.copy-download { margin-top:8px; }
    .target { all:initial; position:fixed; z-index:2147482999; pointer-events:none;
      border:2px solid #4d8aff; border-radius:6px; box-shadow:0 0 0 2px #4d8aff26; }
  `;

  const contributionLegend = ".js-yearly-contributions .float-right > span";
  const profileSidebarControls = ".h-card :is(input[type='submit'], button, a)";
  const settingsFrame = "main #settings-frame";
  const developerSettingsNavigation = "nav[aria-label='Developer settings']";
  const settingsNavigation = `nav[aria-label='User settings'], ${developerSettingsNavigation}`;
  const settingsContent = `:is(${settingsFrame}, main:has(${developerSettingsNavigation}))`;
  const repositorySettingsNavigation = "main nav[aria-label='General settings']";
  const repositorySettingsContent = "main #options_bucket";
  const commitMessageTrigger = "summary:is([aria-labelledby~='merge-commit-message-heading'],[aria-labelledby~='squash-commit-message-heading'])";
  const commitMessageOption = `details:has(> ${commitMessageTrigger}) [role='menuitemradio']`;
  const settingsControls = "h1,h2,h3,h4,[role='heading'],th,legend,label,dt,button,a,summary,input:not([type='hidden']),textarea,select,[role='button'],[role='menuitem'],[role='menuitemcheckbox'],[role='menuitemradio'],[role='tab'],[role='switch']";
  const accountSettingsFields = new Map([
    ["search-user", "Search by username, full name, or email address"],
    ["login", "Enter a new username"], ["sudo_login", "Your username or email"],
    ["confirmation_phrase", "Deletion confirmation phrase"]
  ]);
  const profileSettingsFields = new Map([
    ["user_display_name", "Name"], ["user_profile_email", "Public email"], ["user_profile_bio", "Bio"],
    ["user_profile_pronouns_select", "Pronouns"], ["user_profile_pronouns", "Pronouns"],
    ["user_profile_blog", "URL"], ["user_profile_company", "Company"], ["user_profile_location", "Location"],
    ["user_profile_display_local_time_zone", "Display current local time"], ["user_profile_local_time_zone_name", "Time zone"],
    ["user_orcid", "ORCID iD"], ["user_private", "Make profile private and hide activity"],
    ["user_show_private_contribution_count", "Include private contributions on my profile"],
    ["user_achievements_enabled", "Show Achievements on my profile"],
    ["user_profile_hireable", "Available for hire"],
    ["user_profile_spoken_language_preference_code", "Preferred spoken language"]
  ]);
  const controls = `button,a,summary,input[type='search'],input[aria-label^='Find a repository'],.h-card input[type='submit'],[role='button'],[role='menuitem'],[role='menuitemradio'],[role='tab'],h2,h3,${contributionLegend},:is(${settingsContent}, ${repositorySettingsContent}) :is(${settingsControls}),[role='menuitemcheckbox']`;
  const newRepositoryControls = `${controls}, h1, label, input:not([type='hidden']), textarea, [role='switch'], [role='option']`;
  const newIssueControls = `${controls}, h1, legend, label, input:not([type='hidden']), textarea, [role='option']`;
  const newRepositoryFieldNames = new Map([
    ["owner-dropdown-header-button", "Owner"], ["repository-name-input", "Repository name"],
    ["visibility-anchor-button", "Choose visibility"], ["add-readme", "Add README"],
    ["add-gitignore", "Add .gitignore"], ["add-license", "Add license"]
  ]);
  const repositoryNavigation = "nav[aria-label='Repository'], nav[aria-label='Repository navigation'], #repository-container-header";
  const profileNavigation = "nav[aria-label='User'], nav[aria-label='User profile']";
  const organizationNavigation = "nav[aria-label='Organization']";
  const organizationRepositorySidebar = "aside[aria-label='Repository filters']";
  const organizationControls = "main h4, main span.Label, main input#repos-list-filter-input, main input[type='submit'][aria-label]";
  const organizationFilters = new Map([["type-options", "Type"], ["language-options", "Language"], ["sort-options", "Sort"]]);
  const organizationRepoLinks = new Map([["stargazers", "Stars"], ["forks", "Forks"], ["issues", "Issues"], ["pulls", "Pull requests"]]);
  const globalHeader = "header[aria-label='Global navigation menu']";
  const createMenuLabel = /^Create new(?:\.{3}|…)?$/i;
  const copilotMenuTrigger = ":is(button,[role='button']):is([aria-label='Open Copilot…' i],[aria-label='Open Copilot...' i],[aria-label='Open Copilot' i])";
  const siteFooter = "footer:not(main footer), [role='contentinfo']:not(main [role='contentinfo'])";
  const profileHeadings = ".js-pinned-items-reorder-container > h2, #js-contribution-activity > h2";
  const authoredContent = ".markdown-body, [data-testid='readme'], [itemprop~='description'], [itemprop~='name'], .p-name, .p-nickname";
  const profileControls = "input[aria-label^='Find a repository'], summary, button[aria-label='Star this repository'], button[aria-label='Unstar this repository']";
  const profileSections = [
    [".js-yearly-contributions #js-contribution-activity-description", "Contributions"],
    [".h-card a[href$='?tab=achievements']", "Achievements"],
    [".h-card a[href$='?tab=followers']", "Followers"],
    [".h-card a[href$='?tab=following']", "Following"],
    ["main a[aria-label^='Contribution activity in ']", "Contribution year"],
    ["#js-contribution-activity .contribution-activity-show-more", "Show more activity"]
  ];
  const menus = "[role='menu'],[role='dialog'],dialog[open],[popover]:popover-open,[data-component='AnchoredOverlay']";
  const watchDialog = "[role='dialog'][data-component='Dialog']";
  const watchFields = "[data-component='FormControl'] :is(label,input[type='checkbox'],p)";
  const globalNavigationLinks = new Map([
    ["/dashboard", "Home"], ["/feed", "Feed"], ["/issues", "All issues"], ["/pulls", "All pull requests"],
    ["/repos", "All repositories"], ["/projects", "Projects"], ["/discussions", "Discussions"],
    ["/codespaces", "Codespaces"], ["/copilot", "Copilot"], ["/explore", "Explore"],
    ["/marketplace", "Marketplace"], ["/mcp", "MCP registry"]
  ]);
  const globalHeaderLinks = new Map([
    ["/issues", "All issues"], ["/pulls", "All pull requests"],
    ["/repos", "All repositories"], ["/notifications", "Notifications"],
    ["/copilot", "Chat with Copilot"]
  ]);
  const accountNavigationLinks = new Map([
    ["/settings/organizations", "Organizations"], ["/settings/enterprises", "Enterprises"],
    ["/sponsors/accounts", "Sponsors"], ["/settings/profile", "Settings"], ["/settings", "Settings"],
    ["/settings/copilot", "Copilot settings"], ["/settings/appearance", "Appearance"],
    ["/settings/accessibility", "Accessibility"], ["/organizations/enterprise_plan", "Try Enterprise"],
    ["/logout", "Sign out"]
  ]);
  const accountProfileTabs = new Map([["repositories", "Repositories"], ["stars", "Stars"]]);
  const searchTrigger = "button[aria-label*='type / to search' i], button[aria-label*='open quick search' i]";
  const searchTypes = new Map([
    ["code", "Code"], ["repositories", "Repositories"], ["issues", "Issues"], ["pullrequests", "Pull requests"],
    ["ai_resources", "AI resources"], ["discussions", "Discussions"], ["users", "Users"], ["commits", "Commits"],
    ["registrypackages", "Packages"], ["wikis", "Wikis"], ["topics", "Topics"], ["marketplace", "Marketplace"]
  ]);
  const inlineSearchLabels = new Set(["Search", "Filter by", "Repositories"]);
  const repositoryCounterLinks = "main a[data-component='Button']:is([href$='/branches'],[href$='/tags'])";
  const terms = githubGuideTerms.map(([english, chinese, summary, aliases = [], detail = "", context = ""]) => ({
    english, chinese, summary, detail, context, labels: [english, ...aliases].map(normalize)
  }));
  const aliases = new Map();
  for (const term of terms) {
    for (const label of term.labels) {
      if (!aliases.has(label)) aliases.set(label, []);
      aliases.get(label).push(term);
    }
  }
  const sharedSettingsTerms = indexSettingsTerms(githubSettingsSharedTerms);
  const repositorySettingsLabels = indexSettingsTerms(githubRepositorySettingsNavigationTerms);
  const repositoryGeneralLabels = indexSettingsTerms(githubRepositoryGeneralTerms);
  const settingsTermsByPath = githubSettingsPages.flatMap(([paths, entries]) => {
    const definitions = indexSettingsTerms(entries);
    return paths.map((path) => [path, definitions]);
  }).sort(([a], [b]) => b.length - a.length);

  const dock = create("div", "dock");
  const panel = create("section", "panel");
  panel.id = "guide-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", "GitHub 中文引导");
  const heading = create("div", "header");
  const modeButton = makeButton("small", "", () => setAutomaticHints(!automaticHints));
  modeButton.classList.add("mode");
  heading.append(create("h2", "", "GitHub 中文引导"), modeButton);
  const help = create("p", "help", "把鼠标移到 GitHub 的按钮或菜单项上，就地看中文解释。");
  const search = create("input", "search");
  search.type = "search";
  search.placeholder = "搜索本页功能，如「项目说明」";
  search.setAttribute("aria-label", "搜索本页已识别的功能");
  const results = create("div", "results");
  const findProject = makeButton("small", "带我找项目", () => guideProject());
  const download = makeButton("small", "带我找下载", guideDownload);
  const message = create("p", "message");
  message.setAttribute("role", "status");
  const panelMain = create("div", "panel-main");
  const reopenIntro = makeButton("panel-link", "新手引导", () => showIntro(true));
  const feedback = create("a", "panel-link feedback-link", "反馈与建议");
  feedback.href = "https://github.com/30IO/github-cn-guide/issues/new";
  feedback.target = "_blank";
  feedback.rel = "noopener noreferrer";
  const panelActions = create("div", "panel-actions");
  panelActions.append(download, findProject, reopenIntro, feedback);
  panelMain.append(help, search, message, results, panelActions);
  const intro = create("section", "onboarding");
  intro.hidden = true;
  intro.setAttribute("aria-label", "首次使用");
  intro.append(create("p", "help", "选一件你现在想做的事。"));
  const tasks = create("div", "tasks");
  for (const [task, title, description] of [
    ["find", "找项目", "用项目名或关键词搜仓库。"],
    ["understand", "认识仓库", "找到项目说明，了解用途和用法。"],
    ["download", "下载软件", "找发布版本，了解附件适用的系统。"]
  ]) {
    const button = makeButton("task", "", () => startTask(task));
    button.append(create("span", "", title), create("span", "english", description));
    tasks.append(button);
  }
  const skipIntro = makeButton("panel-link", "跳过", () => {
    finishIntro();
    setPanel(false);
    launch.focus();
  });
  intro.append(tasks, skipIntro);
  panel.append(heading, panelMain, intro);
  const launch = makeButton("launch", "中文引导", togglePanel);
  launch.setAttribute("aria-controls", panel.id);
  launch.setAttribute("aria-expanded", "false");
  dock.append(panel, launch);

  const targetOutline = create("div", "target");
  targetOutline.hidden = true;
  targetOutline.setAttribute("aria-hidden", "true");
  const hint = create("section", "hint");
  hint.id = "guide-hint";
  hint.hidden = true;
  hint.setAttribute("aria-label", "中文术语解释");
  const hintHeading = create("div", "header");
  const hintTitle = create("h3");
  hintTitle.tabIndex = -1;
  const hintClose = makeButton("close", "×", () => dismissHint(true));
  hintClose.setAttribute("aria-label", "关闭当前解释");
  hintHeading.append(hintTitle, hintClose);
  const hintSummary = create("p");
  const hintDetails = create("details");
  const hintDetail = create("p");
  hintDetails.append(create("summary", "", "操作细节"), hintDetail);
  const downloadHelp = create("details", "download-help");
  const copyLink = makeButton("small copy-download", "复制原下载链接", copyDownloadLink);
  const copyStatus = create("p", "message");
  copyStatus.setAttribute("role", "status");
  downloadHelp.append(create("summary", "", "下载慢或失败？"),
    create("p", "", "先打开浏览器的下载记录。若显示失败，可以重试。你也可以复制附件的 GitHub 原链接，交给自己常用的下载工具。"),
    copyLink, copyStatus);
  const hintAction = makeButton("small hint-action", "回到仓库看项目说明", () => {
    const repoPath = repositoryPath();
    if (!repoPath) return;
    writePreference("session", pendingTask, "understand:" + repoPath);
    location.assign(repoPath);
  });
  hintAction.hidden = true;
  const projectForm = create("form", "project-form");
  projectForm.hidden = true;
  const projectInstructions = create("p", "help");
  const projectInput = create("input", "search");
  projectInput.type = "search";
  projectInput.required = true;
  projectInput.placeholder = "项目名或用途，如 screenshot";
  projectInput.setAttribute("aria-label", "输入要找的项目名或用途");
  const submitProject = create("button", "small", "搜仓库");
  submitProject.type = "submit";
  projectForm.append(projectInstructions, projectInput, submitProject);
  panelActions.before(projectForm);
  hint.append(hintHeading, hintSummary, hintDetails, downloadHelp, hintAction);
  const projectShortcut = makeButton("project-shortcut", "带我找项目", () => guideProject());
  projectShortcut.hidden = true;
  root.append(style, targetOutline, projectShortcut, hint, dock);
  host.lang = "zh-CN";

  const disabledPreference = "github-chinese-guide:disabled";
  const pendingProject = "github-chinese-guide:project-search";
  const introSeen = "github-chinese-guide:intro-seen";
  const pendingSearchTask = "github-chinese-guide:search-task";
  const pendingTask = "github-chinese-guide:repository-task";
  let firstRun = !readPreference("local", introSeen);
  let projectTask = "find";
  let automaticHints = readPreference("session", disabledPreference) !== "true";
  let current = null;
  let hovered = null;
  let pinned = false;
  let hoverTimer;
  let hideTimer;
  let frame = 0;
  let currentView = "";
  let activeSettingsDialog = null;
  let releaseTarget = null;
  let pendingZip = null;
  let browserArchitecture;
  let globalSearch = null;
  let labeled = new Set();
  const pendingDownload = "github-chinese-guide:download-destination";

  function readPreference(scope, key) {
    try { return window[scope + "Storage"].getItem(key); }
    catch { return null; }
  }

  function writePreference(scope, key, value) {
    try {
      const storage = window[scope + "Storage"];
      if (value === null) storage.removeItem(key);
      else storage.setItem(key, value);
    } catch { /* The guide also works when storage is unavailable. */ }
  }

  function normalize(value) {
    return value.trim().toLowerCase().replace(/\s+/g, " ")
      .replace(/[·\s]*\(\d[\d,.]*\s*[km]?\+?\s*\)$/i, "")
      .replace(/[·\s]*\d[\d,.]*\s*[km]?\+?$/i, "").trim();
  }

  function settingsLabel(value) {
    return normalize(value.replace(/[*:]+\s*$/, ""));
  }

  function indexSettingsTerms(entries) {
    const index = new Map();
    for (const [english, chinese, summary, alternatives = []] of entries) {
      const labels = [english, ...alternatives].map(settingsLabel);
      const term = { english, chinese, summary, detail: "", labels };
      for (const label of labels) index.set(label, term);
    }
    return index;
  }

  function settingsTermGroups() {
    const pathname = location.pathname;
    return settingsTermsByPath
      .filter(([path]) => pathname === path || pathname.startsWith(path + "/"))
      .map(([, definitions]) => definitions);
  }

  function create(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function makeButton(className, label, click) {
    const node = create("button", className, label);
    node.type = "button";
    node.addEventListener("click", click);
    return node;
  }

  function repoMain() {
    const main = document.querySelector("main");
    return main && document.querySelector(`${repositoryNavigation}, #code-tab`) ? main : null;
  }

  function repositoryPath() {
    return repoMain() ? location.pathname.split("/").slice(0, 3).join("/") : "";
  }

  function profileNav() {
    if (!/^\/[^/]+\/?$/.test(location.pathname)) return null;
    return [...document.querySelectorAll(profileNavigation)].find((nav) =>
      nav.querySelector("a[href*='?tab=repositories']")) ?? null;
  }

  function organizationNav() {
    if (!/^\/(?:[^/]+|orgs\/[^/]+\/(?:repositories|projects|packages|people|followers))\/?$/i.test(location.pathname)) return null;
    const nav = document.querySelector(organizationNavigation);
    return nav?.querySelector("a[href^='/orgs/'][href$='/repositories']") ? nav : null;
  }

  function pageKind() {
    if (location.pathname === "/search") return "search";
    if (["/", "/dashboard", "/dashboard/"].includes(location.pathname)) return "home";
    if (location.pathname === "/settings/profile") return "profile-settings";
    if (newRepositoryForm()) return "new-repository";
    if (newIssueForm()) return "new-issue";
    if (repositorySettingsPage()) return "repository-settings";
    if (document.querySelector(settingsNavigation) ||
        (settingsTermGroups().length && document.querySelector(settingsContent))) return "settings";
    if (repoMain()) return "repository";
    if (organizationNav()) return "organization";
    return profileNav() ? "profile" : "";
  }

  function repositorySettingsPage() {
    return /^\/[^/]+\/[^/]+\/settings(?:\/|$)/.test(location.pathname) &&
      Boolean(document.querySelector(repositorySettingsNavigation));
  }

  function newRepositoryForm() {
    return /^\/new\/?$/.test(location.pathname) ? document.getElementById("repository-name-input")?.closest("main form") : null;
  }

  function newIssueForm() {
    return /^\/[^/]+\/[^/]+\/issues\/new\/?$/.test(location.pathname)
      ? document.getElementById("issue-create-pane-title")?.closest("main") : null;
  }

  function matchNewIssue(element) {
    const labelledBy = (element.getAttribute("aria-labelledby") ?? "").trim().split(/\s+/);
    const labels = [
      element.getAttribute("aria-label"),
      labelledBy.map(id => document.getElementById(id)?.textContent).join(" "),
      element.labels?.[0]?.textContent,
      element.getAttribute("placeholder"),
      element.innerText
    ];
    for (const label of labels) {
      if (!label || label.length > 170) continue;
      const clean = label.trim().replace(/\s*\(\s*(?:control|ctrl|command|⌘|shift|alt)\b[\s\S]*\)$/i, "").replace(/\s*\*$/, "");
      const term = termByLabel(element, /^Status:/i.test(clean) ? "Status" : clean, "new-issue");
      if (term) return term;
    }
    return null;
  }

  function match(element) {
    if (!(element instanceof HTMLElement) || element.closest(authoredContent)) return null;
    if (element.closest(globalHeader)) {
      if (element.matches("button,[role='button']") && createMenuLabel.test(ariaLabelText(element))) {
        return discoveryTerm(element, "Create new…", "global-create");
      }
      if (element.matches(copilotMenuTrigger)) return discoveryTerm(element, "Open Copilot…", "copilot-header");
      if (element.matches(":is(a,button,[role='button'])[aria-label='Chat with Copilot' i]")) {
        return discoveryTerm(element, "Chat with Copilot", "global-navigation");
      }
      if (element instanceof HTMLAnchorElement && element.origin === location.origin) {
        const name = globalHeaderLinks.get(element.pathname);
        if (name) return discoveryTerm(element, name, "global-navigation");
      }
    }
    const subscription = matchWatchOption(element);
    if (subscription) return subscription;
    const repoPath = location.pathname.split("/").slice(0, 3).join("/");
    if (element.matches(repositoryCounterLinks) && element.origin === location.origin) {
      if (element.pathname === repoPath + "/branches") return discoveryTerm(element, "Branches");
      if (element.pathname === repoPath + "/tags") return discoveryTerm(element, "Tags");
    }
    if (element instanceof HTMLAnchorElement && element.origin === location.origin &&
        element.pathname === repoPath + "/agents" && element.closest(repositoryNavigation)) {
      return discoveryTerm(element, "Agents", "navigation");
    }
    if (element instanceof HTMLAnchorElement && onReleasesPage() && element.closest("main") &&
        element.origin === location.origin) {
      if (element.pathname.startsWith(repoPath + "/releases/download/")) {
        let filename = element.pathname.split("/").at(-1);
        try { filename = decodeURIComponent(filename); } catch { /* Keep the encoded filename. */ }
        const device = navigator.userAgentData?.platform || navigator.platform;
        const system = /windows|win32/i.test(device) ? "Windows" : /mac/i.test(device) ? "macOS"
          : /^linux/i.test(device) && !/android/i.test(navigator.userAgent) ? "Linux" : "";
        const term = githubGuideReleaseFile(filename, system);
        return { element, label: filename, term, downloadUrl: term.isPackageOrArchive ? element.origin + element.pathname : "" };
      }
      if (element.pathname.startsWith(repoPath + "/archive/") && /^source code/i.test(element.textContent.trim())) {
        return discoveryTerm(element, "Source code");
      }
    }
    const globalMenu = globalMenuContext(element);
    if (globalMenu) return matchGlobalMenu(element, globalMenu);
    if (element.closest(siteFooter)) {
      if (!element.matches("a,button,[role='button']")) return null;
      const label = element.innerText.trim() || element.getAttribute("aria-label") || "";
      const term = aliases.get(normalize(label))?.find((item) => item.context === "footer");
      return term ? { element, term, label } : null;
    }
    if (element.matches(searchTrigger)) return discoveryTerm(element, "Search");
    if (location.pathname === "/search") return matchSearch(element);
    if (newRepositoryForm()) return matchNewRepository(element);
    if (newIssueForm()?.contains(element)) return matchNewIssue(element);
    if (repositorySettingsPage() && !element.closest(repositoryNavigation)) {
      if (element.closest(repositorySettingsNavigation)) {
        const label = element instanceof HTMLAnchorElement && element.pathname.endsWith("/settings/actions")
          ? "Actions general" : element.innerText.trim().split("\n")[0];
        const term = repositorySettingsLabels.get(settingsLabel(label));
        return term ? { element, term, label } : null;
      }
      if (location.pathname.replace(/\/$/, "").endsWith("/settings")) {
        return matchSettingsContent(element, [repositoryGeneralLabels], repositorySettingsContent);
      }
      return null;
    }
    if (element.closest(settingsNavigation)) return matchSettingsNavigation(element);
    if (element.matches("nav[aria-label='Breadcrumbs'] a[href='/settings']")) {
      return discoveryTerm(element, "Settings", "account-navigation");
    }
    if (location.pathname === "/settings/profile") return matchProfileSettings(element);
    if (location.pathname === "/settings/admin") return matchAccountSettings(element);
    const settingsGroups = settingsTermGroups();
    if (settingsGroups.length) return matchSettingsContent(element, settingsGroups);
    if (document.querySelector(settingsNavigation)) return null;
    const organization = organizationNav();
    if (organization) return matchOrganization(element, organization);
    const profile = profileNav();
    if (profile) {
      const section = profileSections.find(([selector]) => element.matches(selector));
      if (section) return discoveryTerm(element, section[1], "profile");
      if (element.matches(profileSidebarControls)) {
        const action = (element instanceof HTMLInputElement ? element.value : element.innerText).trim();
        if (element instanceof HTMLButtonElement && action === "Block or report user") {
          return discoveryTerm(element, action, "profile");
        }
        const formPath = element.closest("form")?.getAttribute("action")?.split("?")[0] ?? "";
        if (["Follow", "Unfollow"].includes(action) &&
            (/\/(unfollow|follow)\/?$/.test(formPath) || element.getAttribute("aria-label")?.startsWith(action + " ") ||
            (element instanceof HTMLAnchorElement && element.pathname === "/login"))) {
          return discoveryTerm(element, action, "profile");
        }
      }
      if (element.matches(".js-yearly-contributions a") && element.innerText.trim() === "Learn how we count contributions") {
        return discoveryTerm(element, "Learn how we count contributions", "profile");
      }
      if (element.matches(contributionLegend) && ["Less", "More"].includes(element.innerText.trim())) {
        return discoveryTerm(element, element.innerText.trim(), "profile");
      }
    }
    const inNavigation = Boolean(element.closest(repositoryNavigation));
    const inContent = inNavigation || profile?.contains(element) || Boolean(element.closest("main"));
    const inMenu = Boolean(element.closest(menus));
    if (!inContent && !inMenu) return null;
    const isProfileHeading = Boolean(profile && element.matches(profileHeadings));
    if (profile && !profile.contains(element) && !isProfileHeading && !element.matches(profileControls)) return null;
    if (element instanceof HTMLAnchorElement && !inNavigation && !profile?.contains(element) &&
        element.origin === location.origin && element.pathname !== "/login" &&
        (/^\/[^/]+(?:\/[^/]+)?\/?$/.test(element.pathname) && element.hash !== "#readme" ||
         /^\/[^/]+\/[^/]+\/(blob|tree)\//.test(element.pathname)) &&
        !element.closest("nav[aria-label='Repository files']")) return null;
    if (element.matches("h2,h3") && !isProfileHeading &&
        [...element.querySelectorAll("a[href]")].some((link) =>
          link.origin === location.origin && /^\/[^/]+(?:\/[^/]+)?\/?$/.test(link.pathname))) return null;
    const visibleText = isProfileHeading ? element.innerText.trim().split("\n")[0] : element.innerText;
    const candidates = [element.getAttribute("aria-label"), visibleText,
      element.getAttribute("title"), element.getAttribute("placeholder")];
    if (element instanceof HTMLAnchorElement && /^\/[^/]+\/[^/]+\/releases\/?$/.test(element.pathname)) {
      candidates.push("Releases");
    }
    if (element.id === "download-zip") candidates.push("Download ZIP");
    const inRepoNavigation = inNavigation && !inMenu;
    for (const label of candidates) {
      if (!label || label.length > 130) continue;
      const matches = aliases.get(normalize(label));
      const term = matches?.find((item) =>
        (item.context === "navigation" && inRepoNavigation) || (item.context === "inside-menu" && inMenu) ||
        (item.context === "profile" && profile))
        ?? matches?.find((item) => !item.context && item.english !== "Repositories");
      if (term) return { element, term, label: label.trim() };
    }
    return null;
  }

  function matchNewRepository(element) {
    const context = "new-repository";
    const label = ariaLabelText(element) || element.labels?.[0]?.innerText || element.innerText.trim();
    const dialog = element.closest("[role='dialog'],dialog[open]");
    const dialogTitle = ariaLabelText(dialog);
    if (dialogTitle === "Choose a .gitignore template" || dialogTitle === "Choose a license") {
      const result = termByLabel(element, label, context);
      if (result || !element.matches("[role='option']") || !label) return result;
      const help = discoveryTerm(element, dialogTitle, context);
      return { ...help, label, term: { ...help.term, english: label } };
    }
    if (element.matches("[role='menuitemradio'],[role='menuitem']")) {
      const trigger = element.closest("[role='menu']")?.getAttribute("aria-labelledby");
      if (trigger === "visibility-anchor-button") return termByLabel(element, label.split("\n")[0], "new-repository-visibility");
      if (trigger === "owner-dropdown-header-button") return discoveryTerm(element, "Owner", context);
    }
    if (!element.closest("main")) return null;

    const labelIds = (element.getAttribute("aria-labelledby") || "").split(/\s+/);
    const fieldName = newRepositoryFieldNames.get(element.id) ??
      labelIds.map(id => newRepositoryFieldNames.get(id)).find(Boolean);
    if (fieldName) return discoveryTerm(element, fieldName, context);
    if (/^Use suggested repository name\b/i.test(label)) return discoveryTerm(element, "Use suggested repository name", context);
    return termByLabel(element, settingsLabel(label.replace(/\(required\)/gi, "")), context);
  }

  function matchOrganization(element, navigation) {
    const label = ariaLabelText(element) || element.innerText.trim() || element.getAttribute("placeholder") || "";
    if (navigation.contains(element)) return termByLabel(element, label, "organization-navigation");
    if (element.closest(organizationRepositorySidebar)) {
      if (element instanceof HTMLAnchorElement && element.closest("nav[aria-label='Repository views']") &&
          element.origin === location.origin && element.pathname === location.pathname) {
        return termByLabel(element, label, "organization-sidebar") ?? termByLabel(element, label, "organization-type");
      }
      if (element.matches("button,[role='button']")) return termByLabel(element, label, "organization-sidebar");
    }

    const option = element.matches("[role='menuitemradio']");
    if (option && /^Sort by\b/i.test(ariaLabelText(element.closest("[role='menu']"))) &&
        /\/repositories\/?$/.test(location.pathname)) {
      return termByLabel(element, label, "organization-sort");
    }
    if (!element.closest("main")) return null;

    const filter = element.closest("details");
    const filterName = organizationFilters.get(filter?.id);
    if (filterName && element.closest("#org-profile-repositories")) {
      if (element.matches("summary")) return discoveryTerm(element, filterName, "profile");
      if (option) {
        if (filterName === "Language") return normalize(label) === "all" ? discoveryTerm(element, "All languages", "organization") : null;
        return termByLabel(element, label, filterName === "Sort" ? "organization-sort" : "organization-type");
      }
    }

    if (element.matches(".js-pinned-items-reorder-container > h2")) {
      return discoveryTerm(element, "Pinned", "organization");
    }
    if (element.matches("h2,h3,h4,span.Label,summary.Label")) return termByLabel(element, label, "organization");
    if (element.matches("input#your-repos-filter,input#repos-list-filter-input")) {
      return discoveryTerm(element, "Search repositories", "organization");
    }
    if (element.matches("button,input[type='submit']")) {
      if (/^Sort by\s/i.test(label)) return discoveryTerm(element, "Sort", "profile");
      const follow = /^(Unfollow|Follow)\s+(\S+)$/i.exec(label);
      if (follow && follow[2].toLowerCase() === location.pathname.split("/")[1]?.toLowerCase()) {
        return discoveryTerm(element, follow[1].toLowerCase() === "follow" ? "Follow" : "Unfollow", "organization");
      }
      return termByLabel(element, label, "organization");
    }
    if (element instanceof HTMLAnchorElement && element.origin === location.origin) {
      const path = location.pathname.split("/");
      const owner = (path[1] === "orgs" ? path[2] : path[1]).toLowerCase();
      const [, first, second, third, extra] = element.pathname.split("/");
      if (first === "orgs" && second?.toLowerCase() === owner) {
        if (third === "followers") return discoveryTerm(element, "Followers", "organization");
        if (third === "people" && normalize(label) === "people") return discoveryTerm(element, "People", "organization-navigation");
        if (third === "repositories") return termByLabel(element, label, "organization");
      }
      const repoMetric = first?.toLowerCase() === owner && !extra && organizationRepoLinks.get(third);
      if (repoMetric) return discoveryTerm(element, repoMetric, "organization");
    }
    return null;
  }

  function globalMenuContext(element) {
    const drawer = element.closest("[role='dialog'], dialog[open]");
    const drawerLabel = ariaLabelText(drawer);
    if (drawerLabel === "Global navigation menu") return "global-navigation";
    if (drawerLabel === "User navigation") return "account-navigation";
    const menu = element.closest("[role='menu']");
    const label = ariaLabelText(menu);
    if (createMenuLabel.test(label)) return "global-create";
    if (menu && isCopilotMenu(menu, label)) return "copilot-header";
    return "";
  }

  function isCopilotMenu(menu, label) {
    if (menu.closest(globalHeader) && /^(?:Open )?Copilot(?:\.{3}|…)?$/i.test(label)) return true;
    const labelIds = (menu.getAttribute("aria-labelledby") || "").split(/\s+/);
    for (const trigger of document.querySelectorAll(`${globalHeader} ${copilotMenuTrigger}`)) {
      if (trigger.id && labelIds.includes(trigger.id)) return true;
      const overlayId = trigger.getAttribute("aria-controls") || trigger.getAttribute("popovertarget");
      if (overlayId && document.getElementById(overlayId)?.contains(menu)) return true;
    }
    return false;
  }

  function matchWatchOption(element) {
    const menu = element.closest("[role='menu']");
    const menuTrigger = document.getElementById(menu?.getAttribute("aria-labelledby") || "");
    if (element.matches("[role='menuitemradio']") &&
        /^(?:Watch|Unwatch):.*subscription settings/i.test(menuTrigger?.getAttribute("aria-label") || ariaLabelText(menu))) {
      const itemTitle = document.getElementById(element.getAttribute("aria-labelledby")?.split(/\s+/)[0] || "");
      return termByLabel(element, itemTitle?.textContent || element.innerText.split("\n")[0], "watch-menu");
    }
    const dialog = element.closest(watchDialog);
    if (!/^Subscribe to events for /i.test(ariaLabelText(dialog))) return null;
    const label = element instanceof HTMLInputElement ? element.labels?.[0]?.textContent : element.textContent;
    return termByLabel(element, label || "", "watch-dialog");
  }

  function ariaLabelText(element) {
    if (!element) return "";
    const label = document.getElementById(element.getAttribute("aria-labelledby") || "");
    return (element.getAttribute("aria-label") || label?.getAttribute("aria-label") || label?.textContent || "").trim();
  }

  function matchGlobalMenu(element, context) {
    if (context === "global-navigation" && element instanceof HTMLAnchorElement) {
      const name = element.origin === location.origin && globalNavigationLinks.get(element.pathname);
      return name ? discoveryTerm(element, name, context) : null;
    }
    if (context === "account-navigation") {
      if (element instanceof HTMLAnchorElement) {
        const name = accountLinkName(element);
        return name ? discoveryTerm(element, name, context) : null;
      }
      if (!element.matches("button,[role='button'],[role='menuitem']")) return null;
    }
    const accessibleLabel = element.getAttribute("aria-label") || "";
    const label = context === "copilot-header" ? element.innerText.split("\n")[0] : element.innerText;
    return termByLabel(element, accessibleLabel, context) ?? termByLabel(element, label.trim(), context);
  }

  function accountLinkName(link) {
    if (link.closest("h1,h2,h3,[role='heading']")) return null;
    if (link.hostname === "gist.github.com" && link.pathname === "/mine") return "Gists";
    if (link.origin !== location.origin) return null;

    const accountPage = accountNavigationLinks.get(link.pathname);
    if (accountPage) return accountPage;
    if (!/^\/[^/]+\/?$/.test(link.pathname)) return null;

    const tab = new URL(link.href).searchParams.get("tab");
    if (tab) return accountProfileTabs.get(tab);
    return normalize(link.innerText) === "profile" ? "Profile" : null;
  }

  function matchProfileSettings(element) {
    const context = "profile-settings";
    if (!element.closest(settingsFrame)) return null;

    const control = element instanceof HTMLLabelElement ? element.control : element;
    const field = profileSettingsFields.get(control?.id || element.getAttribute("for"));
    if (field) {
      const result = discoveryTerm(element, field, context);
      if (field === "Public email" && control?.matches(":disabled") &&
          control.form?.querySelector("a[href='/settings/emails']")) {
        result.summary = "你已开启邮箱隐私，因此这里无法选择要公开展示的邮箱。";
      }
      return result;
    }
    if (element.matches("input[aria-label^='Link to social profile ']")) {
      return discoveryTerm(element, "Social accounts", context);
    }
    if (element.closest("dl:has(form[aria-label='Profile picture'])")) {
      if (element.matches("summary")) return discoveryTerm(element, "Edit", context);
      if (element.matches("input[type='file']")) return discoveryTerm(element, "Upload a photo", context);
      return termByLabel(element, element.innerText.trim(), context);
    }
    if (element.matches("h2, h3, label, a, button, input[type='submit']")) {
      const label = element instanceof HTMLInputElement ? element.value : element.innerText;
      const result = termByLabel(element, label.trim(), context);
      if (result?.term.english === "GitHub Developer Program" && element.matches("a[href]")) {
        result.summary = "打开 GitHub 官方文档，了解开发者计划的用途和加入条件。";
      }
      return result;
    }
    return null;
  }

  function matchAccountSettings(element) {
    if (!element.closest(settingsFrame) || element.closest("[role='listbox']")) return null;
    const context = "account-settings";
    const field = accountSettingsFields.get(element instanceof HTMLLabelElement ? element.htmlFor : element.id);
    if (field) return discoveryTerm(element, field, context);
    if (element.matches("a[href='/settings/security']")) {
      return discoveryTerm(element, "Password and authentication", "settings-navigation");
    }
    if (!element.matches("h1, h2, h3, a, button, input[type='submit']")) return null;
    const label = element instanceof HTMLInputElement ? element.value : element.innerText.trim();
    return termByLabel(element, element.getAttribute("aria-label") || label, context);
  }

  function matchSettingsNavigation(element) {
    if (!element.matches("a[href], button, h2, h3")) return null;
    if (element.closest(developerSettingsNavigation)) return matchSettingsContent(element, settingsTermGroups());
    if (element.matches("a[href='/settings/profile']")) return discoveryTerm(element, "Public profile", "profile-settings");
    const label = element.innerText.trim();
    const result = termByLabel(element, label, "settings-navigation");
    if (result) return result;
    if (element instanceof HTMLAnchorElement && accountNavigationLinks.get(element.pathname) === label) {
      return termByLabel(element, label, "account-navigation");
    }
    return null;
  }

  function matchSettingsContent(element, groups, content = settingsContent) {
    if (element.closest("[role='listbox']") ||
        !element.matches(settingsControls) || !isSettingsControl(element, content)) return null;
    const field = element.matches("input:not([type='submit']), select, textarea");
    const labels = [
      element.getAttribute("aria-label"),
      ...[...element.labels ?? []].map((label) => label.innerText),
      field ? element.getAttribute("placeholder") : element instanceof HTMLInputElement ? element.value : element.innerText
    ];
    const labelledBy = element.getAttribute("aria-labelledby");
    if (labelledBy) {
      labels.unshift(...labelledBy.split(/\s+/).map((id) => document.getElementById(id)?.innerText));
    }
    for (const label of labels) {
      if (!label || label.length > 240) continue;
      const key = settingsLabel(label);
      const term = findSettingsTerm(key, groups) ?? matchSettingsControlVariant(label, groups);
      if (term) return { element, term, label: term.english };
    }
    return null;
  }

  function findSettingsTerm(key, groups) {
    for (const group of groups) {
      const term = group.get(key);
      if (term) return term;
    }
    return sharedSettingsTerms.get(key) ?? aliases.get(key)?.find((term) => term.context === "settings-navigation");
  }

  function isSettingsControl(element, content) {
    // A settings page can render its menus in a portal outside the main pane.
    if (element.closest(content)) {
      // Repository links in settings tables and user or app names stay untouched.
      return !(element instanceof HTMLAnchorElement && element.origin === location.origin &&
        /^\/[^/]+\/[^/]+\/?$/.test(element.pathname) &&
        !/^\/(settings|account|organizations)\//.test(element.pathname));
    }
    const menu = element.closest(menus);
    if (!menu) return false;
    const label = menu.getAttribute("aria-labelledby");
    if (label && document.getElementById(label)?.closest(content)) return true;
    return Boolean(menu.id && document.querySelector(`${content} [aria-controls="${CSS.escape(menu.id)}"]`));
  }

  function matchSettingsControlVariant(label, groups) {
    const path = location.pathname;
    const key = settingsLabel(label);
    if (label.includes(":")) {
      const leadingLabel = settingsLabel(label.split(":")[0]);
      if (["timeframe", "group by", "period", "scope", "notify me", "included usage alerts", "commit comments", "creation allowed by"].includes(leadingLabel)) {
        return findSettingsTerm(leadingLabel, groups);
      }
    }
    if (path === "/settings/sessions" && key.startsWith("view details of session")) {
      return findSettingsTerm("view session details", groups);
    }
    if (path === "/settings/billing/budgets" && key.startsWith("view actions for ")) {
      return findSettingsTerm("view budget actions", groups);
    }
    if (path === "/settings/credentials") {
      // The links include a label, a description and a count in one card.
      const card = ["fine-grained personal access tokens", "personal access tokens (classic)",
        "authorized oauth apps", "authorized github apps", "ssh keys"].find((name) => key.startsWith(name + " "));
      if (card) return findSettingsTerm(card, groups);
    }
    if (path !== "/settings/security_analysis") return null;
    const toggle = key.match(/^(enable|disable) (all )?(.+)$/);
    if (!toggle) return null;
    const [, verb, all, feature] = toggle;
    const term = groups[0]?.get(feature);
    if (!term) return null;
    const action = verb === "enable" ? "开启" : "关闭";
    const scope = all ? "全部：" : "";
    return { ...term, english: label, chinese: `${action}${scope}${term.chinese}` };
  }

  function matchSearch(element) {
    if (isSortButton(element)) return discoveryTerm(element, "Sort by", "search");
    const label = element.innerText.trim();
    const menu = element.closest("[role='menu'][aria-labelledby]");
    const relatedButton = menu && document.getElementById(menu.getAttribute("aria-labelledby"));
    if (isSortButton(relatedButton)) return termByLabel(element, label, "search-sort");
    if (relatedButton?.matches("main button[aria-label='Open column options']")) {
      return termByLabel(element, label, label === "Advanced search" ? "search" : "search-options");
    }

    const filters = document.querySelector("#search-filters-title")?.parentElement;
    if (!(filters?.contains(element) || element.closest("[aria-labelledby='search-filters-title']"))) return null;
    if (element instanceof HTMLAnchorElement && element.origin === location.origin && element.pathname === "/search") {
      const destination = new URL(element.href).searchParams;
      const category = searchTypes.get(destination.get("type"));
      if (category && destination.get("q") === new URLSearchParams(location.search).get("q")) {
        return discoveryTerm(element, category, "search");
      }
    }
    return termByLabel(element, label, "search");
  }

  function isSortButton(element) {
    return element instanceof HTMLButtonElement && Boolean(element.closest("main")) &&
      /^sort by\b/i.test(element.innerText.trim());
  }

  function termByLabel(element, label, context) {
    const term = aliases.get(normalize(label))?.find((item) => item.context === context);
    return term ? { element, term, label } : null;
  }

  function discoveryTerm(element, name, context = "") {
    return { element, term: terms.find((term) => term.english === name && term.context === context), label: name };
  }

  function readme(main) {
    const element = [...main.querySelectorAll("nav[aria-label='Repository files'] a, #readme [role='tab']")]
      .find((control) => normalize(control.innerText) === "readme" && !control.closest(authoredContent))
      ?? main.querySelector("#readme");
    if (!element) return null;
    return { element, term: terms[0], label: "README" };
  }

  function candidatesUnder(container) {
    if (!(container instanceof Element)) return null;
    const watchField = container.closest(watchFields);
    if (watchField?.closest(watchDialog)) {
      const subscription = matchWatchOption(watchField);
      if (subscription) return subscription;
    }
    const kind = pageKind();
    const selector = kind === "new-repository" ? newRepositoryControls
      : kind === "new-issue" ? newIssueControls
      : kind === "organization" ? `${controls}, ${organizationControls}` : controls;
    const element = container.closest(selector);
    if (!element || (!kind && !element.closest(`${siteFooter}, ${globalHeader}`) && !globalMenuContext(element))) return null;
    const result = match(element);
    if (result) return result;
    const main = repoMain();
    const readmeAnchor = main && readme(main);
    return readmeAnchor?.element === element ? readmeAnchor : null;
  }

  function setPanel(open) {
    if (!open && !intro.hidden) finishIntro();
    panel.hidden = !open;
    launch.setAttribute("aria-expanded", String(open));
    if (open) (search.hidden ? (findProject.hidden ? reopenIntro : findProject) : search).focus();
    else {
      projectForm.hidden = true;
      if (onReleasesPage()) writePreference("session", pendingDownload, null);
    }
  }

  function showIntro(focus = false) {
    if (!projectForm.hidden) projectForm.hidden = true;
    dismissHint();
    intro.hidden = false;
    panelMain.hidden = true;
    panel.hidden = false;
    launch.setAttribute("aria-expanded", "true");
    if (focus) tasks.querySelector("button").focus();
  }

  function finishIntro() {
    firstRun = false;
    writePreference("local", introSeen, "true");
    intro.hidden = true;
    panelMain.hidden = false;
  }

  function startTask(task) {
    finishIntro();
    if (task !== "find" && repoMain()) {
      setPanel(true);
      if (task === "download") guideDownload();
      else guideRepository();
      return;
    }
    guideProject(task);
  }

  function togglePanel() {
    setPanel(panel.hidden);
  }

  function setAutomaticHints(value) {
    automaticHints = value;
    writePreference("session", disabledPreference, String(!value));
    if (!value) dismissHint();
    renderMode();
    updateLabels(pageKind());
    positionProjectShortcut();
  }

  function renderMode() {
    launch.dataset.enabled = String(automaticHints);
    launch.textContent = automaticHints ? "中文引导" : "中文引导 · 手动";
    modeButton.textContent = automaticHints ? "仅手动查询" : "恢复自动提示";
    help.textContent = automaticHints
      ? (search.hidden ? "在搜索入口输入项目名或用途。鼠标停在搜索和筛选选项上可以看中文说明。"
        : "把鼠标停在 GitHub 的按钮或菜单项上，就地看中文解释。")
      : (search.hidden ? "此标签页的自动提示已暂停。仍可使用新手引导和「带我找项目」。"
        : onReleasesPage() ? "此标签页的自动提示已暂停。展开 Assets 后可输入附件名查看说明。"
          : "此标签页的自动提示已暂停。仍可搜索并定位功能。");
  }

  function rendered(element) {
    return element.isConnected && element.getClientRects().length > 0
      && getComputedStyle(element).visibility === "visible";
  }

  function updateLabels(kind) {
    const next = new Set();
    if (automaticHints && (kind === "home" || kind === "search")) {
      const candidates = globalSearch ? [globalSearch] : [];
      if (kind === "search") {
        candidates.push(...document.querySelectorAll("#search-filters-title, a[href^='/search'], a[href^='https://github.com/search'], main button"));
      }
      const shown = new Set();
      for (const candidate of candidates) {
        if (!rendered(candidate)) continue;
        const result = match(candidate);
        if (!result || !inlineSearchLabels.has(result.term.english) || shown.has(result.term.english)) continue;
        const labels = result.term.labels;
        const text = [...candidate.querySelectorAll("span")].find((span) =>
          !span.childElementCount && labels.includes(normalize(span.textContent)) && rendered(span) &&
          !span.closest("[aria-hidden='true']"));
        const target = text ?? candidate;
        if (target.getAttribute("data-gh-guide-label") !== result.term.chinese) {
          target.setAttribute("data-gh-guide-label", result.term.chinese);
        }
        shown.add(result.term.english);
        next.add(target);
      }
    }
    for (const target of labeled) if (!next.has(target)) target.removeAttribute("data-gh-guide-label");
    labeled = next;
  }

  function positionProjectShortcut() {
    const rect = globalSearch?.getBoundingClientRect();
    projectShortcut.hidden = !automaticHints || pageKind() !== "home" || !rect ||
      innerWidth < 640 || rect.bottom < 0 || rect.bottom > innerHeight;
    if (projectShortcut.hidden) return;
    projectShortcut.style.left = `${Math.max(10, Math.min(rect.left, innerWidth - projectShortcut.offsetWidth - 10))}px`;
    projectShortcut.style.top = `${rect.bottom + 5}px`;
  }

  function guideProject(task = "find") {
    projectTask = task;
    const instructions = task === "understand" ? "先搜一个项目，打开仓库后会带你看项目说明。"
      : task === "download" ? "先搜一个项目，打开仓库后会帮你找发布版本。"
      : "知道项目名就直接输入。只知道用途，可以试试英文关键词。";
    if (!intro.hidden) finishIntro();
    dismissHint();
    setPanel(true);
    projectInstructions.textContent = instructions;
    projectForm.hidden = false;
    projectInput.focus({ preventScroll: true });
  }

  function guideRepository() {
    const main = repoMain();
    const target = main && readme(main);
    if (target && rendered(target.element)) locate(target);
    else if (repositoryPath() && location.pathname.replace(/\/$/, "") !== repositoryPath()) {
      writePreference("session", pendingTask, "understand:" + repositoryPath());
      location.assign(repositoryPath());
    } else message.textContent = "当前仓库没有找到 README。可先看仓库右侧的 About，了解项目用途和相关链接。";
  }

  function searchPage() {
    const query = search.value.trim().toLowerCase();
    results.replaceChildren();
    message.textContent = "";
    const repositorySettings = repositorySettingsPage();
    const repo = repositorySettings ? null : repoMain();
    const profile = profileNav();
    const organization = organizationNav();
    const creation = newRepositoryForm();
    const issueForm = newIssueForm();
    const settings = document.querySelector(repositorySettings ? repositorySettingsContent : settingsContent);
    const main = issueForm ?? repo ?? settings ?? ((profile || organization || creation) && document.querySelector("main"));
    const settingsMenus = document.querySelectorAll(repositorySettings ? repositorySettingsNavigation : settingsNavigation);
    if (!query || (!main && !settingsMenus.length)) return;
    const selector = creation ? newRepositoryControls
      : issueForm ? newIssueControls
      : organization ? `${controls}, ${organizationControls}` : controls;
    const pool = new Set(main?.querySelectorAll(selector));
    for (const menu of settingsMenus) {
      for (const control of menu.querySelectorAll(controls)) pool.add(control);
    }
    if (profile) for (const control of profile.querySelectorAll(controls)) pool.add(control);
    if (organization) {
      for (const control of organization.querySelectorAll(controls)) pool.add(control);
      const sidebar = document.querySelector(organizationRepositorySidebar);
      for (const control of sidebar?.querySelectorAll(controls) ?? []) pool.add(control);
    }
    for (const section of document.querySelectorAll(`${repositoryNavigation}, ${siteFooter}`)) {
      for (const control of section.querySelectorAll(controls)) pool.add(control);
    }
    for (const menu of document.querySelectorAll(menus)) {
      if (rendered(menu)) for (const control of menu.querySelectorAll(selector)) pool.add(control);
    }
    const matches = new Map();
    const readmeAnchor = repo && readme(repo);
    for (const element of pool) {
      if (!rendered(element)) continue;
      const result = element === readmeAnchor?.element ? readmeAnchor : match(element);
      if (!result) continue;
      const { term } = result;
      if (![term.english, term.chinese, term.summary, ...term.labels].some((value) => value.toLowerCase().includes(query))) continue;
      if (!matches.has(term)) matches.set(term, result);
    }
    if (readmeAnchor && rendered(readmeAnchor.element) &&
      [readmeAnchor.term.english, readmeAnchor.term.chinese, readmeAnchor.term.summary].some((value) => value.toLowerCase().includes(query))) {
      matches.set(readmeAnchor.term, readmeAnchor);
    }
    const zipTerm = aliases.get("download zip")[0];
    if (repo && [zipTerm.english.toLowerCase(), zipTerm.chinese, "源代码下载", "下载源代码", "源码下载", "下载代码"].some(text => text.includes(query)) &&
        !matches.has(zipTerm)) {
      const opener = [...repo.querySelectorAll("button,summary")].find(node =>
        rendered(node) && !node.closest(authoredContent) &&
        (node.innerText.trim() === "Code" || node.getAttribute("aria-label") === "Code"));
      if (opener) matches.set(zipTerm, { element: opener, term: zipTerm, openZip: true });
    }
    const sorted = [...matches.values()].sort((a, b) => rank(a.term, query) - rank(b.term, query));
    for (const result of sorted.slice(0, 6)) {
      const item = makeButton("result", "", () => locate(result));
      item.append(create("span", "", result.term.chinese), create("span", "english", result.openZip ? "Code → Download ZIP" : result.term.english));
      results.append(item);
    }
    if (!sorted.length) message.textContent = "当前页面没有找到匹配的入口。可以换个关键词，或先打开相关菜单。";
  }

  function rank(term, query) {
    const titles = [term.english.toLowerCase(), term.chinese];
    if (titles.includes(query)) return 0;
    return titles.some((title) => title.startsWith(query)) ? 1 : 2;
  }

  function locate(result) {
    if (!rendered(result.element)) {
      searchPage();
      message.textContent = "这个入口目前看不到。请先打开对应菜单，再重新搜索。";
      return;
    }
    setPanel(false);
    result.element.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    if (result.openZip) {
      pendingZip = { opener: result.element, view: currentView };
      showHint({ ...result, summary: "在 Code 菜单中选择 Download ZIP，即可下载当前分支的源码。" }, true);
      if (result.element.getAttribute("aria-expanded") !== "true" && !result.element.closest("details[open]")) result.element.click();
      scheduleRefresh();
      return;
    }
    showHint(result, true);
    hintTitle.focus({ preventScroll: true });
  }

  function onReleasesPage() {
    return /^\/[^/]+\/[^/]+\/releases(?:\/?$|\/tag\/[^/]+\/?$|\/latest\/?$)/.test(location.pathname);
  }

  function guideDownload() {
    const main = repoMain();
    if (!main) return;
    const repoPath = repositoryPath();
    if (onReleasesPage()) {
      const assets = [...main.querySelectorAll("summary,button,[role='button']")].find(element =>
        rendered(element) && !element.closest(authoredContent) &&
        /^Assets(?:\s*\(?[\d,.]+\)?)?$/i.test(element.innerText.trim()));
      if (assets) locate(discoveryTerm(assets, "Assets"));
      else {
        const empty = [...main.querySelectorAll("h1,h2,h3,[role='heading']")].find(element =>
          rendered(element) && !element.closest(authoredContent) &&
          /^(?:There (?:aren['’]t|are not) any releases(?: here)?|No releases(?: published| found)?)\.?$/i.test(element.textContent.trim()));
        if (empty) {
          locate({ element: empty, term: { english: "", chinese: "这里没有发布版本",
            summary: "可以回仓库首页，查看 README 里的安装说明或项目官网。" } });
          hintAction.hidden = false;
          positionHint();
        } else {
          message.textContent = "发布附件还没显示。可以展开所需版本的 Assets，或稍后再点「带我找下载」。";
          return false;
        }
      }
      return true;
    }
    const releases = [...main.querySelectorAll("a[href]")].find((link) =>
      link.origin === location.origin && link.pathname === repoPath + "/releases" &&
      rendered(link) && !link.closest(authoredContent));
    const releaseSection = releases?.closest("section");
    const noReleases = releaseSection && [...releaseSection.querySelectorAll("p,span,div")].some(element =>
      !element.children.length && rendered(element) && /^No releases published\.?$/i.test(element.textContent.trim()));
    if (releases && !noReleases) {
      releaseTarget = releases;
      locate(discoveryTerm(releases, "Releases"));
      return;
    }
    const readmeAnchor = readme(main);
    if (readmeAnchor && rendered(readmeAnchor.element)) {
      locate({ ...readmeAnchor, summary: "当前页面没有可用的发布入口。请查看 README 里的安装说明或项目官网。" });
    } else if (location.pathname.replace(/\/$/, "") !== repoPath) {
      writePreference("session", pendingTask, "download:" + repoPath);
      location.assign(repoPath);
    } else message.textContent = "当前页面没有找到发布版本或 README。可以查看仓库右侧的 About，寻找项目官网。";
  }

  function showHint(result, keepOpen = false) {
    clearTimeout(hideTimer);
    current = result;
    pinned = keepOpen;
    hintAction.hidden = true;
    const compact = Boolean(result.element.closest(commitMessageOption));
    hint.classList.toggle("commit-message-hint", compact);
    hintTitle.textContent = compact ? result.term.chinese : [result.term.english, result.term.chinese].filter(Boolean).join(" · ");
    hintSummary.textContent = result.summary ?? result.term.summary;
    if (result.term.architectures?.length && navigator.userAgentData?.getHighEntropyValues) {
      browserArchitecture ??= navigator.userAgentData.getHighEntropyValues(["architecture", "bitness"])
        .then(({architecture, bitness}) => {
          if (architecture === "arm" && bitness === "64") return "ARM64";
          if (architecture === "x86" && bitness === "64") return "x64";
          if (architecture === "x86" && bitness === "32") return "x86（32 位）";
          return "";
        }).catch(() => "");
      browserArchitecture.then(arch => {
        if (!arch || current !== result) return;
        const verdict = result.term.architectures.includes(arch)
          ? "浏览器报告的架构与文件名标记一致。请再核对作者的兼容说明。"
          : "浏览器报告的架构为 " + arch + "，请核对电脑的系统类型。";
        hintSummary.textContent = verdict + result.term.summary;
        positionHint();
      });
    }
    hintDetail.textContent = result.term.detail;
    hintDetails.hidden = !result.term.detail;
    hintDetails.open = false;
    downloadHelp.hidden = !result.downloadUrl;
    downloadHelp.open = false;
    copyStatus.textContent = "";
    hint.hidden = false;
    if (activeSettingsDialog && !hint.matches(":popover-open")) hint.showPopover();
    positionHint();
  }

  async function copyDownloadLink() {
    const result = current;
    if (!result?.downloadUrl || !rendered(result.element)) return;
    let status;
    try {
      await navigator.clipboard.writeText(result.downloadUrl);
      status = "已复制 GitHub 原下载链接。";
    } catch {
      status = "复制失败。可以右键点击附件，选择「复制链接地址」。";
    }
    if (current !== result) return;
    copyStatus.textContent = status;
    positionHint();
  }

  function dismissHint(restoreFocus = false) {
    pendingZip = null;
    const previous = current;
    clearTimeout(hoverTimer);
    clearTimeout(hideTimer);
    hovered = null;
    hideCurrentHint();
    if (restoreFocus && previous && rendered(previous.element)) {
      const control = previous.element;
      if (control.tabIndex >= 0) control.focus({ preventScroll: true });
      else launch.focus({ preventScroll: true });
      clearTimeout(hoverTimer);
    }
  }

  function hideCurrentHint() {
    current = null;
    pinned = false;
    if (hint.matches(":popover-open")) hint.hidePopover();
    hint.hidden = true;
    targetOutline.hidden = true;
  }

  function positionHint() {
    if (!current) return;
    if (!rendered(current.element)) {
      if (hovered && hovered.element !== current.element) hideCurrentHint();
      else dismissHint();
      return;
    }
    const commitOption = current.element.closest(commitMessageOption);
    const openCommitTrigger = current.element.matches(commitMessageTrigger) && current.element.parentElement.matches("details[open]");
    if (openCommitTrigger || (commitOption && !commitOption.closest("details").open)) {
      dismissHint();
      return;
    }
    const rect = (commitOption ?? current.element).getBoundingClientRect();
    const viewport = window.visualViewport;
    const gap = 9;
    const leftEdge = (viewport?.offsetLeft ?? 0) + gap;
    const topEdge = (viewport?.offsetTop ?? 0) + gap;
    const rightEdge = leftEdge + (viewport?.width ?? innerWidth) - gap * 2;
    const bottomEdge = topEdge + (viewport?.height ?? innerHeight) - gap * 2;
    if (rect.bottom < topEdge - gap || rect.top > bottomEdge + gap ||
        rect.right < leftEdge - gap || rect.left > rightEdge + gap) {
      hint.hidden = true;
      targetOutline.hidden = true;
      return;
    }
    hint.hidden = false;
    targetOutline.hidden = Boolean(activeSettingsDialog);
    hint.style.maxWidth = `${Math.max(0, rightEdge - leftEdge)}px`;
    const width = hint.offsetWidth;
    const height = hint.scrollHeight + 2;
    if (commitOption) {
      const menuRight = commitOption.closest("[role='menu']")?.getBoundingClientRect().right ?? rect.right;
      const left = Math.max(rect.right, menuRight) + gap;
      const top = rect.top + (rect.height - height) / 2;
      if (left + width > rightEdge || top < topEdge || top + height > bottomEdge) {
        dismissHint();
        return;
      }
      Object.assign(hint.style, { left: `${left}px`, top: `${top}px`, maxHeight: "none" });
      targetOutline.hidden = true;
      return;
    }
    const nearbyMenu = current.element.closest(menus);
    const searchFilters = location.pathname === "/search"
      ? current.element.closest("[data-component='PageLayout.Pane']") : null;
    const sidebar = current.element.closest(`${settingsNavigation}, ${repositorySettingsNavigation}, ${organizationRepositorySidebar}`);
    const side = (nearbyMenu ?? searchFilters ?? sidebar)?.getBoundingClientRect();
    const available = Math.max(0, bottomEdge - topEdge);
    let left = rect.left;
    let top = rect.top;
    let maxHeight = available;
    if (side && side.left - width - gap >= leftEdge) left = side.left - width - gap;
    else if (side && side.right + width + gap <= rightEdge) left = side.right + gap;
    else {
      // Keep the whole menu clear if it fits, then leave room around the focused control.
      const boundary = side ?? rect;
      const required = Math.min(height, available);
      const belowBoundary = bottomEdge - boundary.bottom - gap;
      const aboveBoundary = boundary.top - gap - topEdge;
      const below = bottomEdge - rect.bottom - gap;
      const above = rect.top - gap - topEdge;
      if (belowBoundary >= required) top = boundary.bottom + gap;
      else if (aboveBoundary >= required) top = boundary.top - gap - required;
      else if (side && Math.max(belowBoundary, aboveBoundary) >= 90) {
        maxHeight = Math.max(belowBoundary, aboveBoundary);
        top = belowBoundary >= aboveBoundary ? boundary.bottom + gap : boundary.top - gap - maxHeight;
      }
      else if (below >= above) {
        top = rect.bottom + gap;
        maxHeight = below;
      } else {
        maxHeight = above;
        top = rect.top - gap - Math.min(height, above);
      }
    }
    maxHeight = Math.min(available, Math.max(0, maxHeight));
    if (maxHeight < 45) {
      hint.hidden = true;
      targetOutline.hidden = true;
      return;
    }
    Object.assign(hint.style, {
      left: `${Math.max(leftEdge, Math.min(left, rightEdge - width))}px`,
      top: `${Math.max(topEdge, Math.min(top, bottomEdge - Math.min(height, maxHeight)))}px`,
      maxHeight: `${maxHeight}px`
    });
    Object.assign(targetOutline.style, {
      left: `${rect.left - 2}px`, top: `${rect.top - 2}px`,
      width: `${rect.width + 4}px`, height: `${rect.height + 4}px`
    });
  }

  function queueHint(result, keyboard = false) {
    if (!projectForm.hidden && projectForm.contains(root.activeElement)) return;
    if (!keyboard && result?.element === hovered?.element) return;
    hovered = result;
    clearTimeout(hoverTimer);
    clearTimeout(hideTimer);
    if (result?.element === current?.element) return;
    if (!result) {
      if (!pinned) hideTimer = setTimeout(dismissHint, 220);
      return;
    }
    hoverTimer = setTimeout(() => {
      if (automaticHints && hovered === result && rendered(result.element)) showHint(result);
    }, keyboard ? 100 : 360);
  }

  function syncSettingsDialog() {
    const dialogs = [...document.querySelectorAll(`:is(${settingsContent}, ${repositorySettingsContent}) dialog:modal`)];
    const dialog = dialogs.find((entry) => entry.contains(document.activeElement)) ?? dialogs.at(-1) ?? null;
    if (dialog === activeSettingsDialog) return;
    dismissHint();
    activeSettingsDialog = dialog;
    if (dialog) {
      hint.setAttribute("popover", "manual");
      dialog.append(host);
    } else {
      hint.removeAttribute("popover");
      document.documentElement.append(host);
    }
  }

  function refresh() {
    frame = 0;
    syncSettingsDialog();
    const kind = pageKind();
    const searchOnPage = ["repository", "organization", "profile", "profile-settings", "settings", "repository-settings", "new-repository", "new-issue"].includes(kind);
    globalSearch = [...document.querySelectorAll(searchTrigger)].find(rendered) ?? null;
    dock.hidden = !kind || Boolean(activeSettingsDialog);
    search.hidden = !searchOnPage;
    search.placeholder = kind === "profile-settings" ? "搜索本页功能，如「公开邮箱」"
      : location.pathname === "/settings/admin" ? "搜索本页功能，如「导出账号数据」"
      : kind === "settings" ? "搜索设置入口，如「通知」"
      : kind === "repository-settings" ? "搜索仓库设置，如「可见性」或「合并」"
      : kind === "new-repository" ? "搜索本页功能，如「可见性」或「许可证」"
      : kind === "new-issue" ? "搜索本页功能，如「标题」或「添加附件」"
      : ["profile", "organization"].includes(kind) ? "搜索本页功能，如「仓库」" : "搜索本页功能，如「项目说明」";
    results.hidden = search.hidden;
    download.hidden = kind !== "repository";
    findProject.hidden = searchOnPage || (!globalSearch && !["home", "search"].includes(kind));
    const nextView = `${kind}:${location.pathname}${location.search}`;
    if (currentView !== nextView) {
      dismissHint();
      releaseTarget = null;
      currentView = nextView;
      renderMode();
      if (kind === "repository" && readPreference("session", pendingDownload) === location.pathname) {
        setPanel(true);
      }
    }
    if (kind === "repository" && !panel.hidden &&
        readPreference("session", pendingDownload) === location.pathname && guideDownload()) {
      writePreference("session", pendingDownload, null);
    }
    const introPage = ["home", "search", "repository"].includes(kind);
    reopenIntro.hidden = !introPage;
    if (automaticHints && firstRun && introPage && !activeSettingsDialog && !current && intro.hidden) showIntro();
    if (kind === "repository") {
      const destination = location.pathname.replace(/\/$/, "");
      const task = readPreference("session", pendingTask);
      if (task === "understand:" + destination || task === "download:" + destination) {
        writePreference("session", pendingTask, null);
        setPanel(true);
        if (task.startsWith("download:")) guideDownload();
        else guideRepository();
      }
    }
    updateLabels(kind);
    positionProjectShortcut();
    if (pendingZip && pendingZip.view === currentView && rendered(pendingZip.opener)) {
      const zip = [...document.querySelectorAll("a[href*='/archive/'], a#download-zip")].find(node =>
        node.origin === location.origin && node.pathname.startsWith(repositoryPath() + "/archive/") &&
        rendered(node) && !node.closest(authoredContent) && /^Download ZIP$/i.test(node.innerText.trim()));
      if (zip) {
        pendingZip = null;
        zip.scrollIntoView({ block: "nearest" });
        showHint(discoveryTerm(zip, "Download ZIP"), true);
        // Let the native menu finish assigning its initial focus first.
        requestAnimationFrame(() => {
          if (current?.element === zip && rendered(zip)) zip.focus({ preventScroll: true });
        });
      } else if (pendingZip.opener.getAttribute("aria-expanded") === "false") pendingZip = null;
    }
    if (kind === "search" && readPreference("session", pendingProject) === location.search) {
      const filter = [...document.querySelectorAll("a[href]")].find((element) =>
        element.pathname === "/search" && new URL(element.href).searchParams.get("type") === "repositories" && rendered(element));
      if (filter) {
        writePreference("session", pendingProject, null);
        const result = discoveryTerm(filter, "Repositories", "search");
        const task = readPreference("session", pendingSearchTask);
        if (task?.endsWith(location.search)) {
          result.summary = task.startsWith("download:")
            ? "点击项目名称。进入仓库后，引导会帮你找发布版本。"
            : "点击项目名称。进入仓库后，引导会带你看 README 项目说明。";
        }
        showHint(result, true);
      }
    }
    positionHint();
    if (!panel.hidden && search.value && searchOnPage) searchPage();
  }

  function scheduleRefresh() {
    if (!frame) frame = requestAnimationFrame(refresh);
  }

  search.addEventListener("input", searchPage);
  search.addEventListener("keydown", (event) => {
    if (event.key === "Enter") results.querySelector("button")?.click();
  });
  projectForm.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.isComposing) event.stopPropagation();
  });
  projectForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = projectInput.value.trim();
    if (!query) return;
    const destination = new URL("/search", location.origin);
    destination.searchParams.set("q", query);
    destination.searchParams.set("type", "repositories");
    writePreference("session", pendingProject, destination.search);
    writePreference("session", pendingSearchTask, projectTask === "find" ? null : projectTask + ":" + destination.search);
    location.assign(destination);
  });
  document.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target instanceof Element ? event.target : null;
    const commitTrigger = target?.closest(commitMessageTrigger);
    if (commitTrigger?.parentElement?.matches("details:not([open])")) dismissHint();
    const link = target?.closest("a[href]");
    if (releaseTarget && link && link.origin === location.origin && link.pathname === releaseTarget.pathname &&
        !link.closest(authoredContent)) {
      writePreference("session", pendingDownload, releaseTarget.pathname);
    }
    if (location.pathname === "/search") {
      const task = readPreference("session", pendingSearchTask);
      if (task?.endsWith(location.search) && link?.closest("main") && link.origin === location.origin &&
          new URLSearchParams(location.search).get("type") === "repositories" &&
          /^\/[^/]+\/[^/]+\/?$/.test(link.pathname) && !link.closest(authoredContent)) {
        writePreference("session", pendingTask, task.split(":")[0] + ":" + link.pathname.replace(/\/$/, ""));
        writePreference("session", pendingSearchTask, null);
      }
    }
  }, true);
  document.addEventListener("pointerover", (event) => {
    if (automaticHints && event.target !== host && event.pointerType !== "touch") queueHint(candidatesUnder(event.target));
  });
  document.addEventListener("focusin", (event) => {
    if (automaticHints && event.target !== host) queueHint(candidatesUnder(event.target), true);
  });
  hint.addEventListener("pointerenter", () => {
    clearTimeout(hoverTimer);
    clearTimeout(hideTimer);
  });
  hint.addEventListener("pointerleave", () => {
    if (!pinned) {
      hovered = null;
      hideTimer = setTimeout(dismissHint, 220);
    }
  });
  hint.addEventListener("focusin", () => {
    pinned = true;
    clearTimeout(hideTimer);
  });
  hintDetails.addEventListener("toggle", positionHint);
  downloadHelp.addEventListener("toggle", positionHint);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && current) dismissHint(event.target === host);
    else if (event.key === "Escape" && !panel.hidden && event.target === host) {
      setPanel(false);
      launch.focus();
    }
  });
  window.addEventListener("scroll", () => {
    positionHint();
    positionProjectShortcut();
  }, { passive: true, capture: true });
  window.addEventListener("resize", scheduleRefresh);
  window.visualViewport?.addEventListener("resize", positionHint);
  window.visualViewport?.addEventListener("scroll", positionHint);
  window.addEventListener("popstate", scheduleRefresh);
  document.addEventListener("turbo:load", scheduleRefresh);
  document.addEventListener("turbo:render", scheduleRefresh);
  new MutationObserver(scheduleRefresh).observe(document.documentElement, {
    childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "open", "aria-hidden", "aria-expanded"]
  });
  document.documentElement.append(host);
  refresh();
})();
