# Sriniketh Behara: SolidWorks portfolio

Student at UVCE, Bengaluru. This repository holds the portfolio site: nine SolidWorks projects, two small assemblies and a set of practice parts.

| Project | Notes |
|---|---|
| Double-wishbone front end | 21 part files, hinge and universal-joint mates |
| V8 engine | 16 working valves, gear-driven cam, about 260 mates |
| Five-cylinder radial engine | 432 cc, master rod and four link rods |
| Retractable nose landing gear | 13 part designs, limit mates, folding drag brace |
| Rocker-bogie rover | 28 pieces, differential bar |
| Two-spool turbofan core | 14 part files, lofted blades |
| Single-engine jet airframe | Traced from three views, six imported aerofoils |
| Vanguard winged robot | 15 part files, mirrored left side, launch pad animation |
| Closed pump impeller | Multibody part in 316 stainless steel |

## Viewing it

Serve the folder and open it in a browser:

    python3 -m http.server

To publish on GitHub Pages, open the repository's Settings, then Pages, and deploy from the `main` branch, root folder.

## Files

- `index.html`, `style.css`, `app.js`: the site
- `img/`: stills and drawings
- `models/`: one browser 3D preview per folder

The clips and part images come from the SolidWorks files. The build plans, browser 3D previews and this site were prepared with Claude, an AI assistant.

3D previews use [three.js](https://threejs.org) (MIT). Type is Barlow (SIL Open Font License).
