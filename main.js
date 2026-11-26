
const WARD_COLORS = {
    1: "#eff3ff",
    2: "#bdd7e7",
    3: "#6baed6",
    4: "#2171b5"
}
const BLUE = ['#00429d', '#586ebd', '#8d9ede', '#c0d1ff'];
const RED = ['#ff0000', '#ff5d4b', '#fd7572', '#fb9a9a'];
const GREEN = [
  "#023020", // Dark Green
  "#228B22", // Forest Green
  "#50C878", // Emerald Green
  "#8FBC8F"  // Sage / Dark Sea Green
]
const PURPLE = ["#f2f0f7", "#cbc9e2", "#9e9ac8", "#6a51a3"];
const ORANGE = [
  "#feedde",
  "#fdbe85",
  "#fd8d3c",
  "#d94701"
];
const PINK = [
  '#D94496', // Power Pink (Primary / Darkest)
  '#F47DBB', // Persian Pink (Secondary)
  '#FF99CC', // Amy (Accent)
  '#FFB6D5'  // Girly Pink (Background / Lightest)
];
const TEAL = [
  "#d1eeea", // light mint teal
  "#85c4c9", // soft seafoam teal
  "#4f90a6", // medium slate teal
  "#2a5674"  // deep ocean teal
];
const color_lookup = {
    1: BLUE,
    2: GREEN,
    3: RED,
    4: PINK,
    5: TEAL,
    6: ORANGE,
    7: PURPLE
};

// simple colors - palette by Okabe and Ito https://siegal.bio.nyu.edu/color-palette/
const color_lookup_simple = {
    1: '#E69F00',
    2: '#56B4E9',
    3: '#009E73',
    4: '#F0E442',
    5: '#0072B2',
    6: '#D55E00',
    7: '#CC79A7'
}

async function get_geojson(path){
    let resp = await fetch(path);
    let data = await resp.json();
    return data;
} 

function getColor(ward, precinct, town) {
    // return muni == 'CAMBRIDGE' ? 'red' :
    //        muni == 'SOMERVILLE' ? 'blue' :
    //        muni == 'BOSTON' ? 'green' : 'black'
    if (town == "SOMERVILLE") {
        // return color_lookup[ward][precinct - 1]
        return color_lookup_simple[ward]
    } else {
        return 'black'
    }
};

function styleFeature(feature) {
    return {
        fillColor: getColor(Number(feature.properties.WARD), Number(feature.properties.PRECINCT), feature.properties.TOWN),
        weight: 1,
        color: 'black',
        fillOpacity: 0.6
        // fillColor: '#00000000',
    }
};

async function init_map() {
    open_loading_screen();

    map = L.map('map-view', {zoomControl: false}).setView([42.39, -71.11], 13);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    wards_geojson = await get_geojson("data/som_wards.geojson");
    console.log(wards_geojson)
    let wards_layer = L.geoJSON(wards_geojson, {
        style: styleFeature,
        onEachFeature: function(feature, layer){
            let label = L.marker(layer.getBounds().getCenter(), {
                icon: L.divIcon({
                    className: 'label',
                    html: feature.properties.WP_DISTRIC,
                    iconSize: [40, 20]
                })
            }).addTo(map);
            // layer.bindTooltip(String(feature.properties.POP_2020), {sticky: true});
            // layer.addEventListener('mouseover', (e) => {e.target.setStyle({fillColor: '#faf43c88'})});
            // layer.addEventListener('mouseout', (e) => {e.target.setStyle({fillColor: '#00000000'})});
            
        }
    });
    wards_layer.addTo(map);

    close_loading_screen()
};

function open_loading_screen() {
    console.log("open_loading_screen")
    let ls = document.querySelector("#loading-screen");
    ls.style.display = "flex";
    ls.style.zIndex = 1000;
};

function close_loading_screen() {
    console.log("close_loading_screen")
    let ls = document.querySelector("#loading-screen");
    ls.style.display = "none";
};
