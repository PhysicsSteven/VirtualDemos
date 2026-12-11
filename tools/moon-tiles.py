"""Make the Moon tiles for Build a Microscope or Telescope's "Telescope on the Moon" setup (demos/instrument-builder-data/).

Sources (both NASA, public domain), from NASA's Scientific Visualization Studio CGI Moon Kit (SVS 4720, Ernie Wright):
  lroc_color_poles_8k.jpg  LRO LROC wide angle camera color mosaic, 8192 x 4096, simple cylindrical, 0 deg longitude in the middle
                           (copy used: github.com/nasa/virgo, src/virgo/images/moon/, Git LFS)
  ldem_16_uint.tif         LRO LOLA heights, 16 pixels per degree, 16 bit: height = value/2 - 10,000 m from 1737.4 km
                           (copy used: github.com/AVSLab/vizard, .../Textures/CelestialBodies/Moon/, Git LFS)
Out: the near side as seen from the middle of the near side (orthographic, no libration), north up, east (Mare Crisium) right.
  moon-albedo.jpg   2048 x 2048 gray: linear luminance of the color map, sRGB encoded, 250 = the brightest 0.1 % of the near side
  moon-height.webp  1536 x 1536 lossless: height in 4 m steps above -10 km, high byte in red, low byte in green, 0 off the disk
Run: python3 tools/moon-tiles.py <lroc_color_poles_8k.jpg> <ldem_16_uint.tif> <out folder>
"""
import sys, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
col_path, dem_path, out = sys.argv[1:4]
col = np.asarray(Image.open(col_path).convert('RGB'), dtype=np.float32) / 255.
lin = np.where(col <= 0.04045, col / 12.92, ((col + 0.055) / 1.055) ** 2.4)
Y = 0.2126 * lin[..., 0] + 0.7152 * lin[..., 1] + 0.0722 * lin[..., 2]
dem = np.asarray(Image.open(dem_path), dtype=np.float32) * 0.5 - 10000.0


def sample(img, lat, lon):
    H, W = img.shape
    x = (lon + 180.) / 360. * W - 0.5; y = (90. - lat) / 180. * H - 0.5
    x0 = np.floor(x).astype(int); y0 = np.floor(y).astype(int); fx = x - x0; fy = y - y0
    x0 %= W; x1 = (x0 + 1) % W; y0 = np.clip(y0, 0, H - 1); y1 = np.clip(y0 + 1, 0, H - 1)
    return img[y0, x0] * (1 - fx) * (1 - fy) + img[y0, x1] * fx * (1 - fy) + img[y1, x0] * (1 - fx) * fy + img[y1, x1] * fx * fy


def tile(N, SS=2):
    a = np.zeros((N, N), np.float32); e = np.zeros((N, N), np.float32); c = np.zeros((N, N), np.float32)
    j, i = np.mgrid[0:N, 0:N].astype(np.float32)
    for sy in range(SS):
        for sx in range(SS):
            X = (i + (sx + 0.5) / SS) / N * 2 - 1; Yc = 1 - (j + (sy + 0.5) / SS) / N * 2
            r2 = X * X + Yc * Yc; ok = r2 < 1; Z = np.sqrt(np.clip(1 - r2, 0, 1))
            lat = np.degrees(np.arcsin(np.clip(Yc, -1, 1))); lon = np.degrees(np.arctan2(X, Z))
            a += np.where(ok, sample(Y, lat, lon), 0); e += np.where(ok, sample(dem, lat, lon), 0); c += ok
    m = c >= SS * SS
    a[m] /= c[m]; e[m] /= c[m]
    return a, e, m


alb, _, m = tile(2048)
s = np.percentile(alb[m], 99.9); v = alb / s
a8 = np.clip(np.where(v <= 0.0031308, v * 12.92, 1.055 * v ** (1 / 2.4) - 0.055) * 250, 0, 255).astype(np.uint8); a8[~m] = 0
Image.fromarray(a8).save(out + '/moon-albedo.jpg', quality=88, optimize=True)
_, el, m = tile(1536)
q = np.round((el + 10000) / 4).astype(np.int32); q[~m] = 0
rgb = np.zeros((1536, 1536, 3), np.uint8); rgb[..., 0] = q >> 8; rgb[..., 1] = q & 255
Image.fromarray(rgb).save(out + '/moon-height.webp', lossless=True, method=6)
print('albedo scale', s, 'height range m', el[m].min(), el[m].max())
