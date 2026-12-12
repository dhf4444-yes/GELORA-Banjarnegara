(() => {
  'use strict';

  const COURSES = Array.isArray(window.GELORA_COURSES) ? window.GELORA_COURSES : [];
  const STORAGE_KEY = 'gelora-academy-progress-v1';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        courses: parsed.courses && typeof parsed.courses === 'object' ? parsed.courses : {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        lastCourse: parsed.lastCourse || null,
        lastLesson: Number.isInteger(parsed.lastLesson) ? parsed.lastLesson : 0
      };
    } catch (error) {
      return { courses: {}, bookmarks: [], lastCourse: null, lastLesson: 0 };
    }
  }

  let state = loadState();
  let activeCourse = null;
  let activeLessonIndex = 0;
  let activeTab = 'materi';
  let activeFilter = 'all';
  let searchTerm = '';
  let toastTimer = null;

  const PATHWAYS = {
    hortikultura: {
      title: 'Jalur Hortikultura: dari pascapanen ke produk olahan',
      description: 'Urutan belajar untuk memahami penanganan hasil hortikultura, mengembangkan produk olahan, lalu menyiapkan kemasan dan identitas produk.',
      courses: ['pascapanen-hortikultura', 'diversifikasi-hortikultura', 'kemasan-label-mutu']
    },
    kopi: {
      title: 'Jalur Kopi: dari buah kopi ke produk bermutu',
      description: 'Urutan belajar untuk memahami pascapanen dan pengolahan kopi, menjaga konsistensi mutu, lalu menyiapkan kemasan produk.',
      courses: ['pascapanen-kopi', 'mutu-kopi', 'kemasan-label-mutu']
    },
    teh: {
      title: 'Jalur Teh: mengendalikan proses pengolahan',
      description: 'Urutan belajar untuk memahami proses pengolahan teh, menerapkan higiene dan keamanan pangan, lalu menyiapkan produk untuk dipasarkan.',
      courses: ['pengolahan-teh', 'higiene-keamanan-pangan', 'kemasan-label-mutu']
    },
    usaha: {
      title: 'Jalur Penguatan Usaha: dari keterampilan ke pasar',
      description: 'Jalur lintas klaster untuk melengkapi kompetensi teknis dengan higiene, kemasan, pengelolaan usaha, dan akses pasar.',
      courses: ['higiene-keamanan-pangan', 'kemasan-label-mutu', 'wirausaha-agroindustri']
    }
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast('Penyimpanan browser penuh atau tidak tersedia. Progres mungkin tidak tersimpan.');
    }
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
  }

  function showToast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function safeScrollIntoView(element, block = 'start') {
    if (!element) return;
    try {
      element.scrollIntoView({ behavior: 'smooth', block });
    } catch (error) {
      element.scrollIntoView();
    }
  }

  function getCourseProgress(courseId) {
    const saved = state.courses[courseId] || {};
    return {
      started: Boolean(saved.started),
      completedLessons: Array.isArray(saved.completedLessons) ? saved.completedLessons : [],
      quizPassed: Boolean(saved.quizPassed),
      lastQuiz: saved.lastQuiz || null,
      lastLesson: Number.isInteger(saved.lastLesson) ? saved.lastLesson : 0
    };
  }

  function updateCourseProgress(courseId, update) {
    const current = getCourseProgress(courseId);
    state.courses[courseId] = { ...current, ...update };
    saveState();
  }

  function getPercent(course) {
    const progress = getCourseProgress(course.id);
    const lessonPart = (progress.completedLessons.length / course.lessons.length) * 85;
    return Math.min(100, Math.round(lessonPart + (progress.quizPassed ? 15 : 0)));
  }

  function isCourseComplete(course) {
    const progress = getCourseProgress(course.id);
    return progress.completedLessons.length === course.lessons.length && progress.quizPassed;
  }

  function updateDashboard() {
    const started = COURSES.filter(course => getCourseProgress(course.id).started).length;
    const done = COURSES.filter(isCourseComplete).length;
    const completedLessons = COURSES.reduce((sum, course) => sum + getCourseProgress(course.id).completedLessons.length, 0);
    const allLessons = COURSES.reduce((sum, course) => sum + course.lessons.length, 0);
    const overall = allLessons ? Math.round((completedLessons / allLessons) * 100) : 0;

    $('#startedCount').textContent = String(started);
    $('#doneCount').textContent = String(done);
    $('#lessonCount').textContent = String(completedLessons);
    $('#overallPercent').textContent = `${overall}% modul selesai`;
    $('#overallBar').style.width = `${overall}%`;

    const resumeCard = $('#resumeCard');
    const lastCourse = COURSES.find(course => course.id === state.lastCourse);
    if (lastCourse) {
      const lastProgress = getCourseProgress(lastCourse.id);
      const lessonIndex = Math.min(lastProgress.lastLesson, lastCourse.lessons.length - 1);
      resumeCard.innerHTML = `
        <div><span class="eyebrow">Lanjutkan perjalanan belajar</span>
          <h3>${escapeHtml(lastCourse.title)}</h3>
          <p>Modul ${lessonIndex + 1}: ${escapeHtml(lastCourse.lessons[lessonIndex].title)} · Progres kursus ${getPercent(lastCourse)}%</p>
        </div>
        <button class="btn btn-small" id="resumeBtn">Lanjutkan ↗</button>`;
      $('#resumeBtn').addEventListener('click', () => openCourse(lastCourse.id, lessonIndex));
    } else {
      resumeCard.innerHTML = `
        <div class="resume-empty"><span class="eyebrow">Lanjutkan perjalanan belajar</span>
          <h3>Belum ada kursus yang dimulai.</h3>
          <p>Pilih kursus di katalog untuk mulai belajar dan menyimpan progres di perangkat ini.</p>
        </div><a class="btn btn-small" href="#katalog">Pilih kursus ↗</a>`;
    }
  }

  function renderCatalog() {
    const grid = $('#courseGrid');
    if (!grid) return;

    const filtered = COURSES.filter(course => {
      const categoryMatch = activeFilter === 'all' ||
        (activeFilter === 'saved' ? state.bookmarks.includes(course.id) : course.category === activeFilter);
      const haystack = `${course.title} ${course.categoryLabel} ${course.location} ${course.description} ${course.lessons.map(lesson => lesson.title).join(' ')}`.toLowerCase();
      const textMatch = !searchTerm || haystack.includes(searchTerm);
      return categoryMatch && textMatch;
    });

    const categoryNames = {
      all: 'Semua klaster',
      hortikultura: 'Hortikultura',
      kopi: 'Kopi',
      teh: 'Teh',
      lintas: 'Lintas klaster',
      saved: 'Kursus tersimpan'
    };
    const summary = $('#catalogSummary');
    grid.dataset.activeFilter = activeFilter;
    grid.dataset.visibleCourses = String(filtered.length);
    if (summary) {
      summary.textContent = `${categoryNames[activeFilter] || 'Katalog kursus'} · ${filtered.length} kursus ditampilkan${searchTerm ? ` untuk pencarian “${searchTerm}”` : ''}.`;
    }

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty">${activeFilter === 'saved' ? 'Belum ada kursus yang disimpan. Tekan ikon ♡ pada kursus untuk menyimpannya.' : 'Tidak ada kursus yang cocok. Coba kata kunci atau klaster lain.'}</div>`;
      return;
    }

    grid.innerHTML = filtered.map(course => {
      const progress = getCourseProgress(course.id);
      const percent = getPercent(course);
      const bookmarked = state.bookmarks.includes(course.id);
      const isDone = isCourseComplete(course);
      const status = isDone ? 'Selesai' : progress.started ? 'Sedang dipelajari' : 'Belum dimulai';
      const chips = [course.level, `${course.lessons.length} modul`, course.duration];
      return `
        <article class="course-card">
          <div class="course-cover">
            <img src="${escapeHtml(course.image)}" alt="Ilustrasi ${escapeHtml(course.categoryLabel)}" loading="lazy" onerror="this.style.opacity='.15'">
            <span class="course-label">${escapeHtml(course.categoryLabel)}</span>
            <button class="bookmark ${bookmarked ? 'saved' : ''}" type="button" data-bookmark="${escapeHtml(course.id)}" aria-label="${bookmarked ? 'Hapus dari kursus tersimpan' : 'Simpan kursus'}" aria-pressed="${bookmarked}">${bookmarked ? '♥' : '♡'}</button>
          </div>
          <div class="course-body">
            <div class="course-meta"><span>${escapeHtml(course.level)}</span><span>·</span><span>${escapeHtml(course.duration)}</span></div>
            <h3>${escapeHtml(course.title)}</h3>
            <p>${escapeHtml(course.description)}</p>
            <div class="course-chips">${chips.map(chip => `<span class="chip">${escapeHtml(chip)}</span>`).join('')}</div>
            <div class="course-progress"><span><span>${escapeHtml(status)}</span><b>${percent}%</b></span><div class="bar"><span style="width:${percent}%"></span></div></div>
            <div class="card-actions"><button class="btn btn-small" type="button" data-open-course="${escapeHtml(course.id)}">${progress.started ? 'Lanjutkan belajar' : 'Mulai belajar'} ↗</button></div>
          </div>
        </article>`;
    }).join('');
  }

  function setCatalogFilter(filter) {
    const allowedFilters = ['all', 'hortikultura', 'kopi', 'teh', 'lintas', 'saved'];
    if (!allowedFilters.includes(filter)) return;

    activeFilter = filter;
    // Bersihkan pencarian lama agar pemilihan klaster menampilkan seluruh kursus pada klaster tersebut.
    searchTerm = '';
    const searchInput = $('#courseSearch');
    if (searchInput) searchInput.value = '';

    $$('.filter-btn').forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    renderCatalog();
    showToast(`${$('#catalogSummary')?.textContent || 'Katalog diperbarui'}`);
  }

  function showPathway(pathKey) {
    const pathway = PATHWAYS[pathKey];
    const panel = $('#pathwayDetail');
    if (!pathway || !panel) return;

    const courses = pathway.courses.map(id => COURSES.find(course => course.id === id)).filter(Boolean);
    if (!courses.length) {
      showToast('Kursus pada jalur ini belum tersedia.');
      return;
    }

    $$('.path-card').forEach(card => {
      card.classList.remove('is-selected');
      const button = $('[data-path]', card);
      if (button) button.setAttribute('aria-expanded', 'false');
    });
    const trigger = $(`[data-path="${pathKey}"]`);
    if (trigger) {
      trigger.closest('.path-card')?.classList.add('is-selected');
      trigger.setAttribute('aria-expanded', 'true');
    }

    panel.innerHTML = `
      <div class="path-detail-head">
        <div><span class="eyebrow">Rute kompetensi GELORA</span><h3>${escapeHtml(pathway.title)}</h3><p>${escapeHtml(pathway.description)}</p></div>
        <button class="path-detail-close" type="button" data-close-path>× Tutup jalur</button>
      </div>
      <div class="path-course-list">
        ${courses.map((course, index) => `
          <div class="path-course-row">
            <span class="path-course-number">${String(index + 1).padStart(2, '0')}</span>
            <div><h4>${escapeHtml(course.title)}</h4><small>${escapeHtml(course.categoryLabel)} · ${course.lessons.length} modul · ${escapeHtml(course.duration)} · ${escapeHtml(course.level)}</small></div>
            <button class="btn btn-small" type="button" data-path-open-course="${escapeHtml(course.id)}">${index === 0 ? 'Mulai kursus' : 'Buka kursus'} ↗</button>
          </div>`).join('')}
      </div>
      <div class="path-detail-actions">
        <button class="btn btn-small" type="button" data-path-start-first="${escapeHtml(courses[0].id)}">Mulai dari kursus pertama ↗</button>
        <button class="path-detail-close" type="button" data-path-view-category="${escapeHtml(pathKey)}">Lihat katalog terkait</button>
      </div>`;
    panel.hidden = false;
    panel.removeAttribute('hidden');
    panel.style.display = 'block';
    safeScrollIntoView(panel, 'nearest');
  }

  function closePathway() {
    const panel = $('#pathwayDetail');
    if (panel) {
      panel.hidden = true;
      panel.setAttribute('hidden', '');
      panel.style.display = 'none';
      panel.innerHTML = '';
    }
    $$('.path-card').forEach(card => {
      card.classList.remove('is-selected');
      const button = $('[data-path]', card);
      if (button) button.setAttribute('aria-expanded', 'false');
    });
  }

  function setTab(tabName) {
    activeTab = tabName;
    $$('.tab').forEach(tab => {
      const active = tab.dataset.tab === tabName;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    ['materi', 'bacaan', 'tugas', 'kuis'].forEach(name => {
      const panel = $(`#tab-${name}`);
      panel.hidden = name !== tabName;
    });
  }

  function renderSidebar() {
    const progress = getCourseProgress(activeCourse.id);
    $('#sideProgress').textContent = `${progress.completedLessons.length} dari ${activeCourse.lessons.length} modul selesai`;
    $('#courseBar').style.width = `${getPercent(activeCourse)}%`;
    $('#lessonList').innerHTML = activeCourse.lessons.map((lesson, index) => {
      const done = progress.completedLessons.includes(index);
      const active = activeLessonIndex === index;
      return `<button class="lesson-item ${active ? 'active' : ''} ${done ? 'done' : ''}" type="button" data-lesson-index="${index}" aria-current="${active ? 'step' : 'false'}">
        <span class="lesson-dot">${done ? '✓' : String(index + 1).padStart(2, '0')}</span>
        <span><b>${escapeHtml(lesson.title)}</b><small>${lesson.minutes} menit${done ? ' · Selesai' : ''}</small></span>
      </button>`;
    }).join('');
    $$('[data-lesson-index]').forEach(button => button.addEventListener('click', () => {
      activeLessonIndex = Number(button.dataset.lessonIndex);
      activeTab = 'materi';
      updateCourseProgress(activeCourse.id, { lastLesson: activeLessonIndex });
      renderLesson();
    }));
  }

  function renderMedia(lesson) {
    const stage = $('#mediaStage');
    const title = escapeHtml(lesson.videoTitle || 'Video pembelajaran GELORA');
    const credit = lesson.videoCredit ? ` · ${escapeHtml(lesson.videoCredit)}` : '';
    if (lesson.videoId) {
      const watchUrl = lesson.videoSourceUrl || `https://www.youtube.com/watch?v=${encodeURIComponent(lesson.videoId)}`;
      // YouTube Error 153 is raised when the embed request has no HTTP Referer.
      // Use the standard YouTube embed host, set an explicit referrer policy on
      // both the document and iframe, and pass the real page origin for player
      // origin validation. The origin value is never hard-coded to a domain.
      const pageOrigin = window.location.origin && window.location.origin !== 'null'
        ? `&origin=${encodeURIComponent(window.location.origin)}`
        : '';
      const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(lesson.videoId)}?playsinline=1&rel=0${pageOrigin}`;
      stage.innerHTML = `<iframe src="${embedUrl}" title="${title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      $('#mediaCaption').innerHTML = `${title}${credit} · <a href="${escapeHtml(watchUrl)}" target="_blank" rel="noopener" referrerpolicy="strict-origin-when-cross-origin" style="color:var(--forest);font-weight:700">Buka sumber video ↗</a><span class="video-note">Jika pemutar tidak tampil, buka video melalui tautan sumber. Pemutaran tertanam membutuhkan halaman yang diakses melalui HTTP/HTTPS agar YouTube menerima identitas situs.</span>`;
    } else if (lesson.videoFile) {
      stage.innerHTML = `<video controls preload="metadata" playsinline><source src="${escapeHtml(lesson.videoFile)}" type="video/mp4">Browser tidak mendukung pemutar video. <a href="${escapeHtml(lesson.videoSourceUrl || lesson.videoFile)}" target="_blank" rel="noopener noreferrer">Buka video langsung</a>.</video>`;
      const sourceLink = lesson.videoSourceUrl ? ` · <a href="${escapeHtml(lesson.videoSourceUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--forest);font-weight:700">Lihat sumber resmi ↗</a>` : '';
      $('#mediaCaption').innerHTML = `${title}${credit}${sourceLink}`;
    } else {
      stage.innerHTML = `<div class="media-placeholder"><div class="play-icon">▶</div><h4>Video praktik belum ditambahkan</h4><p>Slot video sudah tersedia. Pengelola dapat menambahkan rekaman demonstrasi dari BLK, simpul pelatihan, atau TEFA.</p><code>assets/videos/nama-video.mp4</code></div>`;
      $('#mediaCaption').textContent = 'Konten video dapat ditambahkan dengan mengisi videoId atau videoFile pada assets/js/courses.js.';
    }
  }

  function renderMaterial(lesson) {
    $('#tab-materi').innerHTML = lesson.body.map(section => `
      <section class="content-section">
        <h4>${escapeHtml(section.heading)}</h4>
        ${section.text ? `<p>${escapeHtml(section.text)}</p>` : ''}
        ${section.list ? `<ul>${section.list.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : ''}
      </section>`).join('');
  }

  function renderReadings(lesson) {
    const resources = lesson.resources || [];
    $('#tab-bacaan').innerHTML = `
      <div class="content-section"><h4>Bahan bacaan dan referensi</h4><p>Referensi berikut dipilih dari repositori lembaga pemerintah, universitas, dan organisasi teknis. Klik judul atau tombol di sisi kanan untuk membuka laman sumber atau dokumen aslinya di tab baru.</p></div>
      ${resources.length ? `<div class="resource-list">${resources.map(resource => `<a class="resource-link" href="${escapeHtml(resource.url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="strict-origin-when-cross-origin" aria-label="Buka ${escapeHtml(resource.label)} dari ${escapeHtml(resource.source || 'sumber eksternal')}"><div class="resource-copy"><b>${escapeHtml(resource.label)}</b><small>${escapeHtml(resource.source || 'Sumber bacaan')}${resource.description ? ` · ${escapeHtml(resource.description)}` : ''}</small></div><span>Baca ↗</span></a>`).join('')}</div>` : '<div class="task-box"><p>Referensi tambahan untuk modul ini sedang disusun. Pengelola dapat menambahkan tautan bacaan pada bagian <code>resources</code> di assets/js/courses.js.</p></div>'}
      <p style="font-size:10px;margin-top:18px">Tautan mengarah ke laman pemilik sumber. Dokumen tertentu terbuka sebagai PDF atau memerlukan pembaca PDF. Periksa kembali ketentuan dan versi regulasi sebelum menggunakannya sebagai SOP operasional.</p>`;
  }

  function renderTask(lesson) {
    $('#tab-tugas').innerHTML = `
      <div class="content-section"><h4>Tantangan praktik</h4><p>Gunakan tugas ini sebagai penghubung antara materi daring dan kegiatan praktik di lapangan.</p></div>
      <div class="task-box"><strong style="color:var(--forest)">Tugas modul</strong><p style="margin-top:8px">${escapeHtml(lesson.task || 'Susun catatan praktik berdasarkan materi yang telah dipelajari.')}</p></div>
      <div class="task-box" style="margin-top:12px"><strong style="color:var(--forest)">Portofolio kursus</strong><p style="margin-top:8px">${escapeHtml(activeCourse.assignment)}</p><button class="btn btn-small" style="margin-top:13px" id="downloadWorksheet">Unduh lembar kerja (.txt) ↓</button></div>
      <p style="font-size:10px;margin-top:14px">Catatan hasil praktik dapat disimpan oleh peserta dan dibahas bersama instruktur saat sesi pendampingan. Fitur unggah tugas online memerlukan backend dan akun peserta.</p>`;
    $('#downloadWorksheet').addEventListener('click', downloadWorksheet);
  }

  function renderQuiz() {
    const saved = getCourseProgress(activeCourse.id);
    const quizHtml = activeCourse.quiz.map((question, index) => `
      <div class="question"><h4>${index + 1}. ${escapeHtml(question.q)}</h4>
        ${question.options.map((option, optionIndex) => `<label class="option"><input type="radio" name="q${index}" value="${optionIndex}"><span>${escapeHtml(option)}</span></label>`).join('')}
      </div>`).join('');
    const priorResult = saved.lastQuiz ? `<div class="quiz-result"><strong>Hasil percobaan terakhir: ${saved.lastQuiz.score}/100</strong><p>${saved.quizPassed ? 'Kuis sudah lulus pada latihan sebelumnya. Kamu tetap boleh mengulang untuk berlatih.' : 'Kamu dapat mengulang kuis setelah mempelajari kembali materi.'}</p></div>` : '';
    $('#tab-kuis').innerHTML = `
      <div class="content-section"><h4>Kuis pemahaman kursus</h4><p class="quiz-intro">Pilih satu jawaban paling tepat untuk setiap pertanyaan. Nilai latihan minimal 70/100 digunakan sebagai penanda lulus pada prototipe ini.</p></div>
      <form id="quizForm">${quizHtml}<button class="btn btn-small" type="submit">Periksa jawaban ↗</button></form>
      <div id="quizResultArea">${priorResult}</div>`;

    $('#quizForm').addEventListener('submit', event => {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const unanswered = activeCourse.quiz.findIndex((question, index) => !formData.has(`q${index}`));
      if (unanswered !== -1) {
        showToast(`Jawab pertanyaan ${unanswered + 1} terlebih dahulu.`);
        return;
      }
      let correct = 0;
      activeCourse.quiz.forEach((question, index) => {
        if (Number(formData.get(`q${index}`)) === question.answer) correct++;
      });
      const score = Math.round((correct / activeCourse.quiz.length) * 100);
      const passed = score >= 70;
      updateCourseProgress(activeCourse.id, { quizPassed: passed || getCourseProgress(activeCourse.id).quizPassed, lastQuiz: { score, at: new Date().toISOString() } });
      const review = activeCourse.quiz.map((question, index) => {
        const selected = Number(formData.get(`q${index}`));
        const right = selected === question.answer;
        return `<li><b>${right ? 'Benar' : 'Perlu dipelajari kembali'} — Nomor ${index + 1}.</b> ${escapeHtml(question.explanation)}</li>`;
      }).join('');
      $('#quizResultArea').innerHTML = `<div class="quiz-result"><strong>Nilai latihan: ${score}/100 · ${passed ? 'LULUS' : 'BELUM LULUS'}</strong><p>${passed ? 'Bagus. Kuis telah ditandai lulus. Selesaikan seluruh modul untuk menuntaskan kursus.' : 'Pelajari kembali materi dan coba lagi. Jawaban serta pembahasannya ditampilkan di bawah.'}</p><ol class="answer-review">${review}</ol></div>`;
      updateDashboard();
      renderSidebar();
      renderCatalog();
    });
  }

  function renderLesson() {
    const lesson = activeCourse.lessons[activeLessonIndex];
    const progress = getCourseProgress(activeCourse.id);
    const isDone = progress.completedLessons.includes(activeLessonIndex);
    $('#crumbCourse').textContent = activeCourse.title;
    $('#courseCategory').textContent = activeCourse.categoryLabel;
    $('#learningTitle').textContent = activeCourse.title;
    $('#learningDescription').textContent = activeCourse.description;
    $('#learningLevel').textContent = activeCourse.level;
    $('#learningDuration').textContent = activeCourse.duration;
    $('#lessonKicker').textContent = `Modul ${String(activeLessonIndex + 1).padStart(2, '0')} dari ${activeCourse.lessons.length}`;
    $('#lessonTitle').textContent = lesson.title;
    $('#lessonMeta').textContent = `${lesson.minutes} menit · Materi pengantar · Belajar mandiri`;
    $('#lessonStatus').textContent = isDone ? 'Modul ini sudah ditandai selesai.' : 'Tandai modul setelah selesai dipelajari.';
    $('#markComplete').textContent = isDone ? 'Sudah selesai ✓' : 'Tandai selesai ✓';
    $('#markComplete').disabled = isDone;
    $('#markComplete').style.opacity = isDone ? '.6' : '1';
    $('#nextLesson').textContent = activeLessonIndex === activeCourse.lessons.length - 1 ? 'Kembali ke katalog →' : 'Modul berikutnya →';

    renderSidebar();
    renderMedia(lesson);
    renderMaterial(lesson);
    renderReadings(lesson);
    renderTask(lesson);
    renderQuiz();
    setTab(activeTab);
    updateDashboard();
  }

  function openCourse(courseId, lessonIndex = 0) {
    const course = COURSES.find(item => item.id === courseId);
    if (!course) return;
    activeCourse = course;
    activeLessonIndex = Math.max(0, Math.min(lessonIndex, course.lessons.length - 1));
    activeTab = 'materi';
    state.lastCourse = course.id;
    state.lastLesson = activeLessonIndex;
    updateCourseProgress(course.id, { started: true, lastLesson: activeLessonIndex });
    $('#catalogView').classList.add('hidden');
    $('#learningView').classList.add('active');
    renderLesson();
    try {
      history.replaceState(null, '', `#kursus=${encodeURIComponent(course.id)}`);
    } catch (error) {
      // Fallback untuk preview/file lokal yang membatasi History API.
      try { window.location.hash = `kursus=${encodeURIComponent(course.id)}`; } catch (ignored) { /* no-op */ }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToCatalog() {
    $('#learningView').classList.remove('active');
    $('#catalogView').classList.remove('hidden');
    activeCourse = null;
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (error) {
      try { window.location.hash = ''; } catch (ignored) { /* no-op */ }
    }
    renderCatalog();
    updateDashboard();
    window.scrollTo({ top: $('#katalog').offsetTop - 80, behavior: 'smooth' });
  }

  function downloadWorksheet() {
    const lesson = activeCourse.lessons[activeLessonIndex];
    const content = [
      `LEMBAR KERJA AKADEMI GELORA`,
      `Kursus: ${activeCourse.title}`,
      `Modul: ${lesson.title}`,
      `Lokasi pembelajaran terkait: ${activeCourse.location}`,
      '', 'TANTANGAN MODUL', lesson.task || '-', '',
      'PORTOFOLIO KURSUS', activeCourse.assignment || '-', '',
      'CATATAN PESERTA',
      'Nama: ______________________________',
      'Tanggal praktik: ____________________',
      'Bahan/alat: _________________________',
      'Hasil pengamatan:',
      '____________________________________________________________',
      '____________________________________________________________',
      'Kendala dan tindak lanjut:',
      '____________________________________________________________',
      '____________________________________________________________',
      '', 'Catatan: lembar kerja ini merupakan format latihan prototipe, bukan formulir asesmen sertifikasi.'
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `lembar-kerja-${activeCourse.id}-${activeLessonIndex + 1}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast('Lembar kerja berhasil disiapkan.');
  }

  // API publik kecil untuk kontrol statis dan memudahkan integrasi halaman.
  window.GELORA_ACADEMY = Object.freeze({
    setCatalogFilter,
    showPathway,
    closePathway,
    openCourse,
    getCourseCount: () => COURSES.length
  });

  // Bind langsung ke tombol statis. Ini lebih andal pada hosting statis / cache lama
  // daripada hanya mengandalkan delegated event untuk seluruh kontrol.
  $$('.filter-btn[data-filter]').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      setCatalogFilter(button.dataset.filter);
    });
  });

  $$('[data-path]').forEach(button => {
    button.setAttribute('aria-controls', 'pathwayDetail');
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', event => {
      event.preventDefault();
      showPathway(button.dataset.path);
    });
  });

  // Delegated controls: tetap bekerja meskipun katalog dirender ulang.
  document.addEventListener('click', event => {
    const openButton = event.target.closest('[data-open-course], [data-path-open-course], [data-path-start-first]');
    if (openButton) {
      event.preventDefault();
      const courseId = openButton.dataset.openCourse || openButton.dataset.pathOpenCourse || openButton.dataset.pathStartFirst;
      openCourse(courseId);
      return;
    }

    const bookmarkButton = event.target.closest('[data-bookmark]');
    if (bookmarkButton) {
      event.preventDefault();
      const id = bookmarkButton.dataset.bookmark;
      if (state.bookmarks.includes(id)) {
        state.bookmarks = state.bookmarks.filter(item => item !== id);
        showToast('Kursus dihapus dari daftar tersimpan.');
      } else {
        state.bookmarks.push(id);
        showToast('Kursus disimpan.');
      }
      saveState();
      renderCatalog();
      updateDashboard();
      return;
    }

    if (event.target.closest('[data-close-path]')) {
      closePathway();
      return;
    }

    const categoryButton = event.target.closest('[data-path-view-category]');
    if (categoryButton) {
      const filter = categoryButton.dataset.pathViewCategory === 'usaha' ? 'lintas' : categoryButton.dataset.pathViewCategory;
      closePathway();
      setCatalogFilter(filter);
      safeScrollIntoView($('#katalog'), 'start');
      return;
    }

    const tabButton = event.target.closest('[data-tab]');
    if (tabButton) setTab(tabButton.dataset.tab);
  });

  $('#courseSearch')?.addEventListener('input', event => {
    searchTerm = event.target.value.trim().toLowerCase();
    renderCatalog();
  });
  $('#backToCatalog').addEventListener('click', backToCatalog);
  $('#markComplete').addEventListener('click', () => {
    if (!activeCourse) return;
    const progress = getCourseProgress(activeCourse.id);
    const completed = [...new Set([...progress.completedLessons, activeLessonIndex])].sort((a, b) => a - b);
    updateCourseProgress(activeCourse.id, { completedLessons: completed });
    renderLesson();
    showToast('Modul ditandai selesai.');
  });
  $('#nextLesson').addEventListener('click', () => {
    if (!activeCourse) return;
    if (activeLessonIndex < activeCourse.lessons.length - 1) {
      activeLessonIndex++;
      activeTab = 'materi';
      updateCourseProgress(activeCourse.id, { lastLesson: activeLessonIndex });
      renderLesson();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      backToCatalog();
    }
  });

  // Initial page state, including direct course links using #kursus=course-id.
  renderCatalog();
  updateDashboard();
  const requestedCourse = decodeURIComponent((location.hash.match(/kursus=([^&]+)/) || [])[1] || '');
  if (requestedCourse && COURSES.some(course => course.id === requestedCourse)) {
    const progress = getCourseProgress(requestedCourse);
    openCourse(requestedCourse, progress.lastLesson);
  }
})();
