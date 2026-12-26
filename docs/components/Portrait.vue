<template>
  <div class="portrait">
    <div class="print">
      <img src="/eka.png" alt="Eka Risyana" width="1024" height="1536" />
    </div>
  </div>
</template>

<style scoped>
.portrait {
  position: relative;
  aspect-ratio: 1;
  background: radial-gradient(ellipse closest-side, #66efb526, transparent);
}
.portrait::before,
.print,
.print::after {
  position: absolute;
  inset: 0;
}
.portrait::before {
  content: '';
  background: radial-gradient(var(--mint) .9px, transparent 1px) center / 17px 17px;
  opacity: .28;
  mask-image: radial-gradient(ellipse, black 45%, transparent 75%);
}
.print {
  isolation: isolate;
  overflow: hidden;
  filter: grayscale(1) contrast(3);
  mask-image: linear-gradient(transparent, black 9%, black 67%, transparent),
    linear-gradient(90deg, transparent 10%, black 28%, black 72%, transparent 90%);
  mask-composite: intersect;
}
.dark .print {
  filter: grayscale(1) contrast(1.8);
  opacity: .54;
}
img {
  position: absolute;
  width: 80%;
  height: auto;
  left: 10%;
  top: -3%;
  filter: grayscale(1) contrast(1.14);
}
/* Align the dot screen with the portrait's transparent silhouette. */
.print::after {
  content: '';
  inset: -3% 10% auto;
  aspect-ratio: 2 / 3;
  mask: url(/eka.png) center / contain no-repeat;
  background: radial-gradient(circle, black, white 72%) center / 4px 4px;
  mix-blend-mode: hard-light;
  opacity: .55;
}
</style>
