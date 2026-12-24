---
layout: default
permalink: /
title: "Wentao Mo"
excerpt: "PhD student at Peking University working on multimodal learning, computer vision, and embodied AI."
homepage: true
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

<main id="home" class="home-shell">
  <section class="home-hero" aria-label="Profile introduction">
    <div class="home-hero__decor" aria-hidden="true">
      <span class="hero-blob" data-depth="0.012"></span>
      <span class="hero-blob" data-depth="0.025"></span>
      <span class="hero-blob" data-depth="0.04"></span>
    </div>
    <div class="home-hero__content">
      <p class="status-pill" data-reveal style="--reveal-delay: 0ms"><span class="status-dot" aria-hidden="true"></span>Open to research collaborations</p>
      <p class="home-eyebrow" data-reveal style="--reveal-delay: 70ms">Peking University / Wangxuan Institute of Computer Technology</p>
      <h1 data-reveal style="--reveal-delay: 140ms">Wentao Mo</h1>
      <p class="home-lede" data-reveal style="--reveal-delay: 210ms">
        PhD student at Peking University working on multimodal learning,
        computer vision, and embodied AI.
      </p>
      <p class="home-intro" data-reveal style="--reveal-delay: 280ms">
        I joined the Wangxuan Institute of Computer Technology (WICT), PKU in
        September 2022 for my PhD, supervised by
        <a href="http://www.csyangliu.com/">Prof. Yang Liu</a>. My work explores
        how vision, language, and 3D scene understanding can support stronger
        reasoning in embodied environments.
      </p>
      <div class="home-actions" aria-label="Primary links" data-reveal style="--reveal-delay: 350ms">
        <a class="home-button home-button--primary" href="#publications">View publications</a>
        <a class="home-button" href="mailto:{{ site.author.email }}">Email</a>
        <a class="home-button" href="https://github.com/{{ site.author.github }}">GitHub</a>
        <a class="home-button" href="https://x.com/Kagurazaka_L">X</a>
      </div>
    </div>

    <aside class="home-profile" aria-label="Quick profile" data-reveal="right" style="--reveal-delay: 140ms">
      <img src="{{ site.author.avatar }}" alt="Portrait of Wentao Mo" loading="eager">
      <div>
        <strong>Research Focus</strong>
        <span>3D vision-language learning, pre-training and reasoning</span>
      </div>
      <div>
        <strong>Based in</strong>
        <span>Beijing / Peking University</span>
      </div>
    </aside>
  </section>

  <section id="publications" class="home-section" aria-labelledby="publications-title">
    <div class="home-section__header" data-reveal>
      <p class="home-eyebrow"><span class="section-index" aria-hidden="true">01</span>Publications</p>
      <h2 id="publications-title">Selected work</h2>
    </div>

    <div class="publication-list">
      <article class="publication-card publication-card--featured" data-reveal style="--reveal-delay: 0ms">
        <div class="publication-card__meta">
          <span class="publication-card__venue venue--iclr">ICLR</span>
          <span class="publication-card__year">2027</span>
        </div>
        <h3>ARIADNE: Disambiguation-Guided Active Perception for Zero-Shot 3D Visual Grounding</h3>
        <p><strong>Wentao Mo</strong>, Yang Liu</p>
        <div class="publication-card__links">
          <a href="https://openreview.net/forum?id=ISGH4DAv4F">Paper</a>
          <a href="https://github.com/oceanflowlab/ARIADNE">Code</a>
          <a href="https://matthewdm0816.github.io/ARIADNE/">Project</a>
        </div>
      </article>

      <article class="publication-card" data-reveal style="--reveal-delay: 70ms">
        <div class="publication-card__meta">
          <span class="publication-card__venue venue--icml">ICML</span>
          <span class="publication-card__year">2026</span>
        </div>
        <h3>Distilling Neuro-Symbolic Programs into 3D Multi-modal LLMs</h3>
        <p><strong>Wentao Mo</strong>, Yang Liu</p>
        <div class="publication-card__links">
          <a href="https://matthewdm0816.github.io/Apeiria_Open/assets/paper.pdf">PDF</a>
          <a href="https://github.com/oceanflowlab/APEIRIA">Code</a>
          <a href="https://huggingface.co/kmichiru/OpenApeiria">Model</a>
          <a href="https://matthewdm0816.github.io/Apeiria_Open/">Project</a>
        </div>
      </article>

      <article class="publication-card" data-reveal style="--reveal-delay: 140ms">
        <div class="publication-card__meta">
          <span class="publication-card__venue venue--acmmm">ACM Multimedia</span>
          <span class="publication-card__year">2025</span>
        </div>
        <h3>Advancing 3D Scene Understanding with MV-ScanQA Multi-View Reasoning Evaluation and TripAlign Pre-training Dataset</h3>
        <p><strong>Wentao Mo</strong>, Qingchao Chen, Yuxin Peng, Siyuan Huang, Yang Liu</p>
        <div class="publication-card__links">
          <a href="https://arxiv.org/pdf/2508.11058">PDF</a>
          <a href="https://github.com/matthewdm0816/MVScanQA">Code</a>
          <a href="https://matthewdm0816.github.io/tripalign-mvscanqa/">Project</a>
        </div>
      </article>

      <article class="publication-card" data-reveal style="--reveal-delay: 210ms">
        <div class="publication-card__meta">
          <span class="publication-card__venue venue--aaai">AAAI</span>
          <span class="publication-card__year">2024</span>
        </div>
        <h3>Bridging the Gap between 2D and 3D Visual Question Answering: A Fusion Approach for 3D VQA</h3>
        <p><strong>Wentao Mo</strong>, Yang Liu</p>
        <div class="publication-card__links">
          <a href="https://drive.google.com/file/d/1U_r-bh895TxMOKidFKW-byEaa39Mq4fi/view?usp=sharing">PDF</a>
          <a href="https://github.com/matthewdm0816/BridgeQA">Code</a>
          <a href="https://matthewdm0816.github.io/BridgeQA-project/">Project</a>
        </div>
      </article>

      <article class="publication-card" data-reveal style="--reveal-delay: 280ms">
        <div class="publication-card__meta">
          <span class="publication-card__venue venue--ijcai">IJCAI</span>
          <span class="publication-card__year">2024</span>
        </div>
        <h3>3D Vision and Language Pretraining with Large-Scale Synthetic Data</h3>
        <p>Dejie Yang, Zhu Xu, <strong>Wentao Mo</strong>, Qingchao Chen, Siyuan Huang, Yang Liu</p>
        <div class="publication-card__links">
          <a href="https://arxiv.org/pdf/2407.06084">PDF</a>
          <a href="https://github.com/idejie/3DSyn">Code</a>
        </div>
      </article>
    </div>
  </section>

  <section id="research" class="home-section" aria-labelledby="research-title">
    <div class="home-section__header" data-reveal>
      <p class="home-eyebrow"><span class="section-index" aria-hidden="true">02</span>Research</p>
    </div>
    <div class="home-focus-grid">
      <article data-reveal style="--reveal-delay: 0ms">
        <span class="focus-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <circle cx="9" cy="10" r="4.5" />
            <circle cx="15" cy="10" r="4.5" />
            <circle cx="12" cy="14.5" r="4.5" />
          </svg>
        </span>
        <h3>3D Vision-Language Learning</h3>
        <p>Fusing 2D visual priors with 3D geometry for scene understanding and practical question answering.</p>
      </article>
      <article data-reveal style="--reveal-delay: 70ms">
        <span class="focus-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <path d="M12 20V7" />
            <path d="M12 20l7-4" />
            <path d="M12 20l-7-4" />
            <circle cx="16.5" cy="8.5" r="1.8" />
          </svg>
        </span>
        <h3>3D Pre-training &amp; Evaluation</h3>
        <p>Building multi-view evaluations and pre-training data that ground models in 3D environments.</p>
      </article>
      <article data-reveal style="--reveal-delay: 140ms">
        <span class="focus-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <circle cx="5" cy="19" r="2.2" />
            <circle cx="12" cy="12" r="2.2" />
            <circle cx="19" cy="5" r="2.2" />
            <path d="M6.6 17.4l3.8-3.8" />
            <path d="M13.6 10.4l3.8-3.8" />
          </svg>
        </span>
        <h3>Neuro-Symbolic 3D Reasoning</h3>
        <p>Distilling verified neuro-symbolic programs into natural-language reasoning, so 3D MLLMs can show how they think.</p>
      </article>
    </div>
    <p class="home-section__tagline" id="research-title" data-reveal style="--reveal-delay: 210ms">From 3D perception to grounded reasoning</p>
  </section>

  <section id="contact" class="home-contact" aria-label="Contact information" data-reveal>
    <div>
      <p class="home-eyebrow"><span class="section-index" aria-hidden="true">03</span>Contact</p>
      <h2>Open to research conversations and collaboration.</h2>
    </div>
    <div class="home-contact__links">
      <a href="mailto:{{ site.author.email }}">
        <span class="home-contact__icon"><i class="fas fa-envelope" aria-hidden="true"></i></span>
        <span>{{ site.author.email }}</span>
      </a>
      <a href="https://github.com/{{ site.author.github }}">
        <span class="home-contact__icon"><i class="fab fa-github" aria-hidden="true"></i></span>
        <span>github.com/{{ site.author.github }}</span>
      </a>
      <a href="https://x.com/Kagurazaka_L">
        <span class="home-contact__icon"><i class="fab fa-x-twitter" aria-hidden="true"></i></span>
        <span>x.com/Kagurazaka_L</span>
      </a>
    </div>
  </section>

  <script src="{{ base_path }}/assets/js/home.js" defer></script>
</main>
