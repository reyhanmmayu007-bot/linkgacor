var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Ampek_Koto_1 = new ol.format.GeoJSON();
var features_Ampek_Koto_1 = format_Ampek_Koto_1.readFeatures(json_Ampek_Koto_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ampek_Koto_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ampek_Koto_1.addFeatures(features_Ampek_Koto_1);
var lyr_Ampek_Koto_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ampek_Koto_1, 
                style: style_Ampek_Koto_1,
                popuplayertitle: 'Ampek_Koto',
                interactive: true,
                title: '<img src="styles/legend/Ampek_Koto_1.png" /> Ampek_Koto'
            });
var format_tutupan_lahan_ampek_koto_2 = new ol.format.GeoJSON();
var features_tutupan_lahan_ampek_koto_2 = format_tutupan_lahan_ampek_koto_2.readFeatures(json_tutupan_lahan_ampek_koto_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupan_lahan_ampek_koto_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupan_lahan_ampek_koto_2.addFeatures(features_tutupan_lahan_ampek_koto_2);
var lyr_tutupan_lahan_ampek_koto_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupan_lahan_ampek_koto_2, 
                style: style_tutupan_lahan_ampek_koto_2,
                popuplayertitle: 'tutupan_lahan_ampek_koto',
                interactive: true,
    title: 'tutupan_lahan_ampek_koto<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_0.png" /> hutan<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_1.png" /> Hutan<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_2.png" /> hutan <br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_3.png" /> kebun<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_4.png" /> Kebun<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_5.png" /> lahan_kosong<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_6.png" /> Lahan_kosong<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_7.png" /> permukiman<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_8.png" /> Permukiman<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_9.png" /> sawah<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_10.png" /> Sawah<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_11.png" /> sungai<br />\
    <img src="styles/legend/tutupan_lahan_ampek_koto_2_12.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Ampek_Koto_1.setVisible(true);lyr_tutupan_lahan_ampek_koto_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Ampek_Koto_1,lyr_tutupan_lahan_ampek_koto_2];
lyr_Ampek_Koto_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_tutupan_lahan_ampek_koto_2.set('fieldAliases', {'id': 'id', 'ttp_lhn': 'ttp_lhn', 'nilai_cp': 'nilai_cp', });
lyr_Ampek_Koto_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_tutupan_lahan_ampek_koto_2.set('fieldImages', {'id': 'TextEdit', 'ttp_lhn': 'TextEdit', 'nilai_cp': 'TextEdit', });
lyr_Ampek_Koto_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_tutupan_lahan_ampek_koto_2.set('fieldLabels', {'id': 'inline label - always visible', 'ttp_lhn': 'no label', 'nilai_cp': 'no label', });
lyr_tutupan_lahan_ampek_koto_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});