import sys, json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
import pathops

def outline(font_path, text, tracking_em):
    f = TTFont(font_path); gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
    full = pathops.Path(); x = 0
    for ch in text:
        gn = cmap[ord(ch)]
        rec = DecomposingRecordingPen(gs); gs[gn].draw(rec)
        p = pathops.Path(); pen = p.getPen()
        tp = TransformPen(pen, (1, 0, 0, -1, x, 0))   # flip Y for SVG, shift X
        rec.replay(tp)
        p.simplify(fix_winding=True, keep_starting_points=False)   # union self-overlaps (e.g. crossbar of t)
        full.addPath(p)
        x += gs[gn].width + tracking_em * upm
    bp = BoundsPen(None); full.draw(bp); x0, y0, x1, y1 = bp.bounds
    sp = SVGPathPen(None, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.')); full.draw(sp)
    return {'d': sp.getCommands(), 'viewBox': '%d %d %d %d' % (int(x0) - 4, int(y0) - 4, int(x1 - x0) + 8, int(y1 - y0) + 8), 'w': x1 - x0, 'h': y1 - y0, 'upm': upm}

if __name__ == '__main__':
    out = {t: outline(sys.argv[1], t, -0.04) for t in sys.argv[2:]}
    print(json.dumps(out))
