<script lang="ts" setup></script>
<template>
  <div class="w-full h-full overflow-hidden">
    <DMap
      :show-railway-bureau="false"
      :show-railway-line="true"
      :show-railway-station="true"
      :show-waterway-line="true"
      :show-waterway-port="true"
    ></DMap>
  </div>
</template>
