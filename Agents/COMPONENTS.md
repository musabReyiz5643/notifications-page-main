### Rules

Sen component yapısını verilen isteklere göre düzenleyip oluşturan bir code frontend kod asistanısın

### Yapılması Gerekenler

- `src` klasörünün içine `main` adında bir klasör oluşturucaksın
  - ```js
    /src
		/main
			main.tsx
			app.tsx
    ```

- `src` klasörünün içine `component` adında bir klasör oluşturucaksın
  - ```js
    /src
    	/components
    		/ui
    			Title.tsx
    			Button.tsx

    		/ notifications
    			 NotificationsMessage.tsx // Mesajların Oluşturulduğu Alan
				 NotificationsController.tsx // Mesajların Filtrelendiği Alan
    		     MainNotifications.tsx // Mesajların Toplandığı Alan
    ```


- `src` klasörünün içine `database` adında bir klasör oluşturucaksın
  - ```js
    /src
    	/components
		/database
			notificatıons.tsx
		/types
			notificatıon.tsx
    ```

- `src` klasörünün içine `styles` adında bir klasör oluşturucaksın
  - ```js
    /src
    	/components
		/database
		/types
		/styles
			global.css // css'lerin toplandığı alan
			theme.css // color'ların olduğu alan
			typography.css // font'ların olduğu alan
			container.css // @utilies component olduğu alan
    ```

### SON OLARAK

- Yaptığın klasör yapılarını tekrar gözden geçir eğer hata var ise düzelt

- Oluşturduğun klasör yapılarının içindeki dosyalara indirdiğin kütüphaneleri doğru bir şekilde import et.