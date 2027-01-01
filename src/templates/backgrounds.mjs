/**
 * Multi-structure, route-relevant animated SVG backgrounds.
 * All animations are pure CSS transform/opacity (GPU-composited)
 * and automatically stop under prefers-reduced-motion.
 */

export function renderHomeHeroBg() {
  return `<div class="bg-chem bg-hero" aria-hidden="true">
    <svg class="bg-svg bg-hero-svg" viewBox="0 0 1280 640" fill="none" preserveAspectRatio="xMidYMid slice">
      <!-- Rotating nanohoop + aromatic hex core (right) -->
      <g class="orb-spin-slow" style="transform-origin: 960px 290px">
        <circle cx="960" cy="290" r="215" stroke="var(--accent-cyan)" stroke-width="1.6" stroke-dasharray="10 14"/>
        <circle cx="960" cy="290" r="160" stroke="var(--accent-violet)" stroke-width="1.4" stroke-dasharray="4 10"/>
        <polygon points="960,145 1085,217 1085,363 960,435 835,363 835,217" stroke="var(--accent-cyan)" stroke-width="1.8"/>
        <polygon points="960,192 1045,241 1045,339 960,388 875,339 875,241" stroke="var(--accent-indigo)" stroke-width="1.2" stroke-dasharray="6 6"/>
      </g>
      <!-- Floating fused naphthalene / pyrene pair (top-left) -->
      <g class="orb-float">
        <polygon points="150,95 202,125 202,185 150,215 98,185 98,125" stroke="var(--accent-indigo)" stroke-width="1.8"/>
        <polygon points="202,185 254,215 254,275 202,305 150,275 150,215" stroke="var(--accent-cyan)" stroke-width="1.6"/>
        <line x1="254" y1="215" x2="318" y2="178" stroke="var(--accent-solar)" stroke-width="1.8"/>
        <circle cx="318" cy="178" r="5" fill="var(--accent-solar)"/>
        <circle cx="150" cy="95" r="4.2" fill="var(--accent-cyan)"/>
        <circle cx="98" cy="185" r="3.2" fill="var(--accent-rose)"/>
      </g>
      <!-- BODIPY boron-chelate diamond (lower-left) -->
      <g class="orb-float-alt">
        <polygon points="410,455 446,476 446,518 410,539 374,518 374,476" stroke="var(--accent-cyan)" stroke-width="1.5"/>
        <polygon points="344,455 374,476 374,518 340,532 322,496" stroke="var(--accent-violet)" stroke-width="1.4"/>
        <polygon points="476,455 446,476 446,518 480,532 498,496" stroke="var(--accent-violet)" stroke-width="1.4"/>
        <circle cx="410" cy="455" r="5.5" fill="var(--accent-cyan)"/>
        <line x1="410" y1="455" x2="410" y2="424" stroke="var(--accent-solar)" stroke-width="1.4" stroke-dasharray="3 4"/>
        <circle cx="410" cy="422" r="3.4" fill="var(--accent-solar)"/>
      </g>
      <!-- Perovskite ABX3 octahedral wireframe (mid-bottom-right) -->
      <g class="orb-spin-rev" style="transform-origin: 700px 510px">
        <polygon points="700,452 746,510 700,568 654,510" stroke="var(--accent-solar)" stroke-width="1.4"/>
        <ellipse cx="700" cy="510" rx="46" ry="16" stroke="var(--accent-indigo)" stroke-width="1.2" stroke-dasharray="5 5"/>
        <circle cx="700" cy="510" r="4.5" fill="var(--accent-indigo)"/>
        <circle cx="700" cy="452" r="3.5" fill="var(--accent-solar)"/>
        <circle cx="700" cy="568" r="3.5" fill="var(--accent-solar)"/>
      </g>
      <!-- Elliptical orbital + molecular bridge vector (top-center) -->
      <g class="orb-float-slow">
        <ellipse cx="560" cy="128" rx="92" ry="30" transform="rotate(-14 560 128)" stroke="var(--accent-rose)" stroke-width="1.3" stroke-dasharray="8 8"/>
        <circle cx="478" cy="150" r="3.6" fill="var(--accent-cyan)"/>
        <circle cx="642" cy="106" r="3.6" fill="var(--accent-rose)"/>
        <path d="M510 128 H606" stroke="var(--accent-solar)" stroke-width="1.3" stroke-dasharray="4 4"/>
      </g>
      <!-- Spectral absorption/emission wave -->
      <path class="wave-drift" d="M-40 560 Q 180 485 400 545 T 860 520 T 1320 565" stroke="var(--accent-rose)" stroke-width="1.5"/>
      <path class="wave-drift-slow" d="M-40 585 Q 230 530 480 575 T 960 548 T 1320 590" stroke="var(--accent-cyan)" stroke-width="1.1" stroke-dasharray="6 9"/>
    </svg>
  </div>`;
}

export function renderHomeResearchBg() {
  return `<div class="bg-chem bg-research" aria-hidden="true">
    <svg class="bg-svg bg-res-svg" viewBox="0 0 1280 760" fill="none" preserveAspectRatio="xMidYMid slice">
      <!-- Radial [n]CPP nanohoop (left) -->
      <g class="orb-spin-rev" style="transform-origin: 165px 210px">
        <ellipse cx="165" cy="210" rx="135" ry="56" transform="rotate(-18 165 210)" stroke="var(--accent-cyan)" stroke-width="1.6" stroke-dasharray="14 10"/>
        <ellipse cx="165" cy="210" rx="102" ry="40" transform="rotate(24 165 210)" stroke="var(--accent-indigo)" stroke-width="1.4"/>
        <circle cx="290" cy="175" r="4" fill="var(--accent-cyan)"/>
        <circle cx="42" cy="245" r="4" fill="var(--accent-solar)"/>
      </g>
      <!-- Fused hex cluster (top-right) -->
      <g class="orb-float-alt">
        <polygon points="1075,115 1132,148 1132,214 1075,247 1018,214 1018,148" stroke="var(--accent-solar)" stroke-width="1.7"/>
        <polygon points="1132,214 1189,247 1189,313 1132,346 1075,313 1075,247" stroke="var(--accent-cyan)" stroke-width="1.6"/>
        <polygon points="1018,214 1075,247 1075,313 1018,346 961,313 961,247" stroke="var(--accent-violet)" stroke-width="1.2" stroke-dasharray="5 5"/>
        <circle cx="1018" cy="148" r="5" fill="var(--accent-rose)"/>
        <circle cx="1189" cy="313" r="4" fill="var(--accent-solar)"/>
      </g>
      <!-- Perovskite diamond lattice (bottom-left) -->
      <g class="orb-float">
        <polygon points="130,520 182,568 130,616 78,568" stroke="var(--accent-indigo)" stroke-width="1.5"/>
        <polygon points="215,568 267,616 215,664 163,616" stroke="var(--accent-cyan)" stroke-width="1.3" stroke-dasharray="4 4"/>
        <line x1="130" y1="520" x2="130" y2="616" stroke="var(--accent-solar)" stroke-width="1.1"/>
        <circle cx="130" cy="568" r="4.5" fill="var(--accent-cyan)"/>
        <circle cx="215" cy="616" r="4" fill="var(--accent-solar)"/>
      </g>
      <!-- D-pi-A electron transfer curve (bottom-right) -->
      <g class="orb-float-slow">
        <circle cx="960" cy="590" r="24" stroke="var(--accent-solar)" stroke-width="1.5"/>
        <path d="M984 590 C 1030 555, 1085 625, 1138 590" stroke="var(--accent-cyan)" stroke-width="1.6" stroke-dasharray="6 5"/>
        <rect x="1144" y="568" width="44" height="44" rx="8" stroke="var(--accent-indigo)" stroke-width="1.5"/>
        <circle cx="960" cy="590" r="4.5" fill="var(--accent-solar)"/>
      </g>
    </svg>
  </div>`;
}

export function renderHomeSpectrumBg() {
  return `<div class="bg-chem bg-spectrum" aria-hidden="true">
    <svg class="bg-svg bg-spec-svg" viewBox="0 0 1280 440" fill="none" preserveAspectRatio="xMidYMid slice">
      <path class="wave-drift" d="M0 375 C 190 375 265 355 360 295 C 430 250 485 198 545 198 C 605 198 670 335 780 355 C 895 375 990 285 1070 285 C 1140 285 1200 365 1280 375" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <path class="wave-drift-slow" d="M0 398 C 225 398 315 368 415 320 C 495 280 555 240 618 240 C 685 240 760 370 885 382 C 1010 392 1110 322 1280 392" stroke="var(--accent-solar)" stroke-width="1.3" stroke-dasharray="6 8"/>
      <g class="orb-float" opacity="0.7">
        <polygon points="1095,95 1138,120 1138,170 1095,195 1052,170 1052,120" stroke="var(--accent-indigo)" stroke-width="1.5"/>
        <circle cx="1095" cy="145" r="18" stroke="var(--accent-cyan)" stroke-width="1.2" stroke-dasharray="4 4"/>
      </g>
      <g class="orb-float-alt" opacity="0.65">
        <circle cx="130" cy="120" r="46" stroke="var(--accent-violet)" stroke-width="1.3" stroke-dasharray="7 9"/>
        <circle cx="176" cy="120" r="3.5" fill="var(--accent-solar)"/>
      </g>
    </svg>
  </div>`;
}

export function renderHomeNodesBg() {
  return `<div class="bg-chem bg-nodes" aria-hidden="true">
    <svg class="bg-svg bg-nodes-svg" viewBox="0 0 1280 460" fill="none" preserveAspectRatio="xMidYMid slice">
      <g class="orb-float">
        <circle cx="145" cy="115" r="68" stroke="var(--accent-violet)" stroke-width="1.6" stroke-dasharray="6 10"/>
        <circle cx="145" cy="115" r="36" stroke="var(--accent-cyan)" stroke-width="1.1"/>
        <line x1="145" y1="115" x2="295" y2="178" stroke="var(--accent-indigo)" stroke-width="1.3"/>
        <circle cx="295" cy="178" r="5" fill="var(--accent-cyan)"/>
      </g>
      <g class="orb-float-alt">
        <polygon points="1090,260 1142,290 1142,350 1090,380 1038,350 1038,290" stroke="var(--accent-cyan)" stroke-width="1.5"/>
        <circle cx="1090" cy="320" r="88" stroke="var(--accent-solar)" stroke-width="1.3" stroke-dasharray="12 12"/>
        <line x1="940" y1="240" x2="1038" y2="290" stroke="var(--accent-rose)" stroke-width="1.3"/>
        <circle cx="940" cy="240" r="4.5" fill="var(--accent-rose)"/>
      </g>
      <g class="orb-float-slow">
        <polygon points="620,62 654,82 654,122 620,142 586,122 586,82" stroke="var(--accent-indigo)" stroke-width="1.3" stroke-dasharray="4 4"/>
      </g>
    </svg>
  </div>`;
}

export function renderHomeCtaBg() {
  return `<div class="bg-chem bg-cta" aria-hidden="true">
    <svg class="bg-svg bg-cta-svg" viewBox="0 0 1280 380" fill="none" preserveAspectRatio="xMidYMid slice">
      <g class="orb-spin-slow" style="transform-origin: 1060px 190px">
        <polygon points="1060,55 1177,122 1177,258 1060,325 943,258 943,122" stroke="#14f1c9" stroke-width="1.8"/>
        <circle cx="1060" cy="190" r="148" stroke="#7c8cff" stroke-width="1.4" stroke-dasharray="12 12"/>
        <ellipse cx="1060" cy="190" rx="166" ry="52" transform="rotate(-24 1060 190)" stroke="#ffbe55" stroke-width="1.2" stroke-dasharray="8 8"/>
      </g>
      <g class="orb-float">
        <polygon points="120,70 156,91 156,133 120,154 84,133 84,91" stroke="#b68cff" stroke-width="1.4"/>
        <circle cx="156" cy="91" r="4" fill="#ffbe55"/>
        <circle cx="84" cy="133" r="4" fill="#14f1c9"/>
      </g>
      <path class="wave-drift" d="M-40 315 Q 270 225 580 288 T 1320 248" stroke="#ffbe55" stroke-width="1.6"/>
      <path class="wave-drift-slow" d="M-40 335 Q 290 270 610 312 T 1320 278" stroke="#14f1c9" stroke-width="1.1" stroke-dasharray="5 8"/>
    </svg>
  </div>`;
}

/**
 * Domain-relevant animated chemistry SVG background for sub-page headers.
 */
export function renderSubHeroBg(bgKey = 'default') {
  const scenes = {
    research: `
      <g class="orb-spin-slow" style="transform-origin: 1090px 135px">
        <ellipse cx="1090" cy="135" rx="125" ry="48" transform="rotate(-18 1090 135)" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-dasharray="10 8"/>
        <ellipse cx="1090" cy="135" rx="92" ry="34" transform="rotate(28 1090 135)" stroke="var(--accent-indigo)" stroke-width="1.3"/>
      </g>
      <g class="orb-float">
        <polygon points="880,68 922,92 922,140 880,164 838,140 838,92" stroke="var(--accent-solar)" stroke-width="1.5"/>
        <polygon points="922,140 964,164 964,212 922,236 880,212 880,164" stroke="var(--accent-cyan)" stroke-width="1.4"/>
        <circle cx="880" cy="68" r="4" fill="var(--accent-rose)"/>
      </g>
      <path class="wave-drift" d="M-20 225 Q 240 165 510 215 T 1050 185 T 1320 215" stroke="var(--accent-violet)" stroke-width="1.3"/>`,

    'organic-solar-cells': `
      <g class="orb-float">
        <circle cx="940" cy="115" r="36" stroke="var(--accent-solar)" stroke-width="1.8"/>
        <circle cx="940" cy="115" r="56" stroke="var(--accent-solar)" stroke-width="1.1" stroke-dasharray="5 7"/>
        <path d="M998 115 H1085" stroke="var(--accent-cyan)" stroke-width="1.8" stroke-dasharray="6 4"/>
        <rect x="1095" y="79" width="72" height="72" rx="10" stroke="var(--accent-indigo)" stroke-width="1.6"/>
        <polygon points="1131,94 1152,106 1152,126 1131,138 1110,126 1110,106" stroke="var(--accent-cyan)" stroke-width="1.2"/>
      </g>
      <path class="wave-drift" d="M0 210 C 200 205 320 120 460 120 C 600 120 710 205 920 205 C 1090 205 1190 155 1300 180" stroke="var(--accent-solar)" stroke-width="1.5"/>`,

    'perovskite-hole-transport': `
      <g class="orb-spin-slow" style="transform-origin: 1085px 125px">
        <polygon points="1085,42 1155,125 1085,208 1015,125" stroke="var(--accent-indigo)" stroke-width="1.6"/>
        <polygon points="1085,72 1128,125 1085,178 1042,125" stroke="var(--accent-cyan)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <circle cx="1085" cy="125" r="6" fill="var(--accent-solar)"/>
        <circle cx="1085" cy="42" r="4.5" fill="var(--accent-cyan)"/>
        <circle cx="1085" cy="208" r="4.5" fill="var(--accent-cyan)"/>
      </g>
      <g class="orb-float-alt">
        <polygon points="885,70 924,92 924,138 885,160 846,138 846,92" stroke="var(--accent-violet)" stroke-width="1.5"/>
        <polygon points="940,100 978,122 978,168 940,190 902,168 902,122" stroke="var(--accent-solar)" stroke-width="1.3"/>
      </g>`,

    'photoredox-catalysis': `
      <g class="orb-spin-slow" style="transform-origin: 1075px 122px">
        <circle cx="1075" cy="122" r="76" stroke="var(--accent-cyan)" stroke-width="1.7" stroke-dasharray="32 10"/>
        <circle cx="1075" cy="122" r="48" stroke="var(--accent-indigo)" stroke-width="1.3" stroke-dasharray="8 8"/>
        <circle cx="1151" cy="122" r="5" fill="var(--accent-solar)"/>
        <circle cx="999" cy="122" r="4.5" fill="var(--accent-rose)"/>
      </g>
      <path class="wave-drift" d="M770 120 L 820 96 L 800 132 L 860 108 L 842 146 L 910 122" stroke="var(--accent-solar)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="wave-drift-slow" d="M-20 220 Q 260 170 540 218 T 1120 198 T 1320 224" stroke="var(--accent-cyan)" stroke-width="1.2"/>`,

    'dyes-and-sensors': `
      <g class="orb-float">
        <polygon points="985,68 1028,93 1028,143 985,168 942,143 942,93" stroke="var(--accent-cyan)" stroke-width="1.6"/>
        <polygon points="1071,68 1114,93 1114,143 1071,168 1028,143 1028,93" stroke="var(--accent-violet)" stroke-width="1.6"/>
        <circle cx="1028" cy="54" r="6" fill="var(--accent-solar)"/>
        <line x1="1028" y1="60" x2="1028" y2="93" stroke="var(--accent-solar)" stroke-width="1.5"/>
      </g>
      <path class="wave-drift" d="M0 222 C 260 220 420 185 560 115 C 670 60 760 200 940 212 C 1090 220 1200 170 1300 195" stroke="var(--accent-cyan)" stroke-width="1.6"/>
      <path class="wave-drift-slow" d="M0 232 C 300 228 490 198 660 135 C 790 88 900 212 1080 220 C 1180 224 1240 196 1300 210" stroke="var(--accent-rose)" stroke-width="1.2" stroke-dasharray="6 7"/>`,

    nanohoops: `
      <g class="orb-spin-slow" style="transform-origin: 1065px 125px">
        <ellipse cx="1065" cy="125" rx="130" ry="54" stroke="var(--accent-indigo)" stroke-width="1.8"/>
        <ellipse cx="1065" cy="125" rx="100" ry="38" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="8 6"/>
        <circle cx="935" cy="125" r="5" fill="var(--accent-solar)"/>
        <circle cx="1195" cy="125" r="5" fill="var(--accent-cyan)"/>
        <circle cx="1065" cy="71" r="4" fill="var(--accent-rose)"/>
        <circle cx="1065" cy="179" r="4" fill="var(--accent-violet)"/>
      </g>
      <g class="orb-float-alt">
        <circle cx="845" cy="125" r="34" stroke="var(--accent-cyan)" stroke-width="1.3" stroke-dasharray="5 5"/>
      </g>`,

    pi: `
      <g class="orb-spin-slow" style="transform-origin: 1075px 125px">
        <circle cx="1075" cy="125" r="96" stroke="var(--accent-solar)" stroke-width="1.4" stroke-dasharray="8 10"/>
        <polygon points="1075,52 1138,88 1138,162 1075,198 1012,162 1012,88" stroke="var(--accent-cyan)" stroke-width="1.6"/>
        <circle cx="1075" cy="125" r="36" stroke="var(--accent-indigo)" stroke-width="1.3" stroke-dasharray="4 4"/>
      </g>
      <g class="orb-float">
        <polygon points="875,78 908,97 908,135 875,154 842,135 842,97" stroke="var(--accent-violet)" stroke-width="1.4"/>
        <line x1="908" y1="116" x2="976" y2="116" stroke="var(--accent-cyan)" stroke-width="1.2" stroke-dasharray="4 5"/>
        <circle cx="908" cy="116" r="3.6" fill="var(--accent-solar)"/>
      </g>
      <path class="wave-drift-slow" d="M-20 220 Q 250 185 520 218 T 1100 198 T 1320 222" stroke="var(--accent-indigo)" stroke-width="1.2"/>`,

    publications: `
      <g class="orb-float" opacity="0.85">
        <line x1="870" y1="190" x2="870" y2="132" stroke="var(--accent-indigo)" stroke-width="6" stroke-linecap="round"/>
        <line x1="900" y1="190" x2="900" y2="96" stroke="var(--accent-cyan)" stroke-width="6" stroke-linecap="round"/>
        <line x1="930" y1="190" x2="930" y2="118" stroke="var(--accent-violet)" stroke-width="6" stroke-linecap="round"/>
        <line x1="960" y1="190" x2="960" y2="72" stroke="var(--accent-solar)" stroke-width="6" stroke-linecap="round"/>
        <line x1="990" y1="190" x2="990" y2="108" stroke="var(--accent-cyan)" stroke-width="6" stroke-linecap="round"/>
        <line x1="1020" y1="190" x2="1020" y2="84" stroke="var(--accent-indigo)" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g class="orb-spin-rev" style="transform-origin: 1125px 115px">
        <polygon points="1125,52 1180,83 1180,147 1125,178 1070,147 1070,83" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="6 6"/>
        <circle cx="1125" cy="115" r="4" fill="var(--accent-solar)"/>
      </g>
      <path class="wave-drift" d="M-20 218 Q 220 175 490 210 T 1040 182 T 1320 212" stroke="var(--accent-cyan)" stroke-width="1.3"/>`,

    people: `
      <g class="orb-float">
        <line x1="880" y1="88" x2="985" y2="132" stroke="var(--accent-indigo)" stroke-width="1.4"/>
        <line x1="985" y1="132" x2="1090" y2="82" stroke="var(--accent-cyan)" stroke-width="1.4"/>
        <line x1="985" y1="132" x2="1120" y2="180" stroke="var(--accent-violet)" stroke-width="1.4"/>
        <line x1="1090" y1="82" x2="1185" y2="128" stroke="var(--accent-solar)" stroke-width="1.4"/>
        <line x1="1120" y1="180" x2="1185" y2="128" stroke="var(--accent-cyan)" stroke-width="1.3"/>
        <circle cx="880" cy="88" r="14" stroke="var(--accent-cyan)" stroke-width="1.6"/>
        <circle cx="985" cy="132" r="20" stroke="var(--accent-solar)" stroke-width="1.6"/>
        <circle cx="1090" cy="82" r="16" stroke="var(--accent-indigo)" stroke-width="1.6"/>
        <circle cx="1120" cy="180" r="12" stroke="var(--accent-rose)" stroke-width="1.5"/>
        <circle cx="1185" cy="128" r="14" stroke="var(--accent-violet)" stroke-width="1.5"/>
      </g>
      <circle class="orb-spin-slow" style="transform-origin: 985px 132px" cx="985" cy="132" r="92" stroke="var(--accent-cyan)" stroke-width="1.1" stroke-dasharray="6 10"/>`,

    news: `
      <g class="orb-float">
        <circle cx="1075" cy="125" r="32" stroke="var(--accent-solar)" stroke-width="1.6"/>
        <circle cx="1075" cy="125" r="64" stroke="var(--accent-cyan)" stroke-width="1.4" stroke-dasharray="8 8"/>
        <circle cx="1075" cy="125" r="96" stroke="var(--accent-indigo)" stroke-width="1.2" stroke-dasharray="4 10"/>
        <circle cx="1075" cy="125" r="6" fill="var(--accent-solar)"/>
      </g>
      <g class="orb-float-alt">
        <polygon points="885,78 925,118 885,158 845,118" stroke="var(--accent-rose)" stroke-width="1.4"/>
      </g>
      <path class="wave-drift" d="M-20 220 Q 250 185 520 218 T 1090 194 T 1320 215" stroke="var(--accent-solar)" stroke-width="1.3"/>`,

    gallery: `
      <g class="orb-spin-slow" style="transform-origin: 1070px 125px">
        <circle cx="1070" cy="125" r="88" stroke="var(--accent-cyan)" stroke-width="1.4"/>
        <polygon points="1070,48 1136,86 1136,164 1070,202 1004,164 1004,86" stroke="var(--accent-violet)" stroke-width="1.5"/>
        <polygon points="1070,74 1114,100 1114,150 1070,176 1026,150 1026,100" stroke="var(--accent-solar)" stroke-width="1.2" stroke-dasharray="5 5"/>
      </g>
      <g class="orb-float-alt">
        <polygon points="890,172 938,88 986,172" stroke="var(--accent-indigo)" stroke-width="1.5"/>
        <line x1="938" y1="88" x2="1008" y2="62" stroke="var(--accent-cyan)" stroke-width="1.2"/>
        <line x1="955" y1="118" x2="1028" y2="106" stroke="var(--accent-solar)" stroke-width="1.2"/>
        <line x1="972" y1="148" x2="1038" y2="152" stroke="var(--accent-rose)" stroke-width="1.2"/>
      </g>`,

    join: `
      <g class="orb-float">
        <path d="M840 165 Q 960 65 1085 125" stroke="var(--accent-cyan)" stroke-width="1.5" stroke-dasharray="6 6"/>
        <path d="M840 85 Q 960 185 1085 125" stroke="var(--accent-solar)" stroke-width="1.5" stroke-dasharray="6 6"/>
        <polygon points="1085,72 1131,99 1131,151 1085,178 1039,151 1039,99" stroke="var(--accent-indigo)" stroke-width="1.7"/>
        <circle cx="840" cy="165" r="5" fill="var(--accent-cyan)"/>
        <circle cx="840" cy="85" r="5" fill="var(--accent-solar)"/>
        <circle cx="1085" cy="125" r="6" fill="var(--accent-cyan)"/>
      </g>
      <circle class="orb-spin-rev" style="transform-origin: 1085px 125px" cx="1085" cy="125" r="96" stroke="var(--accent-violet)" stroke-width="1.2" stroke-dasharray="8 10"/>`,

    default: `
      <g class="orb-spin-slow" style="transform-origin: 1080px 125px">
        <polygon points="1080,55 1140,90 1140,160 1080,195 1020,160 1020,90" stroke="var(--accent-cyan)" stroke-width="1.5"/>
        <circle cx="1080" cy="125" r="92" stroke="var(--accent-indigo)" stroke-width="1.2" stroke-dasharray="8 10"/>
      </g>`
  };

  const inner = scenes[bgKey] || scenes.default;
  return `<div class="bg-chem bg-subhero" aria-hidden="true">
    <svg class="bg-svg bg-subhero-svg" viewBox="0 0 1280 240" fill="none" preserveAspectRatio="xMidYMid slice">
      ${inner}
    </svg>
  </div>`;
}
