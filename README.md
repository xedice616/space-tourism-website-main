# Space Tourism Website

Kosmik turizm haqqında dörd səhifəli veb sayt. [Frontend Mentor tapşırığı](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3) əsasında hazırlanıb.

![Home səhifəsinin desktop dizaynı](./preview.jpg)

Tapşırığın orijinal mətni: [ASSIGNMENT.md](./ASSIGNMENT.md)

## Layihənin məqsədi

HTML, CSS və Vanilla JavaScript biliklərini real layihədə tətbiq etmək: semantik HTML, responsive dizayn, accessibility və `fetch()` ilə data oxumaq. Framework və əlavə kitabxana istifadə olunmayıb.

## İstifadə olunan texnologiyalar

- HTML5
- CSS3 (CSS dəyişənləri, Flexbox, Grid, media query)
- Vanilla JavaScript (`fetch`, `async/await`, DOM)
- JSON
- Google Fonts: Bellefair, Barlow, Barlow Condensed (internet bağlantısı tələb edir)

## Əsas xüsusiyyətlər

- Dörd səhifə: Home, Destination, Crew, Technology
- Mobil cihazlarda hamburger menyu (Escape ilə bağlanır)
- 4 planet, 4 heyət üzvü və 3 texnologiya arasında tab-lar
- Tab-lar arasında ← → düymələri ilə keçid
- Data yüklənməsə, xəta mesajı
- Klaviatura istifadəçiləri üçün görünən fokus çərçivəsi
- "Skip to content" linki (Tab basanda görünür)

## Qovluq strukturu

```
├── README.md
├── ASSIGNMENT.md           tapşırığın orijinal mətni
├── preview.jpg             dizayn nümunəsi
└── starter-code/
    ├── index.html          Home
    ├── destination.html    Destination
    ├── crew.html           Crew
    ├── technology.html     Technology
    ├── style.css           bütün səhifələrin stilləri
    ├── script.js           mobil menyu (bütün səhifələr)
    ├── destination.js      planet tab-ları
    ├── crew.js             heyət tab-ları
    ├── technology.js       texnologiya tab-ları
    ├── data.json           planet, heyət və texnologiya məlumatları
    └── assets/             şəkillər, ikonlar, favicon
```

`starter-code/` qovluğunda tapşırıqla gələn 11 köhnə HTML faylı da var (`destination-*.html`, `crew-*.html`, `technology-*.html`). Onlar yeni sayta bağlı deyil.

## Əsas fayllar

| Fayl | Nə edir |
|---|---|
| `index.html` | başlıq, təsvir və Destination səhifəsinə aparan "Explore" linki |
| `destination.html` | planetin şəkli, təsviri, məsafəsi və səyahət vaxtı |
| `crew.html` | heyət üzvünün rolu, adı, bioqrafiyası və şəkli |
| `technology.html` | texnologiyanın adı, təsviri və şəkli |
| `script.js` | menyunu açır və bağlayır, `aria-expanded` və ikonu dəyişir |
| `destination.js` | `data.json`-dan `destinations` massivini göstərir |
| `crew.js` | `crew` massivini göstərir |
| `technology.js` | `technology` massivini göstərir, ekran ölçüsünə uyğun şəkillərin yollarını dəyişir |

## `data.json` necə istifadə olunur

1. Səhifə açılanda onun JavaScript faylı `fetch("./data.json")` çağırır.
2. `response.json()` cavabı JavaScript obyektinə çevirir.
3. Uyğun massiv dəyişəndə saxlanılır və birinci element göstərilir.
4. Düyməyə klik ediləndə həmin sıra nömrəli element göstərilir.

**Vacib:** düymələrin HTML-dəki sırası `data.json`-dakı sıra ilə eyni olmalıdır. Yeni element əlavə edəndə HTML-ə düymə də əlavə edilməlidir.

Hər səhifədə birinci elementin mətni HTML-də də yazılıb. Data yüklənməsə, səhifə boş qalmır.

## Layihəni necə işə salmaq

1. Repozitoriyanı yükləyin və VS Code-da açın.
2. **Live Server** genişlənməsini quraşdırın.
3. `starter-code/index.html` faylına sağ klik edib **Open with Live Server** seçin.

### Niyə `file://` işləmir

Faylı iki dəfə klikləyib açsanız, ünvan `file://` ilə başlayır. Brauzerlər təhlükəsizlik səbəbindən belə səhifələrdə `fetch()` sorğusunu bloklayır. Nəticədə tab-lar dəyişmir və xəta mesajı görünür. Live Server faylları `http://` ilə göstərir, ona görə problem olmur.

## Responsive dizayn

Stillər mobile-first yazılıb.

| Ekran | Breakpoint | Görünüş |
|---|---|---|
| Mobil | 640px-dən kiçik | hamburger menyu, bir sütun |
| Planşet | `40em` (640px) və yuxarı | üfüqi menyu, böyük yazılar |
| Desktop | `65em` (1040px) və yuxarı | bəzək xətti, menyuda nömrələr, iki və ya üç sütun |

Hər ölçü üçün ayrı fon şəkli istifadə olunur.

## Layihənin vəziyyəti

- ✅ Dörd səhifə və onların funksionallığı hazırdır.
- ✅ Edge brauzerində avtomatik yoxlanılıb (320px-dən 1920px-ə qədər üfüqi scroll yoxdur).
- ⬜ Figma faylı ilə dəqiq ölçü müqayisəsi
- ⬜ Real telefon və digər brauzerlərdə yoxlama
- ⬜ Sayta yerləşdirmə (deploy)
