# Avatar Upload Guide

Untuk menambahkan foto profil ke personal web Anda:

1. **Letakkan foto Anda di folder ini** dengan nama `avatar.jpg` atau `avatar.png`
   - Contoh path: `c:\Users\user\personal-web\public\avatar.jpg`

2. **Update `db.json`** di root project:
   ```json
   "profile": {
     "avatar": "/avatar.jpg"  // atau /avatar.png
   }
   ```

3. **Restart dev server** (`npm run dev`)

4. Foto akan muncul di hero section dengan border radius circular

## Supported Formats
- JPG/JPEG
- PNG
- WebP
- GIF

## Tips
- Gunakan ukuran 1:1 (square) untuk hasil terbaik
- Optimal size: 200x200px - 500x500px
- File size: < 2MB
