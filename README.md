# Kargo Şirketi Simülasyonu — AKM Gamez web sitesi

Statik HTML/CSS/JS. npm, React veya derleme gerekmez. Oyun dosyalarından bağımsızdır. Görseller oyunun mevcut ekran görüntüleri ve ikonundan dönüştürülmüştür.

## GitHub ve Vercel
1. ZIP'i ayrı bir klasöre aç. Bu klasörün içeriğini yeni GitHub reposuna (`kargo-website` gibi) yükle. `index.html`, `vercel.json` ve `assets/` repo kökünde olsun.
2. Vercel → Add New → Project → Import Git Repository. Web sitesinin reposunu seç (oyun reposunu değil).
3. Framework Preset: Other. Root Directory: `./`. Build Command ve Install Command boş/varsayılan; Output Directory için statik kök `.`. Deploy.
4. Vercel'in oluşturduğu gerçek HTTPS adresiyle `/privacy/` ve `/account-deletion/` yollarını açıp doğrula. Örn. `https://<gercek-proje-adin>.vercel.app/privacy/`.
5. Oyunun `dist/settings-config.js` dosyasında `privacyUrl` değerini gerçek gizlilik URL'si olarak ayarla; diğer değerleri koru. Oyun deposuna commit/push ve yeni mobil build gerekir. App Store Connect App Privacy / Privacy Policy URL ve Play Console Privacy Policy alanına aynı URL'yi gir. Google Play veri silme alanına çalışan hesap silme URL'sini gir.

## Yayın öncesi zorunlu kontroller
- `site.js`: Kullanıcının verdiği destek e-postası (`ypremium0952@gmail.com`) eklendi; gelen taleplerin takip edildiğini doğrula ve mağaza URL'lerini ekle. Mağaza URL'leri boşken sahte indirme bağlantısı gösterilmez. E-posta bağlantısı talep göndermek için kullanılabilir; gerçek silme işlemi yayıncı tarafından yürütülmelidir.
- `privacy/index.html`: yasal veri sorumlusu adı/unvanı ve adresi, gerçek işleme amaçları/hukuki sebepler, saklama süreleri ve silme istisnaları, yurt dışı aktarım mekanizması ve hizmet sağlayıcıları, hedef kitle/çocuklar, reklam ayarları, SDK veri beyanları ve yürürlük tarihi tamamlanmalıdır. Gizlilik sayfasındaki metnin gerçek uygulama ile uyumunu yayın öncesinde doğrula.
- `account-deletion/index.html`: gerçek başvuru/silme prosedürünü, doğrulama adımlarını ve süreleri yaz. Site e-posta üzerinden talep kanalı sunar; otomatik veri silmez. Oyunda hesap oluşturma destekleniyorsa Apple uygulama içinden silmeyi başlatmayı, Google Play uygulama içi ve web yolu sunulmasını ister. Firebase Auth, Firestore sıralama ve ilişkili kayıtlar, platform bulut yedekleri ve Sign in with Apple token iptali gibi konuları gerçek uygulamada ele al. Sırf hesap çıkışı veya uygulama silme yeterli değildir.
- AdMob app-ads.txt: AdMob panelinde verilen gerçek yayıncı satırını al, repo köküne `app-ads.txt` olarak kaydet. Yayıncı ID'si doğrulanmadığı için bu dosya eklenmedi.
- Referanslar: https://developer.apple.com/app-store/review/guidelines/ ; https://developer.apple.com/help/app-review/guideline-reference/5-1-1-account-deletion/ ; https://support.google.com/googleplay/android-developer/answer/10144311 ; https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu- ; https://developers.google.com/admob/ios/privacy/data-disclosure

## Yerelde önizleme
`python -m http.server 8000` komutunu bu klasörde çalıştırıp http://localhost:8000 adresini aç. Gizlilik ve hesap silme sayfaları ayrı dizinlerdedir.
