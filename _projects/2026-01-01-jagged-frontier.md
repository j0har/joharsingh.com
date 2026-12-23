---
title: The Jagged Frontier
subtitle: Microlearning
summary: This AI literacy training helps professionals develop explicit judgement about where AI can perform most reliably for them.
meta_description: This AI literacy training helps professionals develop explicit judgement about where AI can perform most reliably for them.
tools: Articulate Rise 360, Mighty for Rise, Affinity
duration: 5-7 minutes
features: Mobile-responsive, job aid, transfer support
demo_url: https://j0har.github.io/jagged-frontier/
date: 2026-06-14
order: 1
image: '/images/jagged-frontier.webp'
image_alt: "Mockup of The Jagged Frontier module and companion job-aid poster on tablet and phone screens, both posing the module's opening question: 'If AI gets it wrong, would you know?'"
---

## The Goal

Most of us, by now, have experienced the uneven terrain of AI capability. We've all encountered peaks and valleys in its performance. And we've probably all wondered where we can genuinely rely on AI at work.

Researchers refer to the variable landscape of AI performance as the [**Jagged Frontier**](https://doi.org/10.1287/orsc.2025.21838). It's a spatial metaphor that explains how AI can improve performance for some tasks but also worsen it for others.

This project was designed to help people navigate this conceptual 'frontier' and answer the question: *where can you rely on AI?*

---

## The Skill Gap

Most people make the mistake of trying to evaluate AI by reviewing its outputs. The problem is that, whether it's right or wrong, AI's responses always appear clear, confident, and well-structured. This makes surface-level outputs a poor predictor of AI reliability.

A better predictor is the task itself, and whether it falls inside or outside AI's capabilities. Researchers found that AI could help complete work **25% faster at 40% higher quality** on tasks within the frontier of its capabilities, but made performance **19% worse** on tasks outside of them [(Dell'Acqua et al., 2026)](https://doi.org/10.1287/orsc.2025.21838).

Based on these observations, the skill gap to target in this area of AI literacy is the learner's ability to correctly judge, in advance, which side of the AI capability frontier a task falls on.

---

## The Solution

In order to target the skill gap at a time of need, the solution is designed to integrate into the flow of work. It's meant to be deployed as part of an AI literacy campaign with [a PDF poster to tease the topic and have employees launch it via a QR code <i class="fa-solid fa-arrow-up-right-from-square new-tab-icon" aria-hidden="true"></i><span class="screen-reader-text"> (opens in a new tab)</span>](https://j0har.github.io/jagged-frontier/jf-job-aid.pdf){:target="_blank" rel="noopener"}. The poster previews the mental model and also serves as a takeaway job aid.

<figure class="project-figure">
  <a href="https://j0har.github.io/jagged-frontier/jf-job-aid.pdf" target="_blank" rel="noopener">
    <img src="{{ '/images/jagged-frontier-job-aid.webp' | relative_url }}" alt="Jagged Frontier job aid poster: 'If AI gets it wrong, would you know?'" width="745">
    <figcaption class="image-caption">Jagged Frontier poster (PDF) <i class="fa-solid fa-arrow-up-right-from-square new-tab-icon" aria-hidden="true"></i><span class="screen-reader-text"> (opens in a new tab)</span></figcaption>
  </a>
</figure>

This deployment decision bypasses typical administrative friction by making it accessible without a login or any LMS dependency. But in doing so, it neglects to track typical performance metrics, such as completion rates or test scores. Instead, the focus is on targeting AI literacy, critical thinking skills, and behaviour that cannot be quantified through those typical metrics.

The module is framed around a lean and transferrable mental model for judging AI reliability. It asks learners to discern which side of the frontier a task falls on, based on their own ability to validate outputs and detect errors. The module then allows them to practice its application across a series of realistic work scenarios and receive immediate feedback. It also includes two ways to carry the model into practice: a downloadable self-reflection exercise to apply it to one of their own work tasks, and a set of discussion prompts to encourage conversations about the jagged frontier with their team.

---

## The Key Decisions

To produce a mobile-responsive solution that could be referenced in the flow of work, I chose to develop in [Articulate Rise](https://www.articulate.com/360/rise/) and extend its capabilities using Maestro's [Mighty for Rise](https://designwithmighty.com/features) plugin.

Four of Mighty's features were selected for this project:

1. Mighty's **Custom Code Block** was used to build an animated splash screen to represent the subtle and shifting terrain of the jagged frontier.

2. Mighty's **Transition Blocks** were applied to create the visual appearance of a seamless background with its edges shifting subtly as you scroll through a continuous scrolling experience. Together with the splash screen, they establish a landscape and atmosphere to represent the uneven terrain that learners are conceptually navigating.

3. Mighty's **Reflection Block** was used to build a lightweight transfer mechanism for learners to consider how they'll apply the mental model in their own work. The block allows learners to reflect on a question, craft a written response, and locally download it as a PDF reference.

4. Mighty's **Rich Text Editor** was also used to customize and gain more control over the typography used in the module.

---

## References

Dell’Acqua, F., McFowland, E., Mollick, E. R., Lifshitz-Assaf, H., Kellogg, K. C., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K. R. (2026). Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality. *Organization Science, 37*(2), 403–423. [https://doi.org/10.1287/orsc.2025.21838](https://doi.org/10.1287/orsc.2025.21838)
