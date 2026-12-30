<script setup lang="ts">
// Open strokes avoid connecting the loose hair to the hand or the arm to the waist.
const hairCurve = ' C149 195 153 189 154 182 C155 174 154 166 157 158 C161 145 166 134 173 127 Q179 121 189 120 C199 119 205 125 209 135 Q213 145 215 157 C219 166 216 179 214 186'
const hair = 'M145 201' + hairCurve
const outline = 'M147 384 Q147 370 141 352 Q130 312 145 290 L158 270 Q155 255 154 236 L149 251 Q135 250 111 238 L101 235 M97 217 Q102 210 110 222 L136 229 C142 222 141 212 145 201' + hairCurve + ' L216 187 Q238 187 235 206 Q240 235 231 248 Q224 255 215 243 M207 230 Q207 252 216 269 Q236 295 231 318 Q228 354 212 385'
const exterior = 'M10 12H380V382H10Z ' + outline.replace('M97', 'L95 227 L97').replace('M207', 'L207') + ' Z'
</script>

<template>
  <div class="lighting" aria-hidden="true">
    <div class="wash"></div>
    <i v-for="n in 18" :key="n" class="spark" :style="{
      left: (n % 2 ? 79 + n * 17 % 20 : n * 11 % 21) + '%',
      top: (n * 37 % 99) + '%',
      animationDelay: -(n % 8) + 's',
    }" />
    <svg class="rim" viewBox="10 12 370 370" aria-hidden="true">
      <defs>
      <linearGradient id="wanessa-rgb">
          <stop stop-color="#00faff"/>
          <stop offset=".46" stop-color="#42cfff"/>
          <stop offset=".67" stop-color="#ae68ff"/>
          <stop offset="1" stop-color="#ff268b"/>
      </linearGradient>
      <path id="wanessa-edge" :d="outline"/>
      <clipPath id="wanessa-outside">
      <path clip-rule="evenodd" :d="exterior"/>
      </clipPath>
      </defs>
      <g clip-path="url(#wanessa-outside)" fill="none" stroke="url(#wanessa-rgb)" stroke-linecap="round">
        <use href="#wanessa-edge" stroke-width="7" opacity=".65" style="filter:blur(5px)"/>
        <use href="#wanessa-edge" stroke-width="2.5" style="filter:blur(2px)"/>
        <use href="#wanessa-edge" stroke-width="1.8" style="filter:blur(.65px)"/>
      </g>
      <path d="M146 199 Q137 211 119 219 M146 201 Q141 213 132 223" fill="none" stroke="#72eaff" opacity=".58" stroke-width=".85" style="filter:blur(.6px)"/>
      <path class="hair-light" :d="hair"
        fill="none" stroke="#f6f3ff" stroke-width="2" stroke-linecap="round" />
    </svg>
    <svg class="marquee" viewBox="0 0 370 112" aria-hidden="true">
      <defs>
      <linearGradient id="hero-silver" x2="0" y2="1">
      <stop stop-color="#e6dbff"/>
      <stop offset=".36" stop-color="white"/>
      <stop offset=".63" stop-color="#eadfff"/>
      <stop offset=".7" stop-color="#b5abeb"/>
      <stop offset="1" stop-color="white"/>
      </linearGradient>
      <path id="hero-diamond" d="M0 -17 Q1 -1 13 0 Q1 1 0 17 Q-1 1 -13 0 Q-1 -1 0 -17" fill="white"/>
      </defs>
      <g fill="url(#hero-silver)" style="filter:drop-shadow(0 2px 8px #2d1665)">
      <text x="181" y="91" text-anchor="middle" font-family="Bodoni MT,Times New Roman,serif" font-style="italic" letter-spacing="-5" font-size="100" textLength="306" lengthAdjust="spacingAndGlyphs">Wanessa</text>
      </g>
      <path d="M25 109 Q168 80 339 100 Q191 84 25 109" fill="#e9daff"/>
      <g style="filter:drop-shadow(0 0 4px #eed1ff)">
      <g transform="translate(43 28) scale(1)">
      <use href="#hero-diamond" class="glimmer" style="animation-delay:-0s"/>
      </g>
      <g transform="translate(315 97) scale(0.85)">
      <use href="#hero-diamond" class="glimmer" style="animation-delay:-0.73s"/>
      </g>
      <g transform="translate(327 35) scale(0.45)">
      <use href="#hero-diamond" class="glimmer" style="animation-delay:-1.46s"/>
      </g>
      </g>
      </svg>
  </div>
</template>

<style scoped>
.marquee {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: max(0px, (100cqh - 100cqw) / 2);
  width: min(100%, 100cqh);
  height: min(28cqw, 28cqh);
  overflow: visible;
}
@media (max-width: 700px) {
  .marquee {
    top: 0;
    width: 100%;
    /* The head begins 29% down the photo. Deduct the cover crop above it. */
    height: clamp(42px, calc(45cqh - 17cqw), 28cqw);
  }
}
@container (min-aspect-ratio: 2/1) {
  .marquee {
    left: 2%;
    width: 32%;
    height: auto;
    transform: none;
  }
}
.glimmer {
  transform-box: fill-box;
  transform-origin: center;
  animation: twinkle 4s ease-in-out infinite;
}
@keyframes twinkle {
  0%, 60%, 100% { transform: scale(.55); opacity: .55; }
  78% { transform: scale(1.2); opacity: 1; }
}
.hair-light { opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
  .hair-light {
    opacity: var(--treble, 0);
    filter: blur(1px);
    transition: opacity 110ms ease-out;
  }
  .glimmer, .spark {
    filter: brightness(calc(1 + var(--treble, 0) * 1.6)) drop-shadow(0 0 3px #ddcaff);
    transition: filter 110ms ease-out;
  }
  .rim, :global(.photo-frame .hero-photo.is-active) {
    transform-origin: 50% 45%;
    transform: scale(var(--beat-scale, 1));
    transition: transform 100ms ease-out, opacity 95ms ease-out;
  }
}
.lighting {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  container-type: size;
  mix-blend-mode: screen;
}
.rim {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  opacity: var(--rim-intensity, .72);
  animation: spectrum 6s ease-in-out infinite alternate;
}
/* Match cover and object-position on the square hero, even in short webviews. */
@media (max-width: 700px) {
  /* Avoid blending and filtering the photo on Android while keeping the beat scale. */
  .lighting { mix-blend-mode: normal; }
  :global(.photo-frame picture > .hero-photo.is-active) { filter: none; }

  @supports (width: 1cqw) {
    .rim {
      width: max(100cqw, 100cqh);
      height: max(100cqw, 100cqh);
      left: 50%;
      top: 45%;
      translate: -50% -45%;

    }
  }
  @supports not (width: 1cqw) {
    .rim { display: none; }
  }
}
.spark {
  position: absolute;
  width: 2px;
  height: 2px;
  border-radius: 50%;
  background: currentColor;
  color: #65eeff;
  box-shadow: 0 0 6px 1px currentColor;
  animation: drift 5s ease-in-out infinite alternate;
}
.spark:nth-child(even) { color: #ff95fc; }
@keyframes drift {
  from { opacity: .2; transform: translateY(8px); }
  to { opacity: .9; transform: translateY(-15px); }
}
.wash {
  position: absolute;
  inset: -6%;
  background:
    radial-gradient(ellipse 25% 65% at 4% 48%, #00daff99, transparent),
    radial-gradient(ellipse 26% 65% at 96% 56%, #ed0ad9bb, transparent),
    radial-gradient(ellipse 50% 20% at 52% 3%, #8422ff88, transparent);
  animation: breathe 5s ease-in-out infinite alternate;
}
@keyframes breathe {
  from { opacity: .55; transform: translateX(-2%); }
  to { opacity: .9; transform: translateX(2%); }
}
@keyframes spectrum {
  from { filter: hue-rotate(-22deg); }
  to { filter: hue-rotate(25deg); }
}
@media (prefers-reduced-motion: reduce) {
  .glimmer, .rim, .wash, .spark { animation: none; }
  .rim { opacity: .72; }
}
</style>
