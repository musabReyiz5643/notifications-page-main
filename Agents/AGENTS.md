# AGENTS.md

## Proje Hakkında

Bu proje **React + TypeScript + TailwindCSS V4 + Framer Motion** kullanılarak geliştirilmiş modern bir frontend uygulamasıdır.

Projede çalışan AI agent'lar aşağıdaki konularda yardımcı olmalıdır:

- Her şey React-Page-Main Klasöründe Kurulucak Özellikle KÜTÜPHANELER.
- Fac-ıcon frontendmentor'un logo olması gereklidir
- index.html sayfasının ismi değiştirilmelidir
- Vite'ın son sürümü olması gereklidir.
- Temiz ve okunabilir kod yazmak
- Tekrar kullanılabilir (reusable) componentler oluşturmak
- Proje klasör yapısını korumak

Amaç **basit, ölçeklenebilir ve düzenli bir proje yapısı oluşturmaktır.Kesinlikle atılan design resimlerinin proje kodları yazılmamalıdır , proje kodları temel yazılımcılar tarafından yazılıcaktır**

---

# Kullanılan Teknolojiler

Projede kullanılan teknolojiler:

- React
- TypeScript
- Vite
- Framer Motion
- TailwindCSS V4

AI agent'lar **gereksiz yeni frameworkler veya Kütüphaneler eklememelidir.**

---

# Stil Kuralları

Stil için **TailwindCSS V4** kullanılmalıdır.

- image'leri `assets/images` klasöründen alınıp gerekli css dosyasına import edilmelidir
- Font'ları `assets/fonts` klasöründen alınıp gerekli css dosyasına import edilmelidir
- Styles adında yeni bir klasör Açılmalıdır.
- Tailwindcss.config dosyası açılmamaldır
- Gerekli fontları @theme veya @font-face ile yapılmalıdır.
- Style-guide.md dosyasının içindeki text-color'ları theme.css içine eklenmelidir.
- Font'lar typeography.css dosyasının içine eklenmelidir

## Tailwindcss import'unu ana css dosyasına entegre edilmelidir

# Kütüphane Kuralları

Yeni bir kütüphane gerekiyorsa:

1. npm ile yüklenmelidir

```
npm install kutuphane-adi
```

2. Kullanıldığı component içinde import edilmelidir.

Örnek:

```css
@import "tailwindcss";
```

Gereksiz kütüphaneler eklenmemelidir.

---

# AI Agentların Yapmaması Gerekenler

- Gereksiz framework eklemek
- `any` tipini kullanmak

---

# Projenin Amacı

Temiz, düzenli ve ölçeklenebilir bir frontend proje yapısı oluşturmaktır.

Kesinlikle Proje'nin kodları dosyaların içine yazılmamalıdır

### Bu dosya sadece

- Klasör Yapısını oluşturmak
- Gerekli Kütüphaneleri Gerekli dosyalara import etmek içindir
