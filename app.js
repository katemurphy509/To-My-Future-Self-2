(function () {
  "use strict";

  const STORAGE_KEY = "futureSelfCapsules";
  const MAX_MEDIA = 3;
  const MAX_IMAGE_BYTES = 1024 * 1024;
  const MAX_VIDEO_BYTES = 2 * 1024 * 1024;
  const MAX_AUDIO_BYTES = 2 * 1024 * 1024;
  const SNAPSHOTS_KEY = "futureSelfSnapshots";
  const FRIENDS_KEY = "futureSelfFriends";
  const FAMILY_LETTERS_KEY = "futureSelfFamilyLetters";
  const typeDetails = {
    letter: { label: "A letter", icon: "✉", placeholder: "Hey, future me..." },
    journal: { label: "A journal", icon: "✎", placeholder: "Today felt like..." },
    photo: { label: "A photo", icon: "▧", placeholder: "A little moment I want to remember..." },
    memory: { label: "A memory", icon: "▧", placeholder: "A little moment I want to remember..." }
  };

  const grid = document.getElementById("capsule-grid");
  const emptyState = document.getElementById("empty-state");
  const filterEmpty = document.getElementById("filter-empty");
  const storageNotice = document.getElementById("storage-notice");
  const form = document.getElementById("capsule-form");
  const composeDialog = document.getElementById("compose-dialog");
  const readDialog = document.getElementById("read-dialog");
  const messageInput = document.getElementById("capsule-message");
  const mediaInput = document.getElementById("capsule-media");
  const photoField = document.getElementById("photo-field");
  const privacyField = document.getElementById("privacy-field");
  const photoPreviews = document.getElementById("photo-previews");
  const formError = document.getElementById("form-error");
  const submitButton = form.querySelector('[type="submit"]');
  let activeFilter = "all";
  let previewUrls = [];
  let activeShareCapsule = null;
  let countdownDate = localDateString(new Date());
  let capsules = loadCapsules();
  let snapshots = loadSnapshots();
  let friends = loadFriends();
  let familyLetters = loadFamilyLetters();

  function clearPhotoPreviews() {
    previewUrls.forEach(function (url) { URL.revokeObjectURL(url); });
    previewUrls = [];
    photoPreviews.replaceChildren();
  }

  function localDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function setNotice(message) {
    storageNotice.textContent = message;
    storageNotice.hidden = !message;
  }

  function loadCapsules() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === null) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new Error("Saved capsules are not a list.");
      return parsed.filter(function (item) {
        return item && typeof item.id === "string" &&
          typeof item.title === "string" &&
          typeof item.type === "string" && typeDetails[item.type] &&
          typeof item.message === "string" &&
          typeof item.openDate === "string" &&
          (Array.isArray(item.media) || Array.isArray(item.photos));
      }).map(function (item) {
        const media = Array.isArray(item.media)
          ? item.media.filter(function (entry) {
            return entry && typeof entry.src === "string" && typeof entry.type === "string";
          })
          : item.photos.filter(function (src) {
            return typeof src === "string";
          }).map(function (src) { return { src: src, type: "image/jpeg", name: "Saved photo" }; });
        return Object.assign({}, item, {
          media: media,
          milestone: typeof item.milestone === "string" ? item.milestone : "",
          visibility: item.type === "letter" && item.visibility === "share-on-open" ? "share-on-open" : "private"
        });
      });
    } catch (error) {
      setNotice("We couldn’t read the saved capsules in this browser. You can still write a new one, but existing capsules may not appear.");
      return [];
    }
  }

  function loadSnapshots() {
    try {
      const saved = localStorage.getItem(SNAPSHOTS_KEY);
      if (saved === null) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new Error("Saved life snapshots are not a list.");
      return parsed.filter(function (item) {
        return item && typeof item.id === "string" &&
          typeof item.createdAt === "string" &&
          typeof item.title === "string" &&
          typeof item.day === "string" &&
          typeof item.loving === "string" &&
          typeof item.future === "string";
      });
    } catch (error) {
      setNotice("We couldn’t read the saved snapshots in this browser. You can still save a new one, but existing snapshots may not appear.");
      return [];
    }
  }

  function loadFriends() {
    try {
      const saved = localStorage.getItem(FRIENDS_KEY);
      if (saved === null) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new Error("Saved friend profiles are not a list.");
      return parsed.filter(function (friend) {
        return friend && typeof friend.id === "string" && typeof friend.name === "string";
      });
    } catch (error) {
      setNotice("We couldn’t read the demo friend profiles in this browser.");
      return [];
    }
  }

  function loadFamilyLetters() {
    try {
      const saved = localStorage.getItem(FAMILY_LETTERS_KEY);
      if (saved === null) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new Error("Saved family letters are not a list.");
      return parsed.filter(function (letter) {
        return letter && typeof letter.id === "string" &&
          typeof letter.sender === "string" &&
          typeof letter.recipientId === "string" &&
          typeof letter.recipientName === "string" &&
          typeof letter.title === "string" &&
          typeof letter.message === "string" &&
          typeof letter.openDate === "string";
      });
    } catch (error) {
      setNotice("We couldn’t read the scheduled demo letters in this browser.");
      return [];
    }
  }

  function saveFriends() {
    try {
      localStorage.setItem(FRIENDS_KEY, JSON.stringify(friends));
      setNotice("");
      return true;
    } catch (error) {
      setNotice("This browser ran out of space, so the friend profile couldn’t be saved.");
      return false;
    }
  }

  function saveFamilyLetters() {
    try {
      localStorage.setItem(FAMILY_LETTERS_KEY, JSON.stringify(familyLetters));
      setNotice("");
      return true;
    } catch (error) {
      setNotice("This browser ran out of space, so the scheduled letter couldn’t be saved.");
      return false;
    }
  }

  function saveSnapshots() {
    try {
      localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(snapshots));
      setNotice("");
      return true;
    } catch (error) {
      setNotice("This browser ran out of space, so your life snapshot couldn’t be saved.");
      return false;
    }
  }

  function saveCapsules() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(capsules));
      setNotice("");
      return true;
    } catch (error) {
      setNotice("This browser ran out of space, so your latest change couldn’t be saved. Try removing a photo or an older capsule.");
      return false;
    }
  }

  function isReady(capsule) {
    return capsule.openDate <= localDateString(new Date());
  }

  function formatDate(dateString, options) {
    const parts = dateString.split("-").map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return new Intl.DateTimeFormat(undefined, options || { month: "long", day: "numeric", year: "numeric" }).format(date);
  }

  function daysUntil(dateString) {
    const parts = dateString.split("-").map(Number);
    const target = new Date(parts[0], parts[1] - 1, parts[2]);
    const todayParts = localDateString(new Date()).split("-").map(Number);
    const today = new Date(todayParts[0], todayParts[1] - 1, todayParts[2]);
    return Math.max(0, Math.round((target.getTime() - today.getTime()) / 86400000));
  }

  function renderCapsule(capsule) {
    const ready = isReady(capsule);
    const details = typeDetails[capsule.type];
    const card = document.createElement("article");
    card.className = "capsule-card" + (ready ? " ready-card" : "");

    const top = document.createElement("div");
    top.className = "capsule-card-top";
    const type = document.createElement("span");
    type.className = "capsule-type";
    const icon = document.createElement("span");
    icon.className = "capsule-type-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = details.icon;
    type.append(icon, document.createTextNode(details.label));
    const pill = document.createElement("span");
    pill.className = "status-pill" + (ready ? " ready" : "");
    pill.textContent = ready ? "Ready to open" : "Still sealed";
    top.append(type, pill);

    const title = document.createElement("h3");
    title.textContent = capsule.title || (capsule.type === "photo" || capsule.type === "memory" ? "A moment to remember" : "A little note to later");
    const privacy = document.createElement("span");
    privacy.className = "capsule-privacy";
    privacy.textContent = capsule.visibility === "share-on-open" ? "Share when open" : "Private";
    const preview = document.createElement("p");
    preview.className = "capsule-preview";
    preview.textContent = capsule.message || (capsule.media.length ? "A memory tucked away for another day." : "");

    const photoCount = document.createElement("p");
    photoCount.className = "capsule-photo-count";
    card.append(top, title);
    if (capsule.type === "letter") card.append(privacy);
    if (capsule.milestone) {
      const milestone = document.createElement("span");
      milestone.className = "capsule-milestone";
      milestone.textContent = capsule.milestone;
      card.append(milestone);
    }
    card.append(preview);
    if (capsule.media.length) {
      photoCount.textContent = capsule.media.length + (capsule.media.length === 1 ? " memory tucked inside" : " memories tucked inside");
    }

    const bottom = document.createElement("div");
    bottom.className = "capsule-card-bottom";
    const date = document.createElement("span");
    date.className = "open-date-label";
    date.textContent = ready ? "Ready since " + formatDate(capsule.openDate, { month: "short", day: "numeric" }) : "Opens " + formatDate(capsule.openDate, { month: "short", day: "numeric" });
    const action = document.createElement("button");
    action.type = "button";
    action.className = "capsule-action";
    action.textContent = ready ? "Open your note ↗" : daysUntil(capsule.openDate) + (daysUntil(capsule.openDate) === 1 ? " day to go" : " days to go");
    action.disabled = !ready;
    if (ready) action.addEventListener("click", function () { openCapsule(capsule); });
    bottom.append(date, action);
    if (capsule.media.length) card.append(photoCount);
    card.append(bottom);
    return card;
  }

  function render() {
    const readyCount = capsules.filter(isReady).length;
    const waitingCount = capsules.length - readyCount;
    document.getElementById("all-count").textContent = capsules.length;
    document.getElementById("waiting-count").textContent = waitingCount;
    document.getElementById("ready-count").textContent = readyCount;

    const filtered = capsules.filter(function (capsule) {
      return activeFilter === "all" ||
        (activeFilter === "ready" && isReady(capsule)) ||
        (activeFilter === "waiting" && !isReady(capsule));
    });
    grid.replaceChildren.apply(grid, filtered.map(renderCapsule));
    emptyState.hidden = capsules.length !== 0;
    filterEmpty.hidden = capsules.length === 0 || filtered.length !== 0;
    grid.hidden = filtered.length === 0;
    renderPageCapsules("letters-grid", "letters-empty", function (capsule) {
      return capsule.type === "letter" || capsule.type === "journal";
    });
    renderPageCapsules("memories-grid", "memories-empty", function (capsule) {
      return capsule.type === "memory" || capsule.type === "photo";
    });
    renderSnapshots();
    renderFamilyLetters();
  }

  function renderPageCapsules(gridId, emptyId, matches) {
    const pageGrid = document.getElementById(gridId);
    const pageEmpty = document.getElementById(emptyId);
    const items = capsules.filter(matches);
    pageGrid.replaceChildren.apply(pageGrid, items.map(renderCapsule));
    pageGrid.hidden = items.length === 0;
    pageEmpty.hidden = items.length !== 0;
  }

  function renderSnapshots() {
    const list = document.getElementById("snapshot-list");
    const empty = document.getElementById("snapshots-empty");
    const articles = snapshots.map(function (snapshot) {
      const card = document.createElement("article");
      card.className = "snapshot-card";
      const heading = document.createElement("div");
      heading.className = "snapshot-card-heading";
      const title = document.createElement("h3");
      title.textContent = snapshot.title || "A little snapshot";
      const date = document.createElement("span");
      date.textContent = formatDate(snapshot.createdAt.slice(0, 10));
      heading.append(title, date);
      card.append(heading);
      [
        ["An ordinary day", snapshot.day],
        ["Loving lately", snapshot.loving],
        ["Hoping for", snapshot.future]
      ].forEach(function (entry) {
        if (!entry[1]) return;
        const section = document.createElement("div");
        section.className = "snapshot-answer";
        const label = document.createElement("b");
        label.textContent = entry[0];
        const answer = document.createElement("p");
        answer.textContent = entry[1];
        section.append(label, answer);
        card.append(section);
      });
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "snapshot-delete";
      remove.textContent = "Delete this snapshot";
      remove.addEventListener("click", function () {
        const previous = snapshots;
        snapshots = snapshots.filter(function (item) { return item.id !== snapshot.id; });
        if (!saveSnapshots()) {
          snapshots = previous;
          const error = document.getElementById("snapshot-error");
          error.textContent = "This browser ran out of space, so the snapshot couldn’t be deleted.";
          error.hidden = false;
        }
        renderSnapshots();
      });
      card.append(remove);
      return card;
    });
    list.replaceChildren.apply(list, articles);
    empty.hidden = snapshots.length !== 0;
    list.hidden = snapshots.length === 0;
  }

  function renderFamilyLetters() {
    const friendList = document.getElementById("friend-list");
    const friendEmpty = document.getElementById("friend-empty");
    friendList.replaceChildren.apply(friendList, friends.map(function (friend) {
      const item = document.createElement("li");
      item.className = "friend-list-item";
      item.textContent = friend.name;
      return item;
    }));
    friendList.hidden = friends.length === 0;
    friendEmpty.hidden = friends.length !== 0;

    const familyRecipient = document.getElementById("family-recipient");
    const previousRecipient = familyRecipient.value;
    const recipientOptions = [createOption("", "Choose a friend or family member")].concat(
      friends.map(function (friend) { return createOption(friend.id, friend.name); })
    );
    familyRecipient.replaceChildren.apply(familyRecipient, recipientOptions);
    familyRecipient.value = friends.some(function (friend) { return friend.id === previousRecipient; })
      ? previousRecipient
      : "";
    document.getElementById("family-send-button").disabled = friends.length === 0;

    const inboxProfile = document.getElementById("inbox-profile");
    const previousProfile = inboxProfile.value;
    const profileOptions = [createOption("", "Choose an inbox")].concat(
      friends.map(function (friend) { return createOption(friend.id, friend.name); })
    );
    inboxProfile.replaceChildren.apply(inboxProfile, profileOptions);
    inboxProfile.value = friends.some(function (friend) { return friend.id === previousProfile; })
      ? previousProfile
      : friends.length ? friends[0].id : "";
    inboxProfile.disabled = friends.length === 0;

    renderIncomingLetters();
    renderFamilyCountdowns();
  }

  function createOption(value, label) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    return option;
  }

  function renderIncomingLetters() {
    const inbox = document.getElementById("incoming-letters");
    const empty = document.getElementById("inbox-empty");
    const profileId = document.getElementById("inbox-profile").value;
    const available = familyLetters.filter(function (letter) {
      return letter.recipientId === profileId && letter.openDate <= localDateString(new Date());
    });
    const cards = available.map(function (letter) {
      const card = document.createElement("article");
      card.className = "incoming-letter";
      const label = document.createElement("p");
      label.className = "eyebrow";
      label.textContent = "A LETTER FROM " + letter.sender;
      const title = document.createElement("h3");
      title.textContent = letter.title || "A letter for you";
      const date = document.createElement("p");
      date.className = "incoming-date";
      date.textContent = "Written for " + formatDate(letter.openDate);
      const open = document.createElement("button");
      open.type = "button";
      open.className = "button button-dark";
      open.textContent = "Open your letter ↗";
      open.addEventListener("click", function () {
        openCapsule({
          type: "letter",
          title: letter.title,
          message: letter.message,
          openDate: letter.openDate,
          sender: letter.sender,
          milestone: "",
          media: [],
          visibility: "private"
        });
      });
      card.append(label, title, date, open);
      return card;
    });
    inbox.replaceChildren.apply(inbox, cards);
    inbox.hidden = available.length === 0;
    empty.hidden = available.length !== 0;
  }

  function renderFamilyCountdowns() {
    const list = document.getElementById("family-countdowns");
    const empty = document.getElementById("countdowns-empty");
    const upcoming = familyLetters.filter(function (letter) {
      return letter.openDate > localDateString(new Date());
    }).sort(function (first, second) {
      return first.openDate.localeCompare(second.openDate);
    });
    const cards = upcoming.map(function (letter) {
      const card = document.createElement("article");
      card.className = "countdown-card";
      const title = document.createElement("h3");
      title.textContent = letter.title || "A letter for " + letter.recipientName;
      const recipient = document.createElement("p");
      recipient.textContent = "For " + letter.recipientName + " · opens " + formatDate(letter.openDate);
      const clock = document.createElement("p");
      clock.className = "countdown-clock";
      clock.dataset.openDate = letter.openDate;
      clock.textContent = formatCountdown(letter.openDate);
      card.append(title, recipient, clock);
      return card;
    });
    list.replaceChildren.apply(list, cards);
    list.hidden = upcoming.length === 0;
    empty.hidden = upcoming.length !== 0;
  }

  function formatCountdown(dateString) {
    const parts = dateString.split("-").map(Number);
    const target = new Date(parts[0], parts[1] - 1, parts[2]).getTime();
    const remaining = Math.max(0, target - Date.now());
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    return days + "d " + String(hours).padStart(2, "0") + "h " +
      String(minutes).padStart(2, "0") + "m " + String(seconds).padStart(2, "0") + "s";
  }

  function updateCountdowns() {
    const today = localDateString(new Date());
    if (today !== countdownDate) {
      countdownDate = today;
      renderFamilyLetters();
      return;
    }
    document.querySelectorAll(".countdown-clock").forEach(function (clock) {
      clock.textContent = formatCountdown(clock.dataset.openDate);
    });
  }

  function openCapsule(capsule) {
    document.getElementById("read-title").textContent = capsule.title || (capsule.sender ? "A letter for you" : capsule.type === "memory" ? "A moment to remember" : "A little note to later");
    document.getElementById("read-date").textContent = typeDetails[capsule.type].label + " · written for " + formatDate(capsule.openDate) + (capsule.milestone ? " · " + capsule.milestone : "");
    document.getElementById("read-eyebrow").textContent = capsule.sender
      ? "A LETTER FROM " + capsule.sender.toUpperCase()
      : capsule.type === "journal" ? "A PAGE FROM YOUR PAST SELF" : "A NOTE FROM YOUR PAST SELF";
    const content = document.getElementById("read-content");
    content.textContent = capsule.message;
    content.hidden = !capsule.message;
    const photos = document.getElementById("read-photos");
    photos.replaceChildren.apply(photos, capsule.media.map(function (item, index) {
      const elementType = item.type.startsWith("video/") ? "video" :
        item.type.startsWith("audio/") ? "audio" : "img";
      const media = document.createElement(elementType);
      media.src = item.src;
      if (elementType === "img") {
        media.alt = "Photo " + (index + 1) + " saved in this time capsule";
      } else {
        media.setAttribute("aria-label", (elementType === "video" ? "Video " : "Audio ") + (index + 1) + " saved in this time capsule");
      }
      if (elementType === "video" || elementType === "audio") {
        media.controls = true;
        media.preload = "metadata";
        if (elementType === "video") media.playsInline = true;
      }
      return media;
    }));
    activeShareCapsule = capsule.type === "letter" && capsule.visibility === "share-on-open" ? capsule : null;
    document.getElementById("share-letter").hidden = !activeShareCapsule;
    document.getElementById("share-helper").hidden = !activeShareCapsule;
    document.getElementById("share-feedback").textContent = "";
    readDialog.showModal();
  }

  function updatePrivacy() {
    const visibility = form.querySelector('input[name="visibility"]:checked').value;
    const selectedType = form.querySelector('input[name="type"]:checked').value;
    form.querySelectorAll(".privacy-option").forEach(function (option) {
      option.classList.toggle("selected", option.querySelector("input").checked);
    });
    document.getElementById("privacy-hint").textContent = visibility === "share-on-open"
      ? "No one is notified now. You can choose who to send it to after it unlocks."
      : "Your letter stays private unless you choose to share it.";
    document.getElementById("message-privacy-note").textContent = selectedType === "letter" && visibility === "share-on-open"
      ? "You choose whether to share it after it opens."
      : selectedType === "letter"
        ? "This letter stays in the browser until its opening date."
        : "This stays in the browser until its opening date.";
  }

  function updateType() {
    const selected = form.querySelector('input[name="type"]:checked').value;
    form.querySelectorAll(".type-option").forEach(function (option) {
      option.classList.toggle("selected", option.querySelector("input").checked);
    });
    photoField.hidden = selected !== "letter" && selected !== "memory";
    privacyField.hidden = selected !== "letter";
    mediaInput.accept = selected === "letter"
      ? "image/*"
      : selected === "memory"
        ? "image/*,video/*,audio/*"
        : "";
    const mediaLabel = document.getElementById("media-label");
    mediaLabel.firstChild.textContent = selected === "letter"
      ? "Add photos to your letter "
      : "Add photos, videos, or music ";
    mediaLabel.querySelector("span").textContent = selected === "letter" ? "(up to 3)" : "(up to 3 memories)";
    document.getElementById("media-hint").textContent = selected === "letter"
      ? "Photos up to 1 MB each. They’ll stay with your letter until it opens."
      : "Photos up to 1 MB; videos and audio up to 2 MB each.";
    const attachedFiles = Array.from(mediaInput.files);
    const invalidForType = attachedFiles.some(function (file) {
      return selected === "journal" ||
        (selected === "letter" && !file.type.startsWith("image/"));
    });
    if (invalidForType) {
      mediaInput.value = "";
      clearPhotoPreviews();
      showFormError(selected === "letter"
        ? "Letters can include photos only. Choose the photos again to attach them."
        : "Photo attachments are available for letters and memories.");
    }
    messageInput.required = selected !== "memory";
    document.getElementById("message-optional").textContent = selected === "memory" ? "(optional)" : "(required)";
    messageInput.placeholder = typeDetails[selected].placeholder;
    updatePrivacy();
  }

  function showFormError(message) {
    formError.textContent = message;
    formError.hidden = !message;
  }

  function readFile(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        resolve({ src: reader.result, type: file.type, name: file.name });
      };
      reader.onerror = function () { reject(new Error("A photo, video, or audio file couldn’t be read. Try choosing it again.")); };
      reader.readAsDataURL(file);
    });
  }

  function mediaError(file, selectedType) {
    if (!file.type.startsWith("image/") && !file.type.startsWith("video/") && !file.type.startsWith("audio/")) {
      return "Please choose an image, video, or audio file.";
    }
    if (selectedType === "letter" && !file.type.startsWith("image/")) {
      return "Letters can include photos only. Choose an image file.";
    }
    if (selectedType !== "letter" && selectedType !== "memory") {
      return "Photo attachments are available for letters and memories.";
    }
    if (file.type.startsWith("image/") && file.size > MAX_IMAGE_BYTES) {
      return "Each photo needs to be smaller than 1 MB.";
    }
    if (file.type.startsWith("video/") && file.size > MAX_VIDEO_BYTES) {
      return "Each video needs to be smaller than 2 MB.";
    }
    if (file.type.startsWith("audio/") && file.size > MAX_AUDIO_BYTES) {
      return "Each audio file needs to be smaller than 2 MB.";
    }
    return "";
  }

  function showPage() {
    const requested = (window.location.hash || "#home").slice(1);
    const page = document.getElementById(requested);
    const activePage = page && page.hasAttribute("data-page") ? page.dataset.page : "home";
    if (activePage !== "family-letters") document.getElementById("family-letter-success").hidden = true;
    document.querySelectorAll("[data-page]").forEach(function (item) {
      item.hidden = item.dataset.page !== activePage;
    });
    document.querySelectorAll(".site-header nav a").forEach(function (link) {
      const current = link.getAttribute("href") === "#" + (activePage === "capsules" ? "my-capsules" : activePage);
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }

  document.title = STARTUP.name + " — little things, later";
  window.addEventListener("hashchange", showPage);
  document.querySelectorAll(".create-trigger").forEach(function (button) {
    button.addEventListener("click", function () {
      form.reset();
      delete form.dataset.milestone;
      clearPhotoPreviews();
      document.getElementById("character-count").textContent = "0 / 5000";
      showFormError("");
      const defaultType = button.dataset.composerType || "letter";
      const typeInput = form.querySelector('input[name="type"][value="' + defaultType + '"]');
      if (typeInput) typeInput.checked = true;
      document.getElementById("dialog-title").textContent = defaultType === "memory" ? "Save a memory." : "Write to future you.";
      updateType();
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateInput = document.getElementById("open-date");
      dateInput.min = localDateString(tomorrow);
      composeDialog.showModal();
    });
  });

  document.querySelectorAll(".milestone-link").forEach(function (button) {
    button.addEventListener("click", function () {
      const name = button.dataset.milestone;
      form.reset();
      form.querySelector('input[name="type"][value="letter"]').checked = true;
      document.getElementById("capsule-title").value = name;
      document.getElementById("dialog-title").textContent = "A note for " + name + ".";
      form.dataset.milestone = name;
      clearPhotoPreviews();
      document.getElementById("character-count").textContent = "0 / 5000";
      showFormError("");
      updateType();
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateInput = document.getElementById("open-date");
      dateInput.min = localDateString(tomorrow);
      if (button.dataset.dateOffset) {
        const suggestedDate = new Date();
        suggestedDate.setFullYear(suggestedDate.getFullYear() + Number(button.dataset.dateOffset));
        dateInput.value = localDateString(suggestedDate);
      }
      composeDialog.showModal();
    });
  });

  document.querySelectorAll(".close-dialog").forEach(function (button) {
    button.addEventListener("click", function () { composeDialog.close(); });
  });
  document.querySelectorAll(".close-read-dialog").forEach(function (button) {
    button.addEventListener("click", function () { readDialog.close(); });
  });

  document.querySelectorAll('input[name="type"]').forEach(function (input) {
    input.addEventListener("change", updateType);
  });
  document.querySelectorAll('input[name="visibility"]').forEach(function (input) {
    input.addEventListener("change", updatePrivacy);
  });
  messageInput.addEventListener("input", function () {
    document.getElementById("character-count").textContent = messageInput.value.length + " / 5000";
  });

  mediaInput.addEventListener("change", function () {
    showFormError("");
    clearPhotoPreviews();
    const files = Array.from(mediaInput.files);
    const selectedType = form.querySelector('input[name="type"]:checked').value;
    if (files.length > MAX_MEDIA) {
      mediaInput.value = "";
      showFormError("Choose up to " + MAX_MEDIA + " files for one capsule.");
      return;
    }
    const invalidFile = files.find(function (file) { return mediaError(file, selectedType); });
    if (invalidFile) {
      mediaInput.value = "";
      showFormError(mediaError(invalidFile, selectedType));
      return;
    }
    files.forEach(function (file) {
      const elementType = file.type.startsWith("video/") ? "video" :
        file.type.startsWith("audio/") ? "audio" : "img";
      const preview = document.createElement(elementType);
      if (elementType === "img") preview.alt = "Selected memory preview";
      preview.src = URL.createObjectURL(file);
      if (elementType === "video" || elementType === "audio") {
        preview.controls = true;
        if (elementType === "video") {
          preview.muted = true;
          preview.playsInline = true;
        }
      }
      previewUrls.push(preview.src);
      photoPreviews.append(preview);
    });
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    showFormError("");
    const selectedType = form.querySelector('input[name="type"]:checked').value;
    const files = Array.from(mediaInput.files);
    if (files.length > MAX_MEDIA) {
      showFormError("Choose up to " + MAX_MEDIA + " files for one capsule.");
      return;
    }
    const invalidFile = files.find(function (file) { return mediaError(file, selectedType); });
    if (invalidFile) {
      showFormError(mediaError(invalidFile, selectedType));
      return;
    }
    if (selectedType === "memory" && files.length === 0) {
      showFormError("Add at least one photo, video, or music file to make a memory capsule.");
      return;
    }
    const openDate = document.getElementById("open-date").value;
    if (!openDate || openDate <= localDateString(new Date())) {
      showFormError("Choose a day in the future so your capsule has time to wait for you.");
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sealing your capsule…";
    try {
      const media = await Promise.all(files.map(readFile));
      const capsule = {
        id: window.crypto && typeof window.crypto.randomUUID === "function"
          ? window.crypto.randomUUID()
          : String(Date.now()) + "-" + Math.random().toString(36).slice(2),
        title: document.getElementById("capsule-title").value.trim(),
        type: selectedType,
        message: messageInput.value.trim(),
        openDate: openDate,
        media: media,
        milestone: form.dataset.milestone || "",
        visibility: selectedType === "letter"
          ? form.querySelector('input[name="visibility"]:checked').value
          : "private",
        createdAt: new Date().toISOString()
      };
      capsules.unshift(capsule);
      if (!saveCapsules()) {
        capsules.shift();
        showFormError("This browser ran out of space, so your capsule couldn’t be saved. Try removing a photo or an older capsule.");
        return;
      }
      render();
      composeDialog.close();
      document.getElementById("capsule-title").value = "";
      messageInput.value = "";
      mediaInput.value = "";
      delete form.dataset.milestone;
      clearPhotoPreviews();
      document.getElementById("character-count").textContent = "0 / 5000";
      window.location.hash = "my-capsules";
    } catch (error) {
      showFormError(error.message || "We couldn’t save this capsule. Please try again.");
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Seal this capsule <span aria-hidden="true">↗</span>';
    }
  });

  document.querySelectorAll(".filter-tab").forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.dataset.filter;
      document.querySelectorAll(".filter-tab").forEach(function (tab) {
        const selected = tab === button;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-pressed", selected ? "true" : "false");
      });
      render();
    });
  });

  document.getElementById("friend-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const nameInput = document.getElementById("friend-name");
    const error = document.getElementById("friend-error");
    const name = nameInput.value.trim();
    if (!name) {
      error.textContent = "Enter a name for the demo profile.";
      error.hidden = false;
      return;
    }
    if (friends.some(function (friend) { return friend.name.toLowerCase() === name.toLowerCase(); })) {
      error.textContent = "That name is already in your demo contacts.";
      error.hidden = false;
      return;
    }
    const friend = {
      id: window.crypto && typeof window.crypto.randomUUID === "function"
        ? window.crypto.randomUUID()
        : String(Date.now()) + "-" + Math.random().toString(36).slice(2),
      name: name
    };
    friends.push(friend);
    if (!saveFriends()) {
      friends.pop();
      error.textContent = "This browser ran out of space, so the profile couldn’t be saved.";
      error.hidden = false;
      return;
    }
    error.hidden = true;
    document.getElementById("friend-form").reset();
    renderFamilyLetters();
    document.getElementById("family-recipient").value = friend.id;
    document.getElementById("inbox-profile").value = friend.id;
    renderIncomingLetters();
  });

  document.getElementById("inbox-profile").addEventListener("change", function () {
    document.getElementById("family-letter-success").hidden = true;
    renderIncomingLetters();
  });

  const familyLetterForm = document.getElementById("family-letter-form");
  const familyOpenDate = document.getElementById("family-open-date");
  const earliestFamilyDate = new Date();
  earliestFamilyDate.setDate(earliestFamilyDate.getDate() + 1);
  familyOpenDate.min = localDateString(earliestFamilyDate);
  familyLetterForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const error = document.getElementById("family-letter-error");
    const recipient = friends.find(function (friend) {
      return friend.id === document.getElementById("family-recipient").value;
    });
    const openDate = familyOpenDate.value;
    if (!recipient) {
      error.textContent = "Add and choose a friend or family profile first.";
      error.hidden = false;
      return;
    }
    if (!openDate || openDate <= localDateString(new Date())) {
      error.textContent = "Choose a future date for the letter to unlock.";
      error.hidden = false;
      return;
    }
    const letter = {
      id: window.crypto && typeof window.crypto.randomUUID === "function"
        ? window.crypto.randomUUID()
        : String(Date.now()) + "-" + Math.random().toString(36).slice(2),
      sender: document.getElementById("family-sender").value.trim(),
      recipientId: recipient.id,
      recipientName: recipient.name,
      title: document.getElementById("family-title").value.trim(),
      message: document.getElementById("family-message").value.trim(),
      openDate: openDate,
      createdAt: new Date().toISOString()
    };
    familyLetters.unshift(letter);
    if (!saveFamilyLetters()) {
      familyLetters.shift();
      error.textContent = "This browser ran out of space, so the letter couldn’t be scheduled.";
      error.hidden = false;
      return;
    }
    error.hidden = true;
    const success = document.getElementById("family-letter-success");
    success.textContent = "Letter scheduled in this browser. It will appear in the recipient’s inbox on or after " + formatDate(openDate) + ".";
    success.hidden = false;
    familyLetterForm.reset();
    renderFamilyLetters();
  });

  document.getElementById("share-letter").addEventListener("click", async function () {
    if (!activeShareCapsule || !isReady(activeShareCapsule)) return;
    const title = activeShareCapsule.title || "A letter from me";
    const text = activeShareCapsule.title
      ? activeShareCapsule.title + "\n\n" + activeShareCapsule.message
      : activeShareCapsule.message;
    const feedback = document.getElementById("share-feedback");
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: title, text: text });
        feedback.textContent = "Your share menu opened. Choose who you’d like to send it to.";
      } catch (error) {
        feedback.textContent = error.name === "AbortError"
          ? "Sharing canceled. Your letter wasn’t sent."
          : "Sharing didn’t work. You can try again or copy the letter manually.";
      }
      return;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        feedback.textContent = "Letter copied. Paste it into a message to share it.";
      } catch (error) {
        feedback.textContent = "Couldn’t copy the letter here. You can select and copy its text above.";
      }
      return;
    }
    feedback.textContent = "Sharing isn’t available in this browser. You can select and copy the letter’s text above.";
  });

  const snapshotForm = document.getElementById("snapshot-form");
  let savingSnapshot = false;
  snapshotForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (savingSnapshot) return;
    const day = document.getElementById("snapshot-day").value.trim();
    const loving = document.getElementById("snapshot-loving").value.trim();
    const future = document.getElementById("snapshot-future").value.trim();
    const error = document.getElementById("snapshot-error");
    const success = document.getElementById("snapshot-success");
    success.hidden = true;
    if (!day && !loving && !future) {
      error.textContent = "Add at least one little detail about life right now.";
      error.hidden = false;
      return;
    }
    error.hidden = true;
    const snapshot = {
      id: window.crypto && typeof window.crypto.randomUUID === "function"
        ? window.crypto.randomUUID()
        : String(Date.now()) + "-" + Math.random().toString(36).slice(2),
      title: document.getElementById("snapshot-title").value.trim(),
      day: day,
      loving: loving,
      future: future,
      createdAt: new Date().toISOString()
    };
    savingSnapshot = true;
    try {
      snapshots.unshift(snapshot);
      if (!saveSnapshots()) {
        snapshots.shift();
        error.textContent = "This browser ran out of space, so your life snapshot couldn’t be saved.";
        error.hidden = false;
        return;
      }
      event.currentTarget.reset();
      renderSnapshots();
      success.textContent = "Your snapshot has been saved.";
      success.hidden = false;
    } finally {
      savingSnapshot = false;
    }
  });

  render();
  showPage();
  window.setInterval(updateCountdowns, 1000);
})();
