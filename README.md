# Foreshore / The Field Notebook
A fresh personal portfolio concept for Lazarus Dev. Fictional Rowan Hale, one real implemented marine-interface concept and clearly fictional testimonial samples. Run with a static server. No dependencies for the site; external portrait only.

Photo: William Stitt, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Portrait_of_a_man_(Unsplash).jpg), listed CC0 1.0. The portrait is illustrative, not the fictional person's identity or an endorsement. External image delivery not verified yet. Original vector contours are generated geometry, not measured marine data.

Design OS records: DESIGN_DECISIONS.md, TYPE_SPEC.md, type-specimens.html, TONE_OF_VOICE.md, MOBILE_VISUAL_QA.md, design-contract.json, scroll-plan.json. Contract and screenshot review are pending validation. Browser CI generates proof, not visual sign-off.

## Chromatic direction — Cobalt Current
The owner explicitly rejects cream/beige/off-white as a recurring studio default. Saturated cobalt (#2346BF) for the personal introduction and feedback, cool blue (#DDE8FF) for reading, midnight navy (#101D3D) for marine evidence, and chartreuse (#D6F970) for decision emphasis. This is a Foreshore-specific choice, not a new studio-wide palette. Preserve the existing narrative, copy, responsive layout and interaction. All SVG contour fills and annotations are recolored coherently. Final rendered color review remains required.


## Public release
The entry point is now standalone: CSS and JavaScript are embedded to prevent old external cached assets from being paired with new HTML. style.css and app.js are retained as development references; keep inline source synchronized when editing. Release marker: foreshore-cobalt-current-r2. GitHub Actions now tests actual computed hero colors and deploys only the public HTML from main after Browser QA. The repository must have Settings → Pages → Source set to GitHub Actions for this publication path. If Pages is not enabled or a different hosting provider is serving the domain, its configuration must be checked separately.