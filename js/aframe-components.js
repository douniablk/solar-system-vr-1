const AFRAME = require('aframe');

AFRAME.registerComponent('orbit', {
    schema: {
        speed: { type: 'number', default: 1 },
        radius: { type: 'number', default: 1 }
    },
    init: function () {
        this.angle = 0;
    },
    tick: function () {
        this.angle += this.data.speed;
        const x = Math.cos(this.angle) * this.data.radius;
        const z = Math.sin(this.angle) * this.data.radius;
        this.el.setAttribute('position', { x: x, y: 0, z: z });
    }
});

AFRAME.registerComponent('rotate', {
    schema: {
        speed: { type: 'number', default: 1 }
    },
    tick: function () {
        this.el.object3D.rotation.y += this.data.speed * (Math.PI / 180);
    }
});