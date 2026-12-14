param(
  [string]$Source = "$PSScriptRoot/../assets/images/guilherme-recorte-original.jpg",
  [string]$Destination = "$PSScriptRoot/../public/images/guilherme.png"
)

# Removes only near-white pixels connected to the canvas border.
# No generative processing: all retained portrait pixels stay unchanged.
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
public static class PortraitCutout {
  public static void Save(string source, string destination) {
    using (var input = new Bitmap(source))
    using (var bitmap = new Bitmap(input.Width, input.Height, PixelFormat.Format32bppArgb)) {
      using (var g = Graphics.FromImage(bitmap)) g.DrawImageUnscaled(input, 0, 0);
      int w = bitmap.Width, h = bitmap.Height, size = w * h;
      var rect = new Rectangle(0, 0, w, h);
      var data = bitmap.LockBits(rect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
      var bytes = new byte[data.Stride * h];
      Marshal.Copy(data.Scan0, bytes, 0, bytes.Length);
      var seen = new bool[size];
      var queue = new int[size];
      int head = 0, tail = 0;
      Action<int> add = (p) => {
        if (p < 0 || p >= size || seen[p]) return;
        seen[p] = true;
        int b = (p / w) * data.Stride + (p % w) * 4;
        if (bytes[b] >= 220 && bytes[b + 1] >= 220 && bytes[b + 2] >= 220) queue[tail++] = p;
      };
      for (int x = 0; x < w; x++) { add(x); add((h - 1) * w + x); }
      for (int y = 0; y < h; y++) { add(y * w); add(y * w + w - 1); }
      while (head < tail) {
        int p = queue[head++], x = p % w, y = p / w;
        bytes[y * data.Stride + x * 4 + 3] = 0;
        if (x > 0) add(p - 1);
        if (x < w - 1) add(p + 1);
        if (y > 0) add(p - w);
        if (y < h - 1) add(p + w);
      }
      int left = w, top = h, right = 0, bottom = 0;
      for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) {
        if (bytes[y * data.Stride + x * 4 + 3] == 0) continue;
        left = Math.Min(left, x); right = Math.Max(right, x);
        top = Math.Min(top, y); bottom = Math.Max(bottom, y);
      }
      Marshal.Copy(bytes, 0, data.Scan0, bytes.Length);
      bitmap.UnlockBits(data);
      left = Math.Max(0, left - 4); top = Math.Max(0, top - 4);
      right = Math.Min(w - 1, right + 4); bottom = Math.Min(h - 1, bottom + 4);
      using (var cropped = bitmap.Clone(new Rectangle(left, top, right - left + 1, bottom - top + 1), PixelFormat.Format32bppArgb)) {
        cropped.Save(destination, ImageFormat.Png);
        Console.WriteLine("Portrait: " + cropped.Width + "x" + cropped.Height + "; removed " + tail + " background pixels.");
      }
    }
  }
}
'@
[PortraitCutout]::Save([IO.Path]::GetFullPath($Source), [IO.Path]::GetFullPath($Destination))
