import { Application, Assets, Sprite } from "pixi.js";
// import { initDevTools } from "@pixi/devtools";

(async() => {
  
  const app = new Application();

  await app.init({
    resizeTo: window,
    // canvas: canvasRef.current,
    width: window.innerWidth,
    height: window.innerHeight,
    resolution: window.devicePixelRatio || 1,
    autoDensity: true,
    antialias: true
  });

  // initDevTools({
  //   app,
  // });

  // app.canvas.style.position = 'absolute';

  // Load the background image
  const backgroundTexture = await Assets.load('/assets/images/background.png');
  
  // Create a sprite from the loaded texture
  const background = new Sprite(backgroundTexture);
  
  // Scale to fill screen while maintaining aspect ratio
  const scaleX = app.screen.width / background.width;
  
  const scaleY = app.screen.height / background.height;

  const scale = Math.max(scaleX, scaleY);

  background.scale.set(scale);
  
  // Center the background
  background.x = (app.screen.width - background.width) / 2;
  background.y = (app.screen.height - background.height) / 2;
  
  // Add the background to the stage
  app.stage.addChild(background);

  document.body.appendChild(app.canvas);

})();