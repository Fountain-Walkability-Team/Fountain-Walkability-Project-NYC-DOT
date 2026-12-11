
// Footer year
document.querySelectorAll(".current-year").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

let protocol = new pmtiles.Protocol();
maplibregl.addProtocol("pmtiles", protocol.tile);

const map = new maplibregl.Map({
  container: 'fountain-map',
  style: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
  center: [-73.98, 40.73], // NYC
  zoom: 10
});

map.on('load', () => {
  // 2. Load your single local PMTiles file
  map.addSource("nyc-data", {
    type: "vector",
    url: `pmtiles://${new URL(
      "./nyc_walksheds.pmtiles",
      window.location.href
    ).href}`
  });

  // 3. Draw the layers from inside that file
  map.addLayer({
    'id': 'quarter-layer',
    'type': 'line',
    'source': 'nyc-data',
    'source-layer': 'quarter', // Must match the Python dictionary key
    'paint': { 'line-color': '#39ff14', 'line-width': 3 }
  });

  map.addLayer({
    'id': 'eighth-layer',
    'type': 'line',
    'source': 'nyc-data',
    'source-layer': 'eighth',
    'paint': { 'line-color': '#00bfff', 'line-width': 3 }
  });

  map.addLayer({
    'id': 'fountains-layer',
    'type': 'circle',
    'source': 'nyc-data',
    'source-layer': 'fountains',
    'paint': { 'circle-color': '#ff0000', 'circle-radius': 5 }
  });

  // 4. Hook up the checkboxes
  ['quarter', 'eighth', 'fountains'].forEach(layer => {
    document.getElementById(`cb-${layer}`).addEventListener('change', function (e) {
      map.setLayoutProperty(`${layer}-layer`, 'visibility', e.target.checked ? 'visible' : 'none');
    });
  });
});
