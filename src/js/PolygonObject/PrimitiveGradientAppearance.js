export default class {
    constructor(color) {
        return new Cesium.MaterialAppearance({
            material: new Cesium.Material({
                fabric: {
                    uniforms: {
                        color: color,
                    },
                    source: `
                    uniform vec4 color; 
                    czm_material czm_getMaterial(czm_materialInput materialInput)
                    {
                        czm_material material = czm_getDefaultMaterial(materialInput); 
                        vec2 st = materialInput.st;                        
                        float alpha = distance(st,vec2(0.5, 0.5)); 
                        material.alpha = color.a  * alpha  * 1.5; 
                        material.diffuse = color.rgb * 1.3;                            
                        return material;
                    }
                    `
                },
                translucent: true
            }),
            faceForward: false,
            closed: false
        })
    }
}