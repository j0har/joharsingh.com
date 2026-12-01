(function () {
  'use strict';

  var form = document.getElementById("intake-form");
  if (!form) return;

  var summary = document.getElementById("error-summary");
  var summaryList = summary.querySelector(".error-summary__list");
  var sendError = document.getElementById("send-error");
  var sendButton = form.querySelector('button[type="submit"]');
  var wholeNumber = /^\s*[1-9][0-9]*\s*$/;
  var emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Native validation stays on for visitors without this script; with it, errors use the summary pattern instead.
  form.noValidate = true;

  setUpReveals();
  setUpExclusiveOptions();
  form.addEventListener("submit", onSubmit);
  summaryList.addEventListener("click", onSummaryLinkClick);


  // Reveals: a conditional field appears only after its trigger option is picked, and is then required.

  function setUpReveals() {
    form.querySelectorAll("[data-reveals]").forEach(function (trigger) {
      var reveal = document.getElementById(trigger.dataset.reveals);
      var note = reveal.querySelector("[data-note-shown]");
      // The no-script note names the triggering option; once the field only appears after that pick, "(required)" says enough.
      note.textContent = note.dataset.noteShown;

      form.querySelectorAll('input[name="' + trigger.name + '"]').forEach(function (option) {
        option.addEventListener("change", function () { syncReveal(trigger, reveal); });
      });
      syncReveal(trigger, reveal);
    });
  }

  function syncReveal(trigger, reveal) {
    reveal.hidden = !trigger.checked;
    if (reveal.hidden) clearError(reveal);
  }

  function isShown(el) {
    return !el.closest(".form__reveal[hidden]");
  }


  // An exclusive option ("None of these") can't be combined with the others in its group.

  function setUpExclusiveOptions() {
    form.querySelectorAll("[data-exclusive]").forEach(function (exclusive) {
      var group = form.querySelectorAll('input[name="' + exclusive.name + '"]');
      group.forEach(function (option) {
        option.addEventListener("change", function () {
          if (!option.checked) return;
          group.forEach(function (other) {
            var clash = option === exclusive ? other !== exclusive : other === exclusive;
            if (clash && other.checked) {
              other.checked = false;
              // Unchecking from code fires no change event, so one is sent to hide any conditional field tied to the cleared option.
              other.dispatchEvent(new Event("change"));
            }
          });
        });
      });
    });
  }


  function findErrors() {
    var errors = [];

    form.querySelectorAll(".form__section > .form__group, .form__reveal").forEach(function (group) {
      if (!isShown(group)) return;
      var error = group.tagName === "FIELDSET" ? choiceError(group) : textError(group);
      if (error) errors.push(error);
    });

    return errors;
  }

  function textError(group) {
    var field = group.querySelector(".form__input");
    var required = field.required || group.classList.contains("form__reveal");
    var value = field.value.trim();

    if (!value) return required ? { group: group, target: field, message: field.dataset.error } : null;
    if (field.type === "email" && !emailShape.test(value)) return { group: group, target: field, message: field.dataset.errorFormat };
    if (field.inputMode === "numeric" && !wholeNumber.test(value)) return { group: group, target: field, message: field.dataset.errorFormat };
    return null;
  }

  function choiceError(fieldset) {
    var options = fieldset.querySelectorAll(".form__choice-input");
    var anyChecked = Array.prototype.some.call(options, function (option) { return option.checked; });
    return anyChecked ? null : { group: fieldset, target: options[0], message: fieldset.dataset.error };
  }

  function showErrors(errors) {
    form.querySelectorAll(".form__group--error").forEach(clearError);
    summaryList.innerHTML = "";

    errors.forEach(function (error) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = "#" + error.target.id;
      link.textContent = error.message;
      item.appendChild(link);
      summaryList.appendChild(item);
      markError(error);
    });

    summary.hidden = false;
    summary.focus();
  }

  // The message sits below the field and is added to what the field announces.
  function markError(error) {
    var group = error.group;
    var described = group.tagName === "FIELDSET" ? group : error.target;
    var message = document.createElement("p");
    message.className = "form__error";
    message.id = (group.id || error.target.id) + "-error";
    message.innerHTML = '<span class="screen-reader-text">Error: </span>';
    message.appendChild(document.createTextNode(error.message));

    if (group.tagName === "FIELDSET") {
      group.querySelector(".form__choices").after(message);
    } else {
      error.target.after(message);
      error.target.setAttribute("aria-invalid", "true");
    }

    described.setAttribute("aria-describedby", ((described.getAttribute("aria-describedby") || "") + " " + message.id).trim());
    group.classList.add("form__group--error");
  }

  function clearError(group) {
    var message = group.querySelector(":scope > .form__error");
    if (!message) return;
    var field = group.querySelector(":scope > .form__input");
    var described = group.tagName === "FIELDSET" ? group : field;
    var ids = (described.getAttribute("aria-describedby") || "").split(" ").filter(function (id) { return id && id !== message.id; });

    if (ids.length) described.setAttribute("aria-describedby", ids.join(" "));
    else described.removeAttribute("aria-describedby");
    if (field) field.removeAttribute("aria-invalid");
    message.remove();
    group.classList.remove("form__group--error");
  }

  // Scrolls to the field's label or legend, so the question shows above the focused field.
  function onSummaryLinkClick(event) {
    var link = event.target.closest("a");
    if (!link) return;
    var target = document.getElementById(link.hash.slice(1));
    var question = target.closest(".form__group");
    var heading = question.querySelector(":scope > legend, :scope > .form__label") || question;
    event.preventDefault();
    heading.scrollIntoView();
    target.focus({ preventScroll: true });
  }


  function onSubmit(event) {
    event.preventDefault();
    var errors = findErrors();
    if (errors.length) {
      showErrors(errors);
      return;
    }
    summary.hidden = true;
    form.querySelectorAll(".form__group--error").forEach(clearError);
    send();
  }

  function send() {
    sendError.hidden = true;
    sendButton.disabled = true;

    fetch(form.action, {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(collectAnswers())
    }).then(function (response) {
      if (!response.ok) throw new Error(response.status);
      window.location.assign(form.dataset.sentUrl);
    }).catch(function () {
      sendButton.disabled = false;
      sendError.hidden = false;
    });
  }

  // One entry per field, in page order, keyed by its name attribute (worded like the question), so the email reads like the form.
  // Checkbox answers join into one line; hidden conditional fields are left out.
  function collectAnswers() {
    var answers = {};
    var subject = form.elements._subject;

    Array.prototype.forEach.call(form.elements, function (field) {
      if (!field.name || field.name === "_next" || !isShown(field)) return;
      if ((field.type === "radio" || field.type === "checkbox") && !field.checked) {
        if (!(field.name in answers)) answers[field.name] = "";
        return;
      }
      var value = field.value.trim();
      answers[field.name] = answers[field.name] ? answers[field.name] + ", " + value : value;
    });

    answers._subject = subject.dataset.subjectPrefix + form.elements.Organization.value.trim();
    answers._replyto = form.elements.Email.value.trim();
    return answers;
  }
})();
