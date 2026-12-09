---
layout: page
title: Portfolio
description: "A small selection of experiments in outcome-oriented instructional systems design."
meta_title: Portfolio — Johar Singh
permalink: /portfolio/
meta_description: "A small selection of experiments in outcome-oriented instructional systems design."
hero_image: '/images/Selkie-background.webp'
wide: true
---

<div class="row">
  {% assign sorted = site.projects | sort: 'order' %}
  {% for project in sorted %}
  {% include project-card.html %}
  {% endfor %}
</div>
