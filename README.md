# HTML Tags Cheatsheet

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/html-tags-cheatsheet/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete runnable recreation of the 18-second screen recording.

## Video UI transcribed

The video title is **`<html>` tags cheatsheet**. The page uses a black background, glowing blue title, dark navy content panel with a bright orange border, cyan category accents, and two-column tag cards. Hovered cards turn bright blue.

### Categories and visible tags

**1. Structure**
- `<html>` — Root element of an HTML document
- `<head>` — Contains metadata and links
- `<body>` — Main visible content
- `<title>` — Page title in browser tab
- `<meta>` — Defines metadata
- `<link>` — Links external resources
- `<style>` — Internal CSS styles
- `<script>` — Adds JavaScript

**2. Text Content**
- `<h1>`–`<h6>` — Headings from largest to smallest
- `<p>` — Paragraph text
- `<br>` — Line break
- `<hr>` — Horizontal divider
- `<pre>` — Preformatted text
- `<blockquote>` — Quoted section
- `<ul>` — Unordered list
- `<ol>` — Ordered list
- `<li>` — List item

**3. Inline Text**
- `<a>` — Hyperlink
- `<span>` — Inline container
- `<strong>` — Important text
- `<em>` — Emphasized text
- `<b>` — Bold text
- `<i>` — Italic text
- `<u>` — Underlined text
- `<mark>` — Highlighted text
- `<small>` — Smaller text

**4. Media**
- `<img>` — Displays image
- `<audio>` — Embeds audio
- `<video>` — Embeds video
- `<source>` — Media source file
- `<track>` — Captions/subtitles
- `<iframe>` — Embeds another page

**5. Forms**
- `<form>` — Form container
- `<input>` — Input field
- `<textarea>` — Multiline input
- `<button>` — Clickable button
- `<select>` — Dropdown list
- `<option>` — Dropdown option
- `<label>` — Label for input
- `<fieldset>` — Groups form elements
- `<legend>` — Fieldset title

**6. Tables**
- `<table>` — Table container
- `<tr>` — Table row
- `<td>` — Table cell
- `<th>` — Header cell
- `<thead>` — Table header group
- `<tbody>` — Table body group
- `<tfoot>` — Table footer

**7. Semantic**
- `<header>` — Top section
- `<nav>` — Navigation links
- `<section>` — Page section
- `<article>` — Independent content
- `<aside>` — Sidebar content
- `<footer>` — Bottom section
- `<main>` — Main content area
- `<figure>` — Media container
- `<figcaption>` — Caption for figure

## Implemented interactions

- Search tags by tag name, description or category.
- Click a card to select it and copy an HTML snippet.
- Bright blue hover / selected state.
- Keyboard shortcut `/` focuses search; Escape clears it.
- Scrollable cheatsheet panel.
- Responsive two-column card grid.
- No external packages or build tools.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Structure

```text
html-tags-cheatsheet/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The category names, tag names and descriptions above were read from the recording. Search, copy behavior and the supporting responsive implementation are reconstructed; this is not the original creator's verbatim source repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
