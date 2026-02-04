# АйтиШторм

**АйтиШторм** - сайт веб-студии с базой данных статей с использованием Angular с возможностью оставить заявку на услугу или комментарий к статье.

<img width="400" alt="Главная АйтиШторм" src="https://github.com/user-attachments/assets/7dfaa294-8bd6-4ac2-8378-98313bb0d86b" />
<img width="400" alt="Каталог статей АйтиШторм" src="https://github.com/user-attachments/assets/85496958-7fde-494c-a00b-0c35c828c80c" />
<img width="400" alt="Заявка на услугу АйтиШторм" src="https://github.com/user-attachments/assets/5f24abe7-762f-47d7-934f-0aa5c69e25e4" />
<img width="400" alt="Логин АйтиШторм" src="https://github.com/user-attachments/assets/aa155ba6-c44a-45ee-8445-cd20d1942d23" />


## Функциональные особенности

- всплывающие и диалоговые окна;
- функционал регистрации и логина (через токены) с валидацией;
- лоадер при запросе с бэкенда;
- фильтрация статей;
- пагинация статей;
- добавление/удаление лайков и дизлайков к статьям для авторизованного пользователя;
- добавление комментариев к статьям для авторизованного пользователя;
- подгрузка комментариев по кнопке;
- взаимодействие с бэкендом через Rest API;
- деление js-кода на модули и классы.


## The Technology Stack

Front-end:
- HTML5,
- CSS 3,
- TypeScript,
- Angular 16 (Routing, RxJS, Rest API, Angular Forms).

Libraries:
- Angular material,
- слайдер (owl-carousel-o).

Back-end:
- готовый backend,
- MongoDB.


## Getting Started

This project has backend and frontend folder and the MongoDB databases.

### Installing the Mongod server
1. Download the MongoDB zip archive from the official website `https://www.mongodb.com/try/download/community`.
2. Unzip the archive package into the `C:\mongodb` folder.
3. Create a directory on your hard drive to store the MongoDB databases.\
   In Windows, MongoDB stores databases in the `C:\data\db` path by default, so if you are using Windows, you need to create the corresponding directory.\
   If you need to use a different path to the files, you can specify it when starting MongoDB with the `--dbpath` flag.
4. Start the MongoDB server. \
   The server is represented by the mongod application, which is located in the `bin` directory in the server folder.\
   To do this, launch the terminal/command line and enter the appropriate commands there `mongod`.\
   For Windows: The command line will display a series of service information, for example, that the server is running on localhost on port `27017`.

### Steps to run the project:
1. Clone our project with the command `git clone https://github.com/AciaKr/it-storm-site.gitёёёёёёёёёёёёёё`
2. Go to the *backend folder* by executing `cd backend`
3. Install all dependencies by running `npm i`
4. Run `npm install -g migrate-mongo`
5. Run `migrate-mongo up`
6. To start the project run `npm start`
7. Go to the *frontend folder* by executing `cd frontend`
8. Install all dependencies by running `npm i`
9. Start running the build by executing `npm start`
10. Open your browser on http://localhost:4200/
