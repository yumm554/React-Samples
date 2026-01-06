import { useEffect, useState } from 'react';
import girl from '../assets/images/girl.jpg';
function Img() {
  const [loaded, setLoaded] = useState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const canvas = document.getElementById('girlCanvas');
    const ctx = canvas.getContext('2d');
    const img = document.getElementById('girl');

    var tileDim, //tile dimensions px
      tileCountX, //how many tiles we can fit
      tileCountY,
      imgW,
      imgH,
      imgData;

    img.onload = function () {
      imgW = img.width;
      imgH = img.height;
      tileDim = 300;

      canvas.width = imgW;
      canvas.height = imgH;

      tileCountX = Math.ceil(imgW / tileDim);
      tileCountY = ~~(imgH / tileDim);
      ctx.drawImage(img, 0, 0);
      imgData = ctx.getImageData(0, 0, imgW, imgH).data;
      ctx.clearRect(0, 0, imgW, imgH);

      applyDiagonalInterferenceWaves(
        imgData,
        8 * tileDim,
        9 * tileDim - Math.floor(tileDim / 2),
        20,
        10
      );

      function applyDiagonalInterferenceWaves(
        imageData,
        width,
        height,
        numViews,
        angle
      ) {
        const data = imageData;
        const numColumns = width / numViews;
        const angleRad = (angle * Math.PI) / 360;

        for (let y = 7 * tileDim - Math.floor(tileDim / 1.5); y < height; y++) {
          for (let x = 0; x < width; x++) {
            const sourceX = Math.floor(
              x + Math.tan(angleRad) * (y - height / 2)
            );

            const sourceColumn = Math.floor(sourceX / numColumns);
            const sourcePixel = (y * width + sourceColumn * numColumns) * 4;

            const offset = (y * width + x) * 4;
            data[offset] = data[sourcePixel]; // Red
            data[offset + 1] = data[sourcePixel + 1]; // Green
            data[offset + 2] = data[sourcePixel + 2]; // Blue
            data[offset + 3] = data[sourcePixel + 3]; // Alpha
          }
        }

        // for (let y = 4 * tileDim - Math.floor(tileDim / 1.5); y < height; y++) {
      }

      var tiles = getTiles();
      drawTiles(tiles);
    };

    function blur(d) {
      const data = d.data;
      const width = d.width;
      const height = d.height;
      const blurRadius = 10;

      function getPixel(x, y) {
        // Clamp the pixel coordinates to stay within the canvas bounds
        x = Math.max(0, Math.min(x, width - 1));
        y = Math.max(0, Math.min(y, height - 1));
        const pixelIndex = (y * width + x) * 4;
        return [
          data[pixelIndex],
          data[pixelIndex + 1],
          data[pixelIndex + 2],
          data[pixelIndex + 3],
        ];
      }

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let red = 0;
          let green = 0;
          let blue = 0;
          let alpha = 0;

          // Accumulate pixel values around the current pixel
          for (let offsetY = -blurRadius; offsetY <= blurRadius; offsetY++) {
            for (let offsetX = -blurRadius; offsetX <= blurRadius; offsetX++) {
              const [r, g, b, a] = getPixel(x + offsetX, y + offsetY);
              red += r;
              green += g;
              blue += b;
              alpha += a;
            }
          }

          // Set the new blurred pixel value
          const pixelIndex = (y * width + x) * 4;
          const divisor = (2 * blurRadius + 1) ** 2;
          data[pixelIndex] = red / divisor;
          data[pixelIndex + 1] = green / divisor;
          data[pixelIndex + 2] = blue / divisor;
          data[pixelIndex + 3] = 150;
        }
      }
    }

    //get imgdata index from img px positions
    function indexX(x) {
      var i = x * 4;
      if (i > imgData.length) console.warn('X out of bounds');
      return i;
    }
    function indexY(y) {
      var i = imgW * 4 * y;
      if (i > imgData.length) console.warn('Y out of bounds');
      return i;
    }
    function getIndex(x, y) {
      var i = indexX(x) + indexY(y);
      if (i > imgData.length) console.warn('XY out of bounds');
      return i;
    }

    function getTile(x, y) {
      var tile = [];
      //loop over rows
      for (var i = 0; i < tileDim; i++) {
        //slice original image from x to x + tileDim, concat
        tile.push(
          ...imgData.slice(getIndex(x, y + i), getIndex(x + tileDim, y + i))
        );
      }

      //convert back to typed array and to imgdata object
      tile = new ImageData(new Uint8ClampedArray(tile), tileDim, tileDim);
      //save original position
      tile.x = x;
      tile.y = y;
      return tile;
    }

    function getTiles() {
      var tiles = [];

      for (var yi = 0; yi < tileCountY; yi++) {
        for (var xi = 0; xi < tileCountX; xi++) {
          const getTileData = getTile(xi * tileDim, yi * tileDim);

          tiles.push(getTileData);
        }
      }

      return tiles;
    }

    function drawTiles(tiles) {
      tiles.forEach((d, k) => {
        if (k === 36 || k === 41 || k === 74 || k === 102) {
          blur(d);
        }

        ctx.putImageData(d, d.x * 1.02, d.y * 1.02);
      });
      setIsLoading(false);
    }
  }, [loaded]);

  return (
    <div
      className="img-2-container"
      onLoad={() => {
        if (!loaded) setLoaded(true);
      }}
    >
      <img className="girl-img" id="girl" src={girl} alt="girl" />
      {isLoading ? (
        <div className="loader-container">
          <div className="loader"></div>
        </div>
      ) : (
        ''
      )}
      <canvas id="girlCanvas"></canvas>
    </div>
  );
}
export default Img;
