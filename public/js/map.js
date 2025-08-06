

mapboxgl.accessToken = mapToken;
const map = (window.map = new mapboxgl.Map({
    container: 'map',
    center: listing.geometry.coordinates,
    zoom: 16.2,
    pitch: 40,
    bearing: 53,
    style: 'mapbox://styles/mapbox/standard',
    minZoom: 1,
    maxZoom: 19
}));

map.on('style.load', () => {
    // add a geojson source with a polygon to be used in the clip layer.
    map.addSource('eraser', {
        'type': 'geojson',
        'data': {
            'type': 'FeatureCollection',
            'features': [
                {
                    'type': 'Feature',
                    'properties': {},
                    'geometry': {
                        'coordinates': [
                            [
                                [-74.00618, 40.71406],
                                [-74.00703, 40.71307],
                                [-74.00787, 40.71206],
                                [-74.00766, 40.71176],
                                [-74.00624, 40.71204],
                                [-74.00487, 40.71252],
                                [-74.00421, 40.71315],
                                [-74.00618, 40.71406]
                            ]
                        ],
                        'type': 'Polygon'
                    }
                }
            ]
        }
    });

    console.log("Listing object:", listing);
console.log("Coordinates:", listing?.geometry?.coordinates);

if (listing?.geometry?.coordinates) {
    new mapboxgl.Marker({ color: 'red' })
        .setLngLat(listing.geometry.coordinates)
        .setPopup(
            new mapboxgl.Popup({ offset: 25 })
                .setHTML(`<h4>${listing.location}</h4><p>Exact Location provided after booking</p>`)
        )
        .addTo(map);
} else {
    console.error("No valid coordinates found!");
}

    // add the clip layer and configure it to also remove symbols and trees.
    // clipping becomes active from zoom level 16 and below.
    map.addLayer({
        'id': 'eraser',
        'type': 'clip',
        'source': 'eraser',
        'layout': {
            // specify the layer types to be removed by this clip layer
            'clip-layer-types': ['symbol', 'model']
        },
        'maxzoom': 16
    });

    // add a line layer to visualize the clipping region.
    map.addLayer({
        'id': 'eraser-debug',
        'type': 'line',
        'source': 'eraser',
        'paint': {
            'line-color': 'rgba(255, 0, 0, 0.9)',
            'line-dasharray': [0, 4, 3],
            'line-width': 5
        }
    });
});
