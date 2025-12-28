<!-- eslint-disable vue/component-name-in-template-casing -->
<template>
  <div v-if="logCurrent">
    {{ currentCenter }}
  </div>
  <Map.OlMap ref="mapRef" class="map">
    <Map.OlView :zoom="zoom" :center="center" @change:center="centerChanged" />
    <Layers.OlTileLayer>
      <Sources.OlSourceOsm />
    </Layers.OlTileLayer>
    <Layers.OlVectorLayer
      :updateWhileAnimating="true"
      :updateWhileInteracting="true"
      title="STAR"
      preview="https://raw.githubusercontent.com/MelihAltintas/vue3-openlayers/main/src/assets/star.png"
    >
      <Sources.OlSourceVector ref="vectorsource">
        <Animations.OlAnimationShake :duration="2000" :repeat="5">
          <Map.OlFeature
            v-for="(coords, index) in convertedMarkers"
            :key="index"
          >
            <Geometries.OlGeomPoint :coordinates="coords" />
            <Styles.OlStyle>
              <Styles.OlStyleIcon :src="locationSrc" :scale="0.1" />
            </Styles.OlStyle>
          </Map.OlFeature>
        </Animations.OlAnimationShake>
      </Sources.OlSourceVector>
    </Layers.OlVectorLayer>
    <base-btn
      v-if="withCurrentLocation"
      class="map__current-btn"
      icon="mdi-crosshairs-gps"
      :loading="loadingLocation"
      variant="flat"
      color="white"
      @click="getCurrentLocation"
    />
    <div v-if="isSelectable" class="map__marker-icon">
      <nuxt-icon size="50" color="error">{{ icon }}</nuxt-icon>
    </div>
  </Map.OlMap>
</template>

<script setup>
  import "vue3-openlayers/styles.css";
  import {
    Map,
    Layers,
    Sources,
    Animations,
    Geometries,
    Styles,
  } from "vue3-openlayers";
  import { toLonLat, fromLonLat } from "ol/proj";

  const currentCenter = defineModel({
    type: Array,
    default: () => [59.54984334168952, 36.33349870986986],
  });

  const props = defineProps({
    markers: {
      type: Array,
      default: () => [[59.54984334168952, 36.33349870986986]],
    },
    isSelectable: {
      type: Boolean,
      default: false,
    },
    locationSrc: {
      type: String,
      default: "/img/location.png",
    },
    icon: {
      type: String,
      default: "mdi-map-marker",
    },
    height: {
      type: String,
      default: "400px",
    },
    initZoom: {
      type: Number,
      default: 14,
    },
    initCenter: {
      type: Array,
      default: () => [59, 36],
    },
    logCurrent: {
      type: Boolean,
      default: false,
    },
    withCurrentLocation: {
      type: Boolean,
      default: false,
    },
  });

  const loadingLocation = ref(false);

  const center = ref(fromLonLat(props.initCenter));

  const zoom = ref(props.initZoom);
  const mapRef = ref(null);

  const convertedMarkers = computed(() =>
    props.markers.map((marker) => fromLonLat(marker)),
  );

  watch(
    () => props.initCenter,
    () => {
      center.value = fromLonLat(props.initCenter);
    },
  );

  const centerChanged = (event) => {
    const center = event.target?.getCenter();

    if (!center) {
      console.log("error in getting center");

      return;
    }

    currentCenter.value = toLonLat(center);
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by this browser.");

      return;
    }

    loadingLocation.value = true;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        currentCenter.value = [
          position.coords.longitude,
          position.coords.latitude,
        ];

        center.value = fromLonLat(currentCenter.value);

        // mapRef.value.animate({
        //   center: fromLonLat(currentCenter.value),
        //   duration: 1000,
        //   easing: easeOut,
        // });

        loadingLocation.value = false;
      },
      (error) => {
        console.error("Error getting location:", error.message);
        showErrorMessage(634);

        loadingLocation.value = false;
      },
    );
  };

  onMounted(() => {
    if (mapRef.value) mapRef.value.updateSize();
  });
</script>

<style lang="scss">
  .ol-attribution {
    display: none !important;
  }
</style>

<style scoped lang="scss">
  .map {
    width: 100%;
    position: relative;
    box-sizing: border-box !important;
    border-radius: 10px;
    z-index: 1;

    height: v-bind(height);

    &__marker-icon {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -70%);
      z-index: 2;
    }

    &__current-btn {
      position: absolute;
      bottom: 10px;
      right: 10px;
      z-index: 2;
    }
  }
</style>
