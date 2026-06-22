### Database yapısını oluşturma

- Data Aşağıdaki Örnekteki gibi hazırlanması gerekir.

```ts
const notifications = [
  { id: 1,name : "Mark Webber", text: "Mark reacted to your post", Usermessage : "Myfirst tournament today!" ,time : "1m ago", read: false, image: MarkAvatarImage },
  { id: 2,name : "Angella Gray", text: "Angela followed you",UserMessage : "" read: false, time : "5m ago", image: AngellaAvatarImage },
  { id: 3, ,name : "Jacob Thompson" , text: "Jacob joined your group", JoinMessage : "",  read: true, time : "1day ago", image: JacobAvatarImage },
];
```

**Yukarıdaki data sadece örnektir ve interface olarak tipleri belirtilmesi gerekir yukarıdaki data'yı atılan design resmine göre doldurulması ve eksik olan değişkenlerin eklenmesi gerekir**

---

# Database Oluşturma Kuralları

```html
Notifications 3 Mark all as read Mark Webber reacted to your recent post My
first tournament today! 1m ago Angela Gray followed you 5m ago Jacob Thompson
has joined your group Chess Club 1 day ago Rizky Hasanuddin sent you a private
message 5 days ago Hello, thanks for setting up the Chess Club. I've been a
member for a few weeks now and I'm already having lots of fun and improving my
game. Kimberly Smith commented on your picture 1 week ago Nathan Peterson
reacted to your recent post 5 end-game strategies to increase your win rate 2
weeks ago Anna Kim left the group Chess Club 2 weeks ago
```

- Yukarıdaki data ya göre hazırlaman gerekir
- Aynı zamanda Data'ya `assents/images/` klasörünün içindeki resimler eklenmelidir
- Yukarıda Gördüğün Yazıyı Data.ts yapısına çevirilmeli
- data.ts dosyasının içindeki elementleri interface ile type'ı belirlenmesi gerekir
- `any` kullanılmamalıdır
- `type` veya `interface` kullanılmalıdır ve tipler belirtilmelidir.

Örnek:

```ts
interface User {
  id: number;
  name: string;
}


const data: User = {
  id: 1,
  name: "John",
};
```
